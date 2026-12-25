import Link from "next/link"
import { siteConfig } from "@/content/site"
import { ThemeToggle } from "@/components/site/theme-toggle"
import { ViewfinderCorners } from "@/components/site/viewfinder-mark"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/90 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 text-[15px] font-medium tracking-[-0.02em] text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            <span className="relative inline-flex size-5 items-center justify-center text-foreground">
              <ViewfinderCorners size={6} />
              <span className="size-1 rounded-full bg-current" />
            </span>
            <span>{siteConfig.name}</span>
          </Link>

          <nav aria-label="Primary" className="flex items-center gap-1 sm:gap-2">
            {siteConfig.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex h-9 min-h-[44px] sm:min-h-9 items-center rounded-full px-3.5 text-[13px] font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                {item.title}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            href="/components"
            className="hidden sm:inline-flex h-9 items-center justify-center rounded-full bg-primary px-4 text-[13px] font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            Browse
          </Link>
        </div>
      </div>
    </header>
  )
}
