"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

export type MachineMode = "auto" | "awaiting" | "manual" | "stopped" | "lost"

export type MachineRequest = {
  id: string
  title: string
  detail?: string
  expiresAt?: string
}

export type MachineStatusLabels = {
  auto?: string
  awaiting?: string
  manual?: string
  stopped?: string
  lost?: string
  nextPrefix?: string
  approve?: string
  deny?: string
  expired?: string
  stop?: string
  stopLost?: string
  lastSeenPrefix?: string
}

export type MachineStatusProps = {
  name: string
  mode: MachineMode
  doing: string
  next?: string
  reason?: string
  request?: MachineRequest
  onApprove?: (id: string) => void
  onDeny?: (id: string) => void
  onStop?: () => void
  lastSeen?: string
  battery?: number
  latencyMs?: number
  labels?: MachineStatusLabels
  className?: string
}

function formatAge(iso: string, nowMs: number | null): string {
  if (nowMs === null) return iso
  const parsed = Date.parse(iso)
  if (Number.isNaN(parsed)) return iso
  const diffSec = Math.max(0, Math.round((nowMs - parsed) / 1000))
  if (diffSec < 60) return `${diffSec}s ago`
  const mins = Math.floor(diffSec / 60)
  if (mins < 60) return `${mins}m ago`
  const hours = Math.floor(mins / 60)
  return `${hours}h ago`
}

/**
 * Supervisory console card for autonomous robots, drones, and vehicles showing current intent,
 * human approval gates, and immediate stop command.
 * Note: UI stop controls do not replace certified hardware emergency-stop systems.
 */
export function MachineStatus({
  name,
  mode,
  doing,
  next,
  reason,
  request,
  onApprove,
  onDeny,
  onStop,
  lastSeen,
  battery,
  latencyMs,
  labels,
  className,
}: MachineStatusProps) {
  const [nowMs, setNowMs] = useState<number | null>(null)

  useEffect(() => {
    const initTimer = setTimeout(() => {
      setNowMs(Date.now())
    }, 0)

    let expiryTimer: ReturnType<typeof setTimeout> | undefined
    if (request?.expiresAt) {
      const expiryMs = Date.parse(request.expiresAt)
      if (!Number.isNaN(expiryMs) && expiryMs > Date.now()) {
        expiryTimer = setTimeout(
          () => setNowMs(Date.now()),
          expiryMs - Date.now()
        )
      }
    }

    return () => {
      clearTimeout(initTimer)
      if (expiryTimer !== undefined) clearTimeout(expiryTimer)
    }
  }, [request?.expiresAt])

  const isLost = mode === "lost"
  const isExpired = Boolean(
    nowMs !== null &&
      request?.expiresAt &&
      !Number.isNaN(Date.parse(request.expiresAt)) &&
      Date.parse(request.expiresAt) <= nowMs
  )

  const modeText = (() => {
    switch (mode) {
      case "auto":
        return labels?.auto ?? "Autonomous"
      case "awaiting":
        return labels?.awaiting ?? "Needs approval"
      case "manual":
        return labels?.manual ?? "Manual control"
      case "stopped":
        return labels?.stopped ?? "Stopped"
      case "lost":
        return labels?.lost ?? "Connection lost"
    }
  })()

  const dotColor =
    mode === "lost" || mode === "stopped"
      ? "bg-[var(--sight-critical,#F87171)]"
      : mode === "awaiting"
        ? "bg-[var(--sight-warning,#FBBF24)]"
        : mode === "manual"
          ? "bg-[var(--sight-active,#60A5FA)]"
          : "bg-[var(--sight-ok,#4ADE80)]"

  const approvalDisabled = isLost || isExpired

  return (
    <div
      data-machine-status=""
      data-mode={mode}
      className={cn(
        "flex flex-col gap-3 rounded-[20px] border border-border bg-card p-4 text-card-foreground",
        className
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="text-[15px] font-medium text-foreground">{name}</span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-2.5 py-0.5 text-xs font-medium text-foreground">
            <span
              aria-hidden="true"
              className={cn("size-2 rounded-full", dotColor)}
            />
            <span>{modeText}</span>
          </span>
        </div>

        <div className="flex items-center gap-3 text-xs tabular-nums text-muted-foreground">
          {typeof battery === "number" && <span>{Math.round(battery)}%</span>}
          {typeof latencyMs === "number" && (
            <span>{Math.round(latencyMs)} ms</span>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <p className="text-[15px] text-foreground">{doing}</p>
        {next && mode !== "stopped" && (
          <p className="text-[13px] text-muted-foreground">
            {labels?.nextPrefix ?? "Next:"} {next}
          </p>
        )}
        {mode === "stopped" && reason && (
          <p className="text-[13px] text-[var(--sight-critical,#F87171)]">
            {reason}
          </p>
        )}
        {isLost && lastSeen && (
          <p className="text-[13px] tabular-nums text-[var(--sight-critical,#F87171)]">
            {labels?.lastSeenPrefix ?? "Last seen"} {formatAge(lastSeen, nowMs)}
          </p>
        )}
      </div>

      {request && (mode === "awaiting" || isLost) && (
        <div className="flex flex-col gap-2.5 rounded-[12px] border border-border bg-background p-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[14px] font-medium text-foreground">
              {request.title}
            </span>
            {isExpired && (
              <span className="text-xs font-medium text-[var(--sight-warning,#FBBF24)]">
                {labels?.expired ?? "Expired"}
              </span>
            )}
          </div>
          {request.detail && (
            <p className="text-[13px] text-muted-foreground">{request.detail}</p>
          )}
          <div className="flex flex-wrap items-center gap-2 pt-0.5">
            <button
              type="button"
              disabled={approvalDisabled}
              onClick={() => onApprove?.(request.id)}
              className="inline-flex h-9 min-h-[44px] sm:min-h-9 items-center justify-center rounded-full bg-primary px-4 text-[13px] font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:pointer-events-none disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              {labels?.approve ?? "Approve"}
            </button>
            <button
              type="button"
              disabled={approvalDisabled}
              onClick={() => onDeny?.(request.id)}
              className="inline-flex h-9 min-h-[44px] sm:min-h-9 items-center justify-center rounded-full border border-border bg-card px-4 text-[13px] font-medium text-foreground transition-colors hover:bg-muted disabled:pointer-events-none disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              {labels?.deny ?? "Deny"}
            </button>
          </div>
        </div>
      )}

      {onStop && (
        <div className="pt-1">
          <button
            type="button"
            onClick={onStop}
            className="inline-flex h-9 min-h-[44px] sm:min-h-9 w-full items-center justify-center rounded-full border-2 border-[var(--sight-critical,#F87171)] bg-background px-4 text-[13px] font-medium text-[var(--sight-critical,#F87171)] transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            {isLost
              ? labels?.stopLost ?? "Stop (may not reach the machine)"
              : labels?.stop ?? "Stop"}
          </button>
        </div>
      )}
    </div>
  )
}
