"use client"

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import * as THREE from "three"
import { cn } from "@/lib/utils"
import { disposeObject, Scene3D, ScenePin, type SceneModel, type SceneStage, type SceneView } from "@/registry/sightui/ui/scene-3d"
import { AR_GLASS } from "@/registry/sightui/ui/ar-layer"
import { glowLine, lightColumn, SCENE_TONE, type FlatPoint, type GlowLine, type Lit, type SceneTone } from "@/registry/sightui/lib/scene-kit"
import { createRoadUser, type RoadUserKind } from "@/registry/sightui/lib/road-models"
import { cityPlan, createBlocks, createGround, createThings, createTraffic, MAX_SECTORS, sectorUniforms, type SitePlan, type SiteUniforms } from "@/registry/sightui/lib/site-blocks"

export type { SiteBlock, SiteMark, SitePlan, SiteThing } from "@/registry/sightui/lib/site-blocks"

export type SiteCamera = {
  id: string
  at: [x: number, z: number]
  /** Mounting height in metres. */
  height?: number
  /** Which way it looks, in degrees: 0 is away from the viewer, 90 is to the right. */
  heading: number
  /** Field of view in degrees. */
  spread?: number
  /** How far it sees, in metres. */
  range?: number
  status?: "ok" | "warn" | "offline"
}

export type SiteIncident = {
  id: string
  at: [x: number, z: number]
  /** 0 to 1. More serious means a taller column. */
  severity: number
  title?: string
  detail?: string
  tone?: SceneTone
}

export type SiteMover = {
  id: string
  /** Newest position last. */
  path: [x: number, z: number][]
  /** Shows the thing itself at the end of the trail. A bright dot without it. */
  kind?: RoadUserKind
  label?: string
  tone?: SceneTone
}

export type SiteMap3DProps = {
  plan?: SitePlan
  cameras?: SiteCamera[]
  incidents?: SiteIncident[]
  movers?: SiteMover[]
  selectedId?: string | null
  onSelect?: (id: string) => void
  view?: Partial<SceneView>
  label?: string
  hint?: string
  children?: ReactNode
  className?: string
}

const CAMERA_COLOR = { ok: "#34D6E8", warn: "#FFB84D", offline: "#F0489B" }
const NONE: never[] = []
const COLUMN_SHARE = 0.42

type Rig = { uniforms: SiteUniforms; live: THREE.Group; lit: Lit[]; lines: GlowLine[]; reach: number }

/** See-through wedge from the lens down to the ground. */
function createCone(camera: SiteCamera, color: THREE.Color): THREE.Mesh {
  const { height = 8, spread = 60, range = 30 } = camera
  const steps = 28
  const position: number[] = [0, height, 0]
  const fade: number[] = [1]
  const index: number[] = []
  for (let i = 0; i <= steps; i++) {
    const a = THREE.MathUtils.degToRad(camera.heading - spread / 2 + (spread * i) / steps)
    position.push(Math.sin(a) * range, 0.05, -Math.cos(a) * range)
    fade.push(0)
    if (i > 0) index.push(0, i, i + 1)
  }
  // Side walls down to the foot of the mast.
  const foot = position.length / 3
  position.push(0, 0.05, 0)
  fade.push(0.35)
  index.push(0, foot, 1, 0, steps + 1, foot)
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(position, 3))
  geometry.setAttribute("fade", new THREE.Float32BufferAttribute(fade, 1))
  geometry.setIndex(index)
  const mesh = new THREE.Mesh(
    geometry,
    new THREE.ShaderMaterial({
      uniforms: { uColor: { value: color } },
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      vertexShader: "attribute float fade; varying float vFade; void main(){ vFade = fade; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      fragmentShader: "uniform vec3 uColor; varying float vFade; void main(){ float a = 0.05 + pow(vFade, 2.4) * 0.5; gl_FragColor = vec4(uColor * a, a); \n#include <colorspace_fragment>\n }",
    })
  )
  mesh.position.set(camera.at[0], 0, camera.at[1])
  return mesh
}

function createMast(camera: SiteCamera, color: THREE.Color, size: number): THREE.Group {
  const { height = 8 } = camera
  const group = new THREE.Group()
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(size * 0.05, size * 0.05, height, 8).translate(0, height / 2, 0), new THREE.MeshBasicMaterial({ color: "#C9D2DA" }))
  const lens = new THREE.Mesh(new THREE.SphereGeometry(size * 0.2, 20, 14).translate(0, height, 0), new THREE.MeshBasicMaterial({ color: color.clone().lerp(new THREE.Color("#fff"), 0.55) }))
  group.add(pole, lens)
  group.position.set(camera.at[0], 0, camera.at[1])
  return group
}

/** The whole site as a model: what each camera covers, where things happen and how serious they are. */
export function SiteMap3D({
  plan,
  cameras = NONE,
  incidents = NONE,
  movers = NONE,
  selectedId = null,
  onSelect,
  view,
  label = "3D site map",
  hint,
  children,
  className,
}: SiteMap3DProps) {
  const [fallbackPlan] = useState(() => cityPlan())
  const site = plan ?? fallbackPlan
  const rigRef = useRef<Rig | null>(null)
  const stageRef = useRef<SceneStage | null>(null)
  const reach = Math.max(...site.half)

  const setup = useCallback(
    (stage: SceneStage): SceneModel => {
      const uniforms: SiteUniforms = { ...sectorUniforms(), uTime: { value: 0 }, uIntro: { value: 1 } }
      const size = Math.max(...site.half)
      const live = new THREE.Group()
      const things = createThings(site.things ?? [])
      stage.scene.add(createGround(site, uniforms, size / 22), createBlocks(site, uniforms), live, ...things)
      if (site.roads) stage.scene.add(createTraffic(site.roads, uniforms))
      stageRef.current = stage
      rigRef.current = { uniforms, live, lit: [], lines: [], reach: size }
      return {
        frame: (time, _dt, intro) => {
          uniforms.uTime.value = time
          uniforms.uIntro.value = intro
          live.visible = intro > 0.5
          const grown = Math.max(0.001, THREE.MathUtils.smoothstep(intro, 0.35, 0.8))
          things.forEach((thing) => thing.scale.setScalar(grown))
          rigRef.current?.lit.forEach((item) => item.frame(time, intro))
          rigRef.current?.lines.forEach((line) => {
            line.material.uniforms.uTime.value = time
            line.material.uniforms.uReveal.value = THREE.MathUtils.smoothstep(intro, 0.55, 1)
          })
        },
        dispose: () => {
          rigRef.current = null
        },
      }
    },
    [site]
  )

  useEffect(() => {
    const rig = rigRef.current
    if (!rig) return
    const { uniforms, live } = rig
    const shown = cameras.slice(0, MAX_SECTORS)
    uniforms.uSectorCount.value = shown.length
    shown.forEach((camera, i) => {
      const a = THREE.MathUtils.degToRad(camera.heading)
      uniforms.uSectorAt.value[i].set(camera.at[0], camera.at[1], 0, camera.range ?? 30)
      uniforms.uSectorAim.value[i].set(Math.sin(a), -Math.cos(a), THREE.MathUtils.degToRad((camera.spread ?? 60) / 2), 0)
      uniforms.uSectorColor.value[i].set(CAMERA_COLOR[camera.status ?? "ok"])
    })
    const masts = shown.flatMap((camera) => {
      const color = new THREE.Color(CAMERA_COLOR[camera.status ?? "ok"])
      return [createCone(camera, color), createMast(camera, color, rig.reach / 26)]
    })
    const columns = incidents.map((incident) => {
      const tall = rig.reach * COLUMN_SHARE * (0.35 + incident.severity * 0.65)
      const lit = lightColumn(SCENE_TONE[incident.tone ?? "critical"], tall, rig.reach * 0.075)
      lit.object.position.set(incident.at[0], 0, incident.at[1])
      return lit
    })
    const trails = movers
      .filter((m) => m.path.length > 1)
      .map((m) => glowLine([m.path as FlatPoint[]], { color: SCENE_TONE[m.tone ?? "info"], width: rig.reach * 0.034, core: 0.2, flow: 0.45, y: 0.3 }))
    const heads = movers.map((m) => {
      const last = m.path[m.path.length - 1]
      const before = m.path[m.path.length - 2] ?? last
      if (m.kind) {
        const { object } = createRoadUser(m.kind, 1e6, "#F2F5F7")
        object.position.set(last[0], 0, last[1])
        object.rotation.y = -Math.atan2(last[0] - before[0], before[1] - last[1])
        return object
      }
      const head = new THREE.Mesh(new THREE.SphereGeometry(rig.reach * 0.014, 20, 14), new THREE.MeshBasicMaterial({ color: "#fff" }))
      head.position.set(last[0], rig.reach * 0.014, last[1])
      return head
    })
    ;[...masts, ...columns.map((c) => c.object), ...trails, ...heads].forEach((item) => live.add(item))
    rig.lit = columns
    rig.lines = trails
    stageRef.current?.invalidate()
    return () => {
      rig.lit = []
      rig.lines = []
      disposeObject(live)
      live.clear()
    }
  }, [cameras, incidents, movers, setup])

  const camera = useMemo<SceneView>(
    () => ({ target: [0, reach * 0.06, 0], distance: reach * 2.5, azimuth: 34, elevation: 36, fov: 30, fit: 1.6, ...view }),
    [reach, view]
  )
  const spoken = [
    `${cameras.length} cameras`,
    ...incidents.flatMap((i) => (i.title ? [[i.title, i.detail].filter(Boolean).join(" ")] : [])),
  ]

  return (
    <Scene3D label={`${label}: ${spoken.join(", ")}`} view={camera} setup={setup} hint={hint} className={cn("aspect-video w-full", className)}>
      {incidents
        .filter((i) => i.title)
        .map((i) => {
          const tone = SCENE_TONE[i.tone ?? "critical"]
          const body = (
            <>
              <span aria-hidden="true" className="h-8 w-[3px] rounded-full" style={{ backgroundColor: tone, boxShadow: `0 0 10px ${tone}` }} />
              <span className="flex flex-col gap-0.5 text-left leading-tight">
                <span className="text-[12.5px] font-semibold">{i.title}</span>
                {i.detail && <span className="text-[11.5px] text-white/75 tabular-nums">{i.detail}</span>}
              </span>
            </>
          )
          const look = cn("flex items-center gap-2.5 rounded-[13px] py-2 pl-2.5 pr-3.5", AR_GLASS)
          return (
            <ScenePin key={i.id} at={[i.at[0], reach * COLUMN_SHARE * (0.35 + i.severity * 0.65) * 0.72, i.at[1]]} offset={[46, -30]} align="left" color={tone}>
              {onSelect ? (
                <button
                  type="button"
                  aria-pressed={i.id === selectedId}
                  onClick={() => onSelect(i.id)}
                  className={cn(look, "pointer-events-auto cursor-pointer outline-none transition-transform hover:-translate-y-0.5 focus-visible:shadow-[0_0_0_2px_#7CC7FF] aria-pressed:shadow-[inset_0_0_0_1px_rgba(255,255,255,.7)]")}
                >
                  {body}
                </button>
              ) : (
                <span className={look}>{body}</span>
              )}
            </ScenePin>
          )
        })}
      {movers
        .filter((m) => m.label)
        .map((m) => (
          <ScenePin key={m.id} at={[m.path[m.path.length - 1][0], reach * 0.03, m.path[m.path.length - 1][1]]} offset={[0, -26]} color={SCENE_TONE[m.tone ?? "info"]}>
            <span className="rounded-[8px] bg-white/95 px-2 py-1 text-[11.5px] font-semibold leading-none text-[#15181A] tabular-nums">{m.label}</span>
          </ScenePin>
        ))}
      {children}
    </Scene3D>
  )
}
