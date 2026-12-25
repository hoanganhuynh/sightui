"use client"

import { Sparkles, VideoOff } from "lucide-react"
import { SITE_VI } from "@/content/i18n/site-vi"
import { useLang } from "@/lib/i18n"
import { cn } from "@/lib/utils"

/**
 * Flat, single-depth 2-column comparison pairing "Plain camera" against "With SightUI + AI"
 * (zero nested cards, zero chromatic dark-glow shadows, >=12px readable scale).
 */
export function SightCompareCards({
  withoutAi,
  withAi,
  compact = false,
  className,
}: {
  withoutAi: string
  withAi: string
  compact?: boolean
  className?: string
}) {
  const lang = useLang()
  const vi = lang === "vi" ? SITE_VI.useCases : null

  return (
    <div
      className={cn(
        "grid grid-cols-1 divide-y divide-border overflow-hidden rounded-xl border border-border bg-card sm:grid-cols-2 sm:divide-x sm:divide-y-0",
        className
      )}
    >
      {/* Plain camera baseline */}
      <div className={cn("flex flex-col gap-2 bg-background/40", compact ? "p-3.5" : "p-4 sm:p-5")}>
        <div className="flex items-center gap-2 text-muted-foreground">
          <VideoOff aria-hidden="true" className="size-4 shrink-0" />
          <span className="text-[12.5px] font-medium">
            {vi ? vi.plainCamera : "Plain camera"}
          </span>
        </div>
        <p className={cn("leading-relaxed text-muted-foreground", compact ? "text-[13.5px]" : "text-[14px]")}>
          {withoutAi}
        </p>
      </div>

      {/* With SightUI + AI */}
      <div className={cn("flex flex-col gap-2 bg-card", compact ? "p-3.5" : "p-4 sm:p-5")}>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-foreground">
            <Sparkles aria-hidden="true" className="size-4 shrink-0 text-[var(--sight-active)]" />
            <span className="text-[12.5px] font-semibold">
              {vi ? vi.withAi : "With SightUI + AI"}
            </span>
          </div>
          <span className="rounded-full border border-border bg-background px-2.5 py-0.5 font-mono text-[11px] font-medium text-foreground">
            SightUI
          </span>
        </div>
        <p className={cn("font-medium leading-relaxed text-foreground", compact ? "text-[13.5px]" : "text-[14px]")}>
          {withAi}
        </p>
      </div>
    </div>
  )
}
