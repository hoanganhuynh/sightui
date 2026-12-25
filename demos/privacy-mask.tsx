/* eslint-disable @next/next/no-img-element */
"use client"

import { useRef } from "react"
import type { Detection } from "@/registry/sightui/lib/sightui"
import { PrivacyMask } from "@/registry/sightui/ui/privacy-mask"
import type { Control, DemoValues } from "@/demos/types"

// Coordinates matched directly to public/demo/privacy-street.webp
const ALL_DETECTIONS: Detection[] = [
  { id: "face-1", label: "face", confidence: 0.94, box: [0.2532, 0.2128, 0.0472, 0.1075] },
  { id: "plate-1", label: "plate", confidence: 0.91, box: [0.7961, 0.6639, 0.0922, 0.0847] },
]

export const controls: Control[] = [
  { name: "mode", label: "Mask mode", type: "select", options: ["solid", "blur"], default: "solid" },
  { name: "padding", label: "Padding", type: "range", min: 0, max: 0.3, step: 0.05, default: 0.1 },
  { name: "simulateDrop", label: "Simulate missed frame", type: "toggle", default: false },
]

export function Demo({ values }: { values: DemoValues }) {
  const imgRef = useRef<HTMLImageElement | null>(null)
  const detections = values.simulateDrop ? [] : ALL_DETECTIONS

  return (
    <div className="flex flex-col gap-2">
      <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-black">
        <img
          ref={imgRef}
          src="/demo/privacy-street.webp"
          alt="Street crosswalk camera showing sedan license plate and pedestrian face under redaction"
          className="h-full w-full object-contain"
        />
        <PrivacyMask
          media={imgRef}
          detections={detections}
          mode={values.mode as "solid" | "blur"}
          padding={Number(values.padding ?? 0.1)}
          holdMs={1000}
        />
      </div>
      <p className="text-xs text-muted-foreground">
        Toggle &ldquo;Simulate missed frame&rdquo; to observe the 1000 ms hold-over keeping face and license plate covered.
      </p>
    </div>
  )
}
