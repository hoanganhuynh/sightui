"use client"

import { CameraGrid } from "@/registry/sightui/ui/camera-grid"
import { CameraTile } from "@/registry/sightui/ui/camera-tile"
import { AiFeed, type AiInsightChip } from "@/components/site/ai-feed"
import { SCENE_DETECTIONS } from "@/content/scene-detections"
import { useLang } from "@/lib/i18n"
import type { Detection } from "@/registry/sightui/lib/sightui"
import type { Control, DemoValues } from "@/demos/types"

function BrokenStream(): never {
  throw new Error("Simulated stream decode failure")
}

const FEEDS: {
  name: string
  nameVi: string
  src: string
  alt: string
  detections: Detection[]
  insight: AiInsightChip
  insightVi: string
}[] = [
  {
    name: "Checkout",
    nameVi: "Thu ngân",
    src: "/demo/cam-retail.webp",
    alt: "Supermarket checkout aisle feed",
    detections: SCENE_DETECTIONS.retail,
    insight: { level: "warning", text: "Queue 4 · open lane 3" },
    insightVi: "Đợi 4 khách · mở quầy 3",
  },
  {
    name: "Yard gate",
    nameVi: "Cổng bãi",
    src: "/demo/cam-gate.webp",
    alt: "Logistics exit gate feed",
    detections: SCENE_DETECTIONS.gate,
    insight: { level: "info", text: "Box truck exiting · logged 14:23" },
    insightVi: "Xe tải ra cổng · 14:23",
  },
  {
    name: "Wing B",
    nameVi: "Khu B",
    src: "/demo/cam-nursing.webp",
    alt: "Facility corridor feed",
    detections: SCENE_DETECTIONS.nursing,
    insight: { level: "warning", text: "Room 104 door open 6 min" },
    insightVi: "Phòng 104 mở cửa 6 phút",
  },
  {
    name: "Site gate",
    nameVi: "Công trường",
    src: "/demo/construction-traffic.webp",
    alt: "Construction perimeter gate feed",
    detections: SCENE_DETECTIONS.construction,
    insight: { level: "critical", text: "Worker behind reversing truck" },
    insightVi: "Người sau xe đang lùi",
  },
]

export const controls: Control[] = [
  { name: "aiLayer", label: "Show AI layer", type: "toggle", default: true },
  { name: "layout", label: "Grid layout", type: "select", options: ["4", "1", "9"], default: "4" },
  { name: "cameraCount", label: "Cameras", type: "select", options: ["4", "3", "12"], default: "4" },
  { name: "simulateError", label: "Faulty cell", type: "toggle", default: false },
]

export function Demo({ values }: { values: DemoValues }) {
  const lang = useLang()
  const layout = Number(values.layout ?? "4") as 1 | 4 | 9
  const count = Number(values.cameraCount ?? "4")
  const showAi = Boolean(values.aiLayer)

  const cameras = Array.from({ length: count }, (_, i) => {
    const feed = FEEDS[i % FEEDS.length]
    const feedName = lang === "vi" ? feed.nameVi : feed.name
    return {
      id: `cam-${i + 1}`,
      label: `${feedName} ${i + 1}`,
      content:
        values.simulateError && i === 1 ? (
          <BrokenStream />
        ) : (
          <CameraTile
            name={`${feedName} · Cam ${i + 1}`}
            status="live"
            labels={lang === "vi" ? { live: "Trực tiếp" } : undefined}
          >
            <AiFeed
              src={feed.src}
              alt={feed.alt}
              detections={feed.detections}
              insight={{
                ...feed.insight,
                text: lang === "vi" ? feed.insightVi : feed.insight.text,
              }}
              showAi={showAi}
              compact
            />
          </CameraTile>
        ),
    }
  })

  return (
    <div className="flex flex-col gap-2">
      <CameraGrid
        cameras={cameras}
        layout={layout}
        labels={
          lang === "vi"
            ? {
                expand: (label) => `Phóng to ${label}`,
                collapse: "Thu nhỏ",
                previous: "Trước",
                next: "Sau",
                empty: "Ô trống",
                error: "Luồng camera gặp lỗi",
                range: (start, end, total) => `${start}–${end} / ${total}`,
              }
            : undefined
        }
      />
      <p className="text-xs text-muted-foreground">
        {lang === "vi"
          ? showAi
            ? "Có AI: mỗi ô đều nêu rõ việc cần xử lý, giúp 4 màn hình gọn thành 1 danh sách hành động."
            : "Chưa có AI: 4 khung hình câm, người trực phải tự căng mắt theo dõi tất cả."
          : showAi
            ? "With AI: every tile tells the operator what needs attention, so 4 screens read like one to-do list."
            : "Without AI: 4 screens, and the operator has to watch them all."}
      </p>
    </div>
  )
}
