"use client"

import { Sparkles } from "lucide-react"
import { CameraTile, type CameraStatus } from "@/registry/sightui/ui/camera-tile"
import { AiFeed, LEVEL_DOT } from "@/components/site/ai-feed"
import { SCENE_DETECTIONS } from "@/content/scene-detections"
import type { Control, DemoValues } from "@/demos/types"

export const controls: Control[] = [
  { name: "aiLayer", label: "Show AI layer", type: "toggle", default: true },
  { name: "status", label: "Stream status", type: "select", options: ["live", "loading", "recording", "delayed", "offline"], default: "live" },
  { name: "timeZone", label: "Time zone", type: "select", options: ["UTC", "Asia/Ho_Chi_Minh", "America/New_York"], default: "Asia/Ho_Chi_Minh" },
  { name: "allowRetry", label: "Show retry on offline", type: "toggle", default: true },
]

const AI_FACTS = [
  { level: "warning" as const, label: "Room 104 door open 6 min", detail: "Resident left at 02:10 · not back yet" },
  { level: "ok" as const, label: "Corridor clear", detail: "0 people now · no fall detected" },
  { level: "info" as const, label: "Watching for", detail: "Falls · night wandering · open doors" },
]

export function Demo({ values }: { values: DemoValues }) {
  const status = values.status as CameraStatus
  const showAi = Boolean(values.aiLayer)
  const offline = status === "offline" || status === "loading"

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-3">
      <CameraTile
        name="Nursing Wing B · Cam 04"
        status={status}
        latencyMs={status === "delayed" ? 4000 : undefined}
        timestamp="2026-12-24T19:16:00Z"
        timeZone={String(values.timeZone ?? "UTC")}
        onRetry={values.allowRetry ? () => {} : undefined}
      >
        <AiFeed
          src="/demo/cam-nursing.webp"
          alt="Senior living corridor security camera feed"
          detections={SCENE_DETECTIONS.nursing}
          insight={{ level: "warning", text: "Room 104 door open 6 min · resident not back" }}
          showAi={showAi}
          dimmed={offline}
        />
      </CameraTile>

      {showAi ? (
        <div className="sight-panel-enter grid gap-2 sm:grid-cols-3">
          {AI_FACTS.map((f) => (
            <div key={f.label} className="flex flex-col gap-1 rounded-xl border border-border bg-background p-2.5">
              <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-foreground">
                <span className={`size-1.5 shrink-0 rounded-full ${LEVEL_DOT[f.level]}`} />
                {f.label}
              </span>
              <span className="text-[11px] leading-snug text-muted-foreground">{f.detail}</span>
            </div>
          ))}
        </div>
      ) : (
        <p className="flex items-center gap-1.5 rounded-xl border border-dashed border-border px-3 py-2.5 text-[12px] text-muted-foreground">
          <Sparkles aria-hidden="true" className="size-3.5 shrink-0" />
          Plain camera: you see a hallway. Turn on the AI layer to see what actually needs attention.
        </p>
      )}
    </div>
  )
}
