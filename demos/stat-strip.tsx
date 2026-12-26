"use client"

import { Activity, Gauge, Repeat, Timer } from "lucide-react"
import { useTr } from "@/demos/tr"
import type { Control, DemoValues } from "@/demos/types"
import { StatStrip, type StatItem } from "@/registry/sightui/ui/stat-strip"

export const controls: Control[] = [
  { name: "count", label: "How many", type: "range", min: 2, max: 4, step: 1, default: 4 },
  { name: "showScale", label: "Show scale", type: "toggle", default: true },
]

export function Demo({ values }: { values: DemoValues }) {
  const t = useTr()
  const items: StatItem[] = [
    { id: "reps", label: t("Reps", "Số lần"), value: 8, detail: t("of 12", "trên 12"), icon: <Repeat className="size-3.5" />, progress: 0.66 },
    { id: "form", label: t("Form", "Tư thế"), value: "91%", detail: t("very steady", "rất vững"), icon: <Activity className="size-3.5" />, tone: "ok", progress: 0.91 },
    { id: "depth", label: t("Depth", "Độ sâu"), value: "96°", detail: t("go 6° lower", "xuống thêm 6°"), icon: <Gauge className="size-3.5" />, tone: "warn", progress: 0.72 },
    { id: "rest", label: t("Rest", "Nghỉ"), value: "0:45", detail: t("next set", "tới hiệp sau"), icon: <Timer className="size-3.5" />, progress: 0.4 },
  ]
  return (
    <div className="flex min-h-[220px] items-center">
      <StatStrip
        items={items.slice(0, Number(values.count)).map((item) => (values.showScale ? item : { ...item, progress: undefined }))}
        label={t("Workout so far", "Buổi tập tới lúc này")}
        className="w-full"
      />
    </div>
  )
}
