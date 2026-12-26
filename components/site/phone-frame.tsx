/* eslint-disable @next/next/no-img-element */
"use client"

import type { ReactNode } from "react"
import { Wifi } from "lucide-react"
import { cn } from "@/lib/utils"

export type PhoneFrameProps = {
  /** Short feature or screen title shown in the mobile app bar. */
  title: string
  /** Concise status chip shown opposite the title (e.g. "AI layer on"). */
  statusLabel?: string
  /** Optional live tracked-target counter suffix shown inside the phone header. */
  trackedLabel?: ReactNode
  /** Lights the subtle green camera indicator when AI/camera is active. */
  aiOn?: boolean
  /** Kept for API compatibility. */
  viewportLabel?: string
  /** Upper live camera viewfinder element (video/img/CaptureGuide/overlays). */
  cameraArea: ReactNode
  /** Lower thumb-zone mobile drawer sheet inside the 375×812 viewport. */
  bottomSheet?: ReactNode
  className?: string
}

/**
 * Photorealistic iPhone hardware frame mockup wrapping an exact 375×812
 * interactive mobile Camera AI viewport (with physical side buttons & Dynamic Island lens).
 */
export function PhoneFrame({
  title,
  statusLabel,
  trackedLabel,
  aiOn = true,
  cameraArea,
  bottomSheet,
  className,
}: PhoneFrameProps) {
  return (
    // `isolate` keeps the bezel's z-index inside the mockup, so it never paints over the sticky header.
    <div className={cn("relative isolate mx-auto my-3 w-[88%] max-w-[375px] sm:my-4 sm:w-[375px]", className)}>
      {/* Inner 375x812 screen surface */}
      <div
        data-phone-frame="375x812"
        className="dark sight-surface relative flex w-full aspect-[375/812] sm:h-[812px] sm:w-[375px] flex-col overflow-hidden rounded-[46px] bg-[#09090b] text-[#fafafa] shadow-[0_28px_70px_-16px_rgba(0,0,0,0.72)]"
      >
        {/* iOS top status bar flanking the hardware Dynamic Island cutout */}
        <div className="flex h-[44px] shrink-0 items-center justify-between bg-[#09090b] px-7 pt-2 text-[11.5px]">
          <span className="font-mono font-semibold text-zinc-100 tabular-nums">9:41</span>
          <div className="flex items-center gap-1.5 text-zinc-200">
            <span
              aria-hidden="true"
              className={`size-1.5 rounded-full ${
                aiOn ? "sight-live-pulse bg-[#4ADE80]" : "bg-zinc-600"
              }`}
            />
            <Wifi aria-hidden="true" className="size-3.5 text-zinc-200" />
            <span
              aria-hidden="true"
              className="inline-flex h-2.5 w-5 items-center rounded-[3px] border border-zinc-400 p-[1.5px]"
            >
              <span className="h-full w-3.5 rounded-[1.5px] bg-zinc-100" />
            </span>
          </div>
        </div>

        {/* Mobile app header */}
        <div className="flex shrink-0 items-center justify-between gap-2 border-b border-white/10 bg-[#09090b] px-4 py-2">
          <span className="truncate text-xs font-medium text-zinc-100">{title}</span>
          {(statusLabel || trackedLabel) && (
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/15 bg-[#18181c] px-2.5 py-0.5 font-mono text-[11px] text-zinc-200">
              {statusLabel && <span>{statusLabel}</span>}
              {trackedLabel && (
                <span className="border-l border-white/15 pl-1.5 text-zinc-300 tabular-nums">
                  {trackedLabel}
                </span>
              )}
            </span>
          )}
        </div>

        {/* Live 9:16 camera viewfinder */}
        <div className="relative min-h-[240px] flex-1 overflow-hidden bg-black">
          {cameraArea}
        </div>

        {/* Thumb-reach bottom sheet — clean native iOS surface, zero visible scrollbar */}
        {bottomSheet && (
          <div
            role="region"
            aria-label={`${title} details`}
            tabIndex={0}
            className="sight-no-scrollbar max-h-[44%] shrink-0 overflow-y-auto rounded-t-[22px] border-t border-white/12 bg-[#111114] px-4 pb-2.5 pt-2.5 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#60A5FA]"
          >
            <div
              aria-hidden="true"
              className="mx-auto mb-2.5 h-1 w-9 rounded-full bg-zinc-700/80"
            />
            {bottomSheet}
          </div>
        )}

        {/* iOS home indicator */}
        <div
          aria-hidden="true"
          className="flex shrink-0 justify-center bg-[#111114] pb-2.5 pt-1"
        >
          <span className="h-1 w-28 rounded-full bg-zinc-500" />
        </div>
      </div>

      {/* Photorealistic titanium iPhone hardware frame & Dynamic Island lens overlay */}
      <img
        src="/demo/iphone-frame.webp"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[1.91%] -left-[4.96%] -right-[4.84%] -top-[1.91%] z-30 h-[103.82%] w-[109.8%] max-w-none select-none"
      />
    </div>
  )
}
