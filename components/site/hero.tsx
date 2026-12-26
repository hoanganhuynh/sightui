"use client"

import dynamic from "next/dynamic"
import { useEffect, useRef, useState } from "react"
import { SoundToggle } from "@/components/site/sound-toggle"
import { SignalHistogram } from "@/components/site/camera-chrome"
import { HeroIntro } from "@/components/site/hero-intro"
import { HeroWatchTab } from "@/components/site/hero-watch-tab"
import { SegIndicator } from "@/components/site/motion"
import { ContextIcon } from "@/components/site/sight-icons"
import { ViewfinderCorners } from "@/components/site/viewfinder-mark"
import { SITE_VI } from "@/content/i18n/site-vi"
import type { UseCase } from "@/content/use-cases"
import { useLang } from "@/lib/i18n"

const HeroLiveTab = dynamic(() => import("@/components/site/hero-live-tabs").then((m) => m.HeroLiveTab), {
  ssr: false,
  loading: () => <div className="aspect-video w-full animate-pulse rounded-xl bg-muted/40" />,
})

type ContextKey = "watch-cctv" | "aim-phone" | "supervise-robot" | "glance-car" | "glance-glasses"

/** Each tab is a published use case; its copy and overlays come from there. */
const CONTEXTS: { key: ContextKey; slug: string; label: string; domain: string; lens: string }[] = [
  { key: "watch-cctv", slug: "ev-parking-fire-watch", label: "Security camera", domain: "EV charging fire watch", lens: "CCTV + IR" },
  { key: "aim-phone", slug: "home-gym-coach", label: "Phone camera", domain: "Home gym & yoga", lens: "26mm · 375×812" },
  { key: "supervise-robot", slug: "warehouse-robot-supervision", label: "Warehouse robot", domain: "Warehouse & Logistics", lens: "18mm · RGB-D" },
  { key: "glance-car", slug: "gesture-gaze-cabin-control", label: "Car screen", domain: "Gesture & gaze control", lens: "IR · HMI" },
  { key: "glance-glasses", slug: "glasses-sign-translation", label: "Smart glasses", domain: "Hands-free AR", lens: "35mm · HUD" },
]

function findUseCase(useCases: UseCase[], slug: string): UseCase {
  const useCase = useCases.find((u) => u.slug === slug)
  if (!useCase) throw new Error(`Home hero needs the published use case "${slug}"`)
  return useCase
}

export function HeroSection({ useCases }: { useCases: UseCase[] }) {
  const lang = useLang()
  const vi = lang === "vi" ? SITE_VI.hero : null
  const [context, setContext] = useState<ContextKey>("watch-cctv")
  const [hasSwitched, setHasSwitched] = useState(false)
  const [inView, setInView] = useState(true)
  const [reducedMotion, setReducedMotion] = useState(false)
  const tabsRef = useRef<HTMLDivElement | null>(null)
  const stageRef = useRef<HTMLDivElement | null>(null)

  const active = CONTEXTS.find((c) => c.key === context) ?? CONTEXTS[0]
  const useCase = findUseCase(useCases, active.slug)

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const syncMotion = () => setReducedMotion(mq.matches)
    syncMotion()
    mq.addEventListener("change", syncMotion)
    return () => mq.removeEventListener("change", syncMotion)
  }, [])

  useEffect(() => {
    const target = stageRef.current
    if (!target || typeof IntersectionObserver === "undefined") return
    const io = new IntersectionObserver(
      ([entry]) => setInView(Boolean(entry?.isIntersecting)),
      { threshold: 0.2 }
    )
    io.observe(target)
    return () => io.disconnect()
  }, [context])

  return (
    <section className="relative w-full overflow-hidden border-b border-border/60">
      <HeroIntro useCases={useCases} reducedMotion={reducedMotion} />

      <div className="sight-container relative pb-12">
        <div className="sight-surface relative rounded-2xl border border-border bg-card p-3 sm:p-4">
          <ViewfinderCorners rounded />
          <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2.5">
            <div
              ref={tabsRef}
              role="tablist"
              aria-label="Camera AI industry contexts"
              className="sight-seg inline-flex flex-wrap gap-1 rounded-full border border-border bg-background/80 p-1"
            >
              <SegIndicator containerRef={tabsRef} activeKey={context} />
              {CONTEXTS.map((ctx) => (
                <button
                  key={ctx.key}
                  type="button"
                  role="tab"
                  data-seg-item=""
                  id={`hero-tab-${ctx.key}`}
                  aria-controls="hero-tabpanel"
                  aria-selected={context === ctx.key}
                  onClick={() => {
                    if (context !== ctx.key) setHasSwitched(true)
                    setContext(ctx.key)
                  }}
                  className={`inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-xs font-medium transition-colors duration-[250ms] active:scale-[0.98] ${
                    context === ctx.key
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <ContextIcon contextKey={ctx.key} className="size-3.5" />
                  <span>{vi ? vi.contexts[ctx.key].label : ctx.label}</span>
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <SoundToggle />
              <div className="inline-flex items-center gap-2.5 rounded-full border border-border bg-background/80 px-3 py-1 font-mono text-[11px] text-muted-foreground">
                <span className="sight-live-pulse size-1.5 rounded-full bg-[var(--sight-ok)]" />
                <span className="hidden text-foreground sm:inline">{active.lens}</span>
                <span aria-hidden="true" className="hidden text-border sm:inline">
                  ·
                </span>
                <span>{vi ? vi.contexts[context].domain : active.domain}</span>
                <SignalHistogram className="hidden text-[var(--sight-ok)] md:inline-flex" />
              </div>
            </div>
          </div>

          <div key={context} ref={stageRef} id="hero-tabpanel" role="tabpanel" aria-labelledby={`hero-tab-${context}`}>
            {context === "watch-cctv" ? (
              <HeroWatchTab
                useCase={useCase}
                inView={inView}
                reducedMotion={reducedMotion}
                skipTrace={hasSwitched}
              />
            ) : (
              <HeroLiveTab
                context={context}
                useCase={useCase}
                canPlay={inView && !reducedMotion}
                reducedMotion={reducedMotion}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
