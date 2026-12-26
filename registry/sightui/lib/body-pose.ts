import type { Keypoint } from "@/registry/sightui/lib/sightui"

/**
 * Joint angles in degrees. 0 everywhere is a person standing with arms at their sides, so a squat reads as
 * `{ hipLeft: 95, kneeLeft: 110 }`. Anything left out stays at 0.
 */
export type BodyPose = Partial<Record<PoseJoint, number>>

export type PoseJoint =
  /** Whole body tipped forward, as in a plank. */
  | "tilt"
  /** Lower and upper back bent forward. */
  | "spine"
  | "twist"
  | "neck"
  /** Upper arm swung forward and up. */
  | "shoulderLeft"
  | "shoulderRight"
  /** Upper arm lifted out to the side. */
  | "armOutLeft"
  | "armOutRight"
  | "elbowLeft"
  | "elbowRight"
  /** Thigh lifted forward. */
  | "hipLeft"
  | "hipRight"
  /** Thigh opened to the side. */
  | "hipOutLeft"
  | "hipOutRight"
  | "kneeLeft"
  | "kneeRight"
  /** Toes pulled up towards the shin. */
  | "ankleLeft"
  | "ankleRight"

export type BodyPoseName = "stand" | "squat" | "lunge" | "hinge" | "press" | "plank" | "seated" | "legRaise" | "swing"

const both = (joint: "shoulder" | "armOut" | "elbow" | "hip" | "hipOut" | "knee" | "ankle", degrees: number): BodyPose => ({
  [`${joint}Left`]: degrees,
  [`${joint}Right`]: degrees,
})

export const BODY_POSES: Record<BodyPoseName, BodyPose> = {
  stand: { ...both("armOut", 13), ...both("elbow", 14), ...both("hipOut", 5) },
  squat: { tilt: 18, spine: 14, neck: -24, ...both("hip", 100), ...both("knee", 112), ...both("hipOut", 16), ...both("shoulder", 74), ...both("armOut", 4), ...both("elbow", 84) },
  lunge: { spine: 4, hipLeft: 82, kneeLeft: 86, hipRight: -20, kneeRight: 76, ankleRight: 26, ...both("armOut", 14), ...both("elbow", 20) },
  hinge: { tilt: 52, spine: 14, neck: -34, ...both("hip", 66), ...both("knee", 22), ...both("shoulder", 62), ...both("elbow", 8), ...both("hipOut", 5) },
  press: { ...both("armOut", 158), ...both("elbow", 28), ...both("hipOut", 6) },
  plank: { tilt: 70, neck: -16, ...both("shoulder", 74), ...both("armOut", 6), ...both("ankle", 34) },
  seated: { spine: 4, ...both("hip", 88), ...both("knee", 88), ...both("armOut", 9), ...both("elbow", 62), ...both("shoulder", 14), ...both("hipOut", 7) },
  legRaise: { spine: 2, hipLeft: 86, kneeLeft: 8, ankleLeft: 14, hipRight: 88, kneeRight: 88, ...both("shoulder", -14), ...both("armOut", 18), ...both("elbow", 12), ...both("hipOut", 7) },
  swing: { tilt: 8, spine: 12, twist: 34, neck: -10, hipLeft: 34, kneeLeft: 38, hipRight: 10, kneeRight: 30, ...both("hipOut", 17), shoulderRight: 46, armOutRight: 62, elbowRight: 74, shoulderLeft: 58, armOutLeft: 34, elbowLeft: 58 },
}

const UPPER_BODY = 0.86
const THIGH = 0.43
const SHIN = 0.45

/** Rough standing height of a pose in metres, for framing the camera. */
export function poseHeight(pose: BodyPose): number {
  const cos = (degrees: number) => Math.cos((degrees * Math.PI) / 180)
  const tilt = pose.tilt ?? 0
  const legs = (["Left", "Right"] as const).map((side) => {
    const hip = tilt - (pose[`hip${side}`] ?? 0)
    return Math.max(0, THIGH * cos(hip)) + Math.max(0, SHIN * cos(hip + (pose[`knee${side}`] ?? 0)))
  })
  const arms = Math.max(pose.armOutLeft ?? 0, pose.armOutRight ?? 0, pose.shoulderLeft ?? 0, pose.shoulderRight ?? 0)
  return 0.08 + Math.max(...legs) + UPPER_BODY * cos(tilt + (pose.spine ?? 0) / 2) + (arms > 120 ? 0.42 : 0)
}

/** Part-way between two poses, for playing a repetition or following a score. */
export function mixPose(from: BodyPose, to: BodyPose, amount: number): BodyPose {
  const joints = new Set([...Object.keys(from), ...Object.keys(to)]) as Set<PoseJoint>
  return Object.fromEntries(
    Array.from(joints, (joint) => {
      const a = from[joint] ?? 0
      return [joint, a + ((to[joint] ?? 0) - a) * amount]
    })
  )
}

const keyOf = (name: string) => name.trim().toLowerCase().replace(/[\s-]+/g, "_")

type Flat = { x: number; y: number }

function between(a: Flat, joint: Flat, b: Flat): number {
  const one = Math.atan2(a.y - joint.y, a.x - joint.x)
  const two = Math.atan2(b.y - joint.y, b.x - joint.x)
  const degrees = Math.abs(((two - one) * 180) / Math.PI)
  return degrees > 180 ? 360 - degrees : degrees
}

/**
 * Reads joint angles from 2D pose keypoints (COCO names, as in YOLO-pose or MoveNet). Works best on a side view;
 * joints the model did not see are left out so you can fall back to a preset with `{ ...BODY_POSES.stand, ...pose }`.
 */
export function poseFromKeypoints(keypoints: Keypoint[], aspect = 16 / 9, minConfidence = 0.4): BodyPose {
  const seen = new Map(
    keypoints
      .filter((k) => k.name && (k.confidence ?? 1) >= minConfidence)
      .map((k): [string, Flat] => [keyOf(k.name ?? ""), { x: k.x * aspect, y: k.y }])
  )
  const bend = (a: string, joint: string, b: string): number | null => {
    const [p, q, r] = [seen.get(a), seen.get(joint), seen.get(b)]
    return p && q && r ? Math.round(180 - between(p, q, r)) : null
  }
  const entries: [PoseJoint, number | null][] = (["Left", "Right"] as const).flatMap((side): [PoseJoint, number | null][] => {
    const s = side.toLowerCase()
    const lift = bend(`${s}_hip`, `${s}_shoulder`, `${s}_elbow`)
    return [
      [`knee${side}`, bend(`${s}_hip`, `${s}_knee`, `${s}_ankle`)],
      [`hip${side}`, bend(`${s}_shoulder`, `${s}_hip`, `${s}_knee`)],
      [`elbow${side}`, bend(`${s}_shoulder`, `${s}_elbow`, `${s}_wrist`)],
      [`shoulder${side}`, lift === null ? null : 180 - lift],
    ]
  })
  const [shoulder, hip] = [seen.get("left_shoulder") ?? seen.get("right_shoulder"), seen.get("left_hip") ?? seen.get("right_hip")]
  const lean = shoulder && hip ? Math.round(Math.abs((Math.atan2(shoulder.x - hip.x, hip.y - shoulder.y) * 180) / Math.PI)) : null
  return Object.fromEntries([["tilt", lean] as [PoseJoint, number | null], ...entries].filter((e): e is [PoseJoint, number] => e[1] !== null))
}
