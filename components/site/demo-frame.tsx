"use client"

import { useRef, useState, type CSSProperties } from "react"
import { demos } from "@/demos"
import { getDefaultValues, type DemoValues } from "@/demos/types"
import { SITE_VI } from "@/content/i18n/site-vi"
import { CopyButton } from "@/components/site/copy-button"
import { SegIndicator } from "@/components/site/motion"
import { useLang } from "@/lib/i18n"
import { playSound } from "@/lib/sound"

export function DemoFrame({
  slug,
  usage,
}: {
  slug: string
  usage: string
}) {
  const demo = demos[slug]
  const lang = useLang()
  const viDetail = lang === "vi" ? SITE_VI.componentDetail : null
  const [tab, setTab] = useState<"live" | "code">("live")
  const tabsRef = useRef<HTMLDivElement | null>(null)
  const [values, setValues] = useState<DemoValues>(() =>
    demo ? getDefaultValues(demo.controls) : {}
  )

  if (!demo) {
    return null
  }

  const DemoComponent = demo.Demo
  const controlLabel = (name: string, fallback: string) => {
    if (lang !== "vi") return fallback
    return SITE_VI.demoControls[name as keyof typeof SITE_VI.demoControls] ?? fallback
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-3">
        <div
          ref={tabsRef}
          role="tablist"
          aria-label={lang === "vi" ? "Chế độ xem" : "Preview mode"}
          className="sight-seg inline-flex rounded-full border border-border bg-card p-1"
        >
          <SegIndicator containerRef={tabsRef} activeKey={tab} />
          <button
            type="button"
            role="tab"
            data-seg-item=""
            aria-selected={tab === "live"}
            onClick={() => {
              playSound("tick")
              setTab("live")
            }}
            className={`inline-flex h-7 items-center rounded-full px-3.5 text-xs font-medium transition-colors duration-[250ms] ${
              tab === "live"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {viDetail ? viDetail.liveTab : "Live"}
          </button>
          <button
            type="button"
            role="tab"
            data-seg-item=""
            aria-selected={tab === "code"}
            onClick={() => {
              playSound("tick")
              setTab("code")
            }}
            className={`inline-flex h-7 items-center rounded-full px-3.5 text-xs font-medium transition-colors duration-[250ms] ${
              tab === "code"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {viDetail ? viDetail.codeTab : "Code"}
          </button>
        </div>

        <CopyButton text={usage} label={lang === "vi" ? SITE_VI.copy.copyCode : "Copy code"} />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_272px]">
        <div
          data-demo-stage=""
          className="sight-surface min-w-0 rounded-2xl border border-border bg-card p-4 sm:p-5"
        >
          {tab === "live" ? (
            <DemoComponent values={values} />
          ) : (
            <pre
              tabIndex={0}
              aria-label="Component usage example"
              className="overflow-x-auto rounded-xl border border-border bg-background p-4 font-mono text-xs leading-relaxed text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <code>{usage}</code>
            </pre>
          )}
        </div>

        <aside
          data-controls-panel=""
          aria-label={lang === "vi" ? "Tuỳ chỉnh thành phần" : "Component controls"}
          className="sight-surface flex min-w-0 flex-col gap-4 rounded-2xl border border-border bg-card p-4"
        >
          <div className="flex items-center justify-between border-b border-border/70 pb-3">
            <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              {viDetail ? viDetail.controlsHeading : "Controls"}
            </span>
            <button
              type="button"
              onClick={() => {
                playSound("tick")
                setValues(getDefaultValues(demo.controls))
              }}
              className="rounded-full px-2 py-0.5 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {viDetail ? viDetail.reset : "Reset"}
            </button>
          </div>

          {demo.controls.map((control) => {
            const id = `ctrl-${slug}-${control.name}`
            const current = values[control.name]
            const labelText = controlLabel(control.name, control.label)

            if (control.type === "select") {
              return (
                <div key={control.name} className="flex flex-col gap-1.5">
                  <label
                    htmlFor={id}
                    className="text-[12px] font-medium text-muted-foreground"
                  >
                    {labelText}
                  </label>
                  <div className="relative">
                    <select
                      id={id}
                      value={String(current ?? control.default)}
                      onChange={(e) =>
                        setValues((v) => ({ ...v, [control.name]: e.target.value }))
                      }
                      className="h-9 w-full cursor-pointer appearance-none rounded-xl border border-input bg-secondary/70 pl-3 pr-8 text-[13px] text-foreground transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                    >
                      {control.options.map((opt) => (
                        <option key={opt} value={opt}>
                          {lang === "vi" ? (SITE_VI.demoOptions[opt] ?? opt) : opt}
                        </option>
                      ))}
                    </select>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 16 16"
                      className="pointer-events-none absolute right-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                    >
                      <path d="m4.5 6.5 3.5 3.5 3.5-3.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>
              )
            }

            if (control.type === "range") {
              const num = Number(current ?? control.default)
              const pct =
                control.max > control.min
                  ? ((num - control.min) / (control.max - control.min)) * 100
                  : 0
              return (
                <div key={control.name} className="flex flex-col gap-1">
                  <div className="flex items-center justify-between text-[12px]">
                    <label
                      htmlFor={id}
                      className="font-medium text-muted-foreground"
                    >
                      {labelText}
                    </label>
                    <span className="rounded-md bg-secondary px-1.5 py-0.5 font-mono text-[11px] tabular-nums text-foreground">
                      {num}
                    </span>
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
                    style={{ "--slider-pct": `${pct}%` } as CSSProperties}
                    className="sight-range w-full cursor-pointer accent-[var(--sight-active,#60A5FA)]"
                  />
                </div>
              )
            }

            return (
              <label
                key={control.name}
                htmlFor={id}
                className="flex min-h-9 cursor-pointer items-center justify-between gap-2 rounded-xl border border-border/60 bg-secondary/40 px-3 text-[13px] transition-colors hover:bg-secondary/70"
              >
                <span className="font-medium text-muted-foreground">
                  {labelText}
                </span>
                <input
                  id={id}
                  type="checkbox"
                  checked={Boolean(current)}
                  onChange={(e) =>
                    setValues((v) => ({ ...v, [control.name]: e.target.checked }))
                  }
                  className="sight-checkbox size-4 accent-[var(--sight-active,#60A5FA)]"
                />
              </label>
            )
          })}
        </aside>
      </div>
    </div>
  )
}
