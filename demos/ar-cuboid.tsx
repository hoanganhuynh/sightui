"use client"

import { SCENE_DETECTIONS } from "@/content/scene-detections"
import { PhotoStage } from "@/demos/photo-stage"
import { useTr } from "@/demos/tr"
import type { Control, DemoValues } from "@/demos/types"
import type { ArTone } from "@/registry/sightui/ui/ar-layer"
import { ArCallout } from "@/registry/sightui/ui/ar-callout"
import { ArCuboid } from "@/registry/sightui/ui/ar-cuboid"

export const controls: Control[] = [
  { name: "depth", label: "Depth", type: "range", min: 0.06, max: 0.4, step: 0.02, default: 0.2 },
  { name: "tone", label: "Tone", type: "select", options: ["info", "neutral", "ok", "warn", "critical"], default: "info" },
]

export function Demo({ values }: { values: DemoValues }) {
  const t = useTr()
  return (
    <PhotoStage src="/demo/hero-intersection.webp" alt={t("Busy junction", "Ngã tư đông xe")} detections={SCENE_DETECTIONS.intersection} className="aspect-video">
      <ArCuboid at="truck-1" vanish={[0.5, 0]} depth={Number(values.depth)} tone={values.tone as ArTone} />
      <ArCuboid at="car-1" vanish={[0.5, 0]} depth={Number(values.depth)} tone="neutral" />
      <ArCallout at="truck-1" side="left" tone={values.tone as ArTone} title={t("Truck", "Xe tải")} detail={t("Turning right", "Đang rẽ phải")} />
    </PhotoStage>
  )
}
