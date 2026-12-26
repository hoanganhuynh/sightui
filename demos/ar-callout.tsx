"use client"

import { ScanSearch } from "lucide-react"
import { PhotoStage } from "@/demos/photo-stage"
import { useTr } from "@/demos/tr"
import type { Control, DemoValues } from "@/demos/types"
import { ArCallout, type ArCalloutSide } from "@/registry/sightui/ui/ar-callout"
import type { ArTone } from "@/registry/sightui/ui/ar-layer"

export const controls: Control[] = [
  { name: "tone", label: "Tone", type: "select", options: ["warn", "neutral", "info", "ok", "critical"], default: "warn" },
  { name: "side", label: "Side", type: "select", options: ["right", "left", "top", "bottom"], default: "right" },
  { name: "detail", label: "Second line", type: "toggle", default: true },
]

export function Demo({ values }: { values: DemoValues }) {
  const t = useTr()
  return (
    <PhotoStage src="/demo/insurance-damage.webp" alt={t("Dented rear bumper", "Cản sau bị móp")} className="mx-auto aspect-[4/5] max-w-[460px]">
      <ArCallout
        at={[0.28, 0.5]}
        tone={values.tone as ArTone}
        side={values.side as ArCalloutSide}
        icon={<ScanSearch className="size-4" />}
        title={t("Dent, 14 cm", "Vết móp, 14 cm")}
        detail={values.detail ? t("Paint is not broken", "Chưa tróc sơn") : undefined}
      />
    </PhotoStage>
  )
}
