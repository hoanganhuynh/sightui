"use client"

import { ArrowUpRight } from "lucide-react"
import type { ComponentDoc, Mode } from "@/content/components"
import { localizeComponent } from "@/content/i18n/components-vi"
import { MODE_LABELS_VI, SITE_VI } from "@/content/i18n/site-vi"
import { ComponentPreview } from "@/components/site/component-preview"
import { MagneticLink } from "@/components/site/motion"
import { ComponentDomainIcon } from "@/components/site/sight-icons"
import { ViewfinderCorners } from "@/components/site/viewfinder-mark"
import { useLang } from "@/lib/i18n"

const MODE_LABELS: Record<Mode, string> = {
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
  const lang = useLang()
  const doc = localizeComponent(item, lang)
  const modeLabel = lang === "vi" ? MODE_LABELS_VI[doc.mode] : MODE_LABELS[doc.mode]

  return (
    <MagneticLink
      href={`/components/${doc.slug}`}
      className={`sight-surface sight-reveal-scale group relative flex flex-col justify-between gap-3.5 rounded-2xl border border-border bg-card p-3 transition-colors hover:border-foreground/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${className}`}
    >
      <ViewfinderCorners
        size={11}
        className="text-foreground opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-within:opacity-100 motion-reduce:transition-none"
      />

      <div className="overflow-hidden rounded-xl border border-border/70 bg-background">
        <ComponentPreview slug={doc.slug} />
      </div>

      <div className="flex flex-1 flex-col justify-between gap-3 px-1 pb-0.5">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2">
              <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-colors group-hover:text-foreground">
                <ComponentDomainIcon slug={doc.slug} className="size-3.5" />
              </span>
              <h3 className="truncate text-[15px] font-medium tracking-[-0.01em] text-foreground">
                {doc.title}
              </h3>
            </div>
            <span className="shrink-0 rounded-full border border-border bg-background px-2 py-0.5 font-mono text-[10.5px] font-medium text-muted-foreground">
              {modeLabel}
            </span>
          </div>
          <p className="line-clamp-2 text-[13px] leading-relaxed text-muted-foreground">
            {doc.summary}
          </p>
        </div>

        <div className="flex items-center justify-between gap-2 border-t border-border/60 pt-2 text-[11px] text-muted-foreground">
          <span className="truncate">
            {featured ? doc.domains.slice(0, 3).join(" · ") : doc.domains.slice(0, 2).join(" · ")}
          </span>
          <span className="sight-counter-lean inline-flex shrink-0 items-center gap-1 font-medium text-foreground">
            {lang === "vi" ? SITE_VI.card.open.replace(/\s*→$/, "") : "Open"}
            <ArrowUpRight
              aria-hidden="true"
              className="size-3 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
            />
          </span>
        </div>
      </div>
    </MagneticLink>
  )
}
