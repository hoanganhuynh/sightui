"use client"

import { PhotoStage } from "@/demos/photo-stage"
import { useTr } from "@/demos/tr"
import type { Control, DemoValues } from "@/demos/types"
import type { ArTone } from "@/registry/sightui/ui/ar-layer"
import { ArLoupe } from "@/registry/sightui/ui/ar-loupe"

export const controls: Control[] = [
  { name: "dock", label: "Corner", type: "select", options: ["top-right", "top-left", "bottom-left", "bottom-right"], default: "top-right" },
  { name: "size", label: "Lens size", type: "range", min: 96, max: 200, step: 8, default: 152 },
  { name: "tone", label: "Tone", type: "select", options: ["critical", "warn", "info", "neutral", "ok"], default: "critical" },
]

export function Demo({ values }: { values: DemoValues }) {
  const t = useTr()
  return (
    <PhotoStage src="/demo/drone-solar.webp" alt={t("Solar panels from a drone", "Tấm pin mặt trời nhìn từ drone")} className="aspect-[4/3] sm:aspect-video">
      <ArLoupe at={[0.47, 0.66]} dock={values.dock as "top-right"} size={Number(values.size)} tone={values.tone as ArTone} label={t("Broken glass", "Kính vỡ")} />
    </PhotoStage>
  )
}
