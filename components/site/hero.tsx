/* eslint-disable @next/next/no-img-element */
"use client"

import Link from "next/link"
import { useEffect, useMemo, useRef, useState } from "react"
import { AlertTriangle, Check, CheckCircle2, ShieldAlert, Smartphone } from "lucide-react"
import { PhoneFrame } from "@/components/site/phone-frame"
import {
  filterDetections,
  labelCounts,
  type DetectionFilter,
} from "@/registry/sightui/lib/sightui"
import { useVideoDetections } from "@/registry/sightui/hooks/use-video-detections"
import { DetectionOverlay } from "@/registry/sightui/ui/detection-overlay"
import { ClassFilter } from "@/registry/sightui/ui/class-filter"
import { CaptureGuide, type CaptureHint, type CaptureState } from "@/registry/sightui/ui/capture-guide"
import { MachineStatus, type MachineMode } from "@/registry/sightui/ui/machine-status"
import { GlanceCue, type Cue } from "@/registry/sightui/ui/glance-cue"
import { CopyButton } from "@/components/site/copy-button"
import { AdaptiveVisionOverlay } from "@/components/site/adaptive-vision-overlay"
import { FeedSafeFrame, SignalHistogram } from "@/components/site/camera-chrome"
import { ContextIcon, PlatformIcon } from "@/components/site/sight-icons"
import { NumberReel, SegIndicator } from "@/components/site/motion"
import { ViewfinderCorners } from "@/components/site/viewfinder-mark"
import { VISION_MODES, type VisionModeId } from "@/lib/use-case-taxonomy"
import { siteConfig } from "@/content/site"
import { HERO_FRAMES } from "@/content/hero-tracks"
import { SITE_VI } from "@/content/i18n/site-vi"
import { useLang } from "@/lib/i18n"
import { playSound } from "@/lib/sound"

type ContextKey = "watch-cctv" | "aim-phone" | "supervise-robot" | "glance-car" | "glance-glasses"

const CONTEXTS: { key: ContextKey; label: string; domain: string; lens: string }[] = [
  { key: "watch-cctv", label: "Watch · CCTV", domain: "Traffic & Perimeter", lens: "24mm f/1.8" },
  { key: "aim-phone", label: "Aim · Phone", domain: "Repair & Inspection", lens: "26mm · 375×812" },
  { key: "supervise-robot", label: "Supervise · Robot", domain: "Warehouse & Logistics", lens: "18mm · RGB-D" },
  { key: "glance-car", label: "Glance · Car", domain: "Driver Assistance", lens: "16mm · ADAS" },
  { key: "glance-glasses", label: "Glance · Glasses", domain: "Hands-free AR", lens: "35mm · HUD" },
]

const CAR_PRESETS: Record<"cyclist" | "brake" | "exit", { cue: Cue; reason: string }> = {
  cyclist: {
    cue: { id: "car-bs", text: "Cyclist right", level: "urgent", direction: "right" },
    reason: "Right blind-spot radar + camera fuse: closing speed +14 km/h",
  },
  brake: {
    cue: { id: "car-br", text: "Slow down ahead", level: "caution", direction: "ahead" },
    reason: "Lead sedan brake lights detected · 22 m gap",
  },
  exit: {
    cue: { id: "car-ex", text: "Exit 200 m", level: "info", direction: "right" },
    reason: "Navigation lane guidance · clears automatically after 4s",
  },
}

export function HeroSection() {
  const lang = useLang()
  const vi = lang === "vi" ? SITE_VI.hero : null
  const [context, setContext] = useState<ContextKey>("watch-cctv")
  const tabsRef = useRef<HTMLDivElement | null>(null)
  const [traceDone, setTraceDone] = useState(false)
  const [traceT, setTraceT] = useState(0)
  const [filter, setFilter] = useState<DetectionFilter>({
    hidden: [],
    minConfidence: 0.5,
  })
  const [selectedId, setSelectedId] = useState<string | null>("car-1")
  const [userPaused, setUserPaused] = useState(false)
  const [inView, setInView] = useState(true)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [crossingAck, setCrossingAck] = useState(false)

  // Interactive states for non-CCTV hero tabs
  const [aimState, setAimState] = useState<CaptureState>("aligning")
  const [aimHint, setAimHint] = useState<CaptureHint>("move-closer")
  const [robotMode, setRobotMode] = useState<MachineMode>("awaiting")
  const [carPreset, setCarPreset] = useState<keyof typeof CAR_PRESETS>("cyclist")
  const [heroVision, setHeroVision] = useState<VisionModeId>("zone-thermal")

  const videoRef = useRef<HTMLVideoElement | null>(null)
  const stageRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const syncMotion = () => setReducedMotion(mq.matches)
    syncMotion()
    mq.addEventListener("change", syncMotion)
    return () => mq.removeEventListener("change", syncMotion)
  }, [])

  // Viewfinder trace → render: hold the calibration overlay until the feed is ready (min 900 ms)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // CSS hides the trace overlay for reduced-motion users; nothing to animate.
      return
    }
    const start = performance.now()
    let ready = false
    const video = videoRef.current
    const onReady = () => {
      ready = true
    }
    if (video) {
      if (video.readyState >= 2) ready = true
      video.addEventListener("loadeddata", onReady)
    }
    const id = window.setInterval(() => {
      const elapsed = performance.now() - start
      setTraceT(elapsed / 1000)
      if ((ready && elapsed > 900) || elapsed > 2500) {
        setTraceDone(true)
        window.clearInterval(id)
      }
    }, 80)
    return () => {
      window.clearInterval(id)
      video?.removeEventListener("loadeddata", onReady)
    }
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
            { label: "person", count: 2 },
          ],
    [rawDetections]
  )

  const visibleDetections = useMemo(
    () => filterDetections(rawDetections, filter),
    [rawDetections, filter]
  )

  const activeTrack = useMemo(
    () =>
      visibleDetections.find((d) => d.id === selectedId) ??
      visibleDetections[0] ??
      null,
    [visibleDetections, selectedId]
  )

  // Live actionable AI outcomes derived from active visible detections
  const liveInsights = useMemo(() => {
    const hasPerson = visibleDetections.some((d) => d.label === "person")
    const hasTruck = visibleDetections.some((d) => d.label === "truck")
    const hasCar = visibleDetections.some((d) => d.label === "car")
    return { hasPerson, hasTruck, hasCar }
  }, [visibleDetections])

  const isPlaying = inView && !reducedMotion && !userPaused

  return (
    <section className="relative w-full overflow-hidden border-b border-border/60">
      <div
        aria-hidden="true"
        className="sight-hero-grid pointer-events-none absolute inset-x-0 top-0 h-[380px]"
      />

      <div className="relative w-full px-4 pb-12 pt-8 sm:px-8 md:pt-10 lg:px-12">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-3.5 inline-flex items-center gap-2 rounded-full border border-border bg-card/90 px-3.5 py-1 text-xs font-medium text-muted-foreground">
            <span className="sight-live-pulse size-1.5 rounded-full bg-[var(--sight-rec)]" />
            <span>
              {vi ? vi.badge : "MIT Open Source · Web, Mobile, Go, Rust & Python · Agent-ready"}
            </span>
          </div>

          <h1 className="text-balance text-[34px] font-medium leading-[1.08] tracking-[-0.03em] text-foreground md:text-[52px] md:leading-[56px]">
            {vi ? vi.tagline : siteConfig.tagline}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-muted-foreground sm:text-base">
            {vi ? vi.description : siteConfig.description}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            {siteConfig.platforms.map((p) => (
              <span
                key={p.id}
                className="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-card/80 px-2.5 py-1 text-[11px] text-muted-foreground"
              >
                <PlatformIcon platform={p.id} className="size-3 text-foreground" />
                <span>
                  {lang === "vi"
                    ? SITE_VI.platforms[p.id as keyof typeof SITE_VI.platforms] ?? p.label
                    : p.label}
                </span>
              </span>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/components"
              className="inline-flex h-10 min-h-[44px] sm:min-h-10 items-center justify-center rounded-full bg-primary px-5 text-[14px] font-medium text-primary-foreground transition-all duration-150 hover:opacity-90 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              {vi ? vi.browseCta : "Browse components"}
            </Link>
            <Link
              href="/docs/how-to-use"
              className="inline-flex h-10 min-h-[44px] sm:min-h-10 items-center justify-center rounded-full border border-border bg-card px-5 text-[14px] font-medium text-foreground transition-all duration-150 hover:bg-muted active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              {vi ? vi.guideCta : "Get started"}
            </Link>
          </div>

          <div className="mt-5 inline-flex max-w-full flex-wrap items-center justify-center gap-2 rounded-full border border-border bg-card/90 py-1.5 pl-4 pr-2 text-xs shadow-sm">
            <code className="truncate font-mono text-[12px] text-muted-foreground">
              <span aria-hidden="true" className="select-none text-muted-foreground">$ </span>
              <span className="text-foreground">{siteConfig.installAllCommand}</span>
            </code>
            <CopyButton text={siteConfig.installAllCommand} label="Copy" />
          </div>
        </div>

        <div className="sight-surface relative mt-8 rounded-2xl border border-border bg-card p-3 sm:p-4">
          <ViewfinderCorners size={14} className="text-[var(--optical-reticle)]" />
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5">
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
                  aria-selected={context === ctx.key}
                  onClick={() => {
                    playSound("tick")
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

            <div className="inline-flex items-center gap-2.5 rounded-full border border-border bg-background/80 px-3 py-1 font-mono text-[11px] text-muted-foreground">
              <span className="sight-live-pulse size-1.5 rounded-full bg-[var(--sight-ok)]" />
              <span className="hidden text-foreground sm:inline">
                {CONTEXTS.find((c) => c.key === context)?.lens}
              </span>
              <span aria-hidden="true" className="hidden text-border sm:inline">
                ·
              </span>
              <span>
                {vi
                  ? vi.contexts[context].domain
                  : CONTEXTS.find((c) => c.key === context)?.domain}
              </span>
              <SignalHistogram className="hidden text-[var(--sight-ok)] md:inline-flex" />
            </div>
          </div>

          {context === "watch-cctv" && (
            <div
              key="watch-cctv"
              ref={stageRef}
              className="sight-panel-enter grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_340px]"
            >
              <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-black">
                <video
                  ref={videoRef}
                  data-hero-video=""
                  muted
                  loop
                  playsInline
                  preload="auto"
                  className="h-full w-full object-contain"
                >
                  <source src="/demo/hero-traffic.webm" type="video/webm" />
                  <source src="/demo/hero-traffic.mp4" type="video/mp4" />
                </video>

                <AdaptiveVisionOverlay
                  media={videoRef}
                  mode={heroVision}
                  detections={visibleDetections}
                  fit="contain"
                  className="z-[5]"
                />

                <DetectionOverlay
                  media={videoRef}
                  detections={visibleDetections}
                  fit="contain"
                  selectedId={selectedId}
                  onSelect={(d) => setSelectedId(d.id ?? null)}
                />

                <FeedSafeFrame />

                <div aria-hidden="true" data-done={traceDone} className="sight-trace">
                  <div className="sight-trace-grid absolute inset-0" />
                  <span className="sight-trace-corner left-4 top-4 border-l-2 border-t-2" />
                  <span className="sight-trace-corner right-4 top-4 border-r-2 border-t-2" style={{ animationDelay: "60ms" }} />
                  <span className="sight-trace-corner bottom-4 left-4 border-b-2 border-l-2" style={{ animationDelay: "120ms" }} />
                  <span className="sight-trace-corner bottom-4 right-4 border-b-2 border-r-2" style={{ animationDelay: "180ms" }} />
                  <span className="absolute left-10 top-5 font-mono text-[11px] text-zinc-200">
                    {vi ? vi.calibrating : "CAM-01 · 1280×720 · calibrating"}
                  </span>
                  <span className="absolute bottom-5 right-10 font-mono text-[11px] tabular-nums text-zinc-200">
                    t+{traceT.toFixed(2)}s
                  </span>
                </div>

                <div className="pointer-events-none absolute left-3 top-3 z-10 inline-flex items-center gap-2 rounded-full bg-[#09090b]/85 px-3 py-1 font-mono text-[11px] text-zinc-100 ring-1 ring-white/15 backdrop-blur-sm">
                  <span className="sight-live-pulse size-1.5 rounded-full bg-[#ef4444]" />
                  <span>REC · CAM-01 · 24 FPS</span>
                </div>

                <div className="absolute bottom-3 left-3 z-10 hidden flex-wrap items-center gap-1 sm:flex">
                  {(["zone-thermal", "laser-contour", "mesh-3d", "lidar-corridor"] as VisionModeId[]).map((mId) => {
                    const meta = VISION_MODES.find((v) => v.id === mId)!
                    const active = heroVision === mId
                    return (
                      <button
                        key={mId}
                        type="button"
                        aria-pressed={active}
                        onClick={() => {
                          playSound("tick")
                          setHeroVision(mId)
                        }}
                        className={`inline-flex h-7 items-center gap-1.5 rounded-full px-2.5 font-mono text-[10.5px] transition-colors backdrop-blur-md ${
                          active
                            ? "bg-white text-[#09090b] font-semibold"
                            : "bg-[#09090b]/80 text-zinc-200 ring-1 ring-white/15 hover:bg-[#18181c]"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className="size-1.5 rounded-full"
                          style={{ backgroundColor: meta.accent }}
                        />
                        {lang === "vi" ? meta.shortVi : meta.shortEn}
                      </button>
                    )
                  })}
                </div>

                <div className="absolute bottom-3 right-3 z-10">
                  <button
                    type="button"
                    onClick={() => {
                      playSound("toggle")
                      setUserPaused((p) => !p)
                    }}
                    className="inline-flex h-8 items-center rounded-full border border-white/20 bg-[#09090b]/90 px-3.5 text-xs font-medium text-[#FAFAFA] backdrop-blur-sm transition-transform hover:bg-[#18181c] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
                  >
                    {isPlaying ? (vi ? vi.pause : "Pause") : vi ? vi.play : "Play"}
                  </button>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <ClassFilter
                  classes={classes}
                  value={filter}
                  onChange={setFilter}
                  labels={
                    lang === "vi"
                      ? {
                          heading: "Lớp đối tượng",
                          selectAll: "Hiện tất cả",
                          minConfidence: "Độ tin cậy",
                          emptySelection: "Đã ẩn toàn bộ nhãn đối tượng.",
                        }
                      : undefined
                  }
                  className="rounded-xl bg-background/80"
                />

                {/* Actionable real-time AI decisions derived from live detections */}
                <div className="flex flex-1 flex-col justify-start gap-2.5 rounded-xl border border-border bg-background/80 p-3.5 text-xs">
                  <div className="flex items-center justify-between border-b border-border/60 pb-2">
                    <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                      {vi ? vi.decisionsTitle : "AI Scene Decisions"}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] tabular-nums text-muted-foreground">
                      <NumberReel value={visibleDetections.length} /> {vi ? vi.tracked : "tracked"}
                    </span>
                  </div>

                  {liveInsights.hasPerson ? (
                    <div className="flex items-start justify-between gap-2 rounded-lg border border-[var(--sight-warning)]/35 bg-card p-2.5">
                      <div className="flex items-start gap-2">
                        <AlertTriangle aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-[var(--sight-warning)]" />
                        <div className="flex flex-col gap-0.5">
                          <span className="font-medium text-foreground">
                            {vi ? vi.crosswalkTitle : "Crosswalk activity detected"}
                          </span>
                          <span className="text-[11px] text-muted-foreground">
                            {vi ? vi.crosswalkDetail : "Hold turning vehicles · South curb"}
                          </span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          playSound("confirm")
                          setCrossingAck((a) => !a)
                        }}
                        className="shrink-0 rounded-full border border-border bg-background px-2.5 py-0.5 text-[11px] font-medium text-foreground transition-colors hover:bg-muted"
                      >
                        {crossingAck ? (vi ? vi.cleared : "Cleared") : vi ? vi.ack : "Ack"}
                      </button>
                    </div>
                  ) : null}

                  {liveInsights.hasTruck ? (
                    <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-2.5 py-2">
                      <ShieldAlert aria-hidden="true" className="size-3.5 shrink-0 text-[var(--sight-ok)]" />
                      <span className="text-[11px] text-foreground">
                        {vi ? vi.truckNotice : "Delivery box truck in Westbound lane"}
                      </span>
                    </div>
                  ) : null}

                  {activeTrack ? (
                    <div className="mt-auto flex flex-col gap-1.5 rounded-lg border border-border/80 bg-card/80 p-2.5">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[12px] font-medium text-foreground">
                          {vi ? vi.inspect : "Inspect:"} {activeTrack.id ?? activeTrack.label}
                        </span>
                        <span className="inline-flex rounded-full bg-secondary px-2 py-0.5 font-mono text-[10px] tabular-nums text-foreground">
                          <NumberReel value={Math.round(activeTrack.confidence * 100)} />%
                        </span>
                      </div>
                      <div className="h-1 w-full overflow-hidden rounded-full bg-secondary">
                        <div
                          className="h-full rounded-full bg-[var(--sight-active)] transition-all duration-150"
                          style={{ width: `${Math.round(activeTrack.confidence * 100)}%` }}
                        />
                      </div>
                      <div className="font-mono text-[10px] tabular-nums text-muted-foreground">
                        norm [0–1]: [{activeTrack.box.map((v) => v.toFixed(2)).join(", ")}]
                      </div>
                    </div>
                  ) : (
                    <p className="text-[12px] text-muted-foreground">
                      {vi
                        ? vi.adjustHint
                        : "Adjust class toggles or confidence threshold to inspect live AI triggers."}
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {context === "aim-phone" && (
            <div
              key="aim-phone"
              className="sight-panel-enter grid grid-cols-1 gap-6 rounded-xl border border-border bg-background/60 p-4 lg:grid-cols-[375px_minmax(0,1fr)] lg:items-start"
            >
              <PhoneFrame
                title={vi ? "Trợ lý sửa chữa · AR" : "Field Repair · Mobile"}
                statusLabel={
                  aimState === "ready"
                    ? lang === "vi"
                      ? "Sẵn sàng"
                      : "Locked"
                    : lang === "vi"
                      ? "Đang căn"
                      : "Aiming"
                }
                aiOn
                cameraArea={
                  <CaptureGuide
                    state={aimState}
                    hint={aimHint}
                    shape="rect"
                    progress={aimState === "ready" ? 1 : 0.78}
                    labels={
                      lang === "vi"
                        ? {
                            ready: "Chuẩn rồi · Giữ yên",
                            hints: {
                              "move-closer": "Đưa máy lại gần hơn",
                              "hold-still": "Giữ chắc tay",
                              "move-back": "Lùi ra xa hơn",
                              center: "Đưa vào giữa khung",
                              "more-light": "Cần thêm ánh sáng",
                            },
                          }
                        : undefined
                    }
                    className="h-full"
                  >
                    <img
                      src="/demo/repair-appliance.webp"
                      alt="Appliance repair lens preview showing brass solenoid valve"
                      className="h-full w-full object-cover"
                    />
                  </CaptureGuide>
                }
                bottomSheet={
                  <div className="flex flex-col gap-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-medium text-zinc-200">
                        {lang === "vi" ? "Van điện từ 3 ngả · 94%" : "3-Way Solenoid Valve · 94%"}
                      </span>
                      <span className="rounded-full bg-[#4ADE80]/15 px-2 py-0.5 font-mono text-[10px] text-[#4ADE80]">
                        {aimState === "ready"
                          ? lang === "vi"
                            ? "Đủ nét"
                            : "Sharp"
                          : lang === "vi"
                            ? "78% ổn"
                            : "78% lock"}
                      </span>
                    </div>
                    <div className="flex flex-col gap-1.5 rounded-xl border border-border bg-card p-2.5 text-xs">
                      <div className="flex items-center gap-2 text-foreground">
                        <CheckCircle2 aria-hidden="true" className="size-3.5 shrink-0 text-[var(--sight-ok)]" />
                        <span>{vi ? vi.aimSteps[0] : "1. Confirm power disconnected before servicing"}</span>
                      </div>
                      <div className="flex items-center gap-2 text-foreground">
                        <CheckCircle2 aria-hidden="true" className="size-3.5 shrink-0 text-[var(--sight-active)]" />
                        <span>{vi ? vi.aimSteps[1] : "2. Loosen left 14 mm brass flare nut by 1/4 turn"}</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Check aria-hidden="true" className="size-3.5 shrink-0" />
                        <span>{vi ? vi.aimSteps[2] : "3. Verify coil resistance between 1.8–2.4 kΩ"}</span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {(["move-closer", "hold-still"] as const).map((h) => (
                        <button
                          key={h}
                          type="button"
                          onClick={() => {
                            playSound("tick")
                            setAimState("aligning")
                            setAimHint(h)
                          }}
                          className={`inline-flex h-8 items-center rounded-full border px-2.5 text-[11px] font-medium transition-all duration-150 active:scale-[0.97] ${
                            aimState === "aligning" && aimHint === h
                              ? "border-foreground bg-primary text-primary-foreground"
                              : "border-border bg-card text-muted-foreground hover:text-foreground"
                          }`}
                        >
                          {vi ? vi.aimButtons[h] : h === "move-closer" ? "Closer distance" : "Stabilize hands"}
                        </button>
                      ))}
                      <button
                        type="button"
                        onClick={() => {
                          playSound("confirm")
                          setAimState("ready")
                        }}
                        className={`inline-flex h-8 items-center rounded-full border px-2.5 text-[11px] font-medium transition-all duration-150 active:scale-[0.97] ${
                          aimState === "ready"
                            ? "border-foreground bg-primary text-primary-foreground"
                            : "border-border bg-card text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {vi ? vi.aimButtons.ready : "Locked · Ready"}
                      </button>
                    </div>
                  </div>
                }
              />

              <div className="flex flex-col gap-3.5 p-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="w-fit rounded-full border border-border bg-card px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground">
                    {vi ? vi.aimBadge : "Actionable Mobile Repair Coach"}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-2.5 py-0.5 font-mono text-[11px] text-foreground">
                    <Smartphone aria-hidden="true" className="size-3" />
                    375 × 812 Mobile UI
                  </span>
                </div>
                <h3 className="text-lg font-medium text-foreground">
                  {vi ? vi.aimHeading : "Detected: 3-Way Brass Solenoid Valve (94%)"}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {lang === "vi"
                    ? "Giao diện di động chuẩn 375×812 đặt khung căn nét ở nửa trên và checklist thao tác ngay trong vùng chạm ngón cái, tránh che khuất linh kiện đang soi."
                    : "Framed in a 375×812 mobile canvas: Capture Guide centers the part in the top viewfinder while step-by-step instructions and touch pills sit cleanly in the lower thumb sheet."}
                </p>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <div className="rounded-xl border border-border bg-card p-3.5 text-xs">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      {lang === "vi" ? "Camera thường" : "Plain camera"}
                    </span>
                    <p className="mt-1 leading-snug text-muted-foreground">
                      {lang === "vi"
                        ? "Ảnh chụp mờ hoặc lóa đèn; người dùng phải gọi tổng đài mô tả bằng miệng."
                        : "Out-of-focus photos that leave support guessing which fitting leaked."}
                    </p>
                  </div>
                  <div className="rounded-xl border border-border bg-card p-3.5 text-xs">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-foreground">
                      {lang === "vi" ? "Có SightUI 375×812" : "With SightUI 375×812"}
                    </span>
                    <p className="mt-1 leading-snug text-foreground">
                      {lang === "vi"
                        ? "Dẫn khoảng cách trước khi nhận diện, giữ sạch vùng soi và hiện bước vặn ốc ngay dưới đáy."
                        : "Coaches camera distance first, protects center sightlines, and surfaces exact wrench steps below."}
                    </p>
                  </div>
                </div>
                <div className="rounded-xl border border-border bg-card p-3.5 text-xs text-muted-foreground">
                  {lang === "vi"
                    ? "Thử chạm các nút trong màn hình điện thoại bên cạnh (Đưa gần hơn · Giữ ổn định · Khoá nét) để xem hướng dẫn tự cập nhật theo thời gian thực."
                    : "Tap the thumb controls directly inside the 375×812 phone screen to watch live Capture Guide alignment cues transition."}
                </div>
              </div>
            </div>
          )}

          {context === "supervise-robot" && (
            <div
              key="supervise-robot"
              className="sight-panel-enter grid grid-cols-1 gap-4 rounded-xl border border-border bg-background/60 p-4 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-center"
            >
              <div className="mx-auto w-full max-w-lg py-2">
                <MachineStatus
                  name="Picker-04"
                  mode={robotMode}
                  doing={
                    vi
                      ? robotMode === "stopped"
                        ? vi.robotDoing.stopped
                        : robotMode === "auto"
                          ? vi.robotDoing.auto
                          : vi.robotDoing.awaiting
                      : robotMode === "stopped"
                        ? "Halted by operator"
                        : robotMode === "auto"
                          ? "Bypassing pallet via Bay 2 (+8s)"
                          : "Paused at aisle 3 intersection"
                  }
                  next={vi ? vi.robotNext : "Deliver bin B12 to packing dock"}
                  battery={84}
                  latencyMs={38}
                  labels={
                    lang === "vi"
                      ? {
                          auto: "Tự hành",
                          awaiting: "Chờ duyệt",
                          manual: "Thủ công",
                          stopped: "Đã dừng",
                          lost: "Mất kết nối",
                          nextPrefix: "Tiếp theo:",
                          approve: "Duyệt",
                          deny: "Từ chối",
                          expired: "Hết hạn",
                          stop: "Dừng",
                        }
                      : undefined
                  }
                  request={
                    robotMode === "awaiting"
                      ? {
                          id: "hero-req",
                          title: vi ? vi.robotReqTitle : "Confirm path around pallet",
                          detail: vi
                            ? vi.robotReqDetail
                            : "1.1 m clearance measured · Zero pedestrian overlap.",
                        }
                      : undefined
                  }
                  onApprove={() => {
                    playSound("confirm")
                    setRobotMode("auto")
                  }}
                  onDeny={() => {
                    playSound("toggle")
                    setRobotMode("manual")
                  }}
                  onStop={() => {
                    playSound("alert")
                    setRobotMode("stopped")
                  }}
                />
              </div>

              <div className="flex flex-col gap-3 rounded-xl border border-border bg-card p-4">
                <div className="relative aspect-video overflow-hidden rounded-lg border border-border bg-black">
                  <img
                    src="/demo/cam-retail.webp"
                    alt="Warehouse aisle supervisory camera view"
                    className="h-full w-full object-cover opacity-85"
                  />
                  <span className="absolute left-2 top-2 rounded-full bg-black/85 px-2 py-0.5 font-mono text-[10px] text-emerald-400">
                    {vi ? vi.robotCamera : "AISLE-03 CAM"}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">
                  {vi
                    ? vi.robotCaption
                    : "Turn obstacle perception into fast human exception decisions: clear bypass (+8s) or instant halt."}
                </p>
                {robotMode !== "awaiting" && (
                  <button
                    type="button"
                    onClick={() => setRobotMode("awaiting")}
                    className="w-fit rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-foreground hover:bg-muted"
                  >
                    {vi ? vi.robotReset : "Reset approval gate"}
                  </button>
                )}
              </div>
            </div>
          )}

          {context === "glance-car" && (
            <div
              key="glance-car"
              className="sight-panel-enter relative flex aspect-video max-h-[380px] w-full flex-col items-center justify-between overflow-hidden rounded-xl border border-white/10 bg-black p-6"
            >
              <img
                src="/demo/car-dashcam.webp"
                alt="Driver dashcam view with cyclist in right bike lane"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-70"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/50"
              />

              <div className="relative z-10 flex w-full items-center justify-between gap-2">
                <span className="rounded-full bg-[#09090b]/85 px-3 py-1 font-mono text-[11px] text-zinc-100">
                  {vi ? vi.carHeader : "FORWARD ADAS HUD"}
                </span>
                <span className="rounded-full bg-[#09090b]/85 px-3 py-1 font-mono text-[11px] text-zinc-200">
                  {vi ? vi.carPresets[carPreset].reason : CAR_PRESETS[carPreset].reason}
                </span>
              </div>

              <div className="relative z-10 my-auto">
                <GlanceCue
                  cues={[
                    vi
                      ? { ...CAR_PRESETS[carPreset].cue, text: vi.carPresets[carPreset].text }
                      : CAR_PRESETS[carPreset].cue,
                  ]}
                />
              </div>

              <div className="relative z-10 flex flex-wrap justify-center gap-1.5">
                {(Object.keys(CAR_PRESETS) as Array<keyof typeof CAR_PRESETS>).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      playSound("tick")
                      setCarPreset(key)
                    }}
                    className={`rounded-full px-3 py-1 text-xs font-medium transition-all duration-150 active:scale-[0.97] ${
                      carPreset === key
                        ? "bg-white text-black"
                        : "border border-white/20 bg-[#09090b]/85 text-zinc-200 hover:bg-zinc-800"
                    }`}
                  >
                    {vi
                      ? vi.carPresets[key].label
                      : key === "cyclist"
                        ? "Cyclist cue"
                        : key === "brake"
                          ? "Slow down cue"
                          : "Exit 200 m"}
                  </button>
                ))}
              </div>
            </div>
          )}

          {context === "glance-glasses" && (
            <div
              key="glance-glasses"
              className="sight-panel-enter relative flex aspect-video max-h-[380px] w-full flex-col items-center justify-between overflow-hidden rounded-xl border border-white/10 bg-black p-6"
            >
              <img
                src="/demo/glasses-street.webp"
                alt="Smart glasses first-person view facing a No Entry sign"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-70"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/50"
              />
              <div className="relative z-10 flex w-full items-center justify-between gap-2">
                <span className="rounded-full bg-[#09090b]/85 px-3 py-1 font-mono text-[11px] text-zinc-100">
                  {vi ? vi.glassesHeader : "GLASSES · SIGN TRANSLATION"}
                </span>
                <span className="rounded-full bg-[#09090b]/85 px-3 py-1 font-mono text-[11px] text-zinc-200">
                  {vi ? vi.glassesConf : "OCR Confidence: 96% · Do not enter lane"}
                </span>
              </div>
              <div className="relative z-10 my-auto">
                <GlanceCue
                  cues={[
                    {
                      id: "glass-tr",
                      text: vi ? vi.glassesCue : "No entry",
                      level: "info",
                      direction: "ahead",
                    },
                  ]}
                />
              </div>
              <div className="relative z-10 text-xs text-zinc-200">
                {vi
                  ? vi.glassesFooter
                  : "Actionable translation surfaces only what wearer must act on right now."}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
