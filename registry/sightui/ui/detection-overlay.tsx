"use client"

import { useEffect, useLayoutEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"
import { arrangeLabels, textWidth } from "@/registry/sightui/lib/label-layout"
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
  showIcon?: boolean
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

const ANOMALY_RE =
  /\b(missing|missed|unscanned|low stock|uncapped|no cap|defect|fault|crack|cracked|dent|scratch|leak|sparks|hot-work|fire|alert|bare hand|damp|stain|overdue)\b/i

type GlyphKind =
  | "shirt"
  | "phone"
  | "bag"
  | "box"
  | "drink"
  | "food"
  | "car"
  | "truck"
  | "bike"
  | "person"
  | "hazard"
  | "tool"
  | "structure"
  | "camera"
  | "nature"
  | "music"
  | "sport"
  | "game"
  | "medical"
  | "reticle"

function inferGlyphKind(rawLabel: string): GlyphKind {
  const s = rawLabel.toLowerCase()
  if (/(t-shirt|shirt|coat|overshirt|trouser|pant|sneaker|shoe|outfit|collar|glove|garment|cloth)/.test(s)) {
    return "shirt"
  }
  if (/(phone case|clear case|iphone|phone|charger|tablet|pos\b|screen|cable|laptop|monitor)/.test(s)) {
    return "phone"
  }
  if (/(tote|gift|bag|cart|basket|items|purse|handbag|suitcase|leather|stitch|buckle|wallet|backpack)/.test(s)) {
    return "bag"
  }
  if (/(chess|pawn|knight|king|queen|boardgame|fen\b|brick|lego)/.test(s)) {
    return "game"
  }
  if (/(parcel|box|carton|pallet|bin\b|crate|tray|shelf|rack|drawer|package|closet)/.test(s)) {
    return "box"
  }
  if (/(cup|drink|coffee|latte|pitcher|bottle|\bcap\b|jar\b|sauce|water|minibar|milk|tea|glass\b)/.test(s)) {
    return "drink"
  }
  if (/(bowl|noodle|brisket|broth|meat|veg|scallion|tofu|egg|berry|food|dish|cutting board|chopping|knife|fridge|meal|rice)/.test(s)) {
    return "food"
  }
  if (/(cyclist|bike|bicycle|scooter)/.test(s)) {
    return "bike"
  }
  if (/(truck|trailer|van\b|forklift|lorry)/.test(s)) {
    return "truck"
  }
  if (/(\bcar\b|sedan|pickup|bumper|vehicle|\bev\b|dent|wheel|tire|hatchback)/.test(s)) {
    return "car"
  }
  if (/(spark|hot-work|weld|fire|thermal|heat|drum|fuel|breaker|fault|leak)/.test(s)) {
    return "hazard"
  }
  if (/(crane|hook|valve|coil|pipe|hose|nut\b|wrench|solder|pcb|outlet|panel|wire)/.test(s)) {
    return "tool"
  }
  if (/(camera|mirrorless|lens|mount|drone|solar|cell\b|robot|amr)/.test(s)) {
    return "camera"
  }
  if (/(leaf|plant|tomato|canopy|blight|ladybug|insect|cat\b|dog\b|pet\b|litter)/.test(s)) {
    return "nature"
  }
  if (/(guitar|fret|chord|piano|music|violin)/.test(s)) {
    return "music"
  }
  if (/(racket|ball|swing|court|net\b|golf|barbell|dumbbell)/.test(s)) {
    return "sport"
  }
  if (/(skin|pore|pigment|mole|nail|medicine|pill|clinic)/.test(s)) {
    return "medical"
  }
  if (/(person|worker|welder|shopper|cashier|barista|pedestrian|lifter|player|presenter|student|hand|posture|knee|hip|ankle|wrist|mouth|eye|face|armrest)/.test(s)) {
    return "person"
  }
  if (/(ppe|hardhat|helmet|slab|bim|wall|door|room|bed|floor|ceiling|pillar|gate|barrier|cone|cabin|relief|facade|arch|sign|plate)/.test(s)) {
    return "structure"
  }
  return "reticle"
}

function renderGlyphSvg(kind: GlyphKind, color: string) {
  const common = {
    fill: "none",
    stroke: color,
    strokeWidth: 2.1,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  }
  switch (kind) {
    case "shirt":
      return (
        <path
          {...common}
          d="M8.5 4h7l4.5 3.5-2.4 3.4-2.6-1.4V20h-6V9.5L6.4 10.9 4 7.5 8.5 4Z"
        />
      )
    case "phone":
      return (
        <>
          <rect {...common} x="6.5" y="2.5" width="11" height="19" rx="2.5" />
          <line {...common} x1="10.5" y1="18" x2="13.5" y2="18" />
        </>
      )
    case "bag":
      return (
        <>
          <path {...common} d="M5.5 8.5h13l-1 11.5h-11L5.5 8.5Z" />
          <path {...common} d="M9 8.5V6a3 3 0 0 1 6 0v2.5" />
        </>
      )
    case "box":
      return (
        <>
          <path {...common} d="M12 2.5 20.5 7v10L12 21.5 3.5 17V7L12 2.5Z" />
          <path {...common} d="M3.5 7 12 11.5 20.5 7M12 11.5v10" />
        </>
      )
    case "drink":
      return (
        <>
          <path {...common} d="M7.5 7h9l-1 13.5h-7L7.5 7Z" />
          <path {...common} d="M6 7h12M10 3.5h4V7" />
        </>
      )
    case "food":
      return (
        <>
          <path {...common} d="M3.5 12.5h17a8.5 8.5 0 0 1-17 0Z" />
          <path {...common} d="M8.5 5.5c0 1.5 1.5 1.5 1.5 3M14 5.5c0 1.5 1.5 1.5 1.5 3" />
        </>
      )
    case "car":
      return (
        <>
          <path {...common} d="M4.5 14 6.5 8.5h11L19.5 14v4h-15v-4Z" />
          <circle {...common} cx="7.5" cy="18" r="1.8" />
          <circle {...common} cx="16.5" cy="18" r="1.8" />
        </>
      )
    case "truck":
      return (
        <>
          <rect {...common} x="2.5" y="6" width="12" height="10" rx="1" />
          <path {...common} d="M14.5 9.5h4l3 3.5V16h-7V9.5Z" />
          <circle {...common} cx="7" cy="18" r="1.8" />
          <circle {...common} cx="18" cy="18" r="1.8" />
        </>
      )
    case "bike":
      return (
        <>
          <circle {...common} cx="6.5" cy="16.5" r="3.2" />
          <circle {...common} cx="17.5" cy="16.5" r="3.2" />
          <path {...common} d="M6.5 16.5 10.5 9h5l2 7.5M10.5 9l2.5 7.5" />
        </>
      )
    case "person":
      return (
        <>
          <circle {...common} cx="12" cy="6.5" r="3" />
          <path {...common} d="M6 20c0-3.5 2.7-6 6-6s6 2.5 6 6" />
        </>
      )
    case "hazard":
      return (
        <>
          <path {...common} d="M12 3.5 21 19.5H3L12 3.5Z" />
          <line {...common} x1="12" y1="10" x2="12" y2="14" />
          <circle cx="12" cy="17" r="1.1" fill={color} />
        </>
      )
    case "tool":
      return (
        <path
          {...common}
          d="M14.7 6.3a4.5 4.5 0 0 0-5.8 5.8L4 17l3 3 4.9-4.9a4.5 4.5 0 0 0 5.8-5.8l-2.6 2.6-2-2 2.6-2.6Z"
        />
      )
    case "camera":
      return (
        <>
          <path {...common} d="M3.5 8.5h3l1.8-2.5h7.4l1.8 2.5h3v10.5h-17V8.5Z" />
          <circle {...common} cx="12" cy="13.5" r="3.2" />
        </>
      )
    case "nature":
      return (
        <path
          {...common}
          d="M5 19c7 0 14-4.5 14-14-9.5 0-14 7-14 14Zm0 0 7-7"
        />
      )
    case "music":
      return (
        <>
          <path {...common} d="M9 18V6l10-2v12" />
          <circle {...common} cx="6.5" cy="18" r="2.5" />
          <circle {...common} cx="16.5" cy="16" r="2.5" />
        </>
      )
    case "sport":
      return (
        <>
          <circle {...common} cx="12" cy="12" r="8.5" />
          <path {...common} d="M6.5 5.5c3.5 3.5 3.5 9.5 0 13M17.5 5.5c-3.5 3.5-3.5 9.5 0 13" />
        </>
      )
    case "game":
      return (
        <rect {...common} x="4.5" y="4.5" width="15" height="15" rx="2.5" />
      )
    case "medical":
      return (
        <path {...common} d="M9.5 4h5v5.5H20v5h-5.5V20h-5v-5.5H4v-5h5.5V4Z" />
      )
    case "structure":
      return (
        <>
          <rect {...common} x="4" y="5" width="16" height="15" rx="1.5" />
          <path {...common} d="M9 5v15M15 5v15M4 12h16" />
        </>
      )
    default:
      return (
        <>
          <circle {...common} cx="12" cy="12" r="6.5" />
          <path {...common} d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3" />
        </>
      )
  }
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
  showIcon = true,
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

  // Boxes move with every frame, so labels are laid out again after each render.
  useLayoutEffect(() => arrangeLabels(svgRef.current, sizes.view))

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
          const isAnomaly = ANOMALY_RE.test(d.label)
          const isSelected = Boolean(d.id && selectedId && d.id === selectedId)
          const useCorners = isSelected || frameStyle === "corners"
          const isSelectable = Boolean(d.id && onSelect)

          const strokeColor = isSelected
            ? "var(--sight-active, #60A5FA)"
            : isLow || isAnomaly
              ? "var(--sight-warning, #FBBF24)"
              : "var(--sight-ok, #4ADE80)"

          const iconColor = isSelected
            ? "#60A5FA"
            : isLow || isAnomaly
              ? "#FBBF24"
              : "#4ADE80"

          const displayLabel = labels?.[d.label] ?? d.label
          const labelParts: string[] = []
          if (showLabel) labelParts.push(displayLabel)
          if (showConfidence) labelParts.push(d.confidence.toFixed(2))
          const badgeText = labelParts.join(" ")
          const hasIcon = showIcon && badgeText.length > 0
          const iconLead = hasIcon ? 15 : 0
          const badgeWidth = Math.max(26, textWidth(badgeText, 11) + 17 + iconLead)
          const badgeHeight = 21
          const badgeX = Math.max(0, Math.min(r.x, Math.max(0, sizes.view.width - badgeWidth)))
          const badgeY = r.y >= badgeHeight + 3 ? r.y - badgeHeight - 3 : r.y + 3
          const glyphKind = hasIcon ? inferGlyphKind(d.label) : "reticle"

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
                rx={2}
                fill={iconColor}
                fillOpacity={isSelected ? 0.1 : isLow || isAnomaly ? 0.075 : 0.035}
                stroke={useCorners ? "none" : strokeColor}
                strokeOpacity={isSelected ? 0.9 : 0.52}
                strokeWidth={strokeWidth * 0.9}
                strokeDasharray={(isLow || isAnomaly) && !useCorners ? "5 4" : undefined}
              />
              <path
                d={cornersPath(r)}
                fill="none"
                stroke={strokeColor}
                strokeWidth={Math.max(1.85, isSelected ? strokeWidth + 0.8 : strokeWidth + 0.4)}
                strokeLinecap="square"
              />
              {badgeText.length > 0 && (
                <g
                  data-badge=""
                  data-priority={isSelected ? 3 : isLow || isAnomaly ? 2 : 0}
                  className="pointer-events-none"
                >
                  <rect
                    x={badgeX}
                    y={badgeY}
                    width={badgeWidth}
                    height={badgeHeight}
                    rx={5.5}
                    fill="#09090B"
                    fillOpacity={0.92}
                    stroke={
                      isSelected
                        ? strokeColor
                        : isAnomaly || isLow
                          ? "rgba(251,191,36,0.55)"
                          : "rgba(255,255,255,0.18)"
                    }
                    strokeWidth={0.9}
                  />
                  <rect
                    x={badgeX + 2.5}
                    y={badgeY + 4.5}
                    width={2}
                    height={badgeHeight - 9}
                    rx={1}
                    fill={iconColor}
                  />
                  {hasIcon && (
                    <g
                      data-badge-icon={glyphKind}
                      transform={`translate(${(badgeX + 7).toFixed(1)} ${(badgeY + 4.75).toFixed(1)}) scale(0.48)`}
                    >
                      {renderGlyphSvg(glyphKind, iconColor)}
                    </g>
                  )}
                  <text
                    x={badgeX + 8.5 + iconLead}
                    y={badgeY + 14.2}
                    fill={isLow || isAnomaly ? "#FBBF24" : isSelected ? "#93C5FD" : "#F4F4F5"}
                    fontSize={11}
                    fontWeight={500}
                    fontFamily="var(--font-sans), Inter, ui-sans-serif, system-ui, sans-serif"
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
