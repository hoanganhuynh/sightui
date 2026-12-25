"use client"

import { useMemo, useState } from "react"
import { filterDetections, type Detection, type DetectionFilter } from "@/registry/sightui/lib/sightui"
import { ClassFilter } from "@/registry/sightui/ui/class-filter"
import { useLang } from "@/lib/i18n"
import type { Control, DemoValues } from "@/demos/types"

const BASE_DETECTIONS: Detection[] = [
  { id: "1", label: "car", confidence: 0.94, box: [0.1, 0.2, 0.2, 0.2] },
  { id: "2", label: "car", confidence: 0.81, box: [0.4, 0.2, 0.2, 0.2] },
  { id: "3", label: "person", confidence: 0.72, box: [0.7, 0.3, 0.1, 0.3] },
  { id: "4", label: "forklift", confidence: 0.45, box: [0.2, 0.6, 0.2, 0.2] },
]

export const controls: Control[] = [
  { name: "preset", label: "Class list", type: "select", options: ["standard", "twenty", "none-selected"], default: "standard" },
]

export function Demo({ values }: { values: DemoValues }) {
  const lang = useLang()
  const [filter, setFilter] = useState<DetectionFilter>({
    hidden: [],
    minConfidence: 0.5,
  })

  const classes = useMemo(() => {
    if (values.preset === "twenty") {
      return Array.from({ length: 20 }, (_, i) => ({
        label: `sku_item_${i + 1}`,
        count: (i % 5) + 1,
      }))
    }
    return [
      { label: "car", count: 2 },
      { label: "person", count: 1 },
      { label: "forklift", count: 1 },
    ]
  }, [values.preset])

  const effectiveValue =
    values.preset === "none-selected" && filter.hidden.length === 0
      ? { ...filter, hidden: classes.map((c) => c.label) }
      : filter

  const visible = filterDetections(BASE_DETECTIONS, effectiveValue)

  return (
    <div className="flex flex-col gap-3">
      <ClassFilter
        classes={classes}
        value={effectiveValue}
        onChange={setFilter}
        labels={
          lang === "vi"
            ? {
                heading: "Lớp đối tượng",
                selectAll: "Hiện tất cả",
                minConfidence: "Ngưỡng tin cậy",
                emptySelection: "Đã ẩn toàn bộ nhãn đối tượng.",
              }
            : undefined
        }
      />
      <p className="text-xs text-muted-foreground tabular-nums">
        {lang === "vi"
          ? `Đang lọc còn ${visible.length}/${BASE_DETECTIONS.length} đối tượng mẫu trên ngưỡng tin cậy ${Math.round(effectiveValue.minConfidence * 100)}%.`
          : `Passing ${visible.length} of ${BASE_DETECTIONS.length} sample detections above ${Math.round(effectiveValue.minConfidence * 100)}% confidence.`}
      </p>
    </div>
  )
}
