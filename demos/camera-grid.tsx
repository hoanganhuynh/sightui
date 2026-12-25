"use client"

import { CameraGrid } from "@/registry/sightui/ui/camera-grid"
import { CameraTile } from "@/registry/sightui/ui/camera-tile"
import { AiFeed, type AiInsightChip } from "@/components/site/ai-feed"
import { SCENE_DETECTIONS } from "@/content/scene-detections"
import type { Detection } from "@/registry/sightui/lib/sightui"
import type { Control, DemoValues } from "@/demos/types"

function BrokenStream(): never {
  throw new Error("Simulated stream decode failure")
}

const FEEDS: {
  name: string
  src: string
  alt: string
  detections: Detection[]
  insight: AiInsightChip
}[] = [
  {
    name: "Checkout",
    src: "/demo/cam-retail.webp",
    alt: "Supermarket checkout aisle feed",
    detections: SCENE_DETECTIONS.retail,
    insight: { level: "warning", text: "Queue 4 · open lane 3" },
  },
  {
    name: "Yard gate",
    src: "/demo/cam-gate.webp",
    alt: "Logistics exit gate feed",
    detections: SCENE_DETECTIONS.gate,
    insight: { level: "info", text: "Box truck exiting · logged 14:23" },
  },
  {
    name: "Wing B",
    src: "/demo/cam-nursing.webp",
    alt: "Facility corridor feed",
    detections: SCENE_DETECTIONS.nursing,
    insight: { level: "warning", text: "Room 104 door open 6 min" },
  },
  {
    name: "Site gate",
    src: "/demo/construction-traffic.webp",
    alt: "Construction perimeter gate feed",
    detections: SCENE_DETECTIONS.construction,
    insight: { level: "critical", text: "Worker behind reversing truck" },
  },
]

export const controls: Control[] = [
  { name: "aiLayer", label: "Show AI layer", type: "toggle", default: true },
  { name: "layout", label: "Grid layout", type: "select", options: ["4", "1", "9"], default: "4" },
  { name: "cameraCount", label: "Cameras", type: "select", options: ["4", "3", "12"], default: "4" },
  { name: "simulateError", label: "Faulty cell", type: "toggle", default: false },
]

export function Demo({ values }: { values: DemoValues }) {
  const layout = Number(values.layout ?? "4") as 1 | 4 | 9
  const count = Number(values.cameraCount ?? "4")
  const showAi = Boolean(values.aiLayer)

  const cameras = Array.from({ length: count }, (_, i) => {
    const feed = FEEDS[i % FEEDS.length]
    return {
      id: `cam-${i + 1}`,
      label: `${feed.name} ${i + 1}`,
      content:
        values.simulateError && i === 1 ? (
          <BrokenStream />
        ) : (
          <CameraTile name={`${feed.name} · Cam ${i + 1}`} status="live">
            <AiFeed
              src={feed.src}
              alt={feed.alt}
              detections={feed.detections}
              insight={feed.insight}
              showAi={showAi}
              compact
            />
          </CameraTile>
        ),
    }
  })

  return (
    <div className="flex flex-col gap-2">
      <CameraGrid cameras={cameras} layout={layout} />
      <p className="text-xs text-muted-foreground">
        {showAi
          ? "With AI: every tile tells the operator what needs attention, so 4 screens read like one to-do list."
          : "Without AI: 4 screens, and the operator has to watch them all."}
      </p>
    </div>
  )
}
