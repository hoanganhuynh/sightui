"use client"

import { useMemo, useRef, useState } from "react"
import type { Detection } from "@/registry/sightui/lib/sightui"
import { DetectionOverlay } from "@/registry/sightui/ui/detection-overlay"
import type { Control, DemoValues } from "@/demos/types"

const BASE_SCENE = `data:image/svg+xml;utf8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="960" height="540" viewBox="0 0 960 540"><rect width="960" height="540" fill="#18181b"/><rect x="0" y="340" width="960" height="200" fill="#27272a"/><line x1="0" y1="435" x2="960" y2="435" stroke="#52525b" stroke-width="4" stroke-dasharray="28 22"/><rect x="130" y="250" width="170" height="105" rx="10" fill="#3f3f46"/><rect x="440" y="210" width="220" height="145" rx="12" fill="#3f3f46"/><circle cx="770" cy="275" r="24" fill="#52525b"/><rect x="752" y="302" width="36" height="72" rx="8" fill="#52525b"/></svg>'
)}`

function makeSyntheticDetections(count: number): Detection[] {
  const seed: Detection[] = [
    { id: "car-1", label: "car", confidence: 0.94, box: [0.135, 0.46, 0.177, 0.195] },
    { id: "truck-2", label: "truck", confidence: 0.88, box: [0.458, 0.39, 0.23, 0.268] },
    { id: "ped-3", label: "person", confidence: 0.44, box: [0.77, 0.46, 0.06, 0.23] },
    { id: "sign-4", label: "hardhat", confidence: 0.78, box: [0.775, 0.455, 0.045, 0.055] },
    { id: "cone-5", label: "cone", confidence: 0.66, box: [0.36, 0.63, 0.05, 0.1] },
  ]
  if (count === 0) return []
  if (count === 1) return [seed[0]]
  if (count <= 5) return seed.slice(0, count)
  const items: Detection[] = [...seed]
  const labels = ["car", "truck", "person", "pallet", "forklift"]
  for (let i = seed.length; i < count; i++) {
    const col = (i - seed.length) % 5
    const row = Math.floor((i - seed.length) / 5)
    items.push({
      id: `obj-${i}`,
      label: labels[i % labels.length],
      confidence: i % 4 === 0 ? 0.42 : 0.76 + (i % 20) * 0.01,
      box: [
        0.08 + col * 0.17 + (row % 2) * 0.03,
        0.12 + (row * 0.16) % 0.68,
        0.11,
        0.12,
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
  { name: "showConfidence", label: "Show confidence", type: "toggle", default: true },
  { name: "lowConfidence", label: "Low threshold", type: "range", min: 0.2, max: 0.9, step: 0.05, default: 0.5 },
  { name: "strokeWidth", label: "Stroke width", type: "range", min: 1, max: 4, step: 0.5, default: 1.5 },
]

export function Demo({ values }: { values: DemoValues }) {
  const imgRef = useRef<HTMLImageElement | null>(null)
  const [selectedId, setSelectedId] = useState<string | null>("car-1")

  const density = Number(values.density ?? "10")
  const detections = useMemo(() => makeSyntheticDetections(density), [density])

  return (
    <div className="flex flex-col gap-2">
      <div className="relative aspect-video w-full overflow-hidden rounded-[12px] border border-border bg-black">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={imgRef}
          src={BASE_SCENE}
          alt="Construction and traffic perimeter preview"
          style={{ objectFit: values.fit as "contain" | "cover" | "fill" }}
          className="h-full w-full"
        />
        <DetectionOverlay
          media={imgRef}
          detections={detections}
          fit={values.fit as "contain" | "cover" | "fill"}
          frameStyle={values.frameStyle as "box" | "corners"}
          showLabel={Boolean(values.showLabel)}
          showConfidence={Boolean(values.showConfidence)}
          lowConfidence={Number(values.lowConfidence ?? 0.5)}
          strokeWidth={Number(values.strokeWidth ?? 1.5)}
          selectedId={selectedId}
          onSelect={(d) => setSelectedId(d.id ?? null)}
        />
      </div>
      <p className="text-xs text-muted-foreground tabular-nums">
        {detections.length === 0
          ? "No detections on this frame."
          : `Showing ${detections.length} boxes. Click or Tab + Enter a tracked box to select (${selectedId ?? "none"}).`}
      </p>
    </div>
  )
}
