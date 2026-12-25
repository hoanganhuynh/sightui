/* eslint-disable @next/next/no-img-element */
"use client"

import { useMemo, useRef, useState } from "react"
import type { Detection } from "@/registry/sightui/lib/sightui"
import { DetectionOverlay } from "@/registry/sightui/ui/detection-overlay"
import { useLang } from "@/lib/i18n"
import type { Control, DemoValues } from "@/demos/types"

// Coordinates matched directly to public/demo/construction-traffic.webp
function makeSceneDetections(count: number): Detection[] {
  const seed: Detection[] = [
    { id: "car-1", label: "car", confidence: 0.94, box: [0.05, 0.295, 0.258, 0.23] },
    { id: "truck-2", label: "truck", confidence: 0.89, box: [0.558, 0.252, 0.224, 0.24] },
    { id: "ped-3", label: "person", confidence: 0.46, box: [0.77, 0.455, 0.068, 0.26] },
    { id: "gate-4", label: "gate", confidence: 0.88, box: [0.395, 0.14, 0.16, 0.14] },
    { id: "pallet-5", label: "pallet", confidence: 0.85, box: [0.89, 0.372, 0.075, 0.218] },
    { id: "cone-6", label: "cone", confidence: 0.77, box: [0.884, 0.568, 0.034, 0.102] },
    { id: "trailer-7", label: "trailer", confidence: 0.84, box: [0.175, 0.142, 0.142, 0.105] },
    { id: "pickup-8", label: "pickup", confidence: 0.81, box: [0.018, 0.196, 0.088, 0.062] },
    { id: "cabin-9", label: "cabin", confidence: 0.82, box: [0.6, 0.115, 0.105, 0.07] },
    { id: "barrier-10", label: "barrier", confidence: 0.78, box: [0.815, 0.27, 0.065, 0.085] },
  ]
  if (count === 0) return []
  if (count === 1) return [seed[0]]
  if (count <= seed.length) return seed.slice(0, count)
  const items: Detection[] = [...seed]
  const labels = ["car", "truck", "person", "pallet", "forklift"]
  for (let i = seed.length; i < count; i++) {
    const col = (i - seed.length) % 6
    const row = Math.floor((i - seed.length) / 6)
    items.push({
      id: `obj-${i}`,
      label: labels[i % labels.length],
      confidence: i % 4 === 0 ? 0.42 : 0.74 + (i % 20) * 0.01,
      box: [
        0.04 + col * 0.155 + (row % 2) * 0.02,
        0.58 + (row * 0.08) % 0.32,
        0.09,
        0.085,
      ],
    })
  }
  return items
}

export const controls: Control[] = [
  { name: "density", label: "Boxes", type: "select", options: ["1", "10", "50", "0"], default: "10" },
  { name: "fit", label: "Object fit", type: "select", options: ["contain", "cover", "fill"], default: "contain" },
  { name: "frameStyle", label: "Frame style", type: "select", options: ["box", "corners"], default: "box" },
  { name: "showLabel", label: "Show label", type: "toggle", default: true },
  { name: "showIcon", label: "Show object icon", type: "toggle", default: true },
  { name: "showConfidence", label: "Show confidence", type: "toggle", default: true },
  { name: "lowConfidence", label: "Low threshold", type: "range", min: 0.2, max: 0.9, step: 0.05, default: 0.5 },
  { name: "strokeWidth", label: "Stroke width", type: "range", min: 1, max: 4, step: 0.5, default: 1.5 },
]

export function Demo({ values }: { values: DemoValues }) {
  const lang = useLang()
  const imgRef = useRef<HTMLImageElement | null>(null)
  const [selectedId, setSelectedId] = useState<string | null>("car-1")

  const density = Number(values.density ?? "10")
  const detections = useMemo(() => makeSceneDetections(density), [density])

  return (
    <div className="flex flex-col gap-2">
      <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-black">
        <img
          ref={imgRef}
          src="/demo/construction-traffic.webp"
          alt="Construction perimeter gate with pickup car, utility truck, worker, and safety cones"
          style={{ objectFit: values.fit as "contain" | "cover" | "fill" }}
          className="h-full w-full"
        />
        <DetectionOverlay
          media={imgRef}
          detections={detections}
          fit={values.fit as "contain" | "cover" | "fill"}
          frameStyle={values.frameStyle as "box" | "corners"}
          showLabel={Boolean(values.showLabel)}
          showIcon={Boolean(values.showIcon ?? true)}
          showConfidence={Boolean(values.showConfidence)}
          lowConfidence={Number(values.lowConfidence ?? 0.5)}
          strokeWidth={Number(values.strokeWidth ?? 1.5)}
          selectedId={selectedId}
          onSelect={(d) => setSelectedId(d.id ?? null)}
        />
      </div>
      <p className="text-xs text-muted-foreground tabular-nums">
        {detections.length === 0
          ? lang === "vi"
            ? "Không có đối tượng nào trên khung hình này."
            : "No detections on this frame."
          : lang === "vi"
            ? `Đang hiện ${detections.length} khung. Bấm chuột hoặc Tab + Enter để chọn đối tượng (${selectedId ?? "chưa chọn"}).`
            : `Showing ${detections.length} boxes. Click or Tab + Enter a tracked box to select (${selectedId ?? "none"}).`}
      </p>
    </div>
  )
}
