"use client"

import { useState } from "react"
import { demos } from "@/demos"
import { getDefaultValues, type DemoValues } from "@/demos/types"
import { CopyButton } from "@/components/site/copy-button"

export function DemoFrame({
  slug,
  usage,
}: {
  slug: string
  usage: string
}) {
  const demo = demos[slug]
  const [tab, setTab] = useState<"live" | "code">("live")
  const [values, setValues] = useState<DemoValues>(() =>
    demo ? getDefaultValues(demo.controls) : {}
  )

  if (!demo) {
    return null
  }

  const DemoComponent = demo.Demo

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Preview mode"
          className="inline-flex rounded-full border border-border bg-card p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === "live"}
            onClick={() => setTab("live")}
            className={`inline-flex h-7 items-center rounded-full px-3.5 text-xs font-medium transition-colors ${
              tab === "live"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Live
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "code"}
            onClick={() => setTab("code")}
            className={`inline-flex h-7 items-center rounded-full px-3.5 text-xs font-medium transition-colors ${
              tab === "code"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Code
          </button>
        </div>

        <CopyButton text={usage} label="Copy code" />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_260px]">
        <div
          data-demo-stage=""
          className="min-w-0 rounded-[20px] border border-border bg-card p-4 sm:p-5"
        >
          {tab === "live" ? (
            <DemoComponent values={values} />
          ) : (
            <pre
              tabIndex={0}
              aria-label="Component usage example"
              className="overflow-x-auto rounded-[12px] bg-background p-4 text-xs leading-relaxed text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <code>{usage}</code>
            </pre>
          )}
        </div>

        <aside
          data-controls-panel=""
          aria-label="Component controls"
          className="flex min-w-0 flex-col gap-4 rounded-[20px] border border-border bg-card p-4"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Controls
            </span>
            <button
              type="button"
              onClick={() => setValues(getDefaultValues(demo.controls))}
              className="text-xs text-muted-foreground hover:text-foreground"
            >
              Reset
            </button>
          </div>

          {demo.controls.map((control) => {
            const id = `ctrl-${slug}-${control.name}`
            const current = values[control.name]

            if (control.type === "select") {
              return (
                <div key={control.name} className="flex flex-col gap-1.5">
                  <label
                    htmlFor={id}
                    className="text-[13px] font-medium text-muted-foreground"
                  >
                    {control.label}
                  </label>
                  <select
                    id={id}
                    value={String(current ?? control.default)}
                    onChange={(e) =>
                      setValues((v) => ({ ...v, [control.name]: e.target.value }))
                    }
                    className="h-9 w-full rounded-full border border-input bg-background px-3 text-[13px] text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    {control.options.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              )
            }

            if (control.type === "range") {
              const num = Number(current ?? control.default)
              return (
                <div key={control.name} className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between text-[13px]">
                    <label
                      htmlFor={id}
                      className="font-medium text-muted-foreground"
                    >
                      {control.label}
                    </label>
                    <span className="tabular-nums text-foreground">{num}</span>
                  </div>
                  <input
                    id={id}
                    type="range"
                    min={control.min}
                    max={control.max}
                    step={control.step}
                    value={num}
                    onChange={(e) =>
                      setValues((v) => ({
                        ...v,
                        [control.name]: Number(e.target.value),
                      }))
                    }
                    className="w-full cursor-pointer accent-[var(--sight-active,#60A5FA)]"
                  />
                </div>
              )
            }

            return (
              <label
                key={control.name}
                htmlFor={id}
                className="flex min-h-9 cursor-pointer items-center justify-between gap-2 text-[13px]"
              >
                <span className="font-medium text-muted-foreground">
                  {control.label}
                </span>
                <input
                  id={id}
                  type="checkbox"
                  checked={Boolean(current)}
                  onChange={(e) =>
                    setValues((v) => ({ ...v, [control.name]: e.target.checked }))
                  }
                  className="size-4 accent-[var(--sight-active,#60A5FA)]"
                />
              </label>
            )
          })}
        </aside>
      </div>
    </div>
  )
}
