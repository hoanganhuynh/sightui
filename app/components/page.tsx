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
        <h1 className="text-[36px] font-medium leading-[1.1] tracking-[-0.03em] text-foreground md:text-[44px]">
          Components
        </h1>
        <p className="mt-3 text-[15px] text-muted-foreground">
          {siteConfig.description}
        </p>
      </div>

      <div className="mt-10 flex flex-col gap-12">
        {MODE_GROUPS.map((group) => {
          const items = components.filter((c) => c.mode === group.id)
          if (items.length === 0) return null
          return (
            <section key={group.id} className="flex flex-col gap-4">
              <h2 className="text-lg font-medium text-foreground">
                {group.title}
              </h2>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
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
