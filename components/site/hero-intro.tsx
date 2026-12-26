"use client"

import "./hero-intro.css"
import { useEffect, useRef, useState, type RefObject } from "react"
import Link from "next/link"
import { PauseIcon as Pause, PlayIcon as Play } from "@/registry/sightui/icons"
import { CopyButton } from "@/components/site/copy-button"
import { SCENE_ART_KEYS, SceneArt, sceneArtSlug } from "@/components/site/hero-scene-art"
import { HeroSceneWalls } from "@/components/site/hero-scene-walls"
import { PlatformIcon } from "@/components/site/sight-icons"
import { localizeUseCase } from "@/content/i18n/use-cases-vi"
import { SITE_VI } from "@/content/i18n/site-vi"
import { siteConfig } from "@/content/site"
import type { UseCase } from "@/content/use-cases"
import { useLang } from "@/lib/i18n"

const DOT_PITCH_PX = 24
const EASE_PER_FRAME = 0.12
const SETTLED_PX = 0.4

/**
 * Lets the hero follow the pointer like an eye: a soft lens lights the dot grid under it and the walls
 * turn a little. Writes CSS variables only, and the frame loop stops once everything has settled.
 */
function usePointerDepth(rootRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const canFollow = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
    )
    if (!canFollow.matches) return

    let raf = 0
    let target = { x: 0, y: 0 }
    let current = { x: 0, y: 0 }

    const paint = () => {
      current = {
        x: current.x + (target.x - current.x) * EASE_PER_FRAME,
        y: current.y + (target.y - current.y) * EASE_PER_FRAME,
      }
      root.style.setProperty("--lens-x", `${current.x.toFixed(1)}px`)
      root.style.setProperty("--lens-y", `${current.y.toFixed(1)}px`)
      root.style.setProperty("--dots-x", `${(-(current.x % DOT_PITCH_PX)).toFixed(1)}px`)
      root.style.setProperty("--dots-y", `${(-(current.y % DOT_PITCH_PX)).toFixed(1)}px`)
      root.style.setProperty("--look-x", (current.x / (root.offsetWidth / 2 || 1)).toFixed(3))
      root.style.setProperty("--look-y", (current.y / (root.offsetHeight / 2 || 1)).toFixed(3))
      const isSettled =
        Math.abs(target.x - current.x) < SETTLED_PX && Math.abs(target.y - current.y) < SETTLED_PX
      raf = isSettled ? 0 : requestAnimationFrame(paint)
    }
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(paint)
    }
    const onMove = (e: PointerEvent) => {
      const r = root.getBoundingClientRect()
      target = { x: e.clientX - r.left - r.width / 2, y: e.clientY - r.top - r.height / 2 }
      wake()
    }
    const onLeave = () => {
      target = { x: 0, y: 0 }
      wake()
    }

    root.addEventListener("pointermove", onMove, { passive: true })
    root.addEventListener("pointerleave", onLeave)
    return () => {
      cancelAnimationFrame(raf)
      root.removeEventListener("pointermove", onMove)
      root.removeEventListener("pointerleave", onLeave)
    }
  }, [rootRef])
}

function useIsInView(ref: RefObject<HTMLElement | null>): boolean {
  const [isInView, setIsInView] = useState(true)
  useEffect(() => {
    const node = ref.current
    if (!node || typeof IntersectionObserver === "undefined") return
    const io = new IntersectionObserver(([entry]) => setIsInView(Boolean(entry?.isIntersecting)))
    io.observe(node)
    return () => io.disconnect()
  }, [ref])
  return isInView
}

/** The last two words are what the viewfinder locks onto: "that see" / "camera AI". */
function splitTagline(tagline: string): { lead: string; focus: string } {
  const words = tagline.split(" ")
  return { lead: words.slice(0, -2).join(" "), focus: words.slice(-2).join(" ") }
}

/** "MIT License · React & SwiftUI" → the first part sits in its own chip. */
function splitBadge(badge: string): { chip: string; rest: string } {
  const [chip, ...rest] = badge.split(" · ")
  return { chip, rest: rest.join(" · ") }
}

export function HeroIntro({ useCases, reducedMotion }: { useCases: UseCase[]; reducedMotion: boolean }) {
  const lang = useLang()
  const vi = lang === "vi" ? SITE_VI.hero : null
  const rootRef = useRef<HTMLDivElement | null>(null)
  const [isPaused, setIsPaused] = useState(false)
  const isInView = useIsInView(rootRef)
  usePointerDepth(rootRef)

  const { lead, focus } = splitTagline(vi ? vi.tagline : siteConfig.tagline)
  const badge = splitBadge(
    vi ? vi.badge : "MIT License · React & SwiftUI"
  )
  const rowScenes = SCENE_ART_KEYS.flatMap((scene) => {
    const useCase = useCases.find((u) => u.slug === sceneArtSlug(scene))
    return useCase ? [{ scene, slug: useCase.slug, title: localizeUseCase(useCase, lang).title }] : []
  })

  return (
    <div ref={rootRef} className="sight-hero-intro">
      <div aria-hidden="true" className="sight-hero-backdrop">
        <div className="sight-hero-grid absolute inset-0" />
        <div className="sight-hero-lens">
          <span />
        </div>
      </div>

      <HeroSceneWalls isRunning={isInView && !isPaused && !reducedMotion} />

      <div className="sight-container sight-hero-copy">
        <div className="mx-auto flex max-w-[40rem] flex-col items-center text-center">
          <p className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-border bg-card py-1 pl-1 pr-3.5 text-[12.5px] text-muted-foreground">
            <span className="shrink-0 rounded-full bg-secondary px-2.5 py-1 font-medium text-foreground">
              {badge.chip}
            </span>
            <span className="min-w-0 text-left leading-snug">{badge.rest}</span>
          </p>

          <h1 className="sight-hero-title mt-6 font-medium text-foreground">
            {lead}{" "}
            <span className="sight-focus">
              {focus}
              <span aria-hidden="true" className="sight-lock">
                <i />
                <i />
                <i />
                <i />
              </span>
            </span>
          </h1>

          <p className="mt-5 max-w-[31rem] text-[16px] leading-relaxed text-muted-foreground sm:text-[17px]">
            {vi ? vi.lede : "Add live annotations, alerts and controls to your camera feed."}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
            <Link
              href="/components"
              className="sight-hero-cta inline-flex h-12 items-center justify-center rounded-full bg-primary px-6 text-[15px] font-medium text-primary-foreground transition-transform duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              {vi ? vi.browseCta : "Browse components"}
            </Link>
            <Link
              href="/docs/how-to-use"
              className="inline-flex h-12 items-center justify-center rounded-full bg-secondary px-6 text-[15px] font-medium text-foreground transition-colors duration-150 hover:bg-border active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              {vi ? vi.guideCta : "Get started"}
            </Link>
          </div>

          <div className="mt-6 flex max-w-full items-center gap-2 rounded-full py-1 pl-4 pr-1">
            <code className="min-w-0 truncate font-mono text-[13px] text-muted-foreground">
              <span aria-hidden="true" className="select-none">
                ${" "}
              </span>
              <span className="text-foreground">{siteConfig.installAllCommand}</span>
            </code>
            <CopyButton text={siteConfig.installAllCommand} label="Copy" />
          </div>
        </div>
      </div>

      <ul className="sight-hero-row sight-no-scrollbar" data-hero-row="">
        {rowScenes.map(({ scene, slug, title }) => (
          <li key={slug} className="w-[212px] shrink-0 snap-center">
            <Link
              href={`/use-cases/${slug}`}
              className="block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <SceneArt scene={scene} className="h-[158px] rounded-2xl" />
              <span className="sr-only">{title}</span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="sight-container relative z-10 flex flex-col items-center gap-3 pb-10 pt-2 lg:pb-14">
        <span className="text-[13px] text-muted-foreground">{vi ? vi.worksWith : "Works with"}</span>
        <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[15px] font-medium text-muted-foreground">
          {siteConfig.platforms.map((p) => (
            <li key={p.id} className="inline-flex items-center gap-2">
              <PlatformIcon platform={p.id} className="size-[18px]" />
              {vi ? SITE_VI.platforms[p.id as keyof typeof SITE_VI.platforms] ?? p.label : p.label}
            </li>
          ))}
        </ul>
        {!reducedMotion && (
          <button
            type="button"
            aria-label={
              isPaused
                ? vi ? "Chạy tiếp hai dải hình" : "Resume the side scenes"
                : vi ? "Dừng hai dải hình" : "Stop the side scenes"
            }
            onClick={() => {
              setIsPaused((p) => !p)
            }}
            className="absolute bottom-10 right-4 hidden size-9 place-items-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring lg:grid lg:bottom-14"
          >
            {isPaused ? <Play aria-hidden="true" className="size-3.5" /> : <Pause aria-hidden="true" className="size-3.5" />}
          </button>
        )}
      </div>
    </div>
  )
}
