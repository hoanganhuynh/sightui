"use client"

import { cn } from "@/lib/utils"

/**
 * 8-bar mini luminance / inference signal histogram used in camera monitor headers.
 */
export function SignalHistogram({ className }: { className?: string }) {
  const bars = [35, 65, 92, 78, 54, 86, 62, 44]
  return (
    <span
      aria-hidden="true"
      className={cn("inline-flex h-3 items-end gap-[1.5px]", className)}
    >
      {bars.map((h, idx) => (
        <span
          key={idx}
          className="w-[2px] rounded-[0.5px] bg-current opacity-75"
          style={{ height: `${h}%` }}
        />
      ))}
    </span>
  )
}

/**
 * Safe-area camera viewfinder overlay placed inside video / thumbnail viewports:
 * 4 subtle white L-corners + center micro-reticle that tightens on card hover.
 */
export function FeedSafeFrame({
  compact = false,
  className,
}: {
  compact?: boolean
  className?: string
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute select-none transition-all duration-200 motion-reduce:transition-none",
        compact
          ? "inset-2.5 opacity-60 group-hover:inset-2 group-hover:opacity-100"
          : "inset-3.5 opacity-70",
        className
      )}
    >
      <span className="absolute left-0 top-0 size-2.5 border-l border-t border-white/65" />
      <span className="absolute right-0 top-0 size-2.5 border-r border-t border-white/65" />
      <span className="absolute bottom-0 left-0 size-2.5 border-b border-l border-white/65" />
      <span className="absolute bottom-0 right-0 size-2.5 border-b border-r border-white/65" />
      <span
        className={cn(
          "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-mono text-white/45 transition-opacity duration-200",
          compact ? "text-[11px] opacity-0 group-hover:opacity-90" : "text-xs"
        )}
      >
        +
      </span>
    </div>
  )
}
