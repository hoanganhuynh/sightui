"use client"

import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { cn } from "@/lib/utils"
import {
  boxToView,
  fitRect,
  type Detection,
  type Fit,
  type Point,
  type Rect,
  type Size,
} from "@/registry/sightui/lib/sightui"

export type ArTone = "neutral" | "info" | "ok" | "warn" | "critical"

/** What a mark is attached to: a detection id, a detection label, or a point in 0 to 1 picture units. */
export type ArAnchor = string | Point

export type ArLayerProps = {
  media: React.RefObject<HTMLVideoElement | HTMLImageElement | null>
  detections?: Detection[]
  fit?: Fit
  children: ReactNode
  className?: string
}

/** Light tones that stay readable on footage in both themes. Override with the CSS variables. */
export const AR_TONE: Record<ArTone, string> = {
  neutral: "var(--sight-ar-neutral, #F4F5F6)",
  info: "var(--sight-ar-info, #7CC7FF)",
  ok: "var(--sight-ar-ok, #7BEDB0)",
  warn: "var(--sight-ar-warn, #FFB84D)",
  critical: "var(--sight-ar-critical, #FF7A6B)",
}

export const AR_GLASS =
  "bg-[linear-gradient(180deg,rgba(52,55,58,.72),rgba(22,24,26,.8))] text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,.1),inset_0_1px_0_rgba(255,255,255,.2),0_10px_28px_-8px_rgba(0,0,0,.55)] backdrop-blur-xl"

/** Solid white reading chip. It is the one bright thing on the picture, so keep it for numbers. */
export const AR_CHIP =
  "inline-flex w-max items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-[12.5px] font-semibold leading-none text-[#111315] tabular-nums shadow-[0_6px_18px_-4px_rgba(0,0,0,.5)]"

export type ArLayerState = {
  /** Where the picture itself sits inside the layer, in CSS pixels. */
  frame: Rect
  view: Size
  detections: Detection[]
  media: ArLayerProps["media"]
  toView: (point: Point) => Point
  /** Box of an anchor in CSS pixels, or null when the object is not in this frame. */
  locate: (at: ArAnchor) => Rect | null
}

const ArLayerContext = createContext<ArLayerState | null>(null)

export function useArLayer(): ArLayerState {
  const state = useContext(ArLayerContext)
  if (!state) throw new Error("AR marks must be placed inside <ArLayer>")
  return state
}

const AR_CSS = `
@keyframes sight-ar-pulse{from{transform:scale(.45);opacity:.95}to{transform:scale(1.3);opacity:0}}
@keyframes sight-ar-turn{to{transform:rotate(1turn)}}
@keyframes sight-ar-chase{0%,60%,100%{opacity:.18}22%{opacity:.95}}
@keyframes sight-ar-flow{from{stroke-dashoffset:112}to{stroke-dashoffset:0}}
[data-ar-layer][data-paused="true"] *{animation-play-state:paused!important}
@media (prefers-reduced-motion:reduce){[data-ar-layer] *{animation:none!important}}
`

function readMediaSize(el: HTMLVideoElement | HTMLImageElement | null): Size {
  if (!el) return { width: 0, height: 0 }
  return "videoWidth" in el
    ? { width: el.videoWidth, height: el.videoHeight }
    : { width: el.naturalWidth, height: el.naturalHeight }
}

const isSame = (a: Size, b: Size) => a.width === b.width && a.height === b.height

/**
 * The transparent stage for AR marks. It measures the picture inside its element, turns 0 to 1 model
 * coordinates into pixels, and freezes every mark while the video is paused.
 */
export function ArLayer({ media, detections, fit = "contain", children, className }: ArLayerProps) {
  const rootRef = useRef<HTMLDivElement | null>(null)
  const [sizes, setSizes] = useState<{ view: Size; media: Size }>({
    view: { width: 0, height: 0 },
    media: { width: 0, height: 0 },
  })
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    const root = rootRef.current
    const el = media.current
    if (!root || !el) return
    const measure = () => {
      const next = {
        view: { width: root.clientWidth, height: root.clientHeight },
        media: readMediaSize(media.current),
      }
      setSizes((prev) => (isSame(prev.view, next.view) && isSame(prev.media, next.media) ? prev : next))
    }
    const syncPaused = () => setIsPaused("paused" in el && el.paused)
    measure()
    syncPaused()
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(measure)
    observer?.observe(root)
    const sizeEvents = ["loadedmetadata", "loadeddata", "resize", "load"]
    const playEvents = ["play", "playing", "pause", "ended"]
    sizeEvents.forEach((name) => el.addEventListener(name, measure))
    playEvents.forEach((name) => el.addEventListener(name, syncPaused))
    return () => {
      observer?.disconnect()
      sizeEvents.forEach((name) => el.removeEventListener(name, measure))
      playEvents.forEach((name) => el.removeEventListener(name, syncPaused))
    }
  }, [media])

  const state = useMemo<ArLayerState | null>(() => {
    const frame = fitRect(sizes.media, sizes.view, fit)
    if (!frame) return null
    const items = detections ?? []
    const toView = ([x, y]: Point): Point => [frame.x + x * frame.width, frame.y + y * frame.height]
    return {
      frame,
      view: sizes.view,
      detections: items,
      media,
      toView,
      locate: (at) => {
        if (typeof at !== "string") {
          const [x, y] = toView(at)
          return { x, y, width: 0, height: 0 }
        }
        const wanted = at.toLowerCase()
        const found = items.find((d) => d.id === at) ?? items.find((d) => d.label.toLowerCase() === wanted)
        return found ? boxToView(found.box, frame) : null
      },
    }
  }, [sizes, fit, detections, media])

  return (
    <div
      ref={rootRef}
      data-ar-layer=""
      data-paused={isPaused}
      className={cn("pointer-events-none absolute inset-0 select-none overflow-hidden @container", className)}
    >
      <style href="sightui-ar" precedence="default">
        {AR_CSS}
      </style>
      {state && <ArLayerContext.Provider value={state}>{children}</ArLayerContext.Provider>}
    </div>
  )
}

/** One drawing sheet in layer pixels. Marks stack in the order they are written. */
export function ArSheet({ children }: { children: ReactNode }) {
  const { view } = useArLayer()
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${view.width} ${view.height}`}
      className="absolute inset-0 h-full w-full overflow-hidden"
    >
      {children}
    </svg>
  )
}

/** Hairline with a dark seat, so it reads on bright footage. `flow` sends a short pulse along it. */
export function ArStroke({
  d,
  tone,
  width = 1.75,
  dash,
  flow = false,
}: {
  d: string
  tone: ArTone
  width?: number
  dash?: string
  flow?: boolean
}) {
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} stroke="#0B0D0F" strokeOpacity={0.38} strokeWidth={width + 2} strokeDasharray={dash} />
      <path d={d} stroke={AR_TONE[tone]} strokeWidth={width} strokeDasharray={dash} />
      {flow && (
        <path
          d={d}
          stroke="#fff"
          strokeWidth={width + 0.75}
          pathLength={100}
          strokeDasharray="12 100"
          style={{ animation: "sight-ar-flow 2.6s cubic-bezier(.4,0,.2,1) infinite" }}
        />
      )}
    </g>
  )
}
