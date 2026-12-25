"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { siteConfig } from "@/content/site"
import { SoundToggle } from "@/components/site/sound-toggle"
import { ThemeToggle } from "@/components/site/theme-toggle"
import { ViewfinderCorners } from "@/components/site/viewfinder-mark"

export function SiteHeader() {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-30 border-b border-border/80 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-1.5 sm:gap-5">
          <Link
            href="/"
            aria-label={`${siteConfig.name} home`}
            className="sight-brand inline-flex shrink-0 items-center gap-2.5 text-[15px] font-medium tracking-[-0.02em] text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            <span className="relative inline-flex size-5 items-center justify-center text-foreground">
              <ViewfinderCorners size={6} />
              <span className="size-1 rounded-full bg-[var(--sight-ok)]" />
            </span>
            <span className="hidden sm:inline">{siteConfig.name}</span>
          </Link>

          <nav aria-label="Primary" className="flex items-center gap-0 sm:gap-1">
            {siteConfig.nav.map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== "/" && pathname?.startsWith(`${item.href}/`))
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`inline-flex h-8 min-h-[44px] sm:min-h-8 items-center whitespace-nowrap rounded-full px-1.5 text-[12px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:px-3 sm:text-[13px] ${
                    active
                      ? "bg-secondary text-foreground"
                      : "text-muted-foreground hover:bg-muted/70 hover:text-foreground"
                  }`}
                >
                  {item.title}
                </Link>
              )
            })}
            <a
              href="/llms.txt"
              className="hidden md:inline-flex h-8 items-center gap-1.5 rounded-full px-3 font-mono text-[12px] text-muted-foreground transition-colors hover:bg-muted/70 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              llms.txt
            </a>
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <SoundToggle className="hidden sm:inline-flex" />
          <ThemeToggle />
          <Link
            href="/components"
            className="hidden sm:inline-flex h-8 items-center justify-center rounded-full bg-primary px-3.5 text-[13px] font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            Browse
          </Link>
        </div>
      </div>
    </header>
  )
}
