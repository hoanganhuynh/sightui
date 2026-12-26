"use client"

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import * as THREE from "three"
import { cn } from "@/lib/utils"
import { createBodyModel, loadBodyMesh, type BodyModel, type SideLoad } from "@/registry/sightui/lib/body-model"
import { MUSCLE_NAMES, type MuscleId } from "@/registry/sightui/lib/body-muscles"
import { BODY_POSES, poseHeight, type BodyPose, type BodyPoseName } from "@/registry/sightui/lib/body-pose"
import { AR_CHIP, AR_GLASS } from "@/registry/sightui/ui/ar-layer"
import { Scene3D, ScenePin, type SceneModel, type SceneStage, type SceneView } from "@/registry/sightui/ui/scene-3d"

export type MuscleLoad = {
  muscle: MuscleId
  /** 0 is resting, 1 is working as hard as it can. */
  load: number
  /** Leave out to light both sides. */
  side?: "left" | "right"
  /** Shows a card next to this muscle. */
  isPinned?: boolean
}

export type BodyJointName =
  | "hipLeft" | "hipRight" | "kneeLeft" | "kneeRight" | "ankleLeft" | "ankleRight"
  | "shoulderLeft" | "shoulderRight" | "elbowLeft" | "elbowRight" | "back"

export type BodyJointNote = {
  joint: BodyJointName
  text: string
  tone?: "ok" | "warn" | "critical"
}

export type BodyMap3DProps = {
  loads?: MuscleLoad[]
  pose?: BodyPoseName | BodyPose
  joints?: BodyJointNote[]
  facing?: "front" | "back" | "left" | "right" | "three-quarter"
  /** Closer view of one part. */
  focus?: "full" | "upper" | "lower"
  accent?: [low: string, high: string]
  names?: Partial<Record<MuscleId, string>>
  label?: string
  hint?: string
  /** Address of body-mesh.json. The installer puts it in public/sightui. */
  meshUrl?: string
  children?: ReactNode
  className?: string
}

const BONE_OF: Record<BodyJointName, string> = {
  hipLeft: "thighL", hipRight: "thighR", kneeLeft: "shinL", kneeRight: "shinR", ankleLeft: "footL", ankleRight: "footR",
  shoulderLeft: "armL", shoulderRight: "armR", elbowLeft: "forearmL", elbowRight: "forearmR", back: "chest",
}
const AZIMUTH = { front: 0, back: 180, left: 90, right: -90, "three-quarter": 32 }
const FRAME: Record<"upper" | "lower", { target: [number, number, number]; distance: number }> = {
  upper: { target: [0, 1.28, 0], distance: 2.5 },
  lower: { target: [0, 0.56, 0], distance: 2.6 },
}
/** Fits the whole pose, low or tall, with room for the floor dial. */
const fullFrame = (height: number) => ({
  target: [0, height * 0.46, 0] as [number, number, number],
  distance: Math.min(6, Math.max(3.9, height * 2.62)),
})
const NOTE_COLOR = { ok: "#7BEDB0", warn: "#FFB84D", critical: "#FF7A6B" }
const BARS = 26

/** Thin floor dial under the feet: rings, ticks and a soft pool of light. */
function createFloor(): THREE.Group {
  const floor = new THREE.Group()
  const ring = (radius: number, opacity: number) => {
    const points = Array.from({ length: 97 }, (_, i) => {
      const a = (i / 96) * Math.PI * 2
      return new THREE.Vector3(Math.cos(a) * radius, 0, Math.sin(a) * radius)
    })
    return new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(points),
      new THREE.LineBasicMaterial({ color: "#ffffff", transparent: true, opacity, depthWrite: false })
    )
  }
  const ticks = Array.from({ length: 72 }, (_, i) => {
    const a = (i / 72) * Math.PI * 2
    const inner = i % 6 === 0 ? 0.66 : 0.695
    return [new THREE.Vector3(Math.cos(a) * inner, 0, Math.sin(a) * inner), new THREE.Vector3(Math.cos(a) * 0.72, 0, Math.sin(a) * 0.72)]
  }).flat()
  const pool = new THREE.Mesh(
    new THREE.CircleGeometry(1.15, 64).rotateX(-Math.PI / 2),
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      vertexShader: "varying vec2 vUv; void main(){ vUv = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      fragmentShader: "varying vec2 vUv; void main(){ float d = length(vUv); gl_FragColor = vec4(vec3(0.72, 0.82, 0.92), pow(1.0 - smoothstep(0.0, 1.0, d), 2.0) * 0.16); }",
    })
  )
  floor.add(
    pool,
    ring(0.72, 0.34),
    ring(0.5, 0.14),
    new THREE.LineSegments(
      new THREE.BufferGeometry().setFromPoints(ticks),
      new THREE.LineBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.42, depthWrite: false })
    )
  )
  return floor
}

function LoadCard({ name, load, color }: { name: string; load: number; color: string }) {
  const lit = Math.round(load * BARS)
  return (
    <span className={cn("flex w-max min-w-[112px] flex-col gap-2 rounded-[14px] px-3 py-2.5 @md:min-w-[156px] @md:rounded-[16px] @md:px-3.5 @md:py-3", AR_GLASS)}>
      <span className="flex items-baseline justify-between gap-2 text-[13px] font-semibold leading-none">
        <span>{name}</span>
        <span className="tabular-nums" style={{ color }}>{`${Math.round(load * 100)}%`}</span>
      </span>
      <span aria-hidden="true" className="hidden h-5 items-center gap-[2.5px] @md:flex">
        {Array.from({ length: BARS }, (_, i) => (
          <span
            key={i}
            className="min-w-0 flex-1 rounded-full"
            style={{ height: `${48 + 46 * Math.sin(i * 0.52)}%`, backgroundColor: i < lit ? color : "rgba(255,255,255,.22)" }}
          />
        ))}
      </span>
    </span>
  )
}

/** A person as a turning 3D body: working muscles light up, and the pose follows whoever the camera sees. */
export function BodyMap3D({
  loads = [],
  pose = "stand",
  joints = [],
  facing = "three-quarter",
  focus = "full",
  accent = ["#FFB36B", "#FF4A1C"],
  names,
  label = "3D body",
  hint,
  meshUrl = "/sightui/body-mesh.json",
  children,
  className,
}: BodyMap3DProps) {
  const modelRef = useRef<BodyModel | null>(null)
  const stageRef = useRef<SceneStage | null>(null)
  const [isReady, setIsReady] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [low, high] = accent
  const angles = typeof pose === "string" ? BODY_POSES[pose] : pose
  const anglesRef = useRef(angles)

  const setup = useCallback(
    (stage: SceneStage): SceneModel => {
      let isGone = false
      stageRef.current = stage
      const floor = createFloor()
      stage.scene.add(floor)
      loadBodyMesh(meshUrl).then(
        (mesh) => {
          if (isGone) return
          const model = createBodyModel(mesh)
          model.setPose(anglesRef.current, true)
          stage.scene.add(model.group)
          modelRef.current = model
          setIsReady(true)
          stage.invalidate()
        },
        (cause: unknown) => {
          if (!isGone) setError(cause instanceof Error ? cause.message : "The 3D body could not be loaded")
        }
      )
      return {
        frame: (time, dt, intro) => {
          floor.rotation.y = time * 0.05
          modelRef.current?.frame(time, stage.isReducedMotion ? 1 : dt, intro)
        },
        dispose: () => {
          isGone = true
          modelRef.current?.dispose()
          modelRef.current = null
        },
      }
    },
    [meshUrl]
  )

  useEffect(() => {
    anglesRef.current = angles
    modelRef.current?.setPose(angles)
    stageRef.current?.invalidate()
  }, [angles])

  useEffect(() => {
    const byMuscle: Partial<Record<MuscleId, SideLoad>> = {}
    loads.forEach(({ muscle, load, side }) => {
      const now = byMuscle[muscle] ?? { left: 0, right: 0 }
      byMuscle[muscle] = { left: side === "right" ? now.left : load, right: side === "left" ? now.right : load }
    })
    modelRef.current?.setLoads(byMuscle)
    modelRef.current?.setAccent(low, high)
    stageRef.current?.invalidate()
  }, [loads, low, high, isReady])

  const height = poseHeight(angles)
  const view = useMemo<SceneView>(() => ({ ...(focus === "full" ? fullFrame(height) : FRAME[focus]), azimuth: AZIMUTH[facing], elevation: 5, fov: 28 }), [focus, facing, height])
  const nameOf = (muscle: MuscleId) => names?.[muscle] ?? MUSCLE_NAMES[muscle]
  const spoken = [
    ...loads.map((l) => `${nameOf(l.muscle)} ${Math.round(l.load * 100)}%`),
    ...joints.map((j) => j.text),
  ]

  return (
    <Scene3D
      label={spoken.length > 0 ? `${label}: ${spoken.join(", ")}` : label}
      view={view}
      setup={setup}
      hint={hint}
      className={cn("aspect-[4/5] w-full", className)}
    >
      {isReady &&
        loads
          .filter((l) => l.isPinned)
          .map((l, i) => {
            const isLeft = i % 2 === 1
            return (
              <ScenePin
                key={`${l.muscle}-${l.side ?? "both"}`}
                at={() => modelRef.current?.muscleAt(l.muscle, l.side ?? (isLeft ? "right" : "left")) ?? null}
                offset={[isLeft ? -72 : 72, -34]}
                align={isLeft ? "right" : "left"}
                color={high}
              >
                <LoadCard name={nameOf(l.muscle)} load={l.load} color={low} />
              </ScenePin>
            )
          })}
      {isReady &&
        joints.map((j, i) => (
          <ScenePin
            key={j.joint}
            at={() => modelRef.current?.jointAt(BONE_OF[j.joint]) ?? null}
            offset={[i % 2 ? 54 : -54, 26]}
            align={i % 2 ? "left" : "right"}
            color={NOTE_COLOR[j.tone ?? "ok"]}
          >
            <span className={AR_CHIP}>
              <span aria-hidden="true" className="size-2 rounded-[2.5px]" style={{ backgroundColor: NOTE_COLOR[j.tone ?? "ok"] }} />
              {j.text}
            </span>
          </ScenePin>
        ))}
      {error && (
        <p role="alert" className="absolute inset-x-6 top-1/2 -translate-y-1/2 text-center text-[13px] text-white/80">
          {error}
        </p>
      )}
      {children}
    </Scene3D>
  )
}
