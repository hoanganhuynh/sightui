"use client"

import { PhotoStage } from "@/demos/photo-stage"
import { useTr } from "@/demos/tr"
import type { Control, DemoValues } from "@/demos/types"
import { ArCallout } from "@/registry/sightui/ui/ar-callout"
import { ArHeat, type ArHeatPoint } from "@/registry/sightui/ui/ar-heat"

export const HOT_SPOTS: ArHeatPoint[] = [
  { at: [0.73, 0.6], value: 1, radius: 0.1 },
  { at: [0.71, 0.82], value: 0.72, radius: 0.09 },
  { at: [0.65, 0.68], value: 0.55, radius: 0.09 },
  { at: [0.19, 0.5], value: 0.25, radius: 0.1 },
]

export const controls: Control[] = [
  { name: "opacity", label: "Colour strength", type: "range", min: 0.2, max: 1, step: 0.05, default: 0.8 },
  { name: "legend", label: "Show scale", type: "toggle", default: true },
]

export function Demo({ values }: { values: DemoValues }) {
  const t = useTr()
  return (
    <PhotoStage src="/demo/parking-ev.webp" alt={t("Scooters charging in a garage", "Xe điện đang sạc trong hầm")} className="aspect-[4/3] sm:aspect-video">
      <ArHeat points={HOT_SPOTS} opacity={Number(values.opacity)} legend={values.legend ? ["28°", "78°"] : undefined} />
      <ArCallout at={[0.73, 0.58]} side="left" tone="critical" title={t("Battery too hot", "Pin quá nóng")} detail={t("78 °C and rising", "78 °C, đang tăng")} />
    </PhotoStage>
  )
}
