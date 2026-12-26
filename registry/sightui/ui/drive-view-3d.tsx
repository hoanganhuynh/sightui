"use client"

import { useCallback, useEffect, useMemo, useRef, type ReactNode } from "react"
import * as THREE from "three"
import { cn } from "@/lib/utils"
import { createRoadUser, type RoadUser, type RoadUserKind } from "@/registry/sightui/lib/road-models"
import { glowLine, SCENE_TONE, type FlatPoint, type GlowLine, type SceneTone } from "@/registry/sightui/lib/scene-kit"
import { AR_GLASS } from "@/registry/sightui/ui/ar-layer"
import { disposeObject, Scene3D, ScenePin, type SceneModel, type SceneStage, type SceneView } from "@/registry/sightui/ui/scene-3d"

export type { RoadUserKind } from "@/registry/sightui/lib/road-models"

export type DriveObject = {
  id: string
  kind: RoadUserKind
  /** Metres from your car: right is positive, then metres ahead. Behind you is negative. */
  at: [right: number, ahead: number]
  /** 0 goes your way, 180 comes towards you, 90 crosses to the right. */
  heading?: number
  tone?: SceneTone
  title?: string
  detail?: string
  isBraking?: boolean
}

export type DriveZone = {
  id: string
  /** Middle of the area, in the same metres as objects. */
  at: [right: number, ahead: number]
  size: [width: number, length: number]
  tone?: SceneTone
}

export type DriveView3DProps = {
  objects?: DriveObject[]
  zones?: DriveZone[]
  /** Number of lanes, and which one you are in, counted from the left starting at 0. */
  lanes?: { count: number; own: number }
  /** Bend of the road: positive turns right, negative left. 0.004 is a gentle motorway curve. */
  bend?: number
  /** Your planned path: metres to the right after `ahead` metres. */
  route?: { right: number; ahead: number; tone?: SceneTone } | null
  /** km/h. Moves the road under the car. */
  speed?: number
  /** Expanding rings that show the cameras are looking all round. */
  isScanning?: boolean
  view?: Partial<SceneView>
  label?: string
  hint?: string
  children?: ReactNode
  className?: string
}

const LANE = 3.5
const BACK = 26
const FAR = 120
const NONE: never[] = []
const TWO_LANES = { count: 2, own: 0 }

type Rig = { road: THREE.Group; live: THREE.Group; users: Map<string, { user: RoadUser; want: THREE.Vector3; turn: number }>; lines: GlowLine[]; dashes: THREE.ShaderMaterial | null; scan: THREE.ShaderMaterial; ego: RoadUser }

/** Sideways shift of the road at a distance ahead. */
const bendAt = (bend: number, ahead: number) => (bend * ahead * Math.abs(ahead)) / 2

function roadGeometry(left: number, right: number, bend: number, y: number): THREE.BufferGeometry {
  const steps = 72
  const position: number[] = []
  const uv: number[] = []
  const index: number[] = []
  for (let i = 0; i <= steps; i++) {
    const ahead = -BACK + ((FAR + BACK) * i) / steps
    const shift = bendAt(bend, ahead)
    position.push(left + shift, y, -ahead, right + shift, y, -ahead)
    uv.push(left, ahead, right, ahead)
    if (i > 0) index.push(i * 2 - 2, i * 2 - 1, i * 2, i * 2 - 1, i * 2 + 1, i * 2)
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(position, 3))
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2))
  geometry.setIndex(index)
  return geometry
}

/** Surface, edge lines and lane dashes in one shader, so the dashes can run without touching geometry. */
function createRoad(lanes: { count: number; own: number }, bend: number): { mesh: THREE.Mesh; material: THREE.ShaderMaterial } {
  const left = -(lanes.own + 0.5) * LANE
  const right = left + lanes.count * LANE
  const material = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: { uRoad: { value: new THREE.Vector3(left, right, LANE) }, uShift: { value: 0 }, uIntro: { value: 1 }, uFar: { value: FAR } },
    vertexShader: "varying vec2 vAt; void main(){ vAt = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
    fragmentShader: /* glsl */ `
      uniform vec3 uRoad; uniform float uShift; uniform float uIntro; uniform float uFar;
      varying vec2 vAt;
      float stripe(float d, float w) { float px = fwidth(vAt.x); return 1.0 - smoothstep(w, w + px * 1.4, d); }
      void main() {
        float x = vAt.x; float z = vAt.y;
        float inside = step(uRoad.x, x) * step(x, uRoad.y);
        vec3 color = vec3(0.017, 0.02, 0.024);
        float own = stripe(abs(x) - uRoad.z * 0.5 + 0.1, 0.0);
        color += vec3(0.05, 0.075, 0.1) * own * inside * smoothstep(70.0, 0.0, abs(z));
        float edge = max(stripe(abs(x - uRoad.x), 0.07), stripe(abs(x - uRoad.y), 0.07));
        float lane = (x - uRoad.x) / uRoad.z;
        float near = abs(fract(lane - 0.5) - 0.5) * uRoad.z;
        float isInner = step(0.5, lane) * step(lane, (uRoad.y - uRoad.x) / uRoad.z - 0.5);
        float dash = smoothstep(0.0, 0.03, fract((z + uShift) / 9.0) - 0.02) * smoothstep(0.42, 0.39, fract((z + uShift) / 9.0));
        float inner = stripe(near, 0.06) * isInner * dash;
        color += vec3(0.85, 0.92, 1.0) * (edge * 0.6 + inner * 0.55);
        float outside = max(uRoad.x - x, x - uRoad.y);
        float verge = smoothstep(9.0, 0.0, outside);
        vec2 grid = vec2(x, z + uShift) / 3.0;
        vec2 l = abs(fract(grid - 0.5) - 0.5) / fwidth(grid);
        color += vec3(0.5, 0.65, 0.8) * (1.0 - min(min(l.x, l.y), 1.0)) * 0.018 * (1.0 - inside);
        float show = smoothstep(uFar, uFar * 0.45, z) * smoothstep(-24.0, -8.0, z) * smoothstep(0.0, 1.0, uIntro * 1.6 - z / uFar);
        gl_FragColor = vec4(color, show * mix(verge * 0.75, 0.96, inside));
        #include <colorspace_fragment>
      }`,
  })
  const mesh = new THREE.Mesh(roadGeometry(left - 10, right + 10, bend, 0), material)
  mesh.frustumCulled = false
  mesh.renderOrder = -5
  return { mesh, material }
}

function createScan(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: { uTime: { value: 0 }, uPower: { value: 1 } },
    vertexShader: "varying vec2 vAt; void main(){ vAt = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
    fragmentShader: /* glsl */ `
      uniform float uTime; uniform float uPower; varying vec2 vAt;
      void main() {
        float d = length(vAt * vec2(1.0, 0.72));
        float a = 0.0;
        for (int i = 0; i < 2; i++) {
          float r = fract(uTime * 0.22 + float(i) * 0.5);
          float at = 2.2 + r * 15.0;
          a += exp(-pow((d - at) / 0.5, 2.0)) * pow(1.0 - r, 1.5) * step(d, at + 0.02 + 1.0) * 0.22;
          a += (1.0 - smoothstep(0.0, fwidth(d) * 1.5, abs(d - at))) * pow(1.0 - r, 1.3) * 0.4;
        }
        a *= smoothstep(1.6, 3.2, d) * uPower;
        gl_FragColor = vec4(vec3(0.35, 0.72, 1.0) * a, a);
        #include <colorspace_fragment>
      }`,
  })
}

function createZone(zone: DriveZone): THREE.Mesh {
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2),
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { uColor: { value: new THREE.Color(SCENE_TONE[zone.tone ?? "warn"]) }, uSize: { value: new THREE.Vector2(...zone.size) } },
      vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      fragmentShader: /* glsl */ `
        uniform vec3 uColor; uniform vec2 uSize; varying vec2 vUv;
        void main() {
          vec2 p = (vUv - 0.5) * uSize;
          vec2 q = abs(p) - uSize * 0.5 + 0.5;
          float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - 0.5;
          float px = fwidth(d);
          float fill = smoothstep(0.0, -px, d);
          float rim = 1.0 - smoothstep(0.0, px * 1.5, abs(d + 0.05) - 0.03);
          float hatch = smoothstep(0.35, 0.5, abs(fract((p.x + p.y) * 0.7) - 0.5) * 2.0 - 0.2);
          float a = fill * (0.14 + hatch * 0.1 + 0.3 * smoothstep(-1.2, 0.0, d)) + rim * 0.9;
          gl_FragColor = vec4(uColor, a);
          #include <colorspace_fragment>
        }`,
    })
  )
  mesh.scale.set(zone.size[0], 1, zone.size[1])
  mesh.position.set(zone.at[0], 0.02, -zone.at[1])
  mesh.renderOrder = -3
  return mesh
}

/** Your car seen from behind, with everything its cameras can see around it. */
export function DriveView3D({
  objects = NONE,
  zones = NONE,
  lanes = TWO_LANES,
  bend = 0,
  route = null,
  speed = 0,
  isScanning = true,
  view,
  label = "3D driving view",
  hint,
  children,
  className,
}: DriveView3DProps) {
  const rigRef = useRef<Rig | null>(null)
  const stageRef = useRef<SceneStage | null>(null)
  const speedRef = useRef(speed)
  const { count, own } = lanes

  useEffect(() => {
    speedRef.current = speed
  }, [speed])

  const setup = useCallback((stage: SceneStage): SceneModel => {
    const road = new THREE.Group()
    const live = new THREE.Group()
    const ego = createRoadUser("car", FAR, "#F2F5F7")
    const scan = createScan()
    const rings = new THREE.Mesh(new THREE.PlaneGeometry(44, 56).rotateX(-Math.PI / 2).translate(0, 0.03, 0), scan)
    rings.renderOrder = -2
    stage.scene.add(road, rings, live, ego.object)
    stageRef.current = stage
    const rig: Rig = { road, live, users: new Map(), lines: [], dashes: null, scan, ego }
    rigRef.current = rig
    let travelled = 0
    return {
      frame: (time, dt, intro) => {
        travelled += stage.isReducedMotion ? 0 : (speedRef.current / 3.6) * dt * 0.6
        scan.uniforms.uTime.value = time
        if (rig.dashes) {
          rig.dashes.uniforms.uShift.value = travelled
          rig.dashes.uniforms.uIntro.value = intro
        }
        rig.lines.forEach((line) => {
          line.material.uniforms.uTime.value = time
          line.material.uniforms.uReveal.value = THREE.MathUtils.smoothstep(intro, 0.4, 1)
        })
        const k = stage.isReducedMotion ? 1 : 1 - Math.exp(-6 * dt)
        rig.users.forEach(({ user, want, turn }) => {
          user.object.position.lerp(want, k)
          user.object.rotation.y += (turn - user.object.rotation.y) * k
          user.object.scale.setScalar(Math.max(0.001, THREE.MathUtils.smoothstep(intro, 0.35, 0.85)))
        })
      },
      dispose: () => {
        rigRef.current = null
      },
    }
  }, [])

  useEffect(() => {
    const rig = rigRef.current
    if (!rig) return
    const { mesh, material } = createRoad({ count, own }, bend)
    rig.road.add(mesh)
    rig.dashes = material
    stageRef.current?.invalidate()
    return () => {
      rig.road.remove(mesh)
      disposeObject(mesh)
    }
  }, [count, own, bend])

  useEffect(() => {
    const rig = rigRef.current
    if (!rig) return
    const patches = zones.map(createZone)
    const points = route
      ? Array.from({ length: 33 }, (_, i): FlatPoint => {
          const ahead = 2.6 + ((route.ahead - 2.6) * i) / 32
          return [route.right * THREE.MathUtils.smoothstep(ahead, 2.6, route.ahead) + bendAt(bend, ahead), -ahead]
        })
      : null
    const color = SCENE_TONE[route?.tone ?? "info"]
    const lines = points
      ? [
          glowLine([points], { color, width: 2.3, core: 0.94, power: 0.2, y: 0.024 }),
          ...[-1.06, 1.06].map((side) => glowLine([points.map(([x, z]): FlatPoint => [x + side, z])], { color, width: 0.4, core: 0.2, flow: 0.55, y: 0.03 })),
        ]
      : []
    rig.lines = lines
    ;[...patches, ...lines].forEach((item) => rig.live.add(item))
    rig.scan.uniforms.uPower.value = isScanning ? 1 : 0
    stageRef.current?.invalidate()
    return () => {
      rig.lines = []
      ;[...patches, ...lines].forEach((item) => {
        rig.live.remove(item)
        disposeObject(item)
      })
    }
  }, [zones, route, bend, isScanning])

  // Objects keep their figure between updates and glide to the newest position, like tracked things should.
  useEffect(() => {
    const rig = rigRef.current
    if (!rig) return
    const seen = new Set(objects.map((o) => `${o.id}:${o.kind}`))
    rig.users.forEach(({ user }, key) => {
      if (seen.has(key)) return
      rig.live.remove(user.object)
      disposeObject(user.object)
      rig.users.delete(key)
    })
    objects.forEach((o) => {
      const key = `${o.id}:${o.kind}`
      const want = new THREE.Vector3(o.at[0] + bendAt(bend, o.at[1]), 0, -o.at[1])
      const turn = -THREE.MathUtils.degToRad(o.heading ?? 0)
      const known = rig.users.get(key)
      const user = known?.user ?? createRoadUser(o.kind, FAR)
      if (!known) {
        user.object.position.copy(want)
        user.object.rotation.y = turn
        rig.live.add(user.object)
      }
      user.setTone(o.tone && o.tone !== "neutral" ? SCENE_TONE[o.tone] : null)
      user.setBrake(o.isBraking ?? false)
      rig.users.set(key, { user, want, turn })
    })
    stageRef.current?.invalidate()
  }, [objects, bend])

  useEffect(
    () => () => {
      rigRef.current?.users.clear()
    },
    []
  )

  const camera = useMemo<SceneView>(() => ({ target: [0, 0.8, -6], distance: 21, azimuth: 0, elevation: 19, fov: 33, ...view }), [view])
  const topOf = (o: DriveObject) => () => {
    const known = rigRef.current?.users.get(`${o.id}:${o.kind}`)
    if (!known) return null
    return known.user.object.position.clone().setY(known.user.height + 0.15)
  }
  const spoken = objects.flatMap((o) => (o.title ? [[o.title, o.detail].filter(Boolean).join(" ")] : []))

  return (
    <Scene3D
      label={spoken.length > 0 ? `${label}: ${spoken.join(", ")}` : label}
      view={camera}
      setup={setup}
      turn={70}
      sway={3}
      hint={hint}
      className={cn("aspect-video w-full", className)}
    >
      {objects
        .filter((o) => o.title)
        .map((o) => (
          <ScenePin key={o.id} at={topOf(o)} offset={[0, -34]} color={SCENE_TONE[o.tone ?? "neutral"]}>
            <span className={cn("flex items-center gap-2 rounded-[12px] px-3 py-2 leading-tight", AR_GLASS)}>
              <span aria-hidden="true" className="size-2 rounded-[2.5px]" style={{ backgroundColor: SCENE_TONE[o.tone ?? "neutral"] }} />
              <span className="flex flex-col @md:flex-row @md:items-center @md:gap-2">
                <span className="text-[12.5px] font-semibold">{o.title}</span>
                {o.detail && <span className="text-[12px] text-white/75 tabular-nums">{o.detail}</span>}
              </span>
            </span>
          </ScenePin>
        ))}
      {children}
    </Scene3D>
  )
}
