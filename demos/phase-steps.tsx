"use client"

import { useState } from "react"
import { Eye, Hand, ScanSearch } from "lucide-react"
import { useTr } from "@/demos/tr"
import type { Control, DemoValues } from "@/demos/types"
import { PhaseSteps, type PhaseStepItem } from "@/registry/sightui/ui/phase-steps"

export const controls: Control[] = [
  { name: "variant", label: "Style", type: "select", options: ["bar", "pill"], default: "bar" },
  { name: "clickable", label: "Can be clicked", type: "toggle", default: true },
]

export function Demo({ values }: { values: DemoValues }) {
  const t = useTr()
  const [current, setCurrent] = useState("find")
  const steps: PhaseStepItem[] = [
    { id: "scan", kicker: t("Step 1", "Bước 1"), title: t("Reading the shelf", "Đang đọc kệ hàng"), detail: t("Hold still for a moment", "Giữ yên máy một chút"), icon: <Eye className="size-4" /> },
    { id: "find", kicker: t("Step 2", "Bước 2"), title: t("Found 3 jars", "Đã thấy 3 hũ"), detail: t("One has no added sugar", "Một hũ không thêm đường"), icon: <ScanSearch className="size-4" /> },
    { id: "act", kicker: t("Step 3", "Bước 3"), title: t("Pick the left one", "Lấy hũ bên trái"), detail: t("Best match for you", "Hợp với bạn nhất"), icon: <Hand className="size-4" />, tone: "ok" },
  ]
  return (
    <div className="flex min-h-[220px] items-center justify-center">
      <PhaseSteps
        steps={steps}
        current={current}
        variant={values.variant === "pill" ? "pill" : "bar"}
        onSelect={values.clickable ? setCurrent : undefined}
        label={t("What the camera is doing", "Camera đang làm gì")}
        className={values.variant === "pill" ? undefined : "w-full"}
      />
    </div>
  )
}
