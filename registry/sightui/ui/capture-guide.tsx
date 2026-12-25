"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

export type CaptureState =
  | "requesting"
  | "denied"
  | "unavailable"
  | "aligning"
  | "ready"

export type CaptureHint =
  | "move-closer"
  | "move-back"
  | "center"
  | "hold-still"
  | "more-light"

export type CaptureGuideLabels = {
  requesting?: string
  denied?: string
  unavailable?: string
  ready?: string
  tryAgain?: string
  hints?: Partial<Record<CaptureHint, string>>
}

export type CaptureGuideProps = {
  state: CaptureState
  hint?: CaptureHint
  shape?: "rect" | "square" | "circle"
  progress?: number
  onRetry?: () => void
  labels?: CaptureGuideLabels
  children?: React.ReactNode
  className?: string
}

const DEFAULT_HINTS: Record<CaptureHint, string> = {
  "move-closer": "Move closer",
  "move-back": "Move back",
  center: "Center in frame",
  "hold-still": "Hold still",
  "more-light": "More light needed",
}

/**
 * Framing guide overlay for handheld phone camera capture with debounced screen-reader hints.
 */
export function CaptureGuide({
  state,
  hint,
  shape = "rect",
  progress,
  onRetry,
  labels,
  children,
  className,
}: CaptureGuideProps) {
  const hintText = hint ? labels?.hints?.[hint] ?? DEFAULT_HINTS[hint] : ""
  const [announced, setAnnounced] = useState<{ key: string; text: string }>({
    key: "",
    text: "",
  })

  const liveKey = state === "aligning" ? hintText : ""

  useEffect(() => {
    if (!liveKey) return
    const timer = setTimeout(() => {
      setAnnounced({ key: liveKey, text: liveKey })
    }, 300)
    return () => clearTimeout(timer)
  }, [liveKey])

  const announcedHint =
    state === "aligning" && announced.key === liveKey ? announced.text : ""

  const pct =
    typeof progress === "number" && Number.isFinite(progress)
      ? Math.round(Math.min(1, Math.max(0, progress)) * 100)
      : undefined

  const reticleShapeClass =
    shape === "circle"
      ? "aspect-square w-44 max-h-[48%] rounded-full"
      : shape === "square"
        ? "aspect-square w-48 max-h-[50%] rounded-[16px]"
        : "aspect-[4/3] w-64 max-w-[78%] max-h-[50%] rounded-[16px]"

  const isReady = state === "ready"

  return (
    <div
      data-capture-guide=""
      data-state={state}
      className={cn(
        "relative flex h-full min-h-[220px] w-full flex-col overflow-hidden rounded-[12px] border border-border bg-black text-[#EDEDED]",
        className
      )}
    >
      <div className="absolute inset-0">{children}</div>

      <div className="relative z-10 flex h-full flex-col items-center justify-between gap-2 p-3">
        <div className="w-full max-w-xs">
          {pct !== undefined && (
            <div
              role="progressbar"
              aria-label="Capture progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={pct}
              className="h-1.5 w-full overflow-hidden rounded-full bg-white/20"
            >
              <div
                className="h-full bg-[var(--sight-active,#60A5FA)] transition-[width] duration-200 motion-reduce:transition-none"
                style={{ width: `${pct}%` }}
              />
            </div>
          )}
        </div>

        {(state === "aligning" || state === "ready") && (
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none border-2",
              reticleShapeClass,
              isReady
                ? "border-[var(--sight-ok,#4ADE80)]"
                : "border-white/75 border-dashed"
            )}
          />
        )}

        {(state === "requesting" || state === "denied" || state === "unavailable") && (
          <div className="flex max-w-sm flex-col items-center gap-3 rounded-[20px] border border-white/15 bg-[#121212]/92 p-4 text-center">
            <p className="text-[14px] leading-snug text-[#EDEDED]">
              {state === "requesting"
                ? labels?.requesting ?? "Waiting for camera permission..."
                : state === "denied"
                  ? labels?.denied ??
                    "Camera permission denied. Allow camera access in your browser settings to continue."
                  : labels?.unavailable ?? "No camera found"}
            </p>
            {state === "denied" && onRetry && (
              <button
                type="button"
                onClick={onRetry}
                className="inline-flex h-9 min-h-[44px] sm:min-h-9 items-center justify-center rounded-full bg-[#EDEDED] px-4 text-[13px] font-medium text-[#121212] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
              >
                {labels?.tryAgain ?? "Try again"}
              </button>
            )}
          </div>
        )}

        <div className="flex min-h-8 items-center justify-center">
          {state === "aligning" && hintText && (
            <div
              aria-hidden="true"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#121212]/92 px-3.5 py-1.5 text-[13px] font-medium text-[#EDEDED]"
            >
              <span>{hintText}</span>
            </div>
          )}
          {isReady && (
            <div
              role="status"
              aria-live="polite"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#121212]/92 px-3.5 py-1.5 text-[13px] font-medium text-[#EDEDED]"
            >
              <span
                aria-hidden="true"
                className="size-2 rounded-full bg-[var(--sight-ok,#4ADE80)]"
              />
              <span>{labels?.ready ?? "Got it"}</span>
            </div>
          )}
        </div>
      </div>

      <span aria-live="polite" className="sr-only">
        {state === "aligning" ? announcedHint : ""}
      </span>
    </div>
  )
}
