/* eslint-disable @next/next/no-img-element */
"use client"

import { CheckCircle2 } from "lucide-react"
import { CaptureGuide, type CaptureHint, type CaptureState } from "@/registry/sightui/ui/capture-guide"
import { PhoneFrame } from "@/components/site/phone-frame"
import { useLang } from "@/lib/i18n"
import type { Control, DemoValues } from "@/demos/types"

export const controls: Control[] = [
  { name: "state", label: "Capture state", type: "select", options: ["aligning", "requesting", "denied", "unavailable", "ready"], default: "aligning" },
  { name: "hint", label: "Guidance hint", type: "select", options: ["move-closer", "move-back", "center", "hold-still", "more-light"], default: "move-closer" },
  { name: "shape", label: "Reticle shape", type: "select", options: ["rect", "square", "circle"], default: "rect" },
  { name: "progress", label: "Alignment", type: "range", min: 0, max: 1, step: 0.1, default: 0.6 },
]

export function Demo({ values }: { values: DemoValues }) {
  const lang = useLang()
  const state = values.state as CaptureState
  const hint = values.hint as CaptureHint
  const progress = Number(values.progress ?? 0.6)
  const pct = Math.round(progress * 100)

  const stateBadge = (() => {
    if (lang === "vi") {
      if (state === "ready") return "Sẵn sàng"
      if (state === "denied") return "Từ chối"
      if (state === "unavailable") return "Thiếu cam"
      if (state === "requesting") return "Xin quyền"
      return "Đang canh"
    }
    return state
  })()

  return (
    <PhoneFrame
      title={lang === "vi" ? "Capture Guide · Di động" : "Capture Guide · Mobile"}
      statusLabel={stateBadge}
      aiOn={state !== "denied" && state !== "unavailable"}
      cameraArea={
        <CaptureGuide
          state={state}
          hint={hint}
          shape={values.shape as "rect" | "square" | "circle"}
          progress={progress}
          className="h-full"
          labels={
            lang === "vi"
              ? {
                  requesting: "Đang xin quyền dùng camera...",
                  denied: "Chưa có quyền camera. Bật trong cài đặt rồi thử lại.",
                  unavailable: "Không tìm thấy camera trên thiết bị.",
                  ready: "Chuẩn rồi · Giữ nguyên",
                  tryAgain: "Thử lại",
                  hints: {
                    "move-closer": "Đưa máy lại gần hơn",
                    "move-back": "Lùi máy ra xa một chút",
                    center: "Đưa đối tượng vào giữa khung",
                    "hold-still": "Giữ yên điện thoại",
                    "more-light": "Cần thêm ánh sáng",
                  },
                }
              : undefined
          }
          onRetry={() => {}}
        >
          <img
            src="/demo/repair-appliance.webp"
            alt="Opened espresso machine rear panel centered on brass solenoid valve"
            className="h-full w-full object-cover"
          />
        </CaptureGuide>
      }
      bottomSheet={
        <div className="flex flex-col gap-2.5 text-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] font-medium text-foreground">
              {lang === "vi" ? "Tiến độ căn chỉnh" : "Alignment progress"}
            </span>
            <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
              {state === "ready" ? "100%" : `${pct}%`}
            </span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
            <div
              className="h-full rounded-full bg-[var(--sight-active)] transition-all duration-150"
              style={{ width: `${state === "ready" ? 100 : pct}%` }}
            />
          </div>
          <div className="flex items-start gap-2 rounded-xl border border-border bg-card p-3 text-muted-foreground">
            <CheckCircle2
              aria-hidden="true"
              className={`mt-0.5 size-4 shrink-0 ${
                state === "ready" ? "text-[var(--sight-ok)]" : "text-[var(--sight-active)]"
              }`}
            />
            <span>
              {lang === "vi"
                ? "Khung 375×812 giữ khung ngắm ở trên và bảng hướng dẫn ngay vùng chạm ngón cái bên dưới."
                : "Inside a 375×812 phone viewport, reticle coaching stays clear of thumbs while recovery buttons sit in the drawer."}
            </span>
          </div>
        </div>
      }
    />
  )
}
