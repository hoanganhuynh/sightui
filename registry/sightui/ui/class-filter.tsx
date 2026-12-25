"use client"

import { useId } from "react"
import { cn } from "@/lib/utils"
import type { DetectionFilter } from "@/registry/sightui/lib/sightui"

export type ClassFilterLabels = {
  heading?: string
  selectAll?: string
  emptySelection?: string
  minConfidence?: string
  classes?: Record<string, string>
}

export type ClassFilterProps = {
  classes: { label: string; count: number }[]
  value: DetectionFilter
  onChange: (filter: DetectionFilter) => void
  labels?: ClassFilterLabels
  className?: string
}

/**
 * Filter detected object classes and minimum confidence threshold without hiding unseen classes.
 */
export function ClassFilter({
  classes,
  value,
  onChange,
  labels,
  className,
}: ClassFilterProps) {
  const sliderId = useId()
  const hiddenSet = new Set(value.hidden)
  const visibleCount = classes.filter((c) => !hiddenSet.has(c.label)).length
  const allHidden = classes.length > 0 && visibleCount === 0

  const toggleLabel = (label: string) => {
    const nextHidden = hiddenSet.has(label)
      ? value.hidden.filter((item) => item !== label)
      : [...value.hidden, label]
    onChange({ ...value, hidden: nextHidden })
  }

  return (
    <div
      className={cn(
        "flex w-full min-w-0 flex-col gap-3 rounded-[20px] border border-border bg-card p-4 text-card-foreground",
        className
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[13px] font-medium text-muted-foreground">
          {labels?.heading ?? "Classes"}
        </span>
        {allHidden && (
          <button
            type="button"
            onClick={() => onChange({ ...value, hidden: [] })}
            className="inline-flex h-8 min-h-8 items-center rounded-full border border-border px-3 text-xs font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            {labels?.selectAll ?? "Select all"}
          </button>
        )}
      </div>

      {allHidden && (
        <p className="text-[13px] text-muted-foreground">
          {labels?.emptySelection ?? "No classes selected"}
        </p>
      )}

      <div className="flex flex-wrap gap-2">
        {classes.map((item) => {
          const checked = !hiddenSet.has(item.label)
          const display = labels?.classes?.[item.label] ?? item.label
          return (
            <label
              key={item.label}
              className={cn(
                "inline-flex min-h-9 max-w-full cursor-pointer items-center gap-2 rounded-full border px-3 py-1.5 text-[13px] transition-colors",
                checked
                  ? "border-border bg-background text-foreground"
                  : "border-border/60 bg-transparent text-muted-foreground"
              )}
            >
              <input
                type="checkbox"
                checked={checked}
                onChange={() => toggleLabel(item.label)}
                className="sight-checkbox size-4 shrink-0 accent-[var(--sight-active,#60A5FA)]"
              />
              <span className="truncate">{display}</span>
              <span className="tabular-nums text-xs text-muted-foreground">
                {item.count}
              </span>
            </label>
          )
        })}
      </div>

      <div className="flex flex-col gap-1.5 pt-1">
        <div className="flex items-center justify-between gap-2 text-[13px]">
          <label htmlFor={sliderId} className="text-muted-foreground">
            {labels?.minConfidence ?? "Confidence"}
          </label>
          <span className="font-medium tabular-nums text-foreground">
            {Math.round(value.minConfidence * 100)}%
          </span>
        </div>
        <input
          id={sliderId}
          type="range"
          min={0}
          max={1}
          step={0.05}
          value={value.minConfidence}
          onChange={(e) =>
            onChange({ ...value, minConfidence: Number(e.target.value) })
          }
          style={
            {
              "--slider-pct": `${Math.round(value.minConfidence * 100)}%`,
            } as React.CSSProperties
          }
          className="sight-range w-full cursor-pointer accent-[var(--sight-active,#60A5FA)]"
        />
      </div>
    </div>
  )
}
