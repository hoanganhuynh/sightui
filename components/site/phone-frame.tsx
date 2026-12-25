"use client"

import type { ReactNode } from "react"
import { Smartphone } from "lucide-react"
import { cn } from "@/lib/utils"

export type PhoneFrameProps = {
  /** Short feature or screen title shown in the mobile app bar. */
  title: string
  /** Concise status chip shown opposite the title (e.g. "AI layer on"). */
  statusLabel?: string
  /** Lights the subtle green camera indicator inside the notch when AI/camera is active. */
  aiOn?: boolean
  /** Viewport badge string, defaulting to "375×812". */
  viewportLabel?: string
  /** Upper live camera viewfinder element (video/img/CaptureGuide/overlays). */
  cameraArea: ReactNode
  /** Lower thumb-zone mobile drawer sheet inside the 375×812 viewport. */
  bottomSheet?: ReactNode
  className?: string
}

/**
 * Interactive 375×812 mobile camera viewport chassis for handheld phone AI demos and blueprints.
 */
export function PhoneFrame({
  title,
  statusLabel,
  aiOn = true,
  viewportLabel = "375×812",
  cameraArea,
  bottomSheet,
  className,
}: PhoneFrameProps) {
  return (
    <div
      data-phone-frame="375x812"
      className={cn(
        "dark sight-surface relative mx-auto flex w-full max-w-[375px] aspect-[375/812] sm:h-[812px] sm:w-[375px] flex-col overflow-hidden rounded-[42px] border-[5px] border-zinc-800 bg-[#09090b] text-[#fafafa] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.65)] ring-1 ring-black/15 dark:ring-white/15",
        className
      )}
    >
      {/* Top status bar with Dynamic Island & 375x812 spec readout */}
      <div className="flex shrink-0 items-center justify-between bg-[#09090b] px-5 pb-1.5 pt-2.5 text-[11px]">
        <span className="font-mono font-medium text-zinc-200 tabular-nums">9:41</span>
        <div
          aria-hidden="true"
          className="flex h-[20px] w-[88px] items-center justify-end gap-1.5 rounded-full border border-white/10 bg-black px-2"
        >
          <span
            className={`size-1.5 rounded-full ${
              aiOn ? "sight-live-pulse bg-[#4ADE80]" : "bg-zinc-600"
            }`}
          />
          <span className="size-2 rounded-full bg-zinc-800 ring-1 ring-white/15" />
        </div>
        <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-zinc-900 px-2 py-0.5 font-mono text-[10px] text-zinc-200 tabular-nums">
          <Smartphone aria-hidden="true" className="size-2.5 text-zinc-400" />
          {viewportLabel}
        </span>
      </div>

      {/* Mobile app bar */}
      <div className="flex shrink-0 items-center justify-between gap-2 border-b border-white/10 bg-[#09090b] px-4 py-2">
        <span className="truncate text-xs font-medium text-zinc-100">{title}</span>
        {statusLabel && (
          <span className="shrink-0 rounded-full border border-white/15 bg-[#18181c] px-2.5 py-0.5 font-mono text-[10px] text-zinc-200">
            {statusLabel}
          </span>
        )}
      </div>

      {/* Camera viewfinder */}
      <div className="relative min-h-[210px] flex-1 overflow-hidden bg-black">
        {cameraArea}
      </div>

      {/* Thumb-reach bottom sheet */}
      {bottomSheet && (
        <div
          role="region"
          aria-label={`${title} details`}
          tabIndex={0}
          className="max-h-[48%] shrink-0 overflow-y-auto rounded-t-[24px] border-t border-white/15 bg-[#111114] px-4 pb-3 pt-2.5 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#60A5FA]"
        >
          <div
            aria-hidden="true"
            className="mx-auto mb-2.5 h-1 w-9 rounded-full bg-zinc-700"
          />
          {bottomSheet}
        </div>
      )}

      {/* Home indicator */}
      <div
        aria-hidden="true"
        className="flex shrink-0 justify-center bg-[#111114] pb-2 pt-1"
      >
        <span className="h-1 w-28 rounded-full bg-zinc-600" />
      </div>
    </div>
  )
}
