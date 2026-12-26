"use client"

import { PhotoStage } from "@/demos/photo-stage"
import { useTr } from "@/demos/tr"
import type { Control, DemoValues } from "@/demos/types"
import type { ArTone } from "@/registry/sightui/ui/ar-layer"
import { ArMeasure } from "@/registry/sightui/ui/ar-measure"

export const controls: Control[] = [
  { name: "tone", label: "Tone", type: "select", options: ["neutral", "info", "ok", "warn", "critical"], default: "neutral" },
  { name: "length", label: "Length", type: "range", min: 0.12, max: 0.4, step: 0.02, default: 0.28 },
]

const CM_PER_WIDTH = 50

export function Demo({ values }: { values: DemoValues }) {
  const t = useTr()
  const length = Number(values.length)
  return (
    <PhotoStage src="/demo/insurance-damage.webp" alt={t("Dented rear bumper", "Cản sau bị móp")} className="mx-auto aspect-[4/5] max-w-[460px]">
      <ArMeasure from={[0.14, 0.51]} to={[0.14 + length, 0.515]} label={`${Math.round(length * CM_PER_WIDTH)} cm`} tone={values.tone as ArTone} />
    </PhotoStage>
  )
}
