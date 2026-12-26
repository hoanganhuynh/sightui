"use client"

import { useId, type ReactNode } from "react"
import { Check, TriangleAlert } from "lucide-react"
import { cn } from "@/lib/utils"

export type StepState = "todo" | "current" | "done" | "problem"

export type ChecklistStep = {
  id: string
  label: string
  detail?: string
  state: StepState
  icon?: ReactNode
}

export type StepChecklistProps = {
  title: string
  steps: ChecklistStep[]
  onToggle?: (id: string) => void
  labels?: Partial<Record<StepState, string>>
  className?: string
}

const DEFAULT_LABELS: Record<StepState, string> = {
  todo: "To do",
  current: "Now",
  done: "Done",
  problem: "Needs attention",
}

function StateMark({ state }: { state: StepState }) {
  if (state === "done") {
    return (
      <span className="grid size-5 place-items-center rounded-full bg-[var(--sight-ok,#15803d)] text-background">
        <Check className="size-3" strokeWidth={3} />
      </span>
    )
  }
  if (state === "problem") return <TriangleAlert className="size-5 text-[var(--sight-warning,#b45309)]" />
  return (
    <span
      className={cn(
        "grid size-5 place-items-center rounded-full border-[1.5px]",
        state === "current" ? "border-[var(--sight-active,#2563eb)]" : "border-foreground/25 border-dashed"
      )}
    >
      {state === "current" && <span className="size-2 rounded-full bg-[var(--sight-active,#2563eb)]" />}
    </span>
  )
}

/** Steps the camera ticks off as it sees them. With `onToggle` people can tick them too. */
export function StepChecklist({ title, steps, onToggle, labels, className }: StepChecklistProps) {
  const uid = useId()
  const text = { ...DEFAULT_LABELS, ...labels }
  const doneCount = steps.filter((s) => s.state === "done").length

  return (
    <section aria-labelledby={`${uid}-title`} data-step-checklist="" className={cn("flex flex-col gap-3", className)}>
      <div className="flex items-center justify-between gap-3">
        <h3 id={`${uid}-title`} className="text-[14px] font-semibold text-foreground">
          {title}
        </h3>
        <span className="text-[12.5px] tabular-nums text-muted-foreground">{`${doneCount}/${steps.length}`}</span>
      </div>
      <span aria-hidden="true" className="flex gap-1">
        {steps.map((s) => (
          <span
            key={s.id}
            className={cn(
              "h-1 flex-1 rounded-full",
              s.state === "done"
                ? "bg-[var(--sight-ok,#15803d)]"
                : s.state === "problem"
                  ? "bg-[var(--sight-warning,#b45309)]"
                  : s.state === "current"
                    ? "bg-[var(--sight-active,#2563eb)]"
                    : "bg-foreground/[0.12]"
            )}
          />
        ))}
      </span>
      <ol className="flex flex-col gap-0.5">
        {steps.map((step) => {
          const isCurrent = step.state === "current"
          const row = cn(
            "relative flex w-full items-start gap-3 rounded-[14px] px-2.5 py-2.5 text-left",
            isCurrent && "bg-foreground/[0.025] shadow-[inset_0_0_0_1px_var(--border)]"
          )
          const body = (
            <>
              <span aria-hidden="true" className="mt-px shrink-0">
                <StateMark state={step.state} />
              </span>
              {step.icon && (
                <span aria-hidden="true" className="mt-0.5 shrink-0 text-muted-foreground [&_svg]:size-4">
                  {step.icon}
                </span>
              )}
              <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className={cn("text-pretty text-[13.5px] leading-snug", isCurrent ? "font-semibold text-foreground" : step.state === "todo" ? "text-muted-foreground" : "text-foreground")}>
                  {step.label}
                </span>
                {step.detail && <span className="text-pretty text-[12.5px] leading-snug text-muted-foreground">{step.detail}</span>}
              </span>
              <span className={cn("mt-0.5 shrink-0 text-[12px] leading-tight", isCurrent ? "font-medium text-[var(--sight-active,#2563eb)]" : step.state === "problem" ? "font-medium text-[var(--sight-warning,#b45309)]" : "text-muted-foreground")}>
                {text[step.state]}
              </span>
            </>
          )
          return (
            <li key={step.id} aria-current={isCurrent ? "step" : undefined} data-state={step.state}>
              {onToggle ? (
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={step.state === "done"}
                  onClick={() => onToggle(step.id)}
                  className={cn(row, "transition-colors hover:bg-foreground/[0.06] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring")}
                >
                  {body}
                </button>
              ) : (
                <div className={row}>{body}</div>
              )}
            </li>
          )
        })}
      </ol>
    </section>
  )
}
