"use client"

import type { ReactNode } from "react"
import { Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"

export type InsightCardProps = {
  title: string
  children?: ReactNode
  status?: "ready" | "thinking"
  icon?: ReactNode
  badge?: string
  actions?: ReactNode
  labels?: { thinking?: string }
  className?: string
}

/*
 * One wide gradient turns behind the card and a soft cover hides its middle, so colour only spills in from
 * the rim. Only `transform` moves, so the gradient is painted once. Recolour with --insight-a to --insight-d.
 */
const INSIGHT_CSS = `
.sight-insight{--glow-1:var(--insight-a,#2f7bff);--glow-2:var(--insight-b,#a855f7);--glow-3:var(--insight-c,#ec4899);--glow-4:var(--insight-d,#f59e0b);--glow-power:.62;position:relative;isolation:isolate;overflow:hidden;background:var(--card);box-shadow:0 16px 36px -24px rgba(9,9,11,.45)}
.dark .sight-insight{--glow-power:1}
.sight-insight-light{position:absolute;z-index:-2;left:50%;top:50%;width:150%;aspect-ratio:1;margin:-75% 0 0 -75%;opacity:var(--glow-power);background:conic-gradient(var(--glow-1),var(--glow-2) 12%,var(--glow-3) 22%,var(--glow-4) 30%,transparent 42%,transparent 52%,var(--glow-3) 64%,var(--glow-2) 72%,var(--glow-1) 80%,transparent 92%,var(--glow-1))}
.sight-insight::before{content:"";position:absolute;z-index:-1;inset:11px;border-radius:12px;background:color-mix(in srgb,var(--card) 95%,transparent);filter:blur(8px)}
.sight-insight::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--foreground) 13%,transparent),inset 0 1px 0 rgba(255,255,255,.2)}
.sight-insight-line{transform-origin:left;background:linear-gradient(90deg,color-mix(in srgb,var(--foreground) 24%,transparent),color-mix(in srgb,var(--foreground) 8%,transparent))}
@media (prefers-reduced-motion:no-preference){.sight-insight-light{animation:sight-insight-turn 10s linear infinite}[aria-busy="true"]>.sight-insight-light{animation-duration:3.2s}.sight-insight-line{animation:sight-insight-read 1.6s ease-in-out infinite alternate}}
@keyframes sight-insight-turn{to{transform:rotate(1turn)}}
@keyframes sight-insight-read{from{transform:scaleX(.55)}to{transform:scaleX(1)}}
`

/** What the AI suggests, lit from its own rim so it stands out from plain panels. */
export function InsightCard({
  title,
  children,
  status = "ready",
  icon,
  badge,
  actions,
  labels,
  className,
}: InsightCardProps) {
  const isThinking = status === "thinking"
  return (
    <section
      aria-label={title}
      aria-busy={isThinking}
      data-insight-card=""
      className={cn("sight-insight flex flex-col gap-3 rounded-[20px] p-5", className)}
    >
      <style href="sightui-insight" precedence="default">
        {INSIGHT_CSS}
      </style>
      <span aria-hidden="true" className="sight-insight-light" />
      <div className="flex items-center justify-between gap-3">
        <span className="flex min-w-0 items-center gap-2.5 text-[14px] font-semibold text-foreground">
          <span aria-hidden="true" className="shrink-0 [&_svg]:size-[18px]">
            {icon ?? <Sparkles />}
          </span>
          {title}
        </span>
        {badge && (
          <span className="shrink-0 rounded-full bg-foreground/[0.07] px-2.5 py-1 text-[11.5px] font-medium leading-none text-foreground">
            {badge}
          </span>
        )}
      </div>
      <div aria-live="polite" className="text-pretty text-[15px] leading-relaxed text-foreground">
        {isThinking ? (
          <div className="flex flex-col gap-2.5">
            <span className="text-[14px] text-muted-foreground">{labels?.thinking ?? "Looking…"}</span>
            {["92%", "70%"].map((width) => (
              <span key={width} aria-hidden="true" className="sight-insight-line h-2 rounded-full" style={{ width }} />
            ))}
          </div>
        ) : (
          children
        )}
      </div>
      {actions && !isThinking && <div className="flex flex-wrap items-center gap-2 pt-1">{actions}</div>}
    </section>
  )
}
