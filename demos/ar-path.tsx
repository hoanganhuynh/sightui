"use client"

import { PhotoStage } from "@/demos/photo-stage"
import { useTr } from "@/demos/tr"
import type { Control, DemoValues } from "@/demos/types"
import type { Point } from "@/registry/sightui/lib/sightui"
import type { ArTone } from "@/registry/sightui/ui/ar-layer"
import { ArPath } from "@/registry/sightui/ui/ar-path"

const WAY: Point[] = [[0.5, 0.98], [0.5, 0.74], [0.49, 0.5], [0.47, 0.32], [0.46, 0.2]]

export const controls: Control[] = [
  { name: "variant", label: "Style", type: "select", options: ["lane", "trail"], default: "lane" },
  { name: "tone", label: "Tone", type: "select", options: ["ok", "info", "neutral", "warn", "critical"], default: "ok" },
  { name: "drawn", label: "Part drawn", type: "range", min: 0.1, max: 1, step: 0.05, default: 1 },
  { name: "chevrons", label: "Show arrows", type: "toggle", default: true },
]

export function Demo({ values }: { values: DemoValues }) {
  const t = useTr()
  return (
    <PhotoStage src="/demo/glasses-street.webp" alt={t("Old town street", "Đường phố cổ")} className="aspect-video">
      <ArPath points={WAY} variant={values.variant as "lane"} tone={values.tone as ArTone} progress={Number(values.drawn)} chevrons={Boolean(values.chevrons)} />
    </PhotoStage>
  )
}
