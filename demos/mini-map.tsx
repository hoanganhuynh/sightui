"use client"

import { useTr } from "@/demos/tr"
import type { Control, DemoValues } from "@/demos/types"
import type { Point } from "@/registry/sightui/lib/sightui"
import { MiniMap } from "@/registry/sightui/ui/mini-map"

const WALKED: Point[] = [[0.08, 0.88], [0.08, 0.5], [0.42, 0.5]]
const AHEAD: Point[] = [[0.42, 0.5], [0.72, 0.5], [0.72, 0.16], [0.9, 0.16]]

export const controls: Control[] = [
  { name: "route", label: "Show way ahead", type: "toggle", default: true },
  { name: "heading", label: "Looking towards", type: "range", min: 0, max: 355, step: 5, default: 90 },
]

export function Demo({ values }: { values: DemoValues }) {
  const t = useTr()
  return (
    <div className="flex min-h-[320px] items-center justify-center p-2 sm:p-6">
      <MiniMap
        label={t("Warehouse floor", "Mặt bằng kho")}
        zones={[
          { id: "a", box: [0.16, 0.1, 0.46, 0.14], label: t("Rack A", "Kệ A") },
          { id: "b", box: [0.16, 0.3, 0.46, 0.12], label: t("Rack B", "Kệ B") },
          { id: "c", box: [0.16, 0.64, 0.46, 0.14], label: t("Rack C", "Kệ C") },
          { id: "dock", box: [0.8, 0.6, 0.16, 0.32], label: t("Dock", "Cửa xuất"), tone: "warn" },
        ]}
        path={WALKED}
        route={values.route ? AHEAD : undefined}
        markers={[
          { id: "r7", at: [0.42, 0.5], kind: "robot", heading: Number(values.heading), label: "R-07", tone: "active" },
          { id: "goal", at: [0.9, 0.16], kind: "pin", label: t("Drop here", "Đặt ở đây"), tone: "ok" },
        ]}
        className="w-full max-w-[560px]"
      />
    </div>
  )
}
