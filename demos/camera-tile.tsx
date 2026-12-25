"use client"

import { CameraTile, type CameraStatus } from "@/registry/sightui/ui/camera-tile"
import type { Control, DemoValues } from "@/demos/types"

export const controls: Control[] = [
  { name: "status", label: "Stream status", type: "select", options: ["live", "loading", "recording", "delayed", "offline"], default: "live" },
  { name: "timeZone", label: "Time zone", type: "select", options: ["UTC", "Asia/Ho_Chi_Minh", "America/New_York"], default: "Asia/Ho_Chi_Minh" },
  { name: "allowRetry", label: "Show retry on offline", type: "toggle", default: true },
]

export function Demo({ values }: { values: DemoValues }) {
  const status = values.status as CameraStatus
  return (
    <div className="mx-auto w-full max-w-lg">
      <CameraTile
        name="Nursing Wing B · Cam 04"
        status={status}
        latencyMs={status === "delayed" ? 4000 : undefined}
        timestamp="2026-12-24T01:00:00Z"
        timeZone={String(values.timeZone ?? "UTC")}
        onRetry={values.allowRetry ? () => {} : undefined}
      >
        <div className="flex h-full w-full items-center justify-center bg-neutral-900 text-xs text-neutral-400">
          Simulated camera stream
        </div>
      </CameraTile>
    </div>
  )
}
