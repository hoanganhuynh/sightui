"use client"

import { useState } from "react"
import { useTr } from "@/demos/tr"
import type { Control, DemoValues } from "@/demos/types"
import { StepChecklist, type ChecklistStep, type StepState } from "@/registry/sightui/ui/step-checklist"

export const controls: Control[] = [
  { name: "problem", label: "One step has a problem", type: "toggle", default: false },
  { name: "tickable", label: "Can be ticked by hand", type: "toggle", default: true },
]

const ORDER = ["unplug", "water", "nut", "seal", "close"]

export function Demo({ values }: { values: DemoValues }) {
  const t = useTr()
  const [done, setDone] = useState<string[]>(["unplug", "water"])
  const words: Record<string, [label: string, detail?: string]> = {
    unplug: [t("Unplug the heater", "Rút điện máy nước nóng")],
    water: [t("Close the water valve", "Khoá van nước")],
    nut: [t("Loosen the brass nut", "Nới lỏng đai ốc đồng"), t("A quarter turn to the left", "Vặn trái một phần tư vòng")],
    seal: [t("Replace the seal", "Thay gioăng"), values.problem ? t("This seal is too small", "Gioăng này quá nhỏ") : undefined],
    close: [t("Close the lid", "Đậy nắp lại")],
  }
  const next = ORDER.find((id) => !done.includes(id))
  const stateOf = (id: string): StepState => {
    if (id === "seal" && values.problem) return "problem"
    if (done.includes(id)) return "done"
    return id === next ? "current" : "todo"
  }
  const steps: ChecklistStep[] = ORDER.map((id) => ({ id, label: words[id][0], detail: words[id][1], state: stateOf(id) }))
  return (
    <div className="flex min-h-[320px] items-center justify-center p-2 sm:p-6">
      <StepChecklist
        title={t("Fix the leak", "Sửa chỗ rò nước")}
        steps={steps}
        onToggle={values.tickable ? (id) => setDone((now) => (now.includes(id) ? now.filter((d) => d !== id) : [...now, id])) : undefined}
        labels={{ todo: t("To do", "Chưa làm"), current: t("Now", "Đang làm"), done: t("Done", "Xong"), problem: t("Needs attention", "Cần xem lại") }}
        className="w-full max-w-[420px]"
      />
    </div>
  )
}
