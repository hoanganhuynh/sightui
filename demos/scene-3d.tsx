"use client"

import dynamic from "next/dynamic"
import { whenNear } from "@/components/site/lazy-3d"
import type { Control, DemoValues } from "@/demos/types"

const ParcelScene = whenNear(dynamic(() => import("@/demos/parcel-scene"), { ssr: false }), "aspect-[4/3] sm:aspect-video")

export const controls: Control[] = [
  { name: "sway", label: "Slow movement", type: "toggle", default: true },
  { name: "labels", label: "Show labels", type: "toggle", default: true },
]

export function Demo({ values }: { values: DemoValues }) {
  return <ParcelScene sway={values.sway ? 9 : 0} isLabelled={Boolean(values.labels)} />
}
