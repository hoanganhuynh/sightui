"use client"

import { useTr } from "@/demos/tr"
import type { Control, DemoValues } from "@/demos/types"
import { DirectionDial } from "@/registry/sightui/ui/direction-dial"

export const controls: Control[] = [
  { name: "bearing", label: "Direction in degrees", type: "range", min: -90, max: 90, step: 5, default: -50 },
  { name: "distance", label: "How far", type: "range", min: 0.1, max: 1, step: 0.05, default: 0.45 },
  { name: "tone", label: "Tone", type: "select", options: ["warn", "neutral", "active", "ok", "critical"], default: "warn" },
]

export function Demo({ values }: { values: DemoValues }) {
  const t = useTr()
  return (
    <div className="flex min-h-[320px] items-center justify-center p-2 sm:p-6">
      <DirectionDial
        targets={[
          { id: "bike", label: t("Motorbike", "Xe máy"), detail: t("Coming closer", "Đang tới gần"), bearing: Number(values.bearing), distance: Number(values.distance), tone: values.tone as "warn" },
          { id: "gate", label: t("Gate 4", "Cổng 4"), bearing: 34, distance: 0.8 },
        ]}
        label={t("Around you", "Quanh bạn")}
        labels={{ left: t("Left", "Trái"), ahead: t("Ahead", "Phía trước"), right: t("Right", "Phải"), none: t("All clear", "Không có gì") }}
        className="w-full max-w-[420px]"
      />
    </div>
  )
}
