"use client"

import Link from "next/link"
import { useEffect, useMemo, useRef, useState } from "react"
import {
  filterDetections,
  labelCounts,
  type DetectionFilter,
  type DetectionFrame,
} from "@/registry/sightui/lib/sightui"
import { useVideoDetections } from "@/registry/sightui/hooks/use-video-detections"
import { DetectionOverlay } from "@/registry/sightui/ui/detection-overlay"
import { ClassFilter } from "@/registry/sightui/ui/class-filter"
import { CaptureGuide } from "@/registry/sightui/ui/capture-guide"
import { MachineStatus } from "@/registry/sightui/ui/machine-status"
import { GlanceCue } from "@/registry/sightui/ui/glance-cue"
import { siteConfig } from "@/content/site"

const HERO_FRAMES: DetectionFrame[] = Array.from({ length: 151 }, (_, i) => {
  const t = i / 25
  return {
    time: t,
    detections: [
      {
        id: "car-1",
        label: "car",
        confidence: 0.94,
        box: [0.1 + 0.1 * t, 0.4, 0.1, 0.1],
      },
      {
        id: "truck-1",
        label: "truck",
        confidence: 0.88,
        box: [0.68, 0.48, 0.18, 0.2],
      },
      {
        id: "person-1",
        label: "person",
        confidence: 0.48,
        box: [0.22, 0.52, 0.06, 0.22],
      },
    ],
  }
})

type ContextKey = "watch-cctv" | "aim-phone" | "supervise-robot" | "glance-car" | "glance-glasses"

const CONTEXTS: { key: ContextKey; label: string; domain: string }[] = [
  { key: "watch-cctv", label: "Watch · CCTV", domain: "Traffic & Perimeter" },
  { key: "aim-phone", label: "Aim · Phone", domain: "Repair & Inspection" },
  { key: "supervise-robot", label: "Supervise · Robot", domain: "Warehouse & Logistics" },
  { key: "glance-car", label: "Glance · Car", domain: "Driver Assistance" },
  { key: "glance-glasses", label: "Glance · Glasses", domain: "Hands-free AR" },
]

export function HeroSection() {
  const [context, setContext] = useState<ContextKey>("watch-cctv")
  const [filter, setFilter] = useState<DetectionFilter>({
    hidden: [],
    minConfidence: 0.5,
  })
  const [selectedId, setSelectedId] = useState<string | null>("car-1")
  const [userPaused, setUserPaused] = useState(false)
  const [inView, setInView] = useState(true)
  const [reducedMotion, setReducedMotion] = useState(false)

  const videoRef = useRef<HTMLVideoElement | null>(null)
  const stageRef = useRef<HTMLDivElement | null>(null)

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
      { threshold: 0.25 }
    )
    io.observe(target)
    return () => io.disconnect()
  }, [context])

  useEffect(() => {
    const video = videoRef.current
    if (!video || context !== "watch-cctv") return
    const shouldPlay = inView && !reducedMotion && !userPaused
    if (shouldPlay) {
      video.play().catch(() => {})
    } else {
      video.pause()
    }
  }, [context, inView, reducedMotion, userPaused])

  const rawDetections = useVideoDetections(videoRef, {
    mode: "recorded",
    frames: HERO_FRAMES,
  })

  const classes = useMemo(
    () =>
      rawDetections.length > 0
        ? labelCounts(rawDetections)
        : [
            { label: "car", count: 1 },
            { label: "truck", count: 1 },
            { label: "person", count: 1 },
          ],
    [rawDetections]
  )

  const visibleDetections = useMemo(
    () => filterDetections(rawDetections, filter),
    [rawDetections, filter]
  )

  const isPlaying = inView && !reducedMotion && !userPaused

  return (
    <section className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 md:pt-16">
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="text-[36px] font-medium leading-[1.08] tracking-[-0.03em] text-foreground md:text-[52px] md:leading-[56px]">
          {siteConfig.tagline}
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-muted-foreground sm:text-base">
          {siteConfig.description}
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/components"
            className="inline-flex h-10 min-h-[44px] sm:min-h-10 items-center justify-center rounded-full bg-primary px-5 text-[14px] font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            Browse components
          </Link>
          <Link
            href="/docs"
            className="inline-flex h-10 min-h-[44px] sm:min-h-10 items-center justify-center rounded-full border border-border bg-card px-5 text-[14px] font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            Get started
          </Link>
        </div>
      </div>

      <div className="mt-10 rounded-[20px] border border-border bg-card p-3 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
          <div
            role="tablist"
            aria-label="Camera AI industry contexts"
            className="flex flex-wrap gap-1.5"
          >
            {CONTEXTS.map((ctx) => (
              <button
                key={ctx.key}
                type="button"
                role="tab"
                aria-selected={context === ctx.key}
                onClick={() => setContext(ctx.key)}
                className={`inline-flex h-8 items-center rounded-full px-3.5 text-xs font-medium transition-colors ${
                  context === ctx.key
                    ? "bg-primary text-primary-foreground"
                    : "border border-border bg-background text-muted-foreground hover:text-foreground"
                }`}
              >
                {ctx.label}
              </button>
            ))}
          </div>

          <span className="text-xs text-muted-foreground">
            {CONTEXTS.find((c) => c.key === context)?.domain}
          </span>
        </div>

        {context === "watch-cctv" && (
          <div ref={stageRef} className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_280px]">
            <div className="relative aspect-video w-full overflow-hidden rounded-[12px] border border-border bg-black">
              <video
                ref={videoRef}
                data-hero-video=""
                muted
                loop
                playsInline
                preload="auto"
                className="h-full w-full object-contain"
              >
                <source src="/demo/fixture.webm" type="video/webm" />
                <source src="/demo/fixture.mp4" type="video/mp4" />
              </video>

              <DetectionOverlay
                media={videoRef}
                detections={visibleDetections}
                fit="contain"
                selectedId={selectedId}
                onSelect={(d) => setSelectedId(d.id ?? null)}
              />

              <div className="absolute bottom-3 right-3 z-10">
                <button
                  type="button"
                  onClick={() => setUserPaused((p) => !p)}
                  className="inline-flex h-8 items-center rounded-full border border-white/20 bg-[#121212]/90 px-3.5 text-xs font-medium text-[#EDEDED] hover:bg-[#1A1A1A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
                >
                  {isPlaying ? "Pause" : "Play"}
                </button>
              </div>
            </div>

            <ClassFilter
              classes={classes}
              value={filter}
              onChange={setFilter}
              className="justify-between bg-background"
            />
          </div>
        )}

        {context === "aim-phone" && (
          <div className="mx-auto h-[320px] w-full max-w-md">
            <CaptureGuide state="aligning" hint="move-closer" shape="rect" progress={0.7}>
              <div className="flex h-full w-full items-center justify-center bg-neutral-900 text-xs text-neutral-400">
                Appliance repair lens preview
              </div>
            </CaptureGuide>
          </div>
        )}

        {context === "supervise-robot" && (
          <div className="mx-auto max-w-lg py-4">
            <MachineStatus
              name="Picker-04"
              mode="awaiting"
              doing="Paused at aisle 3 intersection"
              next="Deliver bin B12 to packing dock"
              battery={84}
              latencyMs={38}
              request={{
                id: "hero-req",
                title: "Confirm path around pallet",
                detail: "Temporary obstruction narrows aisle 3.",
              }}
              onApprove={() => {}}
              onDeny={() => {}}
              onStop={() => {}}
            />
          </div>
        )}

        {context === "glance-car" && (
          <div className="flex min-h-[240px] items-center justify-center rounded-[12px] bg-black p-6">
            <GlanceCue
              cues={[{ id: "car-bs", text: "Cyclist right", level: "urgent", direction: "right" }]}
            />
          </div>
        )}

        {context === "glance-glasses" && (
          <div className="flex min-h-[240px] items-center justify-center rounded-[12px] bg-black p-6">
            <GlanceCue
              cues={[{ id: "glass-tr", text: "No entry", level: "info", direction: "ahead" }]}
            />
          </div>
        )}
      </div>
    </section>
  )
}
