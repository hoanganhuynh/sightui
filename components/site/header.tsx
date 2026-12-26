"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { siteConfig } from "@/content/site"
import { SITE_VI } from "@/content/i18n/site-vi"
import { useLang } from "@/lib/i18n"
import { LangToggle } from "@/components/site/lang-toggle"
import { ThemeToggle } from "@/components/site/theme-toggle"
import { ViewfinderCorners } from "@/components/site/viewfinder-mark"

function GitHubLink() {
  const [stars, setStars] = useState(0)
  useEffect(() => {
    const controller = new AbortController()
    const { pathname } = new URL(siteConfig.repository)
    fetch(`https://api.github.com/repos${pathname}`, { signal: controller.signal })
      .then((response) => response.ok ? response.json() : null)
      .then((repo) => {
        if (repo?.stargazers_count > 0) setStars(repo.stargazers_count)
      })
      .catch(() => {}) // Keep the repository link usable offline or when rate limited.
    return () => controller.abort()
  }, [])

  return (
    <a
      href={siteConfig.repository}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="SightUI on GitHub"
      className="inline-flex size-9 shrink-0 items-center justify-center gap-1.5 rounded-full bg-secondary text-[13px] font-medium tabular-nums transition-colors hover:bg-foreground/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:size-8 lg:w-auto lg:px-3"
    >
      <svg aria-hidden="true" className="size-4" viewBox="0 0 16 16" fill="currentColor">
        <path d="M8 0a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.38v-1.49c-2.23.48-2.7-.95-2.7-.95-.36-.92-.89-1.17-.89-1.17-.73-.5.05-.49.05-.49.8.06 1.23.83 1.23.83.72 1.22 1.88.87 2.34.67.07-.52.28-.87.51-1.07-1.78-.2-3.65-.89-3.65-3.96 0-.87.31-1.59.83-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.22 2.2.82A7.7 7.7 0 0 1 8 3.86c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.52.56.83 1.28.83 2.15 0 3.08-1.88 3.75-3.66 3.95.29.25.54.74.54 1.49v2.19c0 .21.15.46.55.38A8 8 0 0 0 8 0Z" />
      </svg>
      <span className="hidden lg:inline">
        {stars ? new Intl.NumberFormat("en", { notation: "compact" }).format(stars) : "GitHub"}
      </span>
    </a>
  )
}

export function SiteHeader() {
  const pathname = usePathname()
  const lang = useLang()
  const navItems =
    lang === "vi"
      ? SITE_VI.nav
      : siteConfig.nav.map((n) => ({ ...n, mobileTitle: n.title }))

  return (
    <header className="sticky top-0 z-30 w-full border-b border-border/80 bg-background/85 backdrop-blur-md">
      <div className="sight-container-wide relative flex h-14 items-center justify-between gap-1.5 max-[355px]:px-2! sm:h-16 sm:gap-4">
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
            className="flex items-center gap-0 sm:gap-1 min-[1400px]:absolute min-[1400px]:left-1/2 min-[1400px]:-translate-x-1/2 md:rounded-full md:border md:border-border/80 md:bg-secondary/75 md:p-1"
          >
            {navItems.map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== "/" && pathname?.startsWith(`${item.href}/`))
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`${item.isWideOnly ? "hidden xl:inline-flex" : "inline-flex"} h-8 min-h-[44px] items-center whitespace-nowrap rounded-full px-1 text-[11px] max-[370px]:px-0.5 max-[355px]:text-[10px] font-medium tracking-[-0.01em] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:min-h-8 sm:px-2 md:px-3.5 sm:text-[12.5px] sm:tracking-normal ${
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
              className="hidden h-8 items-center rounded-full px-3 font-mono text-[11.5px] text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring xl:inline-flex"
            >
              llms.txt
            </a>
          </nav>
        </div>

        <div className="flex shrink-0 items-center gap-1 max-[355px]:gap-0 max-[355px]:[&>*]:w-8 max-sm:[&>button]:size-9 max-[355px]:[&>button]:w-8 sm:gap-2">
          <LangToggle />
          <ThemeToggle />
          <GitHubLink />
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
