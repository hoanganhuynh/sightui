/* eslint-disable @next/next/no-img-element */
"use client"

import { CaptureGuide, type CaptureHint, type CaptureState } from "@/registry/sightui/ui/capture-guide"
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

  return (
    <div className="mx-auto h-[340px] w-full max-w-sm">
      <CaptureGuide
        state={values.state as CaptureState}
        hint={values.hint as CaptureHint}
        shape={values.shape as "rect" | "square" | "circle"}
        progress={Number(values.progress ?? 0.6)}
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
    </div>
  )
}
