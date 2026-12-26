"use client"

import Link from "next/link"
import { components } from "@/content/components"
import { siteConfig } from "@/content/site"
import type { UseCase } from "@/content/use-cases"
import { DOMAIN_VI, SITE_VI } from "@/content/i18n/site-vi"
import { HeroSection } from "@/components/site/hero"
import { PostAlgorithmShowcase } from "@/components/site/post-algorithm-showcase"
import { Views3DShowcase } from "@/components/site/views-3d-showcase"
import { FourModesSection } from "@/components/site/four-modes"
import { PrivacyShowcase } from "@/components/site/privacy-showcase"
import { ComponentCard } from "@/components/site/component-card"
import { PlatformHub } from "@/components/site/platform-hub"
import { IndustryIcon } from "@/components/site/sight-icons"
import { UseCaseGallery } from "@/components/site/use-case-gallery"
import { useLang } from "@/lib/i18n"

/** A first look at the set: every 3D scene, then the pieces people reach for most. */
const HOME_COMPONENTS = [
  "body-map-3d", "site-map-3d", "drive-view-3d", "heat-field-3d", "scene-3d",
  "ar-callout", "ar-pose", "insight-card", "phase-steps", "detection-overlay", "camera-grid",
].flatMap((slug) => components.filter((c) => c.slug === slug))

export function HomeView({ published }: { published: UseCase[] }) {
  const lang = useLang()
  const vi = lang === "vi" ? SITE_VI.home : null

  return (
    <div className="w-full">
      <HeroSection useCases={published} />

      <PostAlgorithmShowcase />

      <Views3DShowcase />

      <section className="w-full pb-8 pt-14">
        <div className="sight-container">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-3xl">
              <h2 className="text-balance text-2xl font-medium tracking-[-0.03em] text-foreground sm:text-[32px]">
                {vi ? vi.useCasesTitle : "Camera AI use cases"}
                <sup className="ml-1.5 font-mono text-[14px] font-medium text-muted-foreground">
                  {published.length}
                </sup>
              </h2>
              <p className="mt-1.5 text-pretty text-[15px] text-muted-foreground">
                {vi
                  ? vi.useCasesSubtitle
                  : "Compare the raw feed with the AI view and explore the components behind it."}
              </p>
            </div>
            <Link
              href="/use-cases"
              className="text-[13px] font-medium text-foreground underline underline-offset-4 hover:text-muted-foreground"
            >
              {vi
                ? `${vi.seeAllUseCases} ${published.length} ${vi.useCasesUnit}`
                : `See all ${published.length} use cases`}
            </Link>
          </div>
          <div className="mt-7">
            <UseCaseGallery useCases={published} limit={6} />
          </div>
        </div>
      </section>

      <section className="w-full border-t border-border/60 pb-14 pt-14">
        <div className="sight-container">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-medium tracking-[-0.03em] text-foreground sm:text-[32px]">
                {vi ? vi.blocksTitle : "React components"}
                <sup className="ml-1.5 font-mono text-[14px] font-medium text-muted-foreground">
                  {components.length}
                </sup>
              </h2>
              <p className="mt-1.5 text-[15px] text-muted-foreground">
                {vi
                  ? vi.blocksSubtitle
                  : "Install the components you need with the shadcn CLI."}
              </p>
            </div>
            <Link
              href="/components"
              className="text-[13px] font-medium text-foreground underline underline-offset-4 hover:text-muted-foreground"
            >
              {vi ? vi.viewAllComponents : "View all components"}
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {HOME_COMPONENTS.map((item, idx) => (
              <ComponentCard
                key={item.slug}
                item={item}
                featured={idx === 0}
                className={idx === 0 ? "md:col-span-2" : ""}
              />
            ))}
          </div>
        </div>
      </section>

      <FourModesSection />

      <section className="w-full border-t border-border/60 py-14">
        <div className="sight-container">
          <div className="sight-surface overflow-hidden rounded-2xl border border-border bg-card lg:grid lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] lg:divide-x lg:divide-border/70">
            <div className="flex flex-col justify-between gap-4 p-6 sm:p-7">
              <div className="flex flex-col gap-3">
                <span className="w-fit rounded-full border border-border bg-secondary px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground">
                  {vi ? vi.boundaryBadge : "Integration"}
                </span>
                <h2 className="text-balance text-2xl font-medium tracking-[-0.02em] text-foreground sm:text-[28px] sm:leading-[1.15]">
                  {vi ? vi.boundaryTitle : siteConfig.boundary.title}
                </h2>
                <p className="text-pretty text-[14.5px] leading-relaxed text-muted-foreground">
                  {vi ? vi.boundaryDesc : siteConfig.boundary.description}
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {siteConfig.domains.map((domain) => (
                  <Link
                    key={domain}
                    href="/use-cases"
                    className="inline-flex h-7 items-center gap-1.5 rounded-full border border-border bg-background px-3 text-xs text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
                  >
                    <IndustryIcon domain={domain} className="size-3 text-foreground/80" />
                    <span>{lang === "vi" ? DOMAIN_VI[domain] ?? domain : domain}</span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="flex flex-col divide-y divide-border/70 bg-background/40 font-mono text-xs">
              <div className="flex flex-1 flex-col justify-center gap-2.5 p-6">
                <div className="flex items-center justify-between text-[11px] text-[var(--sight-ok)]">
                  <span>{vi ? vi.sightuiOwns : "SightUI"}</span>
                  <span>{vi ? vi.included : "Included"}</span>
                </div>
                <div className="flex flex-wrap items-center gap-1.5 text-[11.5px] text-foreground">
                  <span className="rounded-md border border-border bg-card px-2.5 py-1">{vi ? vi.flowNodes[0] : "Lens"}</span>
                  <span className="text-muted-foreground">→</span>
                  <span className="rounded-md border border-border bg-card px-2.5 py-1">{vi ? vi.flowNodes[1] : "AI Signal"}</span>
                  <span className="text-muted-foreground">→</span>
                  <span className="rounded-md border border-border bg-card px-2.5 py-1">{vi ? vi.flowNodes[2] : "Action"}</span>
                  <span className="text-muted-foreground">→</span>
                  <span className="rounded-md border border-border bg-card px-2.5 py-1">{vi ? vi.flowNodes[3] : "Evidence"}</span>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-center gap-2.5 p-6">
                <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                  <span>{vi ? vi.yourStack : "Your backend and analytics"}</span>
                  <span>{vi ? vi.anyLanguage : "Any language"}</span>
                </div>
                <div className="flex flex-wrap gap-1.5 text-[11.5px] text-muted-foreground">
                  <span className="rounded-md border border-border bg-card/60 px-2.5 py-1">Go / Rust / Python</span>
                  <span className="rounded-md border border-border bg-card/60 px-2.5 py-1">RTSP / WebRTC</span>
                  <span className="rounded-md border border-border bg-card/60 px-2.5 py-1">Recharts / BI</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PrivacyShowcase />

      <PlatformHub />
    </div>
  )
}
