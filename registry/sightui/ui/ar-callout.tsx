"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import { cn } from "@/lib/utils"
import type { Rect, Size } from "@/registry/sightui/lib/sightui"
import {
  AR_GLASS,
  AR_TONE,
  ArSheet,
  ArStroke,
  useArLayer,
  type ArAnchor,
  type ArTone,
} from "@/registry/sightui/ui/ar-layer"

export type ArCalloutSide = "left" | "right" | "top" | "bottom"

export type ArCalloutProps = {
  at: ArAnchor
  title: string
  detail?: string
  icon?: ReactNode
  tone?: ArTone
  side?: ArCalloutSide
  gap?: number
  className?: string
}

const EDGE_PX = 8
/** Side labels sit a little higher than the object, so the leader bends at 45 degrees. */
const RISE_PX = 18
const OPPOSITE: Record<ArCalloutSide, ArCalloutSide> = { left: "right", right: "left", top: "bottom", bottom: "top" }

function place(box: Rect, label: Size, side: ArCalloutSide, gap: number): { x: number; y: number } {
  const cx = box.x + box.width / 2
  const cy = box.y + box.height / 2
  if (side === "left") return { x: box.x - gap - label.width, y: cy - RISE_PX - label.height / 2 }
  if (side === "right") return { x: box.x + box.width + gap, y: cy - RISE_PX - label.height / 2 }
  if (side === "top") return { x: cx - label.width / 2, y: box.y - gap - label.height }
  return { x: cx - label.width / 2, y: box.y + box.height + gap }
}

function isInside(at: { x: number; y: number }, label: Size, view: Size): boolean {
  return (
    at.x >= EDGE_PX &&
    at.y >= EDGE_PX &&
    at.x + label.width <= view.width - EDGE_PX &&
    at.y + label.height <= view.height - EDGE_PX
  )
}

const clamp = (v: number, lo: number, hi: number) => Math.min(Math.max(v, lo), Math.max(lo, hi))

function edgeOf(box: Rect, side: ArCalloutSide): [number, number] {
  const cx = box.x + box.width / 2
  const cy = box.y + box.height / 2
  if (side === "left") return [box.x, cy]
  if (side === "right") return [box.x + box.width, cy]
  if (side === "top") return [cx, box.y]
  return [cx, box.y + box.height]
}

/** Leader line: 45 degrees first, then straight into the label. */
function leaderPath([x1, y1]: [number, number], [x2, y2]: [number, number]): string {
  const run = Math.min(Math.abs(x2 - x1), Math.abs(y2 - y1))
  const [bx, by] = [x1 + Math.sign(x2 - x1) * run, y1 + Math.sign(y2 - y1) * run]
  return `M${x1} ${y1}L${bx} ${by}L${x2} ${y2}`
}

/**
 * Glass label tied to a tracked object by a short line. It flips to the other side when it would leave
 * the picture, and disappears with the object.
 */
export function ArCallout({
  at,
  title,
  detail,
  icon,
  tone = "info",
  side = "right",
  gap = 30,
  className,
}: ArCalloutProps) {
  const { locate, view } = useArLayer()
  const ref = useRef<HTMLDivElement | null>(null)
  const [label, setLabel] = useState<Size | null>(null)
  const box = locate(at)
  const isShown = box !== null

  useEffect(() => {
    const el = ref.current
    if (!el || !isShown) return
    const measure = () => {
      const next = { width: el.offsetWidth, height: el.offsetHeight }
      setLabel((prev) => (prev && prev.width === next.width && prev.height === next.height ? prev : next))
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    return () => observer.disconnect()
  }, [isShown])

  if (!box) return null

  const size = label ?? { width: 0, height: 0 }
  const wanted = place(box, size, side, gap)
  const flipped = place(box, size, OPPOSITE[side], gap)
  const isFlipped = !isInside(wanted, size, view) && isInside(flipped, size, view)
  const usedSide = isFlipped ? OPPOSITE[side] : side
  const free = isFlipped ? flipped : wanted
  const x = clamp(free.x, EDGE_PX, view.width - size.width - EDGE_PX)
  const y = clamp(free.y, EDGE_PX, view.height - size.height - EDGE_PX)
  const from = edgeOf(box, usedSide)
  const to = edgeOf({ x, y, ...size }, OPPOSITE[usedSide])

  return (
    <>
      {label && (
        <ArSheet>
          <ArStroke d={leaderPath(from, to)} tone="neutral" width={1.25} flow />
          <rect x={from[0] - 3.5} y={from[1] - 3.5} width={7} height={7} rx={2} fill={AR_TONE[tone]} stroke="#0B0D0F" strokeOpacity={0.45} />
        </ArSheet>
      )}
      <div
        ref={ref}
        data-ar-callout=""
        data-tone={tone}
        className={cn(
          "absolute left-0 top-0 flex w-max max-w-[min(260px,calc(100%-16px))] items-center gap-2 rounded-[15px] p-[5px] pr-4",
          !icon && "pl-3.5",
          AR_GLASS,
          className
        )}
        style={{ transform: `translate3d(${x}px, ${y}px, 0)`, visibility: label ? "visible" : "hidden" }}
      >
        {icon && (
          <span
            aria-hidden="true"
            className="grid size-8 shrink-0 place-items-center rounded-[10px] [&_svg]:size-4"
            style={{
              color: AR_TONE[tone],
              backgroundImage: `linear-gradient(180deg, color-mix(in srgb, ${AR_TONE[tone]} 8%, transparent), color-mix(in srgb, ${AR_TONE[tone]} 30%, transparent))`,
              boxShadow: `inset 0 0 0 1px color-mix(in srgb, ${AR_TONE[tone]} 32%, transparent)`,
            }}
          >
            {icon}
          </span>
        )}
        <span className="flex min-w-0 flex-col py-0.5">
          <span className="text-[13px] font-semibold leading-tight tracking-[-0.01em] tabular-nums">{title}</span>
          {detail && (
            <span className="hidden text-[11.5px] leading-snug text-white/75 tabular-nums @min-[340px]:block">
              {detail}
            </span>
          )}
        </span>
        <svg aria-hidden="true" viewBox="0 0 12 12" className="absolute right-1 top-1 size-[11px]">
          <path d="M1.5 1.5A9 9 0 0 1 10.5 10.5" fill="none" stroke={AR_TONE[tone]} strokeWidth={2} strokeLinecap="round" />
        </svg>
      </div>
    </>
  )
}
