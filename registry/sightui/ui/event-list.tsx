"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { cn } from "@/lib/utils"
import type { CameraEvent } from "@/registry/sightui/lib/sightui"

export type EventListLabels = {
  critical?: string
  warning?: string
  info?: string
  newEvents?: (count: number) => string
  noSnapshot?: string
}

export type EventListProps = {
  events: CameraEvent[]
  loading?: boolean
  cameraNames?: Record<string, string>
  typeLabels?: Record<string, string>
  timeZone?: string
  selectedId?: string | null
  onSelect?: (event: CameraEvent) => void
  emptyMessage?: string
  labels?: EventListLabels
  className?: string
}

function compareIsoDesc(a: string, b: string): number {
  const TemporalApi = (
    globalThis as unknown as {
      Temporal?: {
        Instant?: {
          from: (s: string) => unknown
          compare: (x: unknown, y: unknown) => number
        }
      }
    }
  ).Temporal
  if (TemporalApi?.Instant) {
    try {
      const ia = TemporalApi.Instant.from(a)
      const ib = TemporalApi.Instant.from(b)
      return TemporalApi.Instant.compare(ib, ia)
    } catch {
      // Fallback to Date.parse below if string lacks instant suffix.
    }
  }
  const ta = Date.parse(a)
  const tb = Date.parse(b)
  if (Number.isNaN(ta) || Number.isNaN(tb)) return b.localeCompare(a)
  return tb - ta
}

function formatEventTime(iso: string, timeZone: string): string {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return iso
  try {
    return new Intl.DateTimeFormat("en-GB", {
      timeZone,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    }).format(d)
  } catch {
    return d.toISOString()
  }
}

function SnapshotThumb({
  src,
  alt,
  fallbackText,
}: {
  src?: string
  alt: string
  fallbackText: string
}) {
  const [failed, setFailed] = useState(false)
  if (!src || failed) {
    return (
      <div
        data-snapshot-fallback=""
        className="flex h-12 w-16 shrink-0 items-center justify-center rounded-lg border border-border bg-muted text-[11px] text-muted-foreground"
      >
        {fallbackText}
      </div>
    )
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className="h-12 w-16 shrink-0 rounded-lg border border-border object-cover bg-black"
    />
  )
}

/**
 * Chronological camera event feed that preserves scroll position while operators read older events.
 */
export function EventList({
  events,
  loading = false,
  cameraNames,
  typeLabels,
  timeZone = "UTC",
  selectedId = null,
  onSelect,
  emptyMessage = "No events yet",
  labels,
  className,
}: EventListProps) {
  const scrollerRef = useRef<HTMLDivElement | null>(null)
  const optionRefs = useRef<Array<HTMLDivElement | null>>([])
  const [isScrolledDown, setIsScrolledDown] = useState(false)
  const [focusedIndex, setFocusedIndex] = useState(0)

  const sortedIncoming = useMemo(
    () => [...events].sort((a, b) => compareIsoDesc(a.startedAt, b.startedAt)),
    [events]
  )

  const [displayed, setDisplayed] = useState<CameraEvent[]>(sortedIncoming)
  const [pendingCount, setPendingCount] = useState(0)

  useEffect(() => {
    const scroller = scrollerRef.current
    const scrolledDown = (scroller?.scrollTop ?? 0) > 8

    if (!scrolledDown) {
      setDisplayed(sortedIncoming)
      setPendingCount(0)
      return
    }

    setDisplayed((current) => {
      const currentIds = new Set(current.map((e) => e.id))
      const incomingById = new Map(sortedIncoming.map((e) => [e.id, e]))
      const newOnes = sortedIncoming.filter((e) => !currentIds.has(e.id))
      setPendingCount(newOnes.length)
      // Update existing entries in-place without shifting scroll offsets.
      return current
        .filter((e) => incomingById.has(e.id))
        .map((e) => incomingById.get(e.id)!)
    })
  }, [sortedIncoming])

  const flushPending = () => {
    setDisplayed(sortedIncoming)
    setPendingCount(0)
    setIsScrolledDown(false)
    if (scrollerRef.current) {
      scrollerRef.current.scrollTop = 0
    }
  }

  const handleScroll = () => {
    const top = scrollerRef.current?.scrollTop ?? 0
    const down = top > 8
    setIsScrolledDown(down)
    if (!down && pendingCount > 0) {
      setDisplayed(sortedIncoming)
      setPendingCount(0)
    }
  }

  if (loading) {
    return (
      <div
        aria-busy="true"
        className={cn(
          "flex flex-col gap-2 rounded-[20px] border border-border bg-card p-3",
          className
        )}
      >
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            data-skeleton=""
            className="h-[72px] w-full animate-pulse rounded-[12px] bg-muted motion-reduce:animate-none"
          />
        ))}
      </div>
    )
  }

  const severityLabel = (sev: CameraEvent["severity"]) => {
    if (sev === "critical") return labels?.critical ?? "Critical"
    if (sev === "warning") return labels?.warning ?? "Warning"
    return labels?.info ?? "Info"
  }

  const severityDot = (sev: CameraEvent["severity"]) => {
    if (sev === "critical") return "bg-[var(--sight-critical,#F87171)]"
    if (sev === "warning") return "bg-[var(--sight-warning,#FBBF24)]"
    return "bg-[var(--sight-active,#60A5FA)]"
  }

  return (
    <div
      className={cn(
        "relative flex h-full min-h-0 flex-col overflow-hidden rounded-[20px] border border-border bg-card text-card-foreground",
        className
      )}
    >
      {pendingCount > 0 && isScrolledDown && (
        <div className="pointer-events-none absolute inset-x-0 top-2 z-10 flex justify-center px-3">
          <button
            type="button"
            onClick={flushPending}
            className="pointer-events-auto inline-flex h-8 items-center rounded-full bg-[var(--sight-active,#60A5FA)] px-3.5 text-xs font-medium text-[#121212] shadow-sm transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            {labels?.newEvents
              ? labels.newEvents(pendingCount)
              : `${pendingCount} new events`}
          </button>
        </div>
      )}

      {displayed.length === 0 ? (
        <div className="flex min-h-[160px] items-center justify-center p-6 text-[13px] text-muted-foreground">
          {emptyMessage}
        </div>
      ) : (
        <div
          ref={scrollerRef}
          data-scroll-list=""
          role="listbox"
          aria-label="Camera events"
          onScroll={handleScroll}
          className="flex min-h-0 flex-1 flex-col gap-1.5 overflow-y-auto p-3"
        >
          {displayed.map((ev, index) => {
            const isSelected = selectedId === ev.id
            const camName = cameraNames?.[ev.cameraId] ?? ev.cameraId
            const typeText = typeLabels?.[ev.type] ?? ev.type
            const sevText = severityLabel(ev.severity)

            return (
              <div
                key={ev.id}
                ref={(el) => {
                  optionRefs.current[index] = el
                }}
                role="option"
                aria-selected={isSelected}
                tabIndex={index === focusedIndex ? 0 : -1}
                data-event-id={ev.id}
                onFocus={() => setFocusedIndex(index)}
                onClick={() => {
                  setFocusedIndex(index)
                  onSelect?.(ev)
                }}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault()
                    const next = Math.min(displayed.length - 1, index + 1)
                    setFocusedIndex(next)
                    optionRefs.current[next]?.focus()
                  } else if (e.key === "ArrowUp") {
                    e.preventDefault()
                    const prev = Math.max(0, index - 1)
                    setFocusedIndex(prev)
                    optionRefs.current[prev]?.focus()
                  } else if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault()
                    onSelect?.(ev)
                  }
                }}
                className={cn(
                  "flex cursor-pointer items-center gap-3 rounded-[12px] border p-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                  isSelected
                    ? "border-[var(--sight-active,#60A5FA)] bg-muted/70"
                    : "border-border bg-background hover:bg-muted/40"
                )}
              >
                <SnapshotThumb
                  src={ev.snapshotUrl}
                  alt={`${typeText} on ${camName}`}
                  fallbackText={labels?.noSnapshot ?? "No image"}
                />
                <div className="flex min-w-0 flex-1 flex-col gap-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-[14px] font-medium text-foreground">
                      {typeText}
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-muted-foreground">
                      <span
                        aria-hidden="true"
                        className={cn("size-2 rounded-full", severityDot(ev.severity))}
                      />
                      <span>{sevText}</span>
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                    <span className="truncate">{camName}</span>
                    <time dateTime={ev.startedAt} className="shrink-0 tabular-nums">
                      {formatEventTime(ev.startedAt, timeZone)}
                    </time>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
