"use client"

import { CameraOffIcon as VideoOff } from "@/registry/sightui/icons"
import { SITE_VI } from "@/content/i18n/site-vi"
import { useLang } from "@/lib/i18n"
import { cn } from "@/lib/utils"
import { InsightCard } from "@/registry/sightui/ui/insight-card"

/**
 * "Plain camera" beside "With SightUI + AI". The plain side stays flat and quiet; the AI side is wider
 * and uses the InsightCard component, lit from its own rim.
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
        "grid grid-cols-1 gap-2.5 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]",
        className
      )}
    >
      {/* Plain camera baseline */}
      <div className={cn("flex flex-col gap-2 rounded-2xl border border-border bg-background/40", compact ? "p-3.5" : "p-4 sm:p-5")}>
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

      <div data-ai-glow="" className="flex">
        <InsightCard title={vi ? vi.withAi : "With SightUI + AI"} badge="SightUI" className={cn("w-full", !compact && "sm:p-6")}>
          <p className={cn("font-medium", compact ? "text-[14px]" : "text-[15.5px]")}>{withAi}</p>
        </InsightCard>
      </div>
    </div>
  )
}
