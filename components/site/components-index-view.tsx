"use client"

import { useRef, useState } from "react"
import { components, type Mode } from "@/content/components"
import { MODE_LABELS_VI, SITE_VI } from "@/content/i18n/site-vi"
import { ComponentCard } from "@/components/site/component-card"
import { DocsMobileNav, DocsSidebar } from "@/components/site/docs-sidebar"
import { SegIndicator } from "@/components/site/motion"
import { useLang } from "@/lib/i18n"
import { playSound } from "@/lib/sound"

const MODE_GROUPS: { mode: Mode; label: string }[] = [
  { mode: "shared", label: "Shared primitives" },
  { mode: "watch", label: "Watch — CCTV & monitoring" },
  { mode: "aim", label: "Aim — Handheld phone" },
  { mode: "supervise", label: "Supervise — Robotics & drones" },
  { mode: "glance", label: "Glance — Vehicles & glasses" },
]

const SHORT_LABELS_EN: Record<Mode, string> = {
  shared: "Shared",
  watch: "Watch",
  aim: "Aim",
  supervise: "Supervise",
  glance: "Glance",
}

type FilterKey = "all" | Mode

export function ComponentsIndexView() {
  const lang = useLang()
  const vi = lang === "vi" ? SITE_VI.componentsPage : null
  const [filter, setFilter] = useState<FilterKey>("all")
  const segRef = useRef<HTMLDivElement | null>(null)

  const visibleGroups =
    filter === "all" ? MODE_GROUPS : MODE_GROUPS.filter((g) => g.mode === filter)

  return (
    <div className="w-full px-4 py-8 sm:px-8 lg:px-12">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-[240px_minmax(0,1fr)]">
        <aside className="hidden min-w-0 md:block md:border-r md:border-border/70 md:pr-5">
          <DocsSidebar current="/components" />
        </aside>

        <div className="flex min-w-0 flex-col gap-10">
          <DocsMobileNav title={vi ? vi.title : "Components"} />

          <header className="flex flex-col gap-4 border-b border-border/70 pb-7">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-card px-3 py-1 font-mono text-[11px] font-medium text-muted-foreground">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-[var(--sight-ok,#4ADE80)]" />
              {vi ? vi.badge : "MIT · 11 Components"}
            </div>
            <h1 className="text-[34px] font-medium leading-[1.08] tracking-[-0.035em] text-foreground sm:text-[46px]">
              {vi ? vi.title : "Components"}
              <sup className="ml-2 font-mono text-[15px] font-medium text-muted-foreground">
                {components.length}
              </sup>
            </h1>
            <p className="max-w-2xl text-pretty text-[16px] leading-relaxed text-muted-foreground">
              {vi
                ? vi.description
                : "Free, MIT-licensed React components for interfaces that look through cameras — from multi-stream control rooms to glanceable smart glasses."}
            </p>

            <div
              ref={segRef}
              role="group"
              aria-label={vi ? vi.filterAria : "Filter components by mode"}
              className="sight-seg inline-flex w-fit max-w-full flex-wrap gap-1 rounded-2xl border border-border bg-card p-1 sm:rounded-full"
            >
              <SegIndicator containerRef={segRef} activeKey={filter} />
              <button
                type="button"
                data-seg-item=""
                aria-pressed={filter === "all"}
                onClick={() => {
                  playSound("tick")
                  setFilter("all")
                }}
                className={`inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-[12px] font-medium transition-colors duration-[250ms] ${
                  filter === "all"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <span>{vi ? vi.filterAll : "All"}</span>
                <span className="font-mono text-[11px] tabular-nums">{components.length}</span>
              </button>
              {MODE_GROUPS.map((g) => {
                const count = components.filter((c) => c.mode === g.mode).length
                const active = filter === g.mode
                return (
                  <button
                    key={g.mode}
                    type="button"
                    data-seg-item=""
                    aria-pressed={active}
                    onClick={() => {
                      playSound("tick")
                      setFilter(g.mode)
                    }}
                    className={`inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-[12px] font-medium transition-colors duration-[250ms] ${
                      active
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <span>{lang === "vi" ? MODE_LABELS_VI[g.mode] : SHORT_LABELS_EN[g.mode]}</span>
                    <span className="font-mono text-[11px] tabular-nums">{count}</span>
                  </button>
                )
              })}
            </div>
          </header>

          <div data-components-groups="" className="flex flex-col gap-12">
            {visibleGroups.map((group) => {
              const items = components.filter((c) => c.mode === group.mode)
              const groupLabel = vi ? vi.groups[group.mode] : group.label
              const unitLabel = vi
                ? vi.unitMany
                : items.length === 1
                  ? "component"
                  : "components"
              return (
                <section key={group.mode} className="flex flex-col gap-4">
                  <div className="flex items-baseline justify-between border-b border-border/70 pb-2.5">
                    <h2 className="text-[19px] font-medium tracking-[-0.02em] text-foreground">
                      {groupLabel}
                    </h2>
                    <span className="font-mono text-xs tabular-nums text-muted-foreground">
                      {items.length} {unitLabel}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
                    {items.map((doc) => (
                      <ComponentCard key={doc.slug} item={doc} />
                    ))}
                  </div>
                </section>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
