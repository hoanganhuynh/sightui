import Link from "next/link"
import type { ComponentDoc } from "@/content/components"
import { ViewfinderCorners } from "@/components/site/viewfinder-mark"

const MODE_LABELS: Record<ComponentDoc["mode"], string> = {
  shared: "Shared",
  watch: "Watch",
  aim: "Aim",
  supervise: "Supervise",
  glance: "Glance",
}

export function ComponentCard({ item }: { item: ComponentDoc }) {
  return (
    <Link
      href={`/components/${item.slug}`}
      className="group relative flex flex-col justify-between gap-4 rounded-[20px] border border-border bg-card p-5 transition-colors hover:border-foreground/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      <ViewfinderCorners
        size={12}
        className="text-foreground opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-within:opacity-100 motion-reduce:transition-none"
      />
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-[16px] font-medium text-foreground">
            {item.title}
          </h3>
          <span className="rounded-full border border-border bg-background px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
            {MODE_LABELS[item.mode]}
          </span>
        </div>
        <p className="text-[14px] leading-relaxed text-muted-foreground">
          {item.summary}
        </p>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {item.domains.slice(0, 3).map((domain) => (
          <span
            key={domain}
            className="rounded-full bg-background px-2.5 py-0.5 text-[11px] text-muted-foreground"
          >
            {domain}
          </span>
        ))}
      </div>
    </Link>
  )
}
