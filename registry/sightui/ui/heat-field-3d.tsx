"use client"

import { useCallback, useEffect, useMemo, useRef, type ReactNode } from "react"
import { animate } from "animejs"
import * as THREE from "three"
import { cn } from "@/lib/utils"
import { createHeatSurface, SURFACES, type HeatSpot, type HeatSurface, type HeatSurfaceKind } from "@/registry/sightui/lib/heat-surface"
import { glowLine, SCENE_TONE, type SceneTone } from "@/registry/sightui/lib/scene-kit"
import { AR_GLASS } from "@/registry/sightui/ui/ar-layer"
import { Scene3D, ScenePin, type SceneModel, type SceneStage, type SceneView } from "@/registry/sightui/ui/scene-3d"

export type { HeatSpot, HeatSurfaceKind } from "@/registry/sightui/lib/heat-surface"

export type HeatPin = {
  id: string
  at: [x: number, y: number]
  title?: string
  detail?: string
  tone?: SceneTone
}

export type HeatField3DProps = {
  spots: HeatSpot[]
  surface?: HeatSurfaceKind
  /** Width divided by depth. Only for the plain "floor" surface. */
  aspect?: number
  pins?: HeatPin[]
  palette?: "ice" | "fire" | [low: string, middle: string, high: string]
  legend?: [low: string, high: string]
  label?: string
  hint?: string
  view?: Partial<SceneView>
  children?: ReactNode
  className?: string
}

const PALETTES = {
  ice: ["#1236D8", "#3FA9FF", "#F4FCFF"],
  fire: ["#5B21D9", "#FF6A3D", "#FFF0B8"],
} as const

const MORPH_MS = 1100
const PIN_LIFT = 0.62

type Rig = { surface: HeatSurface; pins: THREE.Group; accent: (color: string) => void; width: number; depth: number }

function createGround(width: number, depth: number): THREE.Mesh {
  return new THREE.Mesh(
    new THREE.PlaneGeometry(width * 3.2, depth * 3.6).rotateX(-Math.PI / 2),
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { uSize: { value: new THREE.Vector2(width / 2, depth / 2) }, uGlow: { value: new THREE.Color("#3FA9FF") } },
      vertexShader: "varying vec2 vAt; void main(){ vAt = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      fragmentShader: /* glsl */ `
        uniform vec2 uSize; uniform vec3 uGlow;
        varying vec2 vAt;
        void main() {
          vec2 q = abs(vAt) - uSize;
          float outside = length(max(q, 0.0));
          float inside = step(max(q.x, q.y), 0.0);
          vec2 cell = abs(fract(vAt * 2.0 - 0.5) - 0.5) / fwidth(vAt * 2.0);
          float grid = (1.0 - min(min(cell.x, cell.y), 1.0)) * inside * 0.07;
          float spill = exp(-outside * 1.5) * (1.0 - inside) * 0.2;
          gl_FragColor = vec4(mix(vec3(0.02, 0.025, 0.035), uGlow, spill + grid * 2.0), max(inside * 0.62, spill) + grid);
          #include <colorspace_fragment>
        }`,
    })
  )
}

/** A stem with a light on top, standing on the heat at that spot. */
function createPin(color: string): THREE.Group {
  const group = new THREE.Group()
  const tint = new THREE.Color(color)
  const flat = { color: tint, transparent: true, depthWrite: false }
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, PIN_LIFT, 6).translate(0, PIN_LIFT / 2, 0), new THREE.MeshBasicMaterial({ ...flat, opacity: 0.85 }))
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.055, 20, 14).translate(0, PIN_LIFT, 0), new THREE.MeshBasicMaterial({ color: tint.clone().lerp(new THREE.Color("#fff"), 0.7) }))
  const halo = new THREE.Sprite(
    new THREE.SpriteMaterial({ ...flat, map: haloTexture(), blending: THREE.AdditiveBlending, opacity: 0.9 })
  )
  halo.position.y = PIN_LIFT
  halo.scale.setScalar(0.62)
  const foot = new THREE.Mesh(new THREE.RingGeometry(0.07, 0.085, 32).rotateX(-Math.PI / 2).translate(0, 0.02, 0), new THREE.MeshBasicMaterial({ ...flat, opacity: 0.9, side: THREE.DoubleSide }))
  group.add(stem, head, halo, foot)
  return group
}

function haloTexture(): THREE.Texture {
  const size = 64
  const data = new Uint8Array(size * size * 4)
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const d = Math.hypot(x - size / 2 + 0.5, y - size / 2 + 0.5) / (size / 2)
      data.set([255, 255, 255, Math.round(255 * Math.pow(Math.max(0, 1 - d), 2.6))], (y * size + x) * 4)
    }
  }
  const texture = new THREE.DataTexture(data, size, size)
  texture.needsUpdate = true
  return texture
}

/** Where things happen most, raised into hills on a court, a pitch or a floor plan. */
export function HeatField3D({
  spots,
  surface = "football",
  aspect = 1.6,
  pins = [],
  palette = "ice",
  legend,
  label = "3D heat map",
  hint,
  view,
  children,
  className,
}: HeatField3DProps) {
  const rigRef = useRef<Rig | null>(null)
  const stageRef = useRef<SceneStage | null>(null)
  const [low, middle, high] = typeof palette === "string" ? PALETTES[palette] : palette

  const setup = useCallback(
    (stage: SceneStage): SceneModel => {
      const plan = SURFACES[surface](aspect)
      const heat = createHeatSurface(plan.width, plan.depth)
      const ground = createGround(plan.width, plan.depth)
      const border = glowLine([plan.border], { width: 0.42, core: 0.12, power: 1.15, isClosed: true, y: 0.02 })
      const marks = glowLine(plan.lines.length > 0 ? plan.lines : [[[0, 0], [0, 0.001]]], { width: 0.1, core: 0.34, power: 0.62, y: 0.016 })
      const pinGroup = new THREE.Group()
      heat.mesh.renderOrder = 2
      pinGroup.renderOrder = 3
      stage.scene.add(ground, border, marks, heat.mesh, pinGroup)
      stageRef.current = stage
      rigRef.current = {
        surface: heat,
        pins: pinGroup,
        width: plan.width,
        depth: plan.depth,
        accent: (color) => {
          border.material.uniforms.uColor.value.set(color)
          marks.material.uniforms.uColor.value.set(color).lerp(new THREE.Color("#fff"), 0.35)
          ;(ground.material as THREE.ShaderMaterial).uniforms.uGlow.value.set(color)
        },
      }
      return {
        frame: (time, _dt, intro) => {
          heat.uniforms.uTime.value = time
          heat.uniforms.uIntro.value = THREE.MathUtils.smoothstep(intro, 0.25, 1)
          border.material.uniforms.uReveal.value = Math.min(1, intro * 1.35)
          marks.material.uniforms.uReveal.value = Math.min(1, intro * 1.2)
          pinGroup.visible = intro > 0.6
        },
        dispose: () => {
          rigRef.current = null
        },
      }
    },
    [surface, aspect]
  )

  useEffect(() => {
    const rig = rigRef.current
    const stage = stageRef.current
    if (!rig || !stage) return
    rig.surface.setSpots(spots)
    if (stage.isReducedMotion) {
      rig.surface.uniforms.uMix.value = 1
      stage.invalidate()
      return
    }
    const morph = animate(rig.surface.uniforms.uMix, { value: 1, duration: MORPH_MS, ease: "inOut(3)" })
    return () => {
      morph.pause()
    }
  }, [spots, setup])

  useEffect(() => {
    rigRef.current?.surface.setPalette(low, middle, high)
    rigRef.current?.accent(middle)
    stageRef.current?.invalidate()
  }, [low, middle, high, setup])

  useEffect(() => {
    const rig = rigRef.current
    if (!rig) return
    rig.pins.clear()
    pins.forEach((pin) => {
      const object = createPin(pin.tone ? SCENE_TONE[pin.tone] : middle)
      object.position.set((pin.at[0] - 0.5) * rig.width, rig.surface.heightAt(...pin.at), (pin.at[1] - 0.5) * rig.depth)
      rig.pins.add(object)
    })
    stageRef.current?.invalidate()
  }, [pins, spots, middle, setup])

  const camera = useMemo<SceneView>(
    () => ({ target: [0, 0.3, 0.15], distance: 12.6, azimuth: -16, elevation: 35, fov: 34, fit: 1.8, ...view }),
    [view]
  )
  const topOf = (pin: HeatPin) => () => {
    const rig = rigRef.current
    if (!rig) return null
    return new THREE.Vector3((pin.at[0] - 0.5) * rig.width, rig.surface.heightAt(...pin.at) + PIN_LIFT, (pin.at[1] - 0.5) * rig.depth)
  }
  const spoken = pins.flatMap((p) => (p.title ? [[p.title, p.detail].filter(Boolean).join(" ")] : []))

  return (
    <Scene3D
      label={spoken.length > 0 ? `${label}: ${spoken.join(", ")}` : label}
      view={camera}
      setup={setup}
      hint={hint}
      className={cn("aspect-video w-full", className)}
    >
      {pins
        .filter((p) => p.title)
        .map((p) => (
          <ScenePin key={p.id} at={topOf(p)} offset={[0, -30]} color={p.tone ? SCENE_TONE[p.tone] : middle}>
            <span className={cn("flex flex-col gap-0.5 rounded-[12px] px-3 py-2 leading-tight", AR_GLASS)}>
              <span className="text-[12.5px] font-semibold tabular-nums">{p.title}</span>
              {p.detail && <span className="text-[11.5px] text-white/75 tabular-nums">{p.detail}</span>}
            </span>
          </ScenePin>
        ))}
      {legend && (
        <span data-scene-fixed="" className={cn("absolute right-3.5 top-3.5 flex items-center gap-2 rounded-full px-3 py-1.5 text-[11.5px] font-medium leading-none", AR_GLASS)}>
          <span>{legend[0]}</span>
          <span aria-hidden="true" className="h-1.5 w-20 rounded-full" style={{ backgroundImage: `linear-gradient(90deg, ${low}, ${middle}, ${high})` }} />
          <span>{legend[1]}</span>
        </span>
      )}
      {children}
    </Scene3D>
  )
}
