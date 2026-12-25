import type { ComponentDoc } from "@/content/components"
import { ComponentPreview } from "@/components/site/component-preview"
import { ComponentDomainIcon } from "@/components/site/sight-icons"
import { ViewfinderCorners } from "@/components/site/viewfinder-mark"
import { MagneticLink } from "@/components/site/motion"

const MODE_LABELS: Record<ComponentDoc["mode"], string> = {
  shared: "Shared",
  watch: "Watch",
  aim: "Aim",
  supervise: "Supervise",
  glance: "Glance",
}

export function ComponentCard({
  item,
  featured = false,
  className = "",
}: {
  item: ComponentDoc
  featured?: boolean
  className?: string
}) {
  return (
    <MagneticLink
      href={`/components/${item.slug}`}
      className={`sight-surface sight-reveal-scale group relative flex flex-col justify-between gap-4 rounded-2xl border border-border bg-card p-3.5 hover:border-foreground/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${className}`}
    >
      <ViewfinderCorners
        size={11}
        className="text-foreground opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-within:opacity-100 motion-reduce:transition-none"
      />

      <ComponentPreview slug={item.slug} />

      <div className="flex flex-1 flex-col justify-between gap-3 px-1.5 pb-1">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2">
              <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-md border border-border bg-secondary text-muted-foreground transition-colors group-hover:text-foreground">
                <ComponentDomainIcon slug={item.slug} className="size-3.5" />
              </span>
              <h3 className="truncate text-[15px] font-medium tracking-[-0.01em] text-foreground">
                {item.title}
              </h3>
            </div>
            <span className="shrink-0 rounded-full border border-border bg-secondary px-2 py-0.5 font-mono text-[10px] font-medium text-muted-foreground">
              {MODE_LABELS[item.mode]}
            </span>
          </div>
          <p className="line-clamp-2 text-[13px] leading-relaxed text-muted-foreground">
            {item.summary}
          </p>
        </div>

        <div className="flex items-center justify-between gap-2 border-t border-border/60 pt-2.5 text-[11px] text-muted-foreground">
          <span className="truncate">
            {featured ? item.domains.slice(0, 3).join(" · ") : item.domains.slice(0, 2).join(" · ")}
          </span>
          <span className="sight-counter-lean shrink-0 font-medium text-foreground">
            Open →
          </span>
        </div>
      </div>
    </MagneticLink>
  )
}
