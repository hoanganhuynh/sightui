"use client"

import { useRef } from "react"
import type { Detection } from "@/registry/sightui/lib/sightui"
import { PrivacyMask } from "@/registry/sightui/ui/privacy-mask"
import type { Control, DemoValues } from "@/demos/types"

const SCENE = `data:image/svg+xml;utf8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="960" height="540" viewBox="0 0 960 540"><rect width="960" height="540" fill="#18181b"/><circle cx="290" cy="210" r="54" fill="#71717a"/><rect x="236" y="276" width="108" height="150" rx="18" fill="#52525b"/><rect x="520" y="250" width="260" height="130" rx="14" fill="#3f3f46"/><rect x="590" y="340" width="120" height="34" rx="4" fill="#a1a1aa"/></svg>'
)}`

const ALL_DETECTIONS: Detection[] = [
  { id: "face-1", label: "face", confidence: 0.92, box: [0.24, 0.28, 0.12, 0.21] },
  { id: "plate-1", label: "plate", confidence: 0.89, box: [0.61, 0.625, 0.135, 0.07] },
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
      <div className="relative aspect-video w-full overflow-hidden rounded-[12px] border border-border bg-black">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={imgRef}
          src={SCENE}
          alt="Street silhouette scene with redacted face and license plate"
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
        Toggle &ldquo;Simulate missed frame&rdquo; to observe the 1000 ms hold-over keeping sensitive regions covered.
      </p>
    </div>
  )
}
