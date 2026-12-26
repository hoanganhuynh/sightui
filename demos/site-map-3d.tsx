"use client"

import { useMemo, useState } from "react"
import { LazySiteMap3D } from "@/components/site/lazy-3d"
import { useTr } from "@/demos/tr"
import type { Control, DemoValues } from "@/demos/types"
import type { SiteCamera, SiteIncident, SiteMover, SitePlan } from "@/registry/sightui/ui/site-map-3d"

const CITY_CAMERAS: SiteCamera[] = [
  { id: "north", at: [0, 0], height: 46, heading: 62, spread: 74, range: 62 },
  { id: "south", at: [0, 0], height: 46, heading: 172, spread: 74, range: 62, status: "offline" },
  { id: "west", at: [-36, 0], height: 26, heading: 262, spread: 66, range: 46 },
]
const RACK_CAMERAS: SiteCamera[] = [
  { id: "a", at: [-33, -21], height: 9, heading: 125, spread: 60, range: 40 },
  { id: "b", at: [33, 21], height: 9, heading: 300, spread: 55, range: 34, status: "warn" },
]
const ROBOT: SiteMover[] = [{ id: "r7", path: [[-30, 19], [0, 19], [0, 3], [22, 3]], label: "R-07" }]

/** Same racks as rackPlan() in the registry, written out so this page does not load three.js early. */
const RACK_PLAN: SitePlan = {
  half: [34, 22],
  blocks: [-15, -9, -3, 3, 9, 15].flatMap((z) =>
    [-13.5, 13.5].map((x) => ({ at: [x, z] as [number, number], size: [21, 5.2, 2.5] as [number, number, number], look: "rack" as const }))
  ),
}

export const controls: Control[] = [
  { name: "place", label: "Place", type: "select", options: ["city", "warehouse"], default: "city" },
  { name: "cameras", label: "Show camera views", type: "toggle", default: true },
]

export function Demo({ values }: { values: DemoValues }) {
  const t = useTr()
  const isVi = t("en", "vi") === "vi"
  const [selected, setSelected] = useState<string | null>("i1")
  const isCity = values.place !== "warehouse"
  const incidents = useMemo<SiteIncident[]>(
    () =>
      isCity
        ? [
            { id: "i1", at: [36, 36], severity: 1, title: isVi ? "Xe tải chắn làn" : "Truck blocking lane", detail: isVi ? "Cổng Bắc, 2 phút" : "North gate, 2 min" },
            { id: "i2", at: [-36, -36], severity: 0.5, tone: "warn", title: isVi ? "14 xe đang xếp hàng" : "14 cars waiting" },
            { id: "i3", at: [72, 0], severity: 0.3, tone: "ok" },
          ]
        : [{ id: "i1", at: [22, -6], severity: 0.7, title: isVi ? "Thùng rơi trên lối đi" : "Box on the floor", detail: isVi ? "Lối 4" : "Aisle 4" }],
    [isCity, isVi]
  )
  return (
    <LazySiteMap3D
      key={isCity ? "city" : "racks"}
      plan={isCity ? undefined : RACK_PLAN}
      cameras={values.cameras ? (isCity ? CITY_CAMERAS : RACK_CAMERAS) : undefined}
      incidents={incidents}
      movers={isCity ? undefined : ROBOT}
      selectedId={selected}
      onSelect={(id) => setSelected((now) => (now === id ? null : id))}
      label={isCity ? t("City junctions seen by three cameras", "Các ngã tư do ba camera theo dõi") : t("Warehouse aisles with one robot", "Lối đi trong kho và một robot")}
      hint={t("Drag to turn", "Kéo để xoay")}
      className="aspect-[4/3] sm:aspect-video"
    />
  )
}
