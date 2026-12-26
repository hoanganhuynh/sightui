"use client"

import { useMemo } from "react"
import { LazyDriveView3D } from "@/components/site/lazy-3d"
import { useTr } from "@/demos/tr"
import type { Control, DemoValues } from "@/demos/types"
import type { DriveObject, DriveView3DProps } from "@/registry/sightui/ui/drive-view-3d"

type Words = [en: string, vi: string]
type Road = Omit<DriveObject, "title" | "detail"> & { title?: Words; detail?: Words }
type Scene = Pick<DriveView3DProps, "lanes" | "zones" | "route" | "bend"> & { objects: Road[]; speed: number }

const SCENES: Record<string, Scene> = {
  braking: {
    lanes: { count: 3, own: 1 },
    route: { right: 0, ahead: 19 },
    speed: 48,
    objects: [
      { id: "lead", kind: "car", at: [0, 24], tone: "critical", title: ["Braking", "Đang phanh"], detail: ["24 m ahead", "Cách 24 m"], isBraking: true },
      { id: "truck", kind: "truck", at: [3.5, 13] },
      { id: "bike", kind: "motorbike", at: [-3.4, 9], tone: "warn", title: ["Motorbike", "Xe máy"], detail: ["Left side", "Bên trái"] },
      { id: "bus", kind: "bus", at: [-3.5, 36] },
      { id: "van", kind: "van", at: [3.5, 34] },
      { id: "walker", kind: "person", at: [6.6, 20], heading: -90 },
    ],
  },
  "cut-in": {
    lanes: { count: 3, own: 1 },
    zones: [{ id: "gap", at: [0, 11], size: [3, 8], tone: "warn" }],
    speed: 72,
    objects: [
      { id: "cutter", kind: "car", at: [1.9, 13], heading: -14, tone: "warn", title: ["Moving into your lane", "Sắp tạt vào làn"], detail: ["Ease off a little", "Nhả ga nhẹ"] },
      { id: "van", kind: "van", at: [-3.5, 18] },
      { id: "truck", kind: "truck", at: [3.5, 32] },
      { id: "far", kind: "car", at: [0, 44] },
    ],
  },
  "narrow-gap": {
    lanes: { count: 1, own: 0 },
    route: { right: 0, ahead: 26, tone: "ok" },
    speed: 6,
    objects: [
      { id: "left", kind: "van", at: [-2.75, 9], tone: "warn", title: ["22 cm", "22 cm"], detail: ["Left mirror", "Gương trái"] },
      { id: "right", kind: "car", at: [2.9, 12], tone: "ok", title: ["41 cm", "41 cm"], detail: ["Right side", "Bên phải"] },
      { id: "bike", kind: "bicycle", at: [2.6, 21] },
      { id: "box", kind: "box", at: [-2.5, 19] },
    ],
  },
}

export const controls: Control[] = [
  { name: "road", label: "Road scene", type: "select", options: Object.keys(SCENES), default: "braking" },
  { name: "isScanning", label: "Show scanning rings", type: "toggle", default: true },
]

export function Demo({ values }: { values: DemoValues }) {
  const t = useTr()
  const word = t("en", "vi") === "vi" ? 1 : 0
  const scene = SCENES[String(values.road)] ?? SCENES.braking
  const objects = useMemo<DriveObject[]>(
    () => scene.objects.map(({ title, detail, ...rest }) => ({ ...rest, title: title?.[word], detail: detail?.[word] })),
    [scene, word]
  )
  return (
    <LazyDriveView3D
      objects={objects}
      lanes={scene.lanes}
      zones={scene.zones}
      route={scene.route}
      speed={scene.speed}
      isScanning={Boolean(values.isScanning)}
      label={t("The road around your car", "Đường quanh xe của bạn")}
      hint={t("Drag to turn", "Kéo để xoay")}
      className="aspect-[4/3] sm:aspect-video"
    />
  )
}
