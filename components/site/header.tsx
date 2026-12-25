"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { siteConfig } from "@/content/site"
import { SITE_VI } from "@/content/i18n/site-vi"
import { useLang } from "@/lib/i18n"
import { LangToggle } from "@/components/site/lang-toggle"
import { SoundToggle } from "@/components/site/sound-toggle"
import { ThemeToggle } from "@/components/site/theme-toggle"
import { ViewfinderCorners } from "@/components/site/viewfinder-mark"

export function SiteHeader() {
  const pathname = usePathname()
  const lang = useLang()
  const navItems =
    lang === "vi"
      ? SITE_VI.nav
      : siteConfig.nav.map((n) => ({ ...n, mobileTitle: n.title }))

  return (
    <header className="sticky top-0 z-30 w-full border-b border-border/80 bg-background/85 backdrop-blur-md">
      <div className="relative flex h-14 w-full items-center justify-between gap-1.5 px-2.5 sm:h-16 sm:gap-4 sm:px-8 lg:px-12">
        <div className="flex min-w-0 items-center gap-1 sm:gap-4">
          <Link
            href="/"
            aria-label={lang === "vi" ? SITE_VI.header.homeAria : `${siteConfig.name} home`}
            className="sight-brand inline-flex shrink-0 items-center gap-2.5 text-[16px] font-semibold tracking-[-0.03em] text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            <span className="relative inline-flex size-5 items-center justify-center text-foreground">
              <ViewfinderCorners size={6} />
              <span className="sight-live-pulse size-1.5 rounded-full bg-[var(--sight-rec,#ef4444)]" />
            </span>
            <span className="hidden sm:inline">{siteConfig.name}</span>
          </Link>

          <nav
            aria-label={lang === "vi" ? SITE_VI.header.navAria : "Primary"}
            className="flex items-center gap-0 sm:gap-1 md:absolute md:left-1/2 md:-translate-x-1/2 md:rounded-full md:border md:border-border/80 md:bg-secondary/75 md:p-1"
          >
            {navItems.map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== "/" && pathname?.startsWith(`${item.href}/`))
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`inline-flex h-8 min-h-[44px] items-center whitespace-nowrap rounded-full px-1.5 text-[11px] font-medium tracking-[-0.01em] transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:min-h-8 sm:px-3.5 sm:text-[12.5px] sm:tracking-normal ${
                    active
                      ? "bg-secondary text-foreground md:bg-background md:shadow-xs"
                      : "text-muted-foreground hover:bg-muted/70 hover:text-foreground md:hover:bg-transparent"
                  }`}
                >
                  <span className="sm:hidden">{item.mobileTitle}</span>
                  <span className="hidden sm:inline">{item.title}</span>
                </Link>
              )
            })}
            <a
              href="/llms.txt"
              className="hidden h-8 items-center rounded-full px-3 font-mono text-[11.5px] text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring md:inline-flex"
            >
              llms.txt
            </a>
          </nav>
        </div>

        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <LangToggle />
          <SoundToggle className="hidden sm:inline-flex" />
          <ThemeToggle />
          <Link
            href="/use-cases"
            className="hidden lg:inline-flex h-9 items-center justify-center rounded-full bg-primary px-4 text-[13px] font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            {lang === "vi" ? SITE_VI.header.browse : "Browse"}
          </Link>
        </div>
      </div>
    </header>
  )
}
