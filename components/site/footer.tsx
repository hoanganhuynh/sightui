"use client"

import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { siteConfig } from "@/content/site"
import { SITE_VI } from "@/content/i18n/site-vi"
import { useLang } from "@/lib/i18n"
import { ViewfinderCorners } from "@/components/site/viewfinder-mark"

export function SiteFooter() {
  const vi = useLang() === "vi" ? SITE_VI.footer : null
  const repo = siteConfig.repository
  const groups = [
    {
      title: vi ? "Thư viện" : "Library",
      links: [
        [vi ? "Trang chủ" : "Home", "/"],
        [vi?.components ?? "Components", "/components"],
        [vi?.useCases ?? "Use cases", "/use-cases"],
        [vi?.icons ?? "Icons", "/icons"],
      ],
    },
    {
      title: vi ? "Tài liệu" : "Docs",
      links: [
        [vi?.howToUse ?? "How to use", "/docs/how-to-use"],
        [vi ? "Tham khảo" : "Reference", "/docs"],
        ["Registry", "/r/registry.json"],
        ["llms.txt", "/llms.txt"],
      ],
    },
    {
      title: vi ? "Mã nguồn mở" : "Open source",
      links: [
        ["GitHub", repo],
        [vi ? "Báo lỗi" : "Report an issue", `${repo}/issues`],
        [vi ? "Lịch sử cập nhật" : "Commit history", `${repo}/commits/master/`],
        [vi ? "Giấy phép MIT" : "MIT license", `${repo}/blob/master/LICENSE`],
      ],
    },
  ]
  const linkStyle = "inline-flex items-center gap-1 transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"

  return (
    <footer className="border-t border-border/80 bg-background">
      <div className="sight-container-wide grid gap-8 py-10 text-[14px] text-muted-foreground md:grid-cols-[2fr_3fr] md:gap-y-12 md:py-14">
        <div>
          <Link href="/" className="sight-brand inline-flex items-center gap-2.5 text-[16px] font-semibold tracking-[-0.03em] text-foreground">
            <span className="relative inline-flex size-5 items-center justify-center">
              <ViewfinderCorners size={6} />
              <span className="size-1.5 rounded-full bg-[var(--sight-rec,#ef4444)]" />
            </span>
            {siteConfig.name}
          </Link>
          <p className="mt-3 max-w-[31ch] leading-relaxed">
            {vi ? "Thư viện React cho giao diện camera AI thời gian thực." : "Real-time camera AI components for React and mobile web apps."}
          </p>
        </div>
        <nav aria-label={vi ? "Chân trang" : "Footer"} className="grid grid-cols-2 gap-7 min-[480px]:grid-cols-3 md:row-span-2">
          {groups.map(({ title, links }) => (
            <div key={title}>
              <h2 className="font-medium text-foreground">{title}</h2>
              <ul className="mt-4 space-y-3">
                {links.map(([label, href]) => (
                  <li key={href}>
                    {href.startsWith("https:") ? (
                      <a href={href} target="_blank" rel="noopener noreferrer" className={linkStyle}>
                        {label}<ArrowUpRight aria-hidden="true" className="size-3.5" />
                      </a>
                    ) : href.endsWith(".txt") || href.endsWith(".json") ? (
                      <a href={href} className={linkStyle}>{label}</a>
                    ) : (
                      <Link href={href} prefetch={false} className={linkStyle}>{label}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <div className="flex items-center gap-4 self-end text-[13px]">
          <p>Created by <span className="font-medium text-foreground">Anthony</span></p>
        </div>
      </div>
    </footer>
  )
}
