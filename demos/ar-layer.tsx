"use client"

import { PhotoStage } from "@/demos/photo-stage"
import { useTr } from "@/demos/tr"
import type { Control, DemoValues } from "@/demos/types"
import type { Fit } from "@/registry/sightui/lib/sightui"
import { ArCallout } from "@/registry/sightui/ui/ar-callout"
import { ArMarker } from "@/registry/sightui/ui/ar-marker"

export const controls: Control[] = [
  { name: "fit", label: "Media fit", type: "select", options: ["cover", "contain"], default: "cover" },
  { name: "frameShape", label: "Frame shape", type: "select", options: ["wide", "square", "tall"], default: "wide" },
]

const SHAPES: Record<string, string> = { wide: "aspect-video", square: "mx-auto aspect-square max-w-[460px]", tall: "mx-auto aspect-[3/4] max-w-[380px]" }

export function Demo({ values }: { values: DemoValues }) {
  const t = useTr()
  return (
    <PhotoStage src="/demo/repair-appliance.webp" alt={t("Open water heater", "Máy nước nóng đã mở nắp")} fit={values.fit as Fit} className={SHAPES[String(values.frameShape)] ?? SHAPES.wide}>
      <ArMarker at={[0.5, 0.6]} kind="ring" tone="info" />
      <ArCallout at={[0.5, 0.6]} title={t("Water valve", "Van nước")} detail={t("Turn left to open", "Vặn trái để mở")} side="right" />
    </PhotoStage>
  )
}
