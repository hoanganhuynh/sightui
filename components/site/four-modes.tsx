"use client"

import Link from "next/link"
import { useRef, useState } from "react"
import { siteConfig } from "@/content/site"
import { components } from "@/content/components"

export function FourModesSection() {
  const [activeId, setActiveId] = useState<(typeof siteConfig.modes)[number]["id"]>("watch")
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])

  const activeMode =
    siteConfig.modes.find((m) => m.id === activeId) ?? siteConfig.modes[0]
  const matchingComponents = components.filter(
    (c) => c.mode === activeMode.id || c.mode === "shared"
  )

  const moveFocus = (nextIdx: number) => {
    const mode = siteConfig.modes[nextIdx]
    setActiveId(mode.id)
    tabRefs.current[nextIdx]?.focus()
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-2xl font-medium tracking-[-0.02em] text-foreground sm:text-3xl">
            One core, four ways to look
          </h2>
          <p className="mt-1.5 text-[15px] text-muted-foreground">
            Grouped by operator attention rather than hardware vendor.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Four camera viewing modes"
          className="inline-flex flex-wrap gap-1.5 rounded-full border border-border bg-card p-1"
        >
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
                aria-selected={selected}
                aria-controls={`panel-${mode.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveId(mode.id)}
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
                className={`inline-flex h-8 items-center rounded-full px-3.5 text-[13px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                  selected
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {mode.label}
              </button>
            )
          })}
        </div>
      </div>

      <div
        id={`panel-${activeMode.id}`}
        role="tabpanel"
        aria-labelledby={`tab-${activeMode.id}`}
        className="mt-6 rounded-[20px] border border-border bg-card p-6"
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
          <h3 className="text-lg font-medium text-foreground">
            {activeMode.label} — {activeMode.devices}
          </h3>
        </div>
        <p className="mt-2 max-w-2xl text-[15px] text-muted-foreground">
          {activeMode.summary}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {matchingComponents.map((c) => (
            <Link
              key={c.slug}
              href={`/components/${c.slug}`}
              className="inline-flex h-8 items-center rounded-full border border-border bg-background px-3.5 text-xs font-medium text-foreground transition-colors hover:border-[var(--sight-active,#60A5FA)]"
            >
              {c.title}
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
