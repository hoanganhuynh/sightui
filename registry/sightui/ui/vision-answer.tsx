"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import type { Evidence, VisionAnswerData } from "@/registry/sightui/lib/sightui"

export type VisionAnswerState = "idle" | "looking" | "answered" | "error"

export type VisionAnswerLabels = {
  placeholder?: string
  ask?: string
  looking?: string
  unsure?: string
  noEvidence?: string
  errorFallback?: string
  retry?: string
  evidencePrefix?: string
}

export type VisionAnswerProps = {
  state: VisionAnswerState
  data?: VisionAnswerData
  onAsk: (question: string) => void
  onEvidence?: (evidence: Evidence) => void
  onRetry?: () => void
  suggestions?: string[]
  errorMessage?: string
  labels?: VisionAnswerLabels
  className?: string
}

function formatSeconds(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds))
  const hours = Math.floor(s / 3600)
  const mins = Math.floor((s % 3600) / 60)
  const secs = s % 60
  if (hours > 0) {
    return `${hours}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`
  }
  return `${mins}:${String(secs).padStart(2, "0")}`
}

/**
 * Natural-language Q&A panel over camera footage with timestamped evidence links and explicit uncertainty.
 */
export function VisionAnswer({
  state,
  data,
  onAsk,
  onEvidence,
  onRetry,
  suggestions,
  errorMessage,
  labels,
  className,
}: VisionAnswerProps) {
  const [question, setQuestion] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (state === "looking") return
    const trimmed = question.trim()
    if (!trimmed) return
    onAsk(trimmed)
  }

  return (
    <div
      data-vision-answer=""
      data-state={state}
      className={cn(
        "flex flex-col gap-3 rounded-[20px] border border-border bg-card p-4 text-card-foreground",
        className
      )}
    >
      <form onSubmit={handleSubmit} className="flex items-center gap-2">
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder={
            labels?.placeholder ?? "Ask about what happened on camera..."
          }
          aria-label={labels?.placeholder ?? "Ask about camera footage"}
          className="h-9 min-w-0 flex-1 rounded-full border border-input bg-background px-4 text-[14px] text-foreground placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        />
        <button
          type="submit"
          disabled={state === "looking"}
          className="inline-flex h-9 min-h-[44px] sm:min-h-9 shrink-0 items-center justify-center rounded-full bg-primary px-4 text-[13px] font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          {state === "looking"
            ? labels?.looking ?? "Looking..."
            : labels?.ask ?? "Ask"}
        </button>
      </form>

      <div aria-live="polite" className="sr-only">
        {state === "looking" ? labels?.looking ?? "Looking at footage" : ""}
      </div>

      {suggestions && suggestions.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {suggestions.map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              disabled={state === "looking"}
              onClick={() => {
                setQuestion(suggestion)
                onAsk(suggestion)
              }}
              className="inline-flex min-h-8 items-center rounded-full border border-border bg-background px-3 py-1 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:pointer-events-none disabled:opacity-50"
            >
              {suggestion}
            </button>
          ))}
        </div>
      )}

      {state === "error" && (
        <div
          role="alert"
          className="flex flex-wrap items-center justify-between gap-2 rounded-[12px] border border-[var(--sight-critical,#F87171)]/40 bg-background px-3.5 py-2.5 text-[13px] text-[var(--sight-critical,#F87171)]"
        >
          <span>{errorMessage ?? labels?.errorFallback ?? "Could not inspect footage."}</span>
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex h-8 items-center rounded-full border border-border px-3 text-xs font-medium text-foreground hover:bg-muted"
            >
              {labels?.retry ?? "Retry"}
            </button>
          )}
        </div>
      )}

      {state === "answered" && data && (
        <div className="flex flex-col gap-2.5 rounded-[12px] border border-border bg-background p-3.5">
          {data.certainty === "unsure" && (
            <div className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[var(--sight-warning,#FBBF24)]/40 px-2.5 py-0.5 text-xs font-medium text-[var(--sight-warning,#FBBF24)]">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-[var(--sight-warning,#FBBF24)]"
              />
              <span>{labels?.unsure ?? "Not sure"}</span>
            </div>
          )}

          <p className="text-[15px] leading-relaxed text-foreground">
            {data.answer}
          </p>

          {data.evidence.length === 0 ? (
            <p className="text-[13px] text-muted-foreground">
              {labels?.noEvidence ?? "No footage to back this up"}
            </p>
          ) : (
            <div className="flex flex-wrap gap-2 pt-0.5">
              {data.evidence.map((ev, idx) => {
                const stamp = formatSeconds(ev.time)
                return (
                  <button
                    key={`${ev.cameraId ?? "cam"}-${ev.time}-${idx}`}
                    type="button"
                    onClick={() => onEvidence?.(ev)}
                    className="inline-flex h-8 items-center gap-1.5 rounded-full border border-border bg-card px-3 text-xs font-medium tabular-nums text-foreground transition-colors hover:border-[var(--sight-active,#60A5FA)] hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    <span>
                      {ev.cameraId
                        ? `${ev.cameraId} · ${stamp}`
                        : `${labels?.evidencePrefix ?? "Frame"} ${stamp}`}
                    </span>
                  </button>
                )
              })}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
