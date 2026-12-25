"use client"

import Link from "next/link"
import { siteConfig } from "@/content/site"
import { SITE_VI } from "@/content/i18n/site-vi"
import { useLang } from "@/lib/i18n"
import { SoundToggle } from "@/components/site/sound-toggle"
import { ViewfinderCorners } from "@/components/site/viewfinder-mark"

export function SiteFooter() {
  const lang = useLang()
  const copy = lang === "vi" ? SITE_VI.footer : null

  return (
    <footer className="w-full border-t border-border/80 bg-background">
      <div className="flex w-full flex-col gap-6 px-4 py-10 text-[13px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
        <div className="flex flex-col gap-1.5">
          <div className="inline-flex items-center gap-2 font-medium text-foreground">
            <span className="relative inline-flex size-4 items-center justify-center">
              <ViewfinderCorners size={5} />
              <span className="size-1 rounded-full bg-[var(--sight-ok)]" />
            </span>
            <span>{siteConfig.name}</span>
            <span className="rounded-full border border-border bg-card px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
              MIT · [0..1]
            </span>
          </div>
          <p>
            {copy
              ? copy.summary
              : "Real-time camera AI components for React. Bring your own charts for analytics."}
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap items-center gap-5">
          <Link href="/components" className="transition-colors hover:text-foreground">
            {copy ? copy.components : "Components"}
          </Link>
          <Link href="/use-cases" className="transition-colors hover:text-foreground">
            {copy ? copy.useCases : "Use cases"}
          </Link>
          <Link href="/docs/how-to-use" className="transition-colors hover:text-foreground">
            {copy ? copy.howToUse : "How to use"}
          </Link>
          <Link href="/docs" className="transition-colors hover:text-foreground">
            {copy ? copy.docs : "Docs"}
          </Link>
          <a href="/llms.txt" className="font-mono text-xs transition-colors hover:text-foreground">
            llms.txt
          </a>
          <SoundToggle className="sm:hidden" />
        </nav>
      </div>
    </footer>
  )
}
