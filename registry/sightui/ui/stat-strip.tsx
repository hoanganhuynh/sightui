"use client"

import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

export type StatTone = "neutral" | "active" | "ok" | "warn" | "critical"

export type StatItem = {
  id: string
  label: string
  value: string | number
  detail?: string
  icon?: ReactNode
  tone?: StatTone
  /** 0 to 1. Draws a small measuring scale under the value. */
  progress?: number
}

export type StatStripProps = {
  items: StatItem[]
  label?: string
  className?: string
}

const TONE: Record<StatTone, string> = {
  neutral: "var(--foreground)",
  active: "var(--sight-active, #2563eb)",
  ok: "var(--sight-ok, #15803d)",
  warn: "var(--sight-warning, #b45309)",
  critical: "var(--sight-critical, #dc2626)",
}

const TICKS = "repeating-linear-gradient(90deg, currentColor 0 1.5px, transparent 1.5px 5px)"

function Scale({ value }: { value: number }) {
  const share = Math.min(1, Math.max(0, value))
  return (
    <span aria-hidden="true" data-scale="" className="relative mt-1.5 block h-2 w-full max-w-[120px]">
      <span className="absolute inset-0 text-foreground opacity-20" style={{ backgroundImage: TICKS }} />
      <span className="absolute inset-0" style={{ backgroundImage: TICKS, clipPath: `inset(0 ${(1 - share) * 100}% 0 0)` }} />
    </span>
  )
}

/** The few numbers that matter, right under the picture. Reflows by its own width, not the window. */
export function StatStrip({ items, label = "Live numbers", className }: StatStripProps) {
  if (items.length === 0) return null
  return (
    <div data-stat-strip="" className={cn("@container overflow-hidden rounded-[20px] shadow-[inset_0_0_0_1px_var(--border)]", className)}>
      <dl
        aria-label={label}
        className="-ml-px -mt-px grid grid-cols-2 @2xl:grid-flow-col @2xl:auto-cols-fr @2xl:grid-cols-none"
      >
        {items.map((item) => {
          const color = TONE[item.tone ?? "neutral"]
          return (
            <div key={item.id} data-stat={item.id} className="flex min-w-0 flex-col gap-0.5 border-l border-t border-border px-4 py-3.5">
              <dt className="flex items-center gap-1.5 text-[12px] leading-tight text-muted-foreground [&_svg]:size-3.5 [&_svg]:shrink-0">
                {item.icon && (
                  <span aria-hidden="true" style={{ color: item.tone && item.tone !== "neutral" ? color : undefined }}>
                    {item.icon}
                  </span>
                )}
                {item.label}
              </dt>
              <dd className="text-[19px] font-semibold leading-snug tracking-[-0.02em] tabular-nums" style={{ color }}>
                {item.value}
                {item.progress !== undefined && <Scale value={item.progress} />}
              </dd>
              {item.detail && <dd className="text-pretty text-[12.5px] leading-snug text-muted-foreground">{item.detail}</dd>}
            </div>
          )
        })}
      </dl>
    </div>
  )
}
