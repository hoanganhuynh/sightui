"use client"

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react"
import { animate } from "animejs"
import { Rotate3d } from "lucide-react"
import * as THREE from "three"
import { cn } from "@/lib/utils"
import { spreadLabels, type LabelBox } from "@/registry/sightui/lib/scene-kit"

export type Vec3 = [x: number, y: number, z: number]

/** Where the camera stands: it looks at `target` from `distance` metres. Angles are in degrees. */
export type SceneView = {
  target: Vec3
  distance: number
  /** 0 is the front, 90 is the right-hand side. */
  azimuth: number
  /** 0 is eye level, 90 looks straight down. */
  elevation: number
  fov?: number
  /** The stage shape, width divided by height, this distance was picked for. Narrower stages step back to fit. */
  fit?: number
}

/** A point that may move. Return null to hide whatever is tied to it. */
export type SceneAnchor = Vec3 | (() => THREE.Vector3 | null)

export type SceneStage = {
  scene: THREE.Scene
  camera: THREE.PerspectiveCamera
  renderer: THREE.WebGLRenderer
  isReducedMotion: boolean
  /** Ask for one more frame. Needed after changing something while the scene is resting. */
  invalidate: () => void
}

export type SceneModel = {
  /** `time` and `dt` are in seconds. `intro` runs from 0 to 1 when the scene first appears. */
  frame?: (time: number, dt: number, intro: number) => void
  dispose?: () => void
}

export type Scene3DProps = {
  label: string
  view: SceneView
  /** Builds the scene once. Keep it stable (module scope or useCallback) and push later changes to your model. */
  setup: (stage: SceneStage) => SceneModel
  /** How far people can turn left and right, in degrees each way. 180 means all the way round. */
  turn?: number
  /** Slow idle movement in degrees. 0 keeps the camera still. */
  sway?: number
  hint?: string
  fallback?: ReactNode
  children?: ReactNode
  className?: string
}

const MAX_PIXEL_RATIO = 2
const INTRO_MS = 1900
const DRAG_DEGREES_PER_PX = 0.35
const KEY_STEP = 12
const EASE = 7
const FIT_POWER = 0.85

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))
const rad = THREE.MathUtils.degToRad

type Pin = {
  anchor: () => THREE.Vector3 | null
  /** Where the content would like to be for a point at x, y. */
  measure: (x: number, y: number, stageWidth: number, stageHeight: number) => LabelBox
  /** `ease` runs from 0 to 1: how much of the way to go in this frame. */
  draw: (box: LabelBox, top: number, x: number, y: number, ease: number) => void
  hide: () => void
}

const PinContext = createContext<((pin: Pin) => () => void) | null>(null)

function toAnchor(at: SceneAnchor): () => THREE.Vector3 | null {
  if (typeof at === "function") return at
  const fixed = new THREE.Vector3(...at)
  return () => fixed
}

/** Frees every geometry, material and texture under `root`. */
export function disposeObject(root: THREE.Object3D): void {
  root.traverse((node) => {
    const item = node as Partial<THREE.Mesh>
    item.geometry?.dispose()
    const materials = Array.isArray(item.material) ? item.material : item.material ? [item.material] : []
    materials.forEach((material) => {
      Object.values(material).forEach((value) => value instanceof THREE.Texture && value.dispose())
      material.dispose()
    })
  })
}

/**
 * The stage behind every 3D view: camera, drag to turn, labels tied to points in space, an entrance, and a render
 * loop that sleeps when the scene is off screen or when people ask for less motion.
 */
export function Scene3D({
  label,
  view,
  setup,
  turn = 180,
  sway = 5,
  hint = "Drag to turn",
  fallback,
  children,
  className,
}: Scene3DProps) {
  const hostRef = useRef<HTMLDivElement | null>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const labelsRef = useRef<HTMLDivElement | null>(null)
  const pinsRef = useRef(new Set<Pin>())
  const viewRef = useRef(view)
  const orbitRef = useRef({ azimuth: 0, elevation: 0, wantAzimuth: 0, wantElevation: 0, touchedAt: -Infinity })
  const dragRef = useRef<{ id: number; x: number; y: number } | null>(null)
  const invalidateRef = useRef<() => void>(() => {})
  const optionsRef = useRef({ turn, sway })
  const [isFailed, setIsFailed] = useState(false)
  const [isTouched, setIsTouched] = useState(false)

  const [addPin] = useState(() => (pin: Pin) => {
    pinsRef.current.add(pin)
    invalidateRef.current()
    return () => {
      pinsRef.current.delete(pin)
    }
  })

  useEffect(() => {
    viewRef.current = view
    optionsRef.current = { turn, sway }
    invalidateRef.current()
  }, [view, turn, sway])

  useEffect(() => {
    const host = hostRef.current
    const canvas = canvasRef.current
    if (!host || !canvas) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" })
    } catch {
      // No WebGL on this device: show the fallback instead of an empty box.
      const frame = requestAnimationFrame(() => setIsFailed(true))
      return () => cancelAnimationFrame(frame)
    }

    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(30, 1, 0.05, 2000)
    const eased = { ...viewRef.current, target: new THREE.Vector3(...viewRef.current.target) }
    const intro = { value: media.matches ? 1 : 0 }
    const size = { width: 1, height: 1 }
    const point = new THREE.Vector3()
    let raf = 0
    let last = 0
    let clock = 0
    let isSeen = false
    let hasEntered = false
    let settle = 0

    const invalidate = () => {
      settle = 40
      if (isSeen && !raf) raf = requestAnimationFrame(tick)
    }
    invalidateRef.current = invalidate
    const model = setup({ scene, camera, renderer, isReducedMotion: media.matches, invalidate })

    const aim = (dt: number) => {
      const now = viewRef.current
      const orbit = orbitRef.current
      const k = media.matches ? 1 : 1 - Math.exp(-EASE * dt)
      orbit.azimuth += (orbit.wantAzimuth - orbit.azimuth) * k
      orbit.elevation += (orbit.wantElevation - orbit.elevation) * k
      const slow = media.matches ? 1 : 1 - Math.exp(-3.2 * dt)
      eased.azimuth += (now.azimuth - eased.azimuth) * slow
      eased.elevation += (now.elevation - eased.elevation) * slow
      eased.distance += (now.distance - eased.distance) * slow
      eased.target.lerp(point.set(...now.target), slow)
      const idle = media.matches ? 0 : Math.sin(clock * 0.32) * optionsRef.current.sway
      const enter = 1 - intro.value
      const azimuth = rad(eased.azimuth + orbit.azimuth + idle - enter * 38)
      const elevation = rad(clamp(eased.elevation + orbit.elevation + enter * 14, -8, 88))
      const room = now.fit ? Math.max(1, now.fit / camera.aspect) ** FIT_POWER : 1
      const distance = eased.distance * room * (1 + enter * 0.55)
      camera.fov = now.fov ?? 30
      camera.position
        .set(Math.sin(azimuth) * Math.cos(elevation), Math.sin(elevation), Math.cos(azimuth) * Math.cos(elevation))
        .multiplyScalar(distance)
        .add(eased.target)
      camera.lookAt(eased.target)
      camera.updateProjectionMatrix()
      camera.updateMatrixWorld()
    }

    const placePins = (dt: number) => {
      const shown: { pin: Pin; x: number; y: number; box: LabelBox }[] = []
      pinsRef.current.forEach((pin) => {
        const at = pin.anchor()
        if (at) point.copy(at).project(camera)
        if (!at || point.z >= 1 || intro.value <= 0.7) return pin.hide()
        const [x, y] = [(point.x * 0.5 + 0.5) * size.width, (0.5 - point.y * 0.5) * size.height]
        shown.push({ pin, x, y, box: pin.measure(x, y, size.width, size.height) })
      })
      const blocks = [...(labelsRef.current?.querySelectorAll<HTMLElement>("[data-scene-fixed]") ?? [])].map((node) => ({
        left: node.offsetLeft, top: node.offsetTop, width: node.offsetWidth, height: node.offsetHeight,
      }))
      const tops = spreadLabels(shown.map((s) => s.box), size.height, blocks)
      const ease = media.matches ? 1 : 1 - Math.exp(-EASE * dt)
      shown.forEach(({ pin, x, y, box }, i) => pin.draw(box, tops[i], x, y, ease))
    }

    function tick(now: number) {
      raf = 0
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016)
      last = now
      clock += dt
      aim(dt)
      model.frame?.(clock, dt, intro.value)
      renderer.render(scene, camera)
      placePins(dt)
      settle -= 1
      if (isSeen && (!media.matches || settle > 0)) raf = requestAnimationFrame(tick)
    }

    const resize = () => {
      size.width = Math.max(1, host.clientWidth)
      size.height = Math.max(1, host.clientHeight)
      renderer.setPixelRatio(Math.min(MAX_PIXEL_RATIO, window.devicePixelRatio || 1))
      renderer.setSize(size.width, size.height, false)
      camera.aspect = size.width / size.height
      invalidate()
    }

    let entrance: ReturnType<typeof animate> | null = null
    const seen = new IntersectionObserver(([entry]) => {
      isSeen = entry.isIntersecting
      last = 0
      if (!isSeen) {
        cancelAnimationFrame(raf)
        raf = 0
        return
      }
      if (!hasEntered && !media.matches) {
        entrance = animate(intro, { value: 1, duration: INTRO_MS, ease: "out(4)" })
      }
      hasEntered = true
      invalidate()
    })
    const watcher = new ResizeObserver(resize)
    resize()
    watcher.observe(host)
    seen.observe(host)

    return () => {
      cancelAnimationFrame(raf)
      entrance?.pause()
      seen.disconnect()
      watcher.disconnect()
      invalidateRef.current = () => {}
      model.dispose?.()
      disposeObject(scene)
      renderer.dispose()
    }
  }, [setup])

  const turnBy = (azimuth: number, elevation: number) => {
    const orbit = orbitRef.current
    const limit = optionsRef.current.turn
    const next = orbit.wantAzimuth + azimuth
    orbit.wantAzimuth = limit >= 180 ? next : clamp(next, -limit, limit)
    orbit.wantElevation = clamp(orbit.wantElevation + elevation, -30, 50)
    invalidateRef.current()
    setIsTouched(true)
  }

  const onPointerDown = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    if (e.button !== 0) return
    dragRef.current = { id: e.pointerId, x: e.clientX, y: e.clientY }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const onPointerMove = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    const drag = dragRef.current
    if (!drag || drag.id !== e.pointerId) return
    turnBy((drag.x - e.clientX) * DRAG_DEGREES_PER_PX, (e.clientY - drag.y) * DRAG_DEGREES_PER_PX * 0.6)
    dragRef.current = { id: e.pointerId, x: e.clientX, y: e.clientY }
  }
  const onPointerEnd = () => {
    dragRef.current = null
  }
  const onKeyDown = (e: KeyboardEvent<HTMLCanvasElement>) => {
    const step: Record<string, [number, number]> = {
      ArrowLeft: [-KEY_STEP, 0],
      ArrowRight: [KEY_STEP, 0],
      ArrowUp: [0, KEY_STEP / 2],
      ArrowDown: [0, -KEY_STEP / 2],
    }
    const move = step[e.key]
    if (!move) return
    e.preventDefault()
    turnBy(...move)
  }

  if (isFailed) {
    return (
      <div role="img" aria-label={label} data-scene-3d="fallback" className={cn("relative overflow-hidden rounded-[20px] bg-[#101214]", className)}>
        {fallback ?? <p className="grid h-full place-items-center p-6 text-center text-[13px] text-white/75">{label}</p>}
      </div>
    )
  }

  return (
    <div
      ref={hostRef}
      data-scene-3d=""
      className={cn(
        "relative isolate overflow-hidden rounded-[20px] bg-[radial-gradient(120%_90%_at_50%_20%,#262a2e,#15181a_52%,#0c0e10)] text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,.08)] @container",
        className
      )}
    >
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={label}
        tabIndex={0}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        onKeyDown={onKeyDown}
        className="absolute inset-0 h-full w-full cursor-grab touch-pan-y outline-none focus-visible:shadow-[inset_0_0_0_2px_#7CC7FF] active:cursor-grabbing"
      />
      <PinContext.Provider value={addPin}>
        <div ref={labelsRef} className="pointer-events-none absolute inset-0">{children}</div>
      </PinContext.Provider>
      {hint && (
        <span
          aria-hidden="true"
          data-hidden={isTouched}
          className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#101214]/70 px-3 py-1.5 text-[11.5px] leading-none text-white/80 transition-opacity duration-500 data-[hidden=true]:opacity-0"
        >
          <Rotate3d className="size-3.5" />
          {hint}
        </span>
      )}
    </div>
  )
}

export type ScenePinProps = {
  at: SceneAnchor
  /** Moves the content away from its point, in CSS pixels, and joins the two with a line. */
  offset?: [x: number, y: number]
  /** Which part of the content sits at the offset point. */
  align?: "left" | "center" | "right"
  color?: string
  children: ReactNode
  className?: string
}

const EDGE_PX = 10

/** Real HTML that follows a point in the scene. Put labels, cards and buttons in it. It stays inside the stage. */
export function ScenePin({ at, offset = [0, 0], align = "center", color = "#F4F5F6", children, className }: ScenePinProps) {
  const addPin = useContext(PinContext)
  const contentRef = useRef<HTMLDivElement | null>(null)
  const lineRef = useRef<SVGGElement | null>(null)
  const atRef = useRef(at)
  const [dx, dy] = offset
  const hasLine = dx !== 0 || dy !== 0

  useEffect(() => {
    atRef.current = at
  }, [at])

  useEffect(() => {
    if (!addPin) throw new Error("ScenePin must be placed inside <Scene3D>")
    let anchor = toAnchor(atRef.current)
    let used = atRef.current
    let flip = 1

    /** Left edge of the content for a sideways offset. Flipped content swaps its aligned side. */
    const leftOf = (x: number, width: number, way: number) => {
      const sideways = x + dx * way
      if (align === "center") return sideways - width / 2
      return (align === "left") === (way === 1) ? sideways : sideways - width
    }

    /** How far the label sits from its wish to make room for others. Null until it is first shown. */
    let shift: number | null = null
    const show = (isVisible: boolean) => {
      const content = contentRef.current
      if (content) {
        content.style.opacity = isVisible ? "1" : "0"
        content.style.visibility = isVisible ? "visible" : "hidden"
      }
      if (lineRef.current) lineRef.current.style.opacity = isVisible ? "1" : "0"
    }

    return addPin({
      anchor: () => {
        if (used !== atRef.current) {
          used = atRef.current
          anchor = toAnchor(used)
        }
        return anchor()
      },
      hide: () => {
        shift = null
        show(false)
      },
      measure: (x, y, stageWidth, stageHeight) => {
        const [width, height] = [contentRef.current?.offsetWidth ?? 0, contentRef.current?.offsetHeight ?? 0]
        // Keep the current side while it fits, so a label never flickers between two sides.
        const kept = (way: number) => clamp(leftOf(x, width, way), EDGE_PX, Math.max(EDGE_PX, stageWidth - width - EDGE_PX))
        const isBeside = (edge: number) => x <= edge - 14 || x >= edge + width + 14
        if (!isBeside(kept(flip)) && isBeside(kept(-flip))) flip = -flip
        const left = kept(flip)
        // No room beside the point: sit above it instead of on top of it.
        const isOver = hasLine && x > left - 14 && x < left + width + 14
        const wanted = isOver && align !== "center" ? y - height - 34 : y + dy - height / 2
        return { left, top: clamp(wanted, EDGE_PX, Math.max(EDGE_PX, stageHeight - height - EDGE_PX)), width, height }
      },
      draw: ({ left, top: wish, width, height }, spreadTop, x, y, ease) => {
        const content = contentRef.current
        if (!content) return
        show(true)
        const goal = spreadTop - wish
        shift = shift === null ? goal : shift + (goal - shift) * ease
        const top = wish + shift
        content.style.transform = `translate3d(${left.toFixed(1)}px, ${top.toFixed(1)}px, 0)`
        const line = lineRef.current
        if (!line) return
        const isStacked = align === "center" || (x > left - 14 && x < left + width + 14)
        const endX = isStacked ? clamp(x, left + 14, left + width - 14) : left + width / 2 < x ? left + width : left
        const endY = isStacked ? (top + height / 2 < y ? top + height : top) : top + height / 2
        const [ex, ey] = [endX - x, endY - y]
        const run = Math.min(Math.abs(ex), Math.abs(ey))
        // 45 degrees away from the point first, then level into the label.
        const d = `M0 0L${(Math.sign(ex) * run).toFixed(1)} ${(Math.sign(ey) * run).toFixed(1)}L${ex.toFixed(1)} ${ey.toFixed(1)}`
        line.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`)
        line.querySelectorAll("path").forEach((path) => path.setAttribute("d", d))
      },
    })
  }, [addPin, dx, dy, align, hasLine])

  return (
    <>
      {hasLine && (
        <svg aria-hidden="true" className="absolute inset-0 h-full w-full overflow-visible">
          <g ref={lineRef} fill="none" style={{ opacity: 0, transition: "opacity .3s" }}>
            <path stroke="#0B0D0F" strokeOpacity={0.4} strokeWidth={3} />
            <path stroke="#fff" strokeOpacity={0.85} strokeWidth={1.1} />
            <circle r={7} fill={color} fillOpacity={0.25} />
            <circle r={3.2} fill="#fff" />
          </g>
        </svg>
      )}
      <div
        ref={contentRef}
        data-scene-pin=""
        className={cn("absolute left-0 top-0 w-max", className)}
        style={{ visibility: "hidden", transition: "opacity .3s" }}
      >
        {children}
      </div>
    </>
  )
}
