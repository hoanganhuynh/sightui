"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { cn } from "@/lib/utils"

export type CueLevel = "info" | "caution" | "urgent"
export type CueDirection = "left" | "right" | "ahead" | "behind"

export type Cue = {
  id: string
  text: string
  level: CueLevel
  direction?: CueDirection
}

export type GlanceCueLabels = {
  directions?: Partial<Record<CueDirection, string>>
  levels?: Partial<Record<CueLevel, string>>
}

export type GlanceCueProps = {
  cues: Cue[]
  infoMs?: number
  cautionMs?: number
  labels?: GlanceCueLabels
  className?: string
}

const PRIORITY: Record<CueLevel, number> = {
  info: 1,
  caution: 2,
  urgent: 3,
}

const DEFAULT_DIRECTIONS: Record<CueDirection, string> = {
  left: "Left",
  right: "Right",
  ahead: "Ahead",
  behind: "Behind",
}

function DirectionArrow({ direction }: { direction: CueDirection }) {
  const rotate =
    direction === "ahead"
      ? 0
      : direction === "right"
        ? 90
        : direction === "behind"
          ? 180
          : 270
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="size-8 shrink-0"
      style={{ transform: `rotate(${rotate}deg)` }}
      fill="none"
      stroke="currentColor"
      strokeWidth={2.25}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 19V5" />
      <path d="m5 12 7-7 7 7" />
    </svg>
  )
}

/**
 * Single high-legibility glanceable HUD cue for automotive and smart-glasses overlays.
 * Note: Glance cues are assistive indicators and do not replace certified safety systems.
 */
export function GlanceCue({
  cues,
  infoMs = 4000,
  cautionMs = 6000,
  labels,
  className,
}: GlanceCueProps) {
  const [dismissedIds, setDismissedIds] = useState<string[]>([])
  const warnedRef = useRef<Set<string>>(new Set())

  useEffect(() => {
    if (process.env.NODE_ENV === "production") return
    for (const cue of cues) {
      const words = cue.text.trim().split(/\s+/).filter(Boolean)
      const key = `${cue.id}:${cue.text}`
      if (words.length > 5 && !warnedRef.current.has(key)) {
        warnedRef.current.add(key)
        console.warn(
          `[SightUI GlanceCue] Cue "${cue.id}" has ${words.length} words; keep glance cues to 5 words or fewer.`
        )
      }
    }
  }, [cues])

  const activeIdsKey = cues.map((c) => c.id).join("\0")

  // Drop dismissed IDs once the caller removes them from `cues` so future cues with the same id can display again.
  useEffect(() => {
    const present = new Set(cues.map((c) => c.id))
    const timer = setTimeout(() => {
      setDismissedIds((prev) => {
        const next = prev.filter((id) => present.has(id))
        return next.length === prev.length ? prev : next
      })
    }, 0)
    return () => clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIdsKey])

  const activeCue = useMemo(() => {
    const dismissed = new Set(dismissedIds)
    let best: Cue | null = null
    for (const cue of cues) {
      if (dismissed.has(cue.id)) continue
      if (!best || PRIORITY[cue.level] > PRIORITY[best.level]) {
        best = cue
      }
    }
    return best
  }, [cues, dismissedIds])

  useEffect(() => {
    if (!activeCue || activeCue.level === "urgent") return
    const ms = activeCue.level === "caution" ? cautionMs : infoMs
    const timer = setTimeout(() => {
      setDismissedIds((prev) =>
        prev.includes(activeCue.id) ? prev : [...prev, activeCue.id]
      )
    }, Math.max(0, ms))
    return () => clearTimeout(timer)
  }, [activeCue, infoMs, cautionMs])

  if (!activeCue) {
    return null
  }

  const levelBorder =
    activeCue.level === "urgent"
      ? "border-[var(--sight-critical,#F87171)] text-[var(--sight-critical,#F87171)]"
      : activeCue.level === "caution"
        ? "border-[var(--sight-warning,#FBBF24)] text-[var(--sight-warning,#FBBF24)]"
        : "border-white/20 text-[#EDEDED]"

  const dirText = activeCue.direction
    ? labels?.directions?.[activeCue.direction] ??
      DEFAULT_DIRECTIONS[activeCue.direction]
    : null

  return (
    <div
      data-cue=""
      data-level={activeCue.level}
      role={activeCue.level === "urgent" ? "alert" : "status"}
      className={cn(
        "inline-flex max-w-full items-center gap-3 rounded-[20px] border-2 bg-[#121212]/95 px-5 py-3.5 text-[#EDEDED]",
        levelBorder,
        className
      )}
    >
      {activeCue.direction && (
        <span className="inline-flex items-center">
          <DirectionArrow direction={activeCue.direction} />
          <span className="sr-only">{dirText}</span>
        </span>
      )}
      <span
        className="font-medium tracking-[-0.02em] text-[#EDEDED]"
        style={{ fontSize: "clamp(32px, 5vw, 40px)", lineHeight: 1.15 }}
      >
        {activeCue.text}
      </span>
    </div>
  )
}
