"use client"

import { useMemo } from "react"
import { LazyHeatField3D } from "@/components/site/lazy-3d"
import { useTr } from "@/demos/tr"
import type { Control, DemoValues } from "@/demos/types"
import type { HeatPin, HeatSpot, HeatSurfaceKind } from "@/registry/sightui/ui/heat-field-3d"

const FIRST_HALF: HeatSpot[] = [
  { at: [0.38, 0.35], value: 0.95, radius: 0.1 },
  { at: [0.52, 0.42], value: 0.8, radius: 0.08 },
  { at: [0.42, 0.6], value: 0.62, radius: 0.09 },
  { at: [0.72, 0.36], value: 0.85, radius: 0.07 },
  { at: [0.68, 0.66], value: 0.5, radius: 0.07 },
  { at: [0.2, 0.7], value: 0.4, radius: 0.05 },
]
const SECOND_HALF: HeatSpot[] = [
  { at: [0.62, 0.3], value: 0.7, radius: 0.09 },
  { at: [0.8, 0.44], value: 1, radius: 0.08 },
  { at: [0.74, 0.62], value: 0.86, radius: 0.09 },
  { at: [0.5, 0.52], value: 0.55, radius: 0.1 },
  { at: [0.86, 0.7], value: 0.45, radius: 0.05 },
  { at: [0.3, 0.42], value: 0.35, radius: 0.07 },
]

export const controls: Control[] = [
  { name: "surface", label: "Ground", type: "select", options: ["football", "basketball", "tennis", "pickleball", "badminton", "floor"], default: "football" },
  { name: "period", label: "Time range", type: "select", options: ["first-half", "second-half"], default: "first-half" },
  { name: "palette", label: "Colour", type: "select", options: ["ice", "fire"], default: "ice" },
  { name: "pins", label: "Show events", type: "toggle", default: true },
]

export function Demo({ values }: { values: DemoValues }) {
  const t = useTr()
  const isVi = t("en", "vi") === "vi"
  const isSecond = values.period === "second-half"
  const pins = useMemo<HeatPin[]>(() => {
    if (!values.pins) return []
    return isSecond
      ? [
          { id: "a", at: [0.8, 0.44], title: isVi ? "51 lần chạm" : "51 touches", detail: isVi ? "Trước vòng cấm" : "Edge of the box" },
          { id: "b", at: [0.62, 0.3], title: isVi ? "9 lần tạt" : "9 crosses" },
        ]
      : [
          { id: "a", at: [0.38, 0.35], title: isVi ? "38 lần chạm" : "38 touches", detail: isVi ? "Cánh trái" : "Left wing" },
          { id: "b", at: [0.72, 0.36], title: isVi ? "6 cú sút" : "6 shots" },
        ]
  }, [values.pins, isSecond, isVi])
  return (
    <LazyHeatField3D
      surface={values.surface as HeatSurfaceKind}
      spots={isSecond ? SECOND_HALF : FIRST_HALF}
      palette={values.palette === "fire" ? "fire" : "ice"}
      pins={pins}
      legend={[t("Less", "Ít"), t("More", "Nhiều")]}
      label={t("Where the player was most active", "Nơi cầu thủ hoạt động nhiều nhất")}
      hint={t("Drag to turn", "Kéo để xoay")}
      className="aspect-[4/3] sm:aspect-video"
    />
  )
}
