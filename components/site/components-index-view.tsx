"use client"

import { components } from "@/content/components"
import { siteConfig } from "@/content/site"
import { SITE_VI } from "@/content/i18n/site-vi"
import { ComponentCard } from "@/components/site/component-card"
import { useLang } from "@/lib/i18n"

const MODE_GROUPS: { id: (typeof components)[number]["mode"]; title: string }[] = [
  { id: "shared", title: "Core & Shared" },
  { id: "watch", title: "Watch — CCTV & Traffic" },
  { id: "aim", title: "Aim — Handheld Phone" },
  { id: "supervise", title: "Supervise — Robots & Drones" },
  { id: "glance", title: "Glance — Vehicles & Glasses" },
]

export function ComponentsIndexView() {
  const lang = useLang()
  const vi = lang === "vi" ? SITE_VI.componentsPage : null

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="max-w-2xl">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 font-mono text-[11px] text-muted-foreground">
          <span>{vi ? vi.badge : "MIT · 11 Components"}</span>
        </div>
        <h1 className="text-[36px] font-medium leading-[1.1] tracking-[-0.03em] text-foreground md:text-[44px]">
          {vi ? vi.title : "Components"}
        </h1>
        <p className="mt-3 text-[15px] text-muted-foreground">
          {vi ? vi.description : siteConfig.description}
        </p>
      </div>

      <div className="mt-12 flex flex-col gap-14">
        {MODE_GROUPS.map((group) => {
          const items = components.filter((c) => c.mode === group.id)
          if (items.length === 0) return null
          return (
            <section key={group.id} className="flex flex-col gap-4">
              <div className="flex items-center justify-between border-b border-border/70 pb-2.5">
                <h2 className="text-lg font-medium tracking-[-0.01em] text-foreground">
                  {vi ? vi.groups[group.id] : group.title}
                </h2>
                <span className="font-mono text-xs tabular-nums text-muted-foreground">
                  {items.length}{" "}
                  {vi
                    ? items.length === 1
                      ? vi.unitOne
                      : vi.unitMany
                    : items.length === 1
                      ? "component"
                      : "components"}
                </span>
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {items.map((item) => (
                  <ComponentCard key={item.slug} item={item} />
                ))}
              </div>
            </section>
          )
        })}
      </div>
    </div>
  )
}
