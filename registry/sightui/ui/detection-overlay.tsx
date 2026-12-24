"use client"

import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"
import {
  boxToView,
  fitRect,
  type Detection,
  type Fit,
  type Rect,
  type Size,
} from "@/registry/sightui/lib/sightui"

export type DetectionOverlayProps = {
  media: React.RefObject<HTMLVideoElement | HTMLImageElement | null>
  detections: Detection[]
  fit?: Fit
  frameStyle?: "box" | "corners"
  strokeWidth?: number
  showLabel?: boolean
  showConfidence?: boolean
  lowConfidence?: number
  selectedId?: string | null
  onSelect?: (detection: Detection) => void
  labels?: Record<string, string>
  className?: string
}

type MeasuredSizes = {
  view: Size
  media: Size
}

function readMediaIntrinsicSize(
  el: HTMLVideoElement | HTMLImageElement | null
): Size {
  if (!el) return { width: 0, height: 0 }
  if ("videoWidth" in el) {
    return { width: el.videoWidth, height: el.videoHeight }
  }
  return { width: el.naturalWidth, height: el.naturalHeight }
}

function cornersPath(r: Rect): string {
  const arm = Math.max(4, Math.min(14, r.width * 0.28, r.height * 0.28))
  const x1 = r.x
  const y1 = r.y
  const x2 = r.x + r.width
  const y2 = r.y + r.height

  return [
    `M ${x1} ${y1 + arm} V ${y1} H ${x1 + arm}`,
    `M ${x2 - arm} ${y1} H ${x2} V ${y1 + arm}`,
    `M ${x2} ${y2 - arm} V ${y2} H ${x2 - arm}`,
    `M ${x1 + arm} ${y2} H ${x1} V ${y2 - arm}`,
  ].join(" ")
}

/**
 * SVG overlay rendering normalized detections aligned to video or image elements under `contain`, `cover`, or `fill`.
 */
export function DetectionOverlay({
  media,
  detections,
  fit = "contain",
  frameStyle = "box",
  strokeWidth = 1.5,
  showLabel = true,
  showConfidence = true,
  lowConfidence = 0.5,
  selectedId = null,
  onSelect,
  labels,
  className,
}: DetectionOverlayProps) {
  const svgRef = useRef<SVGSVGElement | null>(null)
  const [sizes, setSizes] = useState<MeasuredSizes>({
    view: { width: 0, height: 0 },
    media: { width: 0, height: 0 },
  })

  useEffect(() => {
    const svg = svgRef.current
    const el = media.current

    const measure = () => {
      const nextView = svg
        ? {
            width: svg.clientWidth || svg.getBoundingClientRect().width,
            height: svg.clientHeight || svg.getBoundingClientRect().height,
          }
        : { width: 0, height: 0 }
      const nextMedia = readMediaIntrinsicSize(media.current)

      setSizes((prev) => {
        if (
          prev.view.width === nextView.width &&
          prev.view.height === nextView.height &&
          prev.media.width === nextMedia.width &&
          prev.media.height === nextMedia.height
        ) {
          return prev
        }
        return { view: nextView, media: nextMedia }
      })
    }

    measure()

    const ro =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => measure())
        : null
    if (ro && svg) ro.observe(svg)
    if (ro && el) ro.observe(el)

    if (el) {
      el.addEventListener("loadedmetadata", measure)
      el.addEventListener("loadeddata", measure)
      el.addEventListener("resize", measure)
      el.addEventListener("load", measure)
    }

    return () => {
      ro?.disconnect()
      if (el) {
        el.removeEventListener("loadedmetadata", measure)
        el.removeEventListener("loadeddata", measure)
        el.removeEventListener("resize", measure)
        el.removeEventListener("load", measure)
      }
    }
  }, [media])

  const frame = fitRect(sizes.media, sizes.view, fit)

  return (
    <svg
      ref={svgRef}
      aria-label="Detections overlay"
      viewBox={
        sizes.view.width > 0 && sizes.view.height > 0
          ? `0 0 ${sizes.view.width} ${sizes.view.height}`
          : undefined
      }
      className={cn(
        "pointer-events-none absolute inset-0 h-full w-full select-none overflow-hidden",
        className
      )}
    >
      {frame &&
        detections.map((d, index) => {
          const r = boxToView(d.box, frame)
          if (
            !Number.isFinite(r.x) ||
            !Number.isFinite(r.y) ||
            !Number.isFinite(r.width) ||
            !Number.isFinite(r.height)
          ) {
            return null
          }

          const isLow = d.confidence < lowConfidence
          const isSelected = Boolean(d.id && selectedId && d.id === selectedId)
          const useCorners = isSelected || frameStyle === "corners"
          const isSelectable = Boolean(d.id && onSelect)

          const strokeColor = isSelected
            ? "var(--sight-active, #60A5FA)"
            : isLow
              ? "var(--sight-warning, #FBBF24)"
              : "var(--sight-ok, #4ADE80)"

          const displayLabel = labels?.[d.label] ?? d.label
          const labelParts: string[] = []
          if (showLabel) labelParts.push(displayLabel)
          if (showConfidence) labelParts.push(d.confidence.toFixed(2))
          const badgeText = labelParts.join(" ")
          const badgeWidth = Math.max(24, badgeText.length * 6.8 + 12)
          const badgeHeight = 18
          const badgeX = Math.max(0, Math.min(r.x, Math.max(0, sizes.view.width - badgeWidth)))
          const badgeY = r.y >= badgeHeight + 2 ? r.y - badgeHeight - 2 : r.y + 2

          return (
            <g
              key={d.id ?? `${d.label}-${index}`}
              data-detection=""
              data-id={d.id}
              data-label={d.label}
              data-low={isLow ? "" : undefined}
              data-selected={isSelected ? "" : undefined}
              role={isSelectable ? "button" : undefined}
              tabIndex={isSelectable ? 0 : undefined}
              aria-label={
                isSelectable
                  ? `${displayLabel} ${d.confidence.toFixed(2)}`
                  : undefined
              }
              aria-pressed={isSelectable ? isSelected : undefined}
              className={
                isSelectable
                  ? "pointer-events-auto cursor-pointer outline-none focus-visible:[&>rect:first-child]:outline focus-visible:[&>rect:first-child]:outline-2 focus-visible:[&>rect:first-child]:outline-offset-2 focus-visible:[&>rect:first-child]:outline-[#60A5FA]"
                  : undefined
              }
              onClick={
                isSelectable
                  ? (e) => {
                      e.stopPropagation()
                      onSelect?.(d)
                    }
                  : undefined
              }
              onKeyDown={
                isSelectable
                  ? (e) => {
                      if (e.key === "Enter") {
                        e.preventDefault()
                        onSelect?.(d)
                      } else if (e.key === " ") {
                        e.preventDefault()
                      }
                    }
                  : undefined
              }
              onKeyUp={
                isSelectable
                  ? (e) => {
                      if (e.key === " ") {
                        e.preventDefault()
                        onSelect?.(d)
                      }
                    }
                  : undefined
              }
            >
              <rect
                x={r.x}
                y={r.y}
                width={r.width}
                height={r.height}
                fill="transparent"
                stroke={useCorners ? "none" : strokeColor}
                strokeWidth={strokeWidth}
                strokeDasharray={isLow && !useCorners ? "5 4" : undefined}
              />
              {useCorners && (
                <path
                  d={cornersPath(r)}
                  fill="none"
                  stroke={strokeColor}
                  strokeWidth={Math.max(strokeWidth, isSelected ? 2 : strokeWidth)}
                  strokeDasharray={isLow ? "5 4" : undefined}
                  strokeLinecap="square"
                />
              )}
              {badgeText.length > 0 && (
                <g data-badge="" className="pointer-events-none">
                  <rect
                    x={badgeX}
                    y={badgeY}
                    width={badgeWidth}
                    height={badgeHeight}
                    rx={4}
                    fill="#121212"
                    fillOpacity={0.92}
                    stroke={isSelected ? strokeColor : "rgba(255,255,255,0.12)"}
                    strokeWidth={0.75}
                  />
                  <text
                    x={badgeX + 6}
                    y={badgeY + 12.5}
                    fill={isLow ? "#FBBF24" : isSelected ? "#60A5FA" : "#EDEDED"}
                    fontSize={11}
                    fontWeight={500}
                    fontFamily="Inter, ui-sans-serif, system-ui, sans-serif"
                    style={{ fontVariantNumeric: "tabular-nums" }}
                  >
                    {badgeText}
                  </text>
                </g>
              )}
            </g>
          )
        })}
    </svg>
  )
}
