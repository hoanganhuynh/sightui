/* eslint-disable @next/next/no-img-element */
"use client"

import { useMemo, useRef } from "react"
import { VisionAiIcon as Sparkles } from "@/registry/sightui/icons"
import type { Detection } from "@/registry/sightui/lib/sightui"
import { DetectionOverlay } from "@/registry/sightui/ui/detection-overlay"

export type AiInsightLevel = "ok" | "info" | "warning" | "critical"

export type AiInsightChip = {
  level: AiInsightLevel
  text: string
}

export const LEVEL_DOT: Record<AiInsightLevel, string> = {
  ok: "bg-[#4ADE80]",
  info: "bg-[#60A5FA]",
  warning: "bg-[#FBBF24]",
  critical: "bg-[#F87171]",
}

/**
 * Demo helper: a real camera still with an optional AI layer on top
 * (boxes + one plain-language insight), so viewers can compare
 * "plain camera" vs "camera + AI" with a single toggle.
 */
export function AiFeed({
  src,
  alt,
  detections = [],
  insight,
  showAi = true,
  dimmed = false,
  compact = false,
}: {
  src: string
  alt: string
  detections?: Detection[]
  insight?: AiInsightChip
  showAi?: boolean
  dimmed?: boolean
  compact?: boolean
}) {
  const imgRef = useRef<HTMLImageElement | null>(null)
  // Strip ids so boxes stay decorative (no nested focus targets inside tiles/grids)
  const boxes = useMemo(
    () => detections.map((d) => ({ ...d, id: undefined })),
    [detections]
  )

  return (
    <div className="relative h-full w-full">
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        className={`h-full w-full object-cover transition-opacity duration-200 ${dimmed ? "opacity-25" : "opacity-100"}`}
      />
      {showAi && !dimmed && boxes.length > 0 && (
        <DetectionOverlay
          media={imgRef}
          detections={boxes}
          fit="cover"
          showConfidence={!compact}
          strokeWidth={compact ? 1.25 : 1.5}
        />
      )}
      {showAi && !dimmed && insight && (
        <div
          className={`sight-panel-enter pointer-events-none absolute inset-x-2 flex items-center gap-1.5 rounded-lg bg-[#09090b]/90 font-medium text-zinc-100 ring-1 ring-white/10 backdrop-blur-sm ${
            compact ? "bottom-1.5 px-2 py-1 text-[11px]" : "bottom-2.5 px-2.5 py-1.5 text-[12px]"
          }`}
        >
          <Sparkles aria-hidden="true" className={compact ? "size-3 shrink-0 text-[#60A5FA]" : "size-3.5 shrink-0 text-[#60A5FA]"} />
          <span className={`size-1.5 shrink-0 rounded-full ${LEVEL_DOT[insight.level]}`} />
          <span className="truncate">{insight.text}</span>
        </div>
      )}
    </div>
  )
}
