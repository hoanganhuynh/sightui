import Link from "next/link"
import { siteConfig } from "@/content/site"

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 text-[13px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex flex-col gap-1">
          <span className="font-medium text-foreground">{siteConfig.name}</span>
          <span>
            MIT licensed camera AI components. Bring your own charts for analytics.
          </span>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap items-center gap-4">
          <Link href="/components" className="hover:text-foreground">
            Components
          </Link>
          <Link href="/docs" className="hover:text-foreground">
            Docs
          </Link>
          <a href="/llms.txt" className="hover:text-foreground">
            llms.txt
          </a>
        </nav>
      </div>
    </footer>
  )
}
