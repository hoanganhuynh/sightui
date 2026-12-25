"use client"

import Link from "next/link"
import { BookOpen, LayoutGrid, Library, Rocket } from "lucide-react"
import { components, type Mode } from "@/content/components"
import { localizeComponent } from "@/content/i18n/components-vi"
import { MODE_LABELS_VI, SITE_VI } from "@/content/i18n/site-vi"
import { ComponentDomainIcon } from "@/components/site/sight-icons"
import { useLang } from "@/lib/i18n"

const MODE_GROUPS: { mode: Mode; label: string }[] = [
  { mode: "shared", label: "Shared" },
  { mode: "watch", label: "Watch" },
  { mode: "aim", label: "Aim" },
  { mode: "supervise", label: "Supervise" },
  { mode: "glance", label: "Glance" },
]

const GUIDES = [
  { href: "/docs/how-to-use", label: "How to use", icon: Rocket },
  { href: "/docs", label: "Reference", icon: BookOpen },
  { href: "/use-cases", label: "Use cases", icon: LayoutGrid },
  { href: "/components", label: "All components", icon: Library },
] as const

function itemClass(active: boolean) {
  return `flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-[13px] transition-colors ${
    active
      ? "bg-secondary font-medium text-foreground"
      : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
  }`
}

/** Left sidebar shared by component pages and guides. `current` is a path. */
export function DocsSidebar({ current }: { current: string }) {
  const lang = useLang()

  return (
    <nav aria-label="Docs navigation" className="sticky top-20 flex max-h-[calc(100dvh-6rem)] flex-col gap-5 overflow-y-auto pb-6 pr-1">
      <div className="flex flex-col gap-0.5">
        <span className="px-2.5 pb-1 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
          {lang === "vi" ? SITE_VI.sidebar.getStarted : "Get started"}
        </span>
        {GUIDES.map((g) => {
          const Icon = g.icon
          const label = lang === "vi" ? SITE_VI.sidebar.guides[g.href] : g.label
          return (
            <Link key={g.href} href={g.href} aria-current={current === g.href ? "page" : undefined} className={itemClass(current === g.href)}>
              <Icon aria-hidden="true" className="size-3.5 shrink-0" />
              {label}
            </Link>
          )
        })}
      </div>
      {MODE_GROUPS.map((g) => {
        const items = components.filter((c) => c.mode === g.mode).map((c) => localizeComponent(c, lang))
        return (
          <div key={g.mode} className="flex flex-col gap-0.5">
            <span className="flex items-center justify-between px-2.5 pb-1 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              {lang === "vi" ? MODE_LABELS_VI[g.mode] : g.label}
              <span className="tabular-nums">{items.length}</span>
            </span>
            {items.map((item) => {
              const href = `/components/${item.slug}`
              return (
                <Link key={item.slug} href={href} aria-current={current === href ? "page" : undefined} className={itemClass(current === href)}>
                  <ComponentDomainIcon slug={item.slug} className="size-3.5 shrink-0" />
                  <span className="truncate">{item.title}</span>
                </Link>
              )
            })}
          </div>
        )
      })}
    </nav>
  )
}

/** Compact mobile switcher shown instead of the sidebar on small screens. */
export function DocsMobileNav({ title }: { title: string }) {
  const lang = useLang()

  return (
    <details className="rounded-2xl border border-border bg-card p-3 md:hidden">
      <summary className="cursor-pointer text-[13px] font-medium text-foreground">
        {lang === "vi" ? SITE_VI.sidebar.mobileBrowse : "Browse docs"} ({title})
      </summary>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {[
          ...GUIDES.map((g) => ({
            href: g.href,
            label: lang === "vi" ? SITE_VI.sidebar.guides[g.href] : g.label,
          })),
          ...components.map((c) => ({
            href: `/components/${c.slug}`,
            label: localizeComponent(c, lang).title,
          })),
        ].map((l) => (
          <Link key={l.href} href={l.href} className="rounded-full border border-border bg-background px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground">
            {l.label}
          </Link>
        ))}
      </div>
    </details>
  )
}
