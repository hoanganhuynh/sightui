"use client"

import { CameraGrid } from "@/registry/sightui/ui/camera-grid"
import { CameraTile } from "@/registry/sightui/ui/camera-tile"
import type { Control, DemoValues } from "@/demos/types"

function BrokenStream(): never {
  throw new Error("Simulated stream decode failure")
}

export const controls: Control[] = [
  { name: "layout", label: "Grid layout", type: "select", options: ["4", "1", "9"], default: "4" },
  { name: "cameraCount", label: "Cameras", type: "select", options: ["3", "4", "12"], default: "3" },
  { name: "simulateError", label: "Faulty cell", type: "toggle", default: false },
]

export function Demo({ values }: { values: DemoValues }) {
  const layout = Number(values.layout ?? "4") as 1 | 4 | 9
  const count = Number(values.cameraCount ?? "3")

  const cameras = Array.from({ length: count }, (_, i) => ({
    id: `aisle-${i + 1}`,
    label: `Checkout Aisle ${i + 1}`,
    content:
      values.simulateError && i === 1 ? (
        <BrokenStream />
      ) : (
        <CameraTile
          name={`Cam ${i + 1}`}
          status={i === 2 ? "delayed" : "live"}
          latencyMs={i === 2 ? 3000 : undefined}
        >
          <div className="flex h-full w-full items-center justify-center bg-neutral-900 text-xs text-neutral-400">
            Stream {i + 1}
          </div>
        </CameraTile>
      ),
  }))

  return <CameraGrid cameras={cameras} layout={layout} />
}
