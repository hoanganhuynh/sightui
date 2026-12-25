"use client"

import Link from "next/link"
import { useRef, useState } from "react"
import { siteConfig } from "@/content/site"
import { components } from "@/content/components"
import { localizeComponent } from "@/content/i18n/components-vi"
import { SITE_VI } from "@/content/i18n/site-vi"
import { ComponentPreview } from "@/components/site/component-preview"
import { ComponentDomainIcon, ContextIcon } from "@/components/site/sight-icons"
import { SegIndicator } from "@/components/site/motion"
import { useLang } from "@/lib/i18n"
import { playSound } from "@/lib/sound"

const MODE_SPOTLIGHT: Record<(typeof siteConfig.modes)[number]["id"], string> = {
  watch: "camera-grid",
  aim: "capture-guide",
  supervise: "machine-status",
  glance: "glance-cue",
}

export function FourModesSection() {
  const lang = useLang()
  const vi = lang === "vi" ? SITE_VI.fourModes : null
  const [activeId, setActiveId] = useState<(typeof siteConfig.modes)[number]["id"]>("watch")
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const listRef = useRef<HTMLDivElement | null>(null)

  const activeMode =
    siteConfig.modes.find((m) => m.id === activeId) ?? siteConfig.modes[0]
  const matchingComponents = components
    .filter((c) => c.mode === activeMode.id || c.mode === "shared")
    .map((c) => localizeComponent(c, lang))

  const moveFocus = (nextIdx: number) => {
    const mode = siteConfig.modes[nextIdx]
    playSound("tick")
    setActiveId(mode.id)
    tabRefs.current[nextIdx]?.focus()
  }

  return (
    <section className="w-full border-t border-border/60 py-14">
      <div className="sight-container">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-2xl font-medium tracking-[-0.02em] text-foreground sm:text-3xl">
            {vi ? vi.title : "One core, four ways to look"}
          </h2>
          <p className="mt-1.5 text-[15px] text-muted-foreground">
            {vi ? vi.subtitle : "Grouped by operator attention rather than hardware vendor."}
          </p>
        </div>

        <div
          ref={listRef}
          role="tablist"
          aria-label="Four camera viewing modes"
          className="sight-seg inline-flex flex-wrap gap-1 rounded-full border border-border bg-card p-1"
        >
          <SegIndicator containerRef={listRef} activeKey={activeId} />
          {siteConfig.modes.map((mode, idx) => {
            const selected = mode.id === activeId
            return (
              <button
                key={mode.id}
                ref={(el) => {
                  tabRefs.current[idx] = el
                }}
                id={`tab-${mode.id}`}
                type="button"
                role="tab"
                data-seg-item=""
                aria-selected={selected}
                aria-controls={`panel-${mode.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => {
                  playSound("tick")
                  setActiveId(mode.id)
                }}
                onKeyDown={(e) => {
                  if (e.key === "ArrowRight") {
                    e.preventDefault()
                    moveFocus((idx + 1) % siteConfig.modes.length)
                  } else if (e.key === "ArrowLeft") {
                    e.preventDefault()
                    moveFocus((idx - 1 + siteConfig.modes.length) % siteConfig.modes.length)
                  } else if (e.key === "Home") {
                    e.preventDefault()
                    moveFocus(0)
                  } else if (e.key === "End") {
                    e.preventDefault()
                    moveFocus(siteConfig.modes.length - 1)
                  }
                }}
                className={`inline-flex h-8 items-center gap-1.5 rounded-full px-3.5 text-[13px] font-medium transition-colors duration-[250ms] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                  selected
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <ContextIcon contextKey={mode.id} />
                <span>{vi ? vi.modes[mode.id].label : mode.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      <div
        key={activeMode.id}
        id={`panel-${activeMode.id}`}
        role="tabpanel"
        aria-labelledby={`tab-${activeMode.id}`}
        className="sight-surface sight-panel-enter mt-6 grid gap-6 rounded-2xl border border-border bg-card p-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-center"
      >
        <div className="flex flex-col gap-3">
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-border bg-secondary px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground">
            <ContextIcon contextKey={activeMode.id} className="size-3" />
            <span>{vi ? vi.modes[activeMode.id].devices : activeMode.devices}</span>
          </span>
          <h3 className="text-xl font-medium tracking-[-0.02em] text-foreground">
            {vi ? `${vi.modes[activeMode.id].label} (${vi.modeSuffix.replace("— ", "")})` : `${activeMode.label} mode`}
          </h3>
          <p className="max-w-xl text-[15px] text-muted-foreground">
            {vi ? vi.modes[activeMode.id].summary : activeMode.summary}
          </p>

          <div className="mt-2 flex flex-wrap gap-2">
            {matchingComponents.map((c) => (
              <Link
                key={c.slug}
                href={`/components/${c.slug}`}
                className="inline-flex h-8 items-center gap-1.5 rounded-full border border-border bg-secondary/70 px-3 text-xs font-medium text-foreground transition-colors hover:border-[var(--sight-active)] hover:bg-secondary"
              >
                <ComponentDomainIcon slug={c.slug} className="size-3.5 text-muted-foreground" />
                <span>{c.title}</span>
              </Link>
            ))}
          </div>
        </div>

        <div className="min-w-0">
          <ComponentPreview slug={MODE_SPOTLIGHT[activeMode.id]} />
        </div>
      </div>
      </div>
    </section>
  )
}
