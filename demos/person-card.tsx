"use client"

import { Clock, IdCard, MapPin } from "lucide-react"
import { useTr } from "@/demos/tr"
import type { Control, DemoValues } from "@/demos/types"
import { PersonCard } from "@/registry/sightui/ui/person-card"

export const controls: Control[] = [
  { name: "cardLayout", label: "Layout", type: "select", options: ["portrait", "row"], default: "portrait" },
  { name: "verified", label: "Confirmed by your system", type: "toggle", default: true },
  { name: "photo", label: "Show photo", type: "toggle", default: true },
]

export function Demo({ values }: { values: DemoValues }) {
  const t = useTr()
  const isRow = values.cardLayout === "row"
  return (
    <div className="flex min-h-[360px] items-center justify-center p-2 sm:p-6">
      <PersonCard
        name={t("Anthony Huynh", "Huỳnh Hoàng Ẩn")}
        role={t("Site engineer", "Kỹ sư công trường")}
        photo={values.photo ? "/demo/faces/huynh-hoang-an.png" : undefined}
        verified={Boolean(values.verified)}
        variant={isRow ? "row" : "portrait"}
        facts={[
          { id: "id", label: t("Staff ID", "Mã nhân viên"), value: "SG-2041", icon: <IdCard className="size-3.5" /> },
          { id: "shift", label: t("Shift", "Ca làm"), value: "07:00 – 15:00", icon: <Clock className="size-3.5" /> },
          { id: "zone", label: t("Area", "Khu vực"), value: t("Level 5", "Tầng 5"), icon: <MapPin className="size-3.5" /> },
        ]}
        labels={{ verified: t("On shift", "Đang trong ca"), unverified: t("Not confirmed", "Chưa xác nhận") }}
        className={isRow ? "w-full max-w-[460px]" : "w-full max-w-[280px]"}
      />
    </div>
  )
}
