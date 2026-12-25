"use client"

import { Sparkles } from "lucide-react"
import { CameraTile, type CameraStatus } from "@/registry/sightui/ui/camera-tile"
import { AiFeed, LEVEL_DOT } from "@/components/site/ai-feed"
import { SCENE_DETECTIONS } from "@/content/scene-detections"
import { useLang } from "@/lib/i18n"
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

const AI_FACTS_VI = [
  { level: "warning" as const, label: "Phòng 104 mở cửa 6 phút", detail: "Cư dân rời phòng lúc 02:10 · chưa quay lại" },
  { level: "ok" as const, label: "Hành lang thông thoáng", detail: "0 người · chưa ghi nhận té ngã" },
  { level: "info" as const, label: "Đang theo dõi", detail: "Té ngã · đi lạc ban đêm · cửa mở lâu" },
]

export function Demo({ values }: { values: DemoValues }) {
  const lang = useLang()
  const status = values.status as CameraStatus
  const showAi = Boolean(values.aiLayer)
  const offline = status === "offline" || status === "loading"
  const facts = lang === "vi" ? AI_FACTS_VI : AI_FACTS

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-3">
      <CameraTile
        name={lang === "vi" ? "Khu dưỡng lão B · Cam 04" : "Nursing Wing B · Cam 04"}
        status={status}
        latencyMs={status === "delayed" ? 4000 : undefined}
        timestamp="2026-12-24T19:16:00Z"
        timeZone={String(values.timeZone ?? "UTC")}
        labels={
          lang === "vi"
            ? {
                live: "Trực tiếp",
                loading: "Đang kết nối",
                recording: "Đang ghi hình",
                delayed: "Đang trễ",
                offline: "Mất kết nối",
                retry: "Thử lại",
              }
            : undefined
        }
        onRetry={values.allowRetry ? () => {} : undefined}
      >
        <AiFeed
          src="/demo/cam-nursing.webp"
          alt="Senior living corridor security camera feed"
          detections={SCENE_DETECTIONS.nursing}
          insight={{
            level: "warning",
            text:
              lang === "vi"
                ? "Phòng 104 mở cửa 6 phút · chưa thấy quay lại"
                : "Room 104 door open 6 min · resident not back",
          }}
          showAi={showAi}
          dimmed={offline}
        />
      </CameraTile>

      {showAi ? (
        <div className="sight-panel-enter grid gap-2 sm:grid-cols-3">
          {facts.map((f) => (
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
          {lang === "vi"
            ? "Camera thường: chỉ thấy hành lang trống. Bật lớp AI để biết phòng nào cần kiểm tra ngay."
            : "Plain camera: you see a hallway. Turn on the AI layer to see what actually needs attention."}
        </p>
      )}
    </div>
  )
}
