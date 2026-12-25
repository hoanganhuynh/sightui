/* eslint-disable @next/next/no-img-element */
"use client"

import { CaptureGuide, type CaptureHint, type CaptureState } from "@/registry/sightui/ui/capture-guide"
import type { Control, DemoValues } from "@/demos/types"

export const controls: Control[] = [
  { name: "state", label: "Capture state", type: "select", options: ["aligning", "requesting", "denied", "unavailable", "ready"], default: "aligning" },
  { name: "hint", label: "Guidance hint", type: "select", options: ["move-closer", "move-back", "center", "hold-still", "more-light"], default: "move-closer" },
  { name: "shape", label: "Reticle shape", type: "select", options: ["rect", "square", "circle"], default: "rect" },
  { name: "progress", label: "Alignment", type: "range", min: 0, max: 1, step: 0.1, default: 0.6 },
]

export function Demo({ values }: { values: DemoValues }) {
  return (
    <div className="mx-auto h-[340px] w-full max-w-sm">
      <CaptureGuide
        state={values.state as CaptureState}
        hint={values.hint as CaptureHint}
        shape={values.shape as "rect" | "square" | "circle"}
        progress={Number(values.progress ?? 0.6)}
        onRetry={() => {}}
      >
        <img
          src="/demo/repair-appliance.webp"
          alt="Opened espresso machine rear panel centered on brass solenoid valve"
          className="h-full w-full object-cover"
        />
      </CaptureGuide>
    </div>
  )
}
