"use client"

import { fromSupervision, fromUltralytics } from "@/registry/sightui/lib/sightui-adapters"
import { useLang } from "@/lib/i18n"
import type { Control, DemoValues } from "@/demos/types"

const SAMPLES = {
  "ultralytics-pixels": [
    { name: "car", class: 2, confidence: 0.94, track_id: 7, box: { x1: 192, y1: 108, x2: 384, y2: 216 } },
  ],
  "ultralytics-obb": [
    {
      name: "pallet",
      class: 4,
      confidence: 0.89,
      box: { x1: 200, y1: 100, x2: 400, y2: 120, x3: 390, y3: 240, x4: 190, y4: 220 },
    },
  ],
  supervision: [
    { x_min: 192, y_min: 108, x_max: 384, y_max: 216, class_id: 2, confidence: 0.91, tracker_id: 7, class_name: "car", frame_index: 50 },
  ],
  "bad-normalized": [
    { name: "car", class: 2, confidence: 0.94, box: { x1: 0.1, y1: 0.1, x2: 0.2, y2: 0.2 } },
  ],
}

export const controls: Control[] = [
  {
    name: "source",
    label: "Input sample",
    type: "select",
    options: ["ultralytics-pixels", "ultralytics-obb", "supervision", "bad-normalized"],
    default: "ultralytics-pixels",
  },
]

export function Demo({ values }: { values: DemoValues }) {
  const lang = useLang()
  const key = (values.source as keyof typeof SAMPLES) ?? "ultralytics-pixels"
  const raw = SAMPLES[key]

  let outputText = ""
  let isError = false
  try {
    const converted =
      key === "supervision"
        ? fromSupervision(raw, { width: 1920, height: 1080, fps: 25 })
        : fromUltralytics(raw, { width: 1920, height: 1080 })
    outputText = JSON.stringify(converted, null, 2)
  } catch (err) {
    isError = true
    outputText = err instanceof Error ? err.message : String(err)
  }

  return (
    <div className="grid gap-3 md:grid-cols-2">
      <div className="flex flex-col gap-1.5">
        <span className="text-xs font-medium text-muted-foreground">
          {lang === "vi" ? "JSON thô từ model" : "Model JSON input"}
        </span>
        <pre
          tabIndex={0}
          aria-label="Model JSON input"
          className="overflow-x-auto rounded-[12px] border border-border bg-background p-3 text-xs text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          {JSON.stringify(raw, null, 2)}
        </pre>
      </div>
      <div className="flex flex-col gap-1.5">
        <span className="text-xs font-medium text-muted-foreground">
          {isError
            ? "DetectionFormatError"
            : lang === "vi"
              ? "Đầu ra SightUI đã chuẩn hoá"
              : "Normalized SightUI output"}
        </span>
        <pre
          tabIndex={0}
          aria-label={isError ? "DetectionFormatError" : "Normalized SightUI output"}
          className={`overflow-x-auto rounded-[12px] border p-3 text-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
            isError
              ? "border-[var(--sight-critical,#F87171)]/50 bg-background text-[var(--sight-critical,#F87171)]"
              : "border-border bg-background text-foreground"
          }`}
        >
          {outputText}
        </pre>
      </div>
    </div>
  )
}
