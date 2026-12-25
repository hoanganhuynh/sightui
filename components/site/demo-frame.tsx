"use client"

import { useEffect, useId, useRef, useState, type CSSProperties } from "react"
import { Maximize2, RotateCcw, X } from "lucide-react"
import { demos } from "@/demos"
import { getDefaultValues, type DemoValues } from "@/demos/types"
import { SITE_VI } from "@/content/i18n/site-vi"
import { CopyButton } from "@/components/site/copy-button"
import { SegIndicator } from "@/components/site/motion"
import { ViewfinderCorners } from "@/components/site/viewfinder-mark"
import { useLang } from "@/lib/i18n"
import { playSound } from "@/lib/sound"

export function DemoFrame({
  slug,
  title,
  usage,
}: {
  slug: string
  title?: string
  usage: string
}) {
  const demo = demos[slug]
  const lang = useLang()
  const viDetail = lang === "vi" ? SITE_VI.componentDetail : null
  const [tab, setTab] = useState<"live" | "code">("live")
  const [replayKey, setReplayKey] = useState(0)
  const [expanded, setExpanded] = useState(false)
  const tabsRef = useRef<HTMLDivElement | null>(null)
  const dialogRef = useRef<HTMLDialogElement | null>(null)
  const modalTitleId = useId()
  const [values, setValues] = useState<DemoValues>(() =>
    demo ? getDefaultValues(demo.controls) : {}
  )

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return

    const outside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect()
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom
    }

    let pressedOutside = false
    const onDown = (e: PointerEvent) => {
      pressedOutside = outside(e)
    }
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && outside(e)) dialog.close()
    }
    dialog.addEventListener("pointerdown", onDown)
    dialog.addEventListener("pointerup", onUp)
    return () => {
      dialog.removeEventListener("pointerdown", onDown)
      dialog.removeEventListener("pointerup", onUp)
    }
  }, [])

  if (!demo) {
    return null
  }

  const DemoComponent = demo.Demo
  const controlLabel = (name: string, fallback: string) => {
    if (lang !== "vi") return fallback
    return SITE_VI.demoControls[name as keyof typeof SITE_VI.demoControls] ?? fallback
  }

  const replayLabel = viDetail ? viDetail.replayDemo : "Replay demo"
  const expandLabel = viDetail ? viDetail.expandDemo : "Expand preview"
  const closeLabel = viDetail ? viDetail.closeDialog : "Close expanded preview"

  const openModal = () => {
    const dialog = dialogRef.current
    if (!dialog) return
    playSound("tick")
    setExpanded(true)
    if (!dialog.open) {
      dialog.showModal()
    }
  }

  const renderControls = (idPrefix: string) => (
    <>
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
        const id = `${idPrefix}-${slug}-${control.name}`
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
    </>
  )

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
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

        <div className="flex items-center gap-1.5">
          {tab === "live" && (
            <>
              <button
                type="button"
                aria-label={replayLabel}
                title={replayLabel}
                onClick={() => {
                  playSound("tick")
                  setReplayKey((k) => k + 1)
                }}
                className="inline-flex size-9 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <RotateCcw aria-hidden="true" className="size-3.5" />
              </button>
              <button
                type="button"
                aria-label={expandLabel}
                title={expandLabel}
                onClick={openModal}
                className="inline-flex size-9 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <Maximize2 aria-hidden="true" className="size-3.5" />
              </button>
            </>
          )}
          <CopyButton text={usage} label={lang === "vi" ? SITE_VI.copy.copyCode : "Copy code"} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_272px]">
        <div
          data-demo-stage=""
          className="sight-surface relative min-w-0 rounded-2xl border border-border bg-card p-3 sm:p-3.5"
        >
          <ViewfinderCorners size={12} className="text-[var(--optical-reticle)]" />
          {tab === "live" ? (
            <div className="sight-sensor-grid min-w-0 rounded-xl border border-border/70 bg-background p-3.5 sm:p-4">
              <div
                aria-hidden="true"
                className="mb-3 flex select-none items-center justify-between border-b border-border/60 pb-2 font-mono text-[10px] tracking-wider text-muted-foreground"
              >
                <span className="inline-flex items-center gap-1.5">
                  <span className="sight-live-pulse size-1.5 rounded-full bg-[var(--sight-ok)]" />
                  <span>BENCH // {slug.toUpperCase()}</span>
                </span>
                <span>NORM [0..1] · 60Hz</span>
              </div>
              <DemoComponent key={replayKey} values={values} />
            </div>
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
          {renderControls("ctrl")}
        </aside>
      </div>

      <dialog
        ref={dialogRef}
        {...({ closedby: "any" } as Record<string, string>)}
        aria-labelledby={modalTitleId}
        onClose={() => setExpanded(false)}
        className="sight-dialog m-auto max-h-[calc(100dvh-2rem)] w-[min(1080px,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-border bg-card p-0 text-foreground shadow-2xl"
      >
        {expanded && (
          <div className="flex max-h-[calc(100dvh-2rem)] flex-col">
            <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3 sm:px-5">
              <div className="flex min-w-0 items-center gap-2.5">
                <h2 id={modalTitleId} className="truncate text-sm font-medium text-foreground">
                  {title ?? slug}
                </h2>
                <span className="rounded-full border border-border bg-background px-2 py-0.5 font-mono text-[10.5px] text-muted-foreground">
                  {viDetail ? viDetail.liveTab : "Live"}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  aria-label={replayLabel}
                  title={replayLabel}
                  onClick={() => {
                    playSound("tick")
                    setReplayKey((k) => k + 1)
                  }}
                  className="inline-flex size-8 items-center justify-center rounded-full border border-border bg-background text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <RotateCcw aria-hidden="true" className="size-3.5" />
                </button>
                <button
                  type="button"
                  aria-label={closeLabel}
                  title={closeLabel}
                  onClick={() => dialogRef.current?.close()}
                  className="inline-flex size-8 items-center justify-center rounded-full border border-border bg-background text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <X aria-hidden="true" className="size-4" />
                </button>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-4 overflow-y-auto p-4 sm:p-5 lg:grid-cols-[minmax(0,1fr)_272px]">
              <div className="min-w-0 rounded-xl border border-border/70 bg-background p-4 sm:p-5">
                <DemoComponent key={`modal-${replayKey}`} values={values} />
              </div>
              <div className="flex min-w-0 flex-col gap-4 rounded-xl border border-border/70 bg-background p-4">
                {renderControls("modal-ctrl")}
              </div>
            </div>
          </div>
        )}
      </dialog>
    </div>
  )
}
