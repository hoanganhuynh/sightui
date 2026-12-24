"use client"

import { cn } from "@/lib/utils"

export type CameraStatus =
  | "loading"
  | "live"
  | "recording"
  | "delayed"
  | "offline"

export type CameraTileLabels = {
  loading?: string
  live?: string
  recording?: string
  delayed?: string
  offline?: string
  retry?: string
}

export type CameraTileProps = {
  name: string
  status: CameraStatus
  children?: React.ReactNode
  timestamp?: string
  timeZone?: string
  latencyMs?: number
  onRetry?: () => void
  labels?: CameraTileLabels
  className?: string
}

function formatWallClock(iso: string, timeZone: string): string {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return iso
  try {
    return new Intl.DateTimeFormat("en-GB", {
      timeZone,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      timeZoneName: "short",
      hour12: false,
    }).format(date)
  } catch {
    return date.toISOString()
  }
}

/**
 * Single camera feed tile showing stream name, semantic status badge, localized timestamp, and offline retry.
 */
export function CameraTile({
  name,
  status,
  children,
  timestamp,
  timeZone = "UTC",
  latencyMs,
  onRetry,
  labels,
  className,
}: CameraTileProps) {
  const statusText = (() => {
    switch (status) {
      case "loading":
        return labels?.loading ?? "Connecting"
      case "live":
        return labels?.live ?? "Live"
      case "recording":
        return labels?.recording ?? "Recording"
      case "delayed": {
        const base = labels?.delayed ?? "Delayed"
        if (typeof latencyMs === "number" && Number.isFinite(latencyMs)) {
          return `${base} ${Math.round(latencyMs / 1000)} s`
        }
        return base
      }
      case "offline":
        return labels?.offline ?? "Offline"
    }
  })()

  const dotColor =
    status === "offline"
      ? "bg-[var(--sight-critical,#F87171)]"
      : status === "delayed" || status === "loading"
        ? "bg-[var(--sight-warning,#FBBF24)]"
        : status === "recording"
          ? "bg-[var(--sight-critical,#F87171)]"
          : "bg-[var(--sight-ok,#4ADE80)]"

  return (
    <div
      data-camera-tile=""
      data-status={status}
      className={cn(
        "relative flex flex-col overflow-hidden rounded-[12px] border border-border bg-card text-card-foreground",
        className
      )}
    >
      <div className="relative aspect-video w-full overflow-hidden bg-black">
        <div
          data-dimmed={status === "offline" ? "" : undefined}
          className={cn(
            "h-full w-full",
            status === "offline" && "opacity-35 grayscale"
          )}
        >
          {children}
        </div>

        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between gap-2 p-2.5">
          <span className="truncate rounded-md bg-[#121212]/90 px-2 py-1 text-[13px] font-medium text-[#EDEDED]">
            {name}
          </span>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-[#121212]/90 px-2 py-1 text-xs font-medium text-[#EDEDED] tabular-nums">
            <span
              aria-hidden="true"
              className={cn("size-2 shrink-0 rounded-full", dotColor)}
            />
            <span>{statusText}</span>
          </span>
        </div>

        {status === "offline" && onRetry && (
          <div className="absolute inset-0 flex items-center justify-center">
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex h-9 min-h-[44px] sm:min-h-9 items-center justify-center rounded-full border border-white/20 bg-[#121212]/95 px-4 text-[13px] font-medium text-[#EDEDED] transition-colors hover:bg-[#1A1A1A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
            >
              {labels?.retry ?? "Retry"}
            </button>
          </div>
        )}
      </div>

      {timestamp && (
        <div className="flex items-center justify-between border-t border-border px-3 py-1.5 text-xs text-muted-foreground">
          <time dateTime={timestamp} className="tabular-nums">
            {formatWallClock(timestamp, timeZone)}
          </time>
        </div>
      )}
    </div>
  )
}
