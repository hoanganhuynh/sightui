import { components } from "@/content/components"
import { siteConfig } from "@/content/site"
import { ComponentCard } from "@/components/site/component-card"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Components",
  description:
    "Browse 11 free MIT React components for real-time camera AI interfaces across Watch, Aim, Supervise, and Glance.",
}

const MODE_GROUPS: { id: (typeof components)[number]["mode"]; title: string }[] = [
  { id: "shared", title: "Core & Shared" },
  { id: "watch", title: "Watch — CCTV & Traffic" },
  { id: "aim", title: "Aim — Handheld Phone" },
  { id: "supervise", title: "Supervise — Robots & Drones" },
  { id: "glance", title: "Glance — Vehicles & Glasses" },
]

export default function ComponentsIndexPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="max-w-2xl">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 font-mono text-[11px] text-muted-foreground">
          <span>MIT · 11 Components</span>
        </div>
        <h1 className="text-[36px] font-medium leading-[1.1] tracking-[-0.03em] text-foreground md:text-[44px]">
          Components
        </h1>
        <p className="mt-3 text-[15px] text-muted-foreground">
          {siteConfig.description}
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
                  {group.title}
                </h2>
                <span className="font-mono text-xs tabular-nums text-muted-foreground">
                  {items.length} {items.length === 1 ? "component" : "components"}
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
