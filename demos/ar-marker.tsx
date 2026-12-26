"use client"

import { PhotoStage } from "@/demos/photo-stage"
import { useTr } from "@/demos/tr"
import type { Control, DemoValues } from "@/demos/types"
import type { ArTone } from "@/registry/sightui/ui/ar-layer"
import { ArMarker, type ArMarkerKind } from "@/registry/sightui/ui/ar-marker"

export const controls: Control[] = [
  { name: "kind", label: "Shape", type: "select", options: ["ground", "pin", "ring"], default: "ground" },
  { name: "tone", label: "Tone", type: "select", options: ["info", "neutral", "ok", "warn", "critical"], default: "info" },
  { name: "scale", label: "Size", type: "range", min: 0.6, max: 2, step: 0.1, default: 1.6 },
  { name: "pulse", label: "Gentle pulse", type: "toggle", default: true },
]

export function Demo({ values }: { values: DemoValues }) {
  const t = useTr()
  return (
    <PhotoStage src="/demo/glasses-street.webp" alt={t("Old town street", "Đường phố cổ")} className="aspect-video">
      <ArMarker at={[0.5, 0.62]} kind={values.kind as ArMarkerKind} tone={values.tone as ArTone} scale={Number(values.scale)} pulse={Boolean(values.pulse)} />
    </PhotoStage>
  )
}
