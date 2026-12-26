"use client"

import { cn } from "@/lib/utils"
import type { Detection, Point } from "@/registry/sightui/lib/sightui"
import { AR_CHIP, AR_TONE, ArSheet, ArStroke, useArLayer, type ArTone } from "@/registry/sightui/ui/ar-layer"

export type ArPoseAngle = {
  joint: string
  from: string
  to: string
  /** Good range in degrees. Outside it the reading turns to the warning tone. */
  target?: [min: number, max: number]
  label?: string
}

export type ArPoseProps = {
  at?: string
  bones?: [from: string, to: string][]
  angles?: ArPoseAngle[]
  minConfidence?: number
  tone?: ArTone
  className?: string
}

/** Joint names used by COCO pose models such as YOLO-pose and MoveNet. */
const COCO_BONES: [string, string][] = [
  ["left_shoulder", "right_shoulder"],
  ["left_shoulder", "left_elbow"],
  ["left_elbow", "left_wrist"],
  ["right_shoulder", "right_elbow"],
  ["right_elbow", "right_wrist"],
  ["left_shoulder", "left_hip"],
  ["right_shoulder", "right_hip"],
  ["left_hip", "right_hip"],
  ["left_hip", "left_knee"],
  ["left_knee", "left_ankle"],
  ["right_hip", "right_knee"],
  ["right_knee", "right_ankle"],
]

const ARC_RADIUS_PX = 24
const keyOf = (name: string) => name.trim().toLowerCase().replace(/[\s-]+/g, "_")

function angleBetween(a: Point, joint: Point, b: Point): number {
  const one = Math.atan2(a[1] - joint[1], a[0] - joint[0])
  const two = Math.atan2(b[1] - joint[1], b[0] - joint[0])
  const degrees = Math.abs(((two - one) * 180) / Math.PI)
  return Math.round(degrees > 180 ? 360 - degrees : degrees)
}

function arcPath(a: Point, joint: Point, b: Point): string {
  const toward = (p: Point): Point => {
    const length = Math.hypot(p[0] - joint[0], p[1] - joint[1]) || 1
    const r = Math.min(ARC_RADIUS_PX, length * 0.6)
    return [joint[0] + ((p[0] - joint[0]) / length) * r, joint[1] + ((p[1] - joint[1]) / length) * r]
  }
  const [s, e] = [toward(a), toward(b)]
  const cross = (a[0] - joint[0]) * (b[1] - joint[1]) - (a[1] - joint[1]) * (b[0] - joint[0])
  return `M${s[0]} ${s[1]}A${ARC_RADIUS_PX} ${ARC_RADIUS_PX} 0 0 ${cross > 0 ? 1 : 0} ${e[0]} ${e[1]}`
}

/** Stick figure from pose keypoints, with live joint angles checked against a target range. */
export function ArPose({
  at,
  bones = COCO_BONES,
  angles = [],
  minConfidence = 0.4,
  tone = "ok",
  className,
}: ArPoseProps) {
  const { detections, toView } = useArLayer()
  const people = detections.filter(
    (d) => d.keypoints && d.keypoints.length > 0 && (at === undefined || d.id === at || d.label === at)
  )

  const jointsOf = (person: Detection): Map<string, Point> =>
    new Map(
      (person.keypoints ?? [])
        .filter((k) => k.name && (k.confidence ?? 1) >= minConfidence)
        .map((k) => [keyOf(k.name ?? ""), toView([k.x, k.y])])
    )

  return people.map((person, index) => {
    const joints = jointsOf(person)
    const segments = bones.flatMap(([from, to]) => {
      const [a, b] = [joints.get(keyOf(from)), joints.get(keyOf(to))]
      return a && b ? [{ id: `${from}-${to}`, a, b }] : []
    })
    const readings = angles.flatMap((angle) => {
      const [a, joint, b] = [angle.from, angle.joint, angle.to].map((name) => joints.get(keyOf(name)))
      if (!a || !joint || !b) return []
      const degrees = angleBetween(a, joint, b)
      const isOnTarget = !angle.target || (degrees >= angle.target[0] && degrees <= angle.target[1])
      return [{ ...angle, a, at: joint, b, degrees, isOnTarget }]
    })

    return (
      <div key={person.id ?? index} data-ar-pose="" className="contents">
        <ArSheet>
          {segments.map((s) => (
            <g key={s.id} data-bone={s.id}>
              <ArStroke d={`M${s.a[0]} ${s.a[1]}L${s.b[0]} ${s.b[1]}`} tone={tone} width={2.5} />
            </g>
          ))}
          {readings.map((r) => (
            <ArStroke key={r.joint} d={arcPath(r.a, r.at, r.b)} tone={r.isOnTarget ? "ok" : "warn"} width={2} />
          ))}
          {Array.from(joints, ([name, [x, y]]) => (
            <circle key={name} data-joint={name} cx={x} cy={y} r={4} fill="#fff" stroke="#0B0D0F" strokeOpacity={0.5} strokeWidth={1.25} />
          ))}
        </ArSheet>
        {readings.map((r) => (
          <span
            key={r.joint}
            data-angle={r.joint}
            data-on-target={r.isOnTarget}
            className={cn(
              "absolute left-0 top-0",
              AR_CHIP,
              className
            )}
            style={{ transform: `translate3d(${r.at[0] + 16}px, ${r.at[1] - 34}px, 0)` }}
          >
            <span
              aria-hidden="true"
              className={cn("size-2", r.isOnTarget ? "rounded-full" : "rounded-[2.5px]")}
              style={{ backgroundColor: AR_TONE[r.isOnTarget ? "ok" : "warn"] }}
            />
            {r.label && <span className="font-medium">{r.label}</span>}
            <span>{`${r.degrees}°`}</span>
          </span>
        ))}
      </div>
    )
  })
}
