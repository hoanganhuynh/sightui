"use client"

import { useMemo } from "react"
import { PhotoStage } from "@/demos/photo-stage"
import { useTr } from "@/demos/tr"
import type { Control, DemoValues } from "@/demos/types"
import type { Detection } from "@/registry/sightui/lib/sightui"
import { ArPose, type ArPoseAngle } from "@/registry/sightui/ui/ar-pose"

export const LEG: Detection[] = [
  {
    id: "me",
    label: "person",
    confidence: 0.95,
    box: [0.1, 0.02, 0.9, 0.88],
    keypoints: [
      { name: "left_hip", x: 0.985, y: 0.31, confidence: 0.9 },
      { name: "left_knee", x: 0.66, y: 0.245, confidence: 0.94 },
      { name: "left_ankle", x: 0.22, y: 0.145, confidence: 0.95 },
      { name: "right_hip", x: 0.95, y: 0.5, confidence: 0.8 },
      { name: "right_knee", x: 0.63, y: 0.45, confidence: 0.92 },
      { name: "right_ankle", x: 0.6, y: 0.82, confidence: 0.95 },
    ],
  },
]

export const controls: Control[] = [
  { name: "goal", label: "Good range", type: "select", options: ["straight-leg", "bent-leg"], default: "straight-leg" },
  { name: "minConfidence", label: "Lowest confidence", type: "range", min: 0.1, max: 0.95, step: 0.05, default: 0.4 },
]

export function Demo({ values }: { values: DemoValues }) {
  const t = useTr()
  const isStraight = values.goal !== "bent-leg"
  const angles = useMemo<ArPoseAngle[]>(
    () => [{ joint: "left_knee", from: "left_hip", to: "left_ankle", target: isStraight ? [165, 180] : [80, 110] }],
    [isStraight]
  )
  return (
    <PhotoStage src="/demo/physio-knee.webp" alt={t("Seated leg raise at home", "Tập nâng chân khi ngồi tại nhà")} detections={LEG} className="mx-auto aspect-[9/14] max-w-[400px]">
      <ArPose at="me" angles={angles} minConfidence={Number(values.minConfidence)} />
    </PhotoStage>
  )
}
