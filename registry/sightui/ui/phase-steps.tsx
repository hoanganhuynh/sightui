"use client"

import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

export type PhaseTone = "active" | "ok" | "warn" | "critical"

export type PhaseStepItem = {
  id: string
  title: string
  kicker?: string
  detail?: string
  icon?: ReactNode
  tone?: PhaseTone
}

export type PhaseStepsProps = {
  steps: PhaseStepItem[]
  current: string
  onSelect?: (id: string) => void
  variant?: "bar" | "pill"
  label?: string
  className?: string
}

const TONE: Record<PhaseTone, string> = {
  active: "var(--sight-active, #2563eb)",
  ok: "var(--sight-ok, #15803d)",
  warn: "var(--sight-warning, #b45309)",
  critical: "var(--sight-critical, #dc2626)",
}

function StepBody({ step, index, isCurrent }: { step: PhaseStepItem; index: number; isCurrent: boolean }) {
  const color = TONE[step.tone ?? "active"]
  return (
    <>
      <span
        aria-hidden="true"
        className={cn(
          "grid size-9 shrink-0 place-items-center rounded-[11px] text-[13px] font-semibold tabular-nums transition-colors [&_svg]:size-[17px]",
          !isCurrent && "bg-foreground/[0.05] text-muted-foreground"
        )}
        style={
          isCurrent
            ? {
                color,
                backgroundImage: `linear-gradient(180deg, color-mix(in srgb, ${color} 7%, transparent), color-mix(in srgb, ${color} 24%, transparent))`,
                boxShadow: `inset 0 0 0 1px color-mix(in srgb, ${color} 28%, transparent)`,
              }
            : undefined
        }
      >
        {step.icon ?? index + 1}
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        {step.kicker && (
          <span className={cn("text-[11.5px] leading-tight", isCurrent ? "font-medium" : "text-muted-foreground")} style={isCurrent ? { color } : undefined}>
            {step.kicker}
          </span>
        )}
        <span className={cn("text-pretty text-[13.5px] font-semibold leading-snug", isCurrent ? "text-foreground" : "text-muted-foreground")}>
          {step.title}
        </span>
        {step.detail && <span className="text-pretty text-[12.5px] leading-snug text-muted-foreground">{step.detail}</span>}
      </span>
      {isCurrent && (
        <svg aria-hidden="true" viewBox="0 0 14 14" className="absolute right-[5px] top-[5px] size-[13px]">
          <path d="M1.5 1.5A11 11 0 0 1 12.5 12.5" fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" />
        </svg>
      )}
    </>
  )
}

/** What the camera is doing right now, in order. A bar under the picture, or one pill on top of it. */
export function PhaseSteps({
  steps,
  current,
  onSelect,
  variant = "bar",
  label = "Progress",
  className,
}: PhaseStepsProps) {
  const index = Math.max(0, steps.findIndex((s) => s.id === current))
  const active = steps[index]
  if (!active) return null

  if (variant === "pill") {
    return (
      <div
        data-phase-steps="pill"
        role="status"
        className={cn(
          "inline-flex max-w-full items-center gap-2.5 rounded-full bg-[linear-gradient(180deg,rgba(52,55,58,.72),rgba(22,24,26,.8))] py-1.5 pl-2 pr-3.5 text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,.1),inset_0_1px_0_rgba(255,255,255,.2),0_10px_28px_-8px_rgba(0,0,0,.55)] backdrop-blur-xl",
          className
        )}
      >
        <span aria-hidden="true" className="flex items-center gap-1 pl-1">
          {steps.map((s, i) => (
            <span
              key={s.id}
              className={cn("h-1.5 rounded-full transition-[background-color]", i === index ? "w-4 bg-white" : i < index ? "w-1.5 bg-white/70" : "w-1.5 bg-white/25")}
            />
          ))}
        </span>
        <span className="text-[11.5px] tabular-nums text-white/75">{`${index + 1}/${steps.length}`}</span>
        <span className="truncate text-[13px] font-semibold leading-tight">{active.title}</span>
      </div>
    )
  }

  return (
    <div className={cn("@container", className)} data-phase-steps="bar">
      <ol aria-label={label} className="flex flex-col gap-1 rounded-[20px] bg-foreground/[0.035] p-1 shadow-[inset_0_0_0_1px_var(--border)] @xl:flex-row">
        {steps.map((step, i) => {
          const isCurrent = i === index
          const box = cn(
            "relative flex h-full w-full items-start gap-3 rounded-[16px] p-2.5 pr-4 text-left",
            isCurrent && "bg-background shadow-[0_0_0_1px_var(--border),0_8px_20px_-12px_rgba(0,0,0,.35)] dark:bg-foreground/[0.07] dark:shadow-[inset_0_0_0_1px_rgba(255,255,255,.08),inset_0_1px_0_rgba(255,255,255,.1),0_8px_20px_-12px_rgba(0,0,0,.8)]"
          )
          return (
            <li key={step.id} aria-current={isCurrent ? "step" : undefined} className="min-w-0 @xl:flex-1">
              {onSelect ? (
                <button
                  type="button"
                  onClick={() => onSelect(step.id)}
                  className={cn(box, "transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring", !isCurrent && "hover:bg-foreground/[0.05]")}
                >
                  <StepBody step={step} index={i} isCurrent={isCurrent} />
                </button>
              ) : (
                <div className={box}>
                  <StepBody step={step} index={i} isCurrent={isCurrent} />
                </div>
              )}
            </li>
          )
        })}
      </ol>
    </div>
  )
}
