/* eslint-disable @next/next/no-img-element */
"use client"

import { useEffect, useId, useMemo, useRef, useState, ViewTransition } from "react"
import dynamic from "next/dynamic"
import { motion } from "motion/react"
import {
  AlertTriangle,
  Bot,
  Check,
  CheckCircle2,
  Circle,
  Code2,
  Info,
  Siren,
  Smartphone,
  Sparkles,
  Terminal,
  User,
} from "lucide-react"
import { CopyButton } from "@/components/site/copy-button"
import { NumberReel, SegIndicator } from "@/components/site/motion"
import { FeedSafeFrame } from "@/components/site/camera-chrome"
import { DetectedObjectIcon, isDetectedAnomaly } from "@/components/site/object-icon"
import { PhoneFrame } from "@/components/site/phone-frame"
import {
  EvThermalPipOverlay,
  ScenarioDomainWidgets,
  WarehouseSlamMiniMapOverlay,
  hasScenarioDomainWidget,
} from "@/components/site/scenario-domain-widgets"
import {
  CameraPhaseViewportEffects,
  ScenarioPhaseBar,
  resolveScenarioPhases,
  useScenarioPhase,
} from "@/components/site/scenario-phase-bar"
import {
  PrivacyIdentificationOverlay,
  ScenarioSurfaceOverlay,
  getScenarioSurfaceMode,
} from "@/components/site/scenario-surface-overlay"
import { ScenarioBottomStatsBar } from "@/components/site/scenario-stats-bar"
import { SightCompareCards } from "@/components/site/sight-compare-cards"
import { SITE_VI, WIDGET_LABELS_VI } from "@/content/i18n/site-vi"
import { localizeUseCase } from "@/content/i18n/use-cases-vi"
import {
  buildAgentActionAndCode,
  buildFriendlyLabelMap,
  humanizeDetectionLabel,
} from "@/lib/humanize-detection"
import { useLang } from "@/lib/i18n"
import { playSound } from "@/lib/sound"
import { useOlaDetections } from "@/lib/use-ola-detections"
import { useTracks } from "@/lib/use-tracks"
import { useVideoDetections } from "@/registry/sightui/hooks/use-video-detections"
import { DetectionOverlay } from "@/registry/sightui/ui/detection-overlay"
import { PrivacyMask } from "@/registry/sightui/ui/privacy-mask"
import { CaptureGuide } from "@/registry/sightui/ui/capture-guide"
import { VisionAnswer } from "@/registry/sightui/ui/vision-answer"
import { MachineStatus, type MachineMode } from "@/registry/sightui/ui/machine-status"
import { GlanceCue } from "@/registry/sightui/ui/glance-cue"
import { EventList } from "@/registry/sightui/ui/event-list"
import type { Insight, UseCase } from "@/content/use-cases"

const ScenarioArOverlay = dynamic(
  () => import("@/components/site/scenario-ar-overlay").then((m) => m.ScenarioArOverlay),
  { ssr: false }
)

/**
 * Scenarios with their own AR interface, and the phases in which their glance
 * cue is true for the footage (null: the scene has no cue).
 */
const AR_SCENES: Record<string, (1 | 2 | 3)[] | null> = {
  "predictive-cutin-blindspot": [1, 2, 3],
  "time-gated-traffic-signs": null,
  "pothole-flood-depth": null,
  "parking-360-narrow-alley": [1, 2],
  "night-fog-vision-boost": null,
  "cabin-drowsy-medical-alert": [2],
  "child-pet-cabin-check": null,
  "cabin-comfort-auto-tune": null,
  "gesture-gaze-cabin-control": [3],
  "sentry-smart-guard": null,
  "novice-driver-trip-coach": null,
  "basement-pillar-memory": null,
  "auto-crash-reconstruction": null,
  "valet-garage-guard": null,
  "rental-exterior-360-diff": null,
  "rideshare-lost-item-scan": null,
  "crowd-curb-parking-map": null,
  "roadtrip-vlog-highlight": null,
  "ubi-driving-behavior-score": null,
  "rideshare-driver-sos": null,
  "glasses-sign-translation": [2],
  "paper-ledger-ocr": null,
  "ai-photo-director": [1],
}

const INSIGHT_STYLE: Record<
  Insight["level"],
  {
    icon: typeof Info
    tone: string
    border: string
    rail: string
    badgeBg: string
    labelEn: string
    labelVi: string
  }
> = {
  critical: {
    icon: Siren,
    tone: "text-[var(--sight-critical)]",
    border: "border-[var(--sight-critical)]/35",
    rail: "bg-[var(--sight-critical)]",
    badgeBg: "border border-[var(--sight-critical)]/35 bg-card text-[var(--sight-critical)]",
    labelEn: "URGENT",
    labelVi: "KHẨN CẤP",
  },
  warning: {
    icon: AlertTriangle,
    tone: "text-[var(--sight-warning)]",
    border: "border-[var(--sight-warning)]/35",
    rail: "bg-[var(--sight-warning)]",
    badgeBg: "border border-[var(--sight-warning)]/40 bg-card text-[var(--sight-warning)]",
    labelEn: "ACTION",
    labelVi: "CẢNH BÁO",
  },
  ok: {
    icon: CheckCircle2,
    tone: "text-[var(--sight-ok)]",
    border: "border-border",
    rail: "bg-[var(--sight-ok)]",
    badgeBg: "border border-[var(--sight-ok)]/35 bg-card text-[var(--sight-ok)]",
    labelEn: "VERIFIED",
    labelVi: "ĐẠT CHUẨN",
  },
  info: {
    icon: Info,
    tone: "text-[var(--sight-active)]",
    border: "border-border",
    rail: "bg-[var(--sight-active)]",
    badgeBg: "border border-[var(--sight-active)]/35 bg-card text-[var(--sight-active)]",
    labelEn: "SIGNAL",
    labelVi: "GHI NHẬN",
  },
}

function AiToggle({ on, onChange }: { on: boolean; onChange: (v: boolean) => void }) {
  const lang = useLang()
  const vi = lang === "vi" ? SITE_VI.useCases : null
  const groupRef = useRef<HTMLDivElement | null>(null)
  return (
    <div
      ref={groupRef}
      role="group"
      aria-label={vi ? vi.compareSwitchAria : "Compare plain camera with AI"}
      className="sight-seg inline-flex rounded-full border border-border bg-background p-1 text-xs"
    >
      <SegIndicator containerRef={groupRef} activeKey={String(on)} />
      <button
        type="button"
        data-seg-item=""
        aria-pressed={!on}
        onClick={() => {
          playSound("toggle")
          onChange(false)
        }}
        className={`inline-flex h-7 items-center rounded-full px-3 font-medium transition-colors duration-[200ms] ${
          !on ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
        }`}
      >
        {vi ? vi.plainCamera : "Plain camera"}
      </button>
      <button
        type="button"
        data-seg-item=""
        aria-pressed={on}
        onClick={() => {
          playSound("toggle")
          onChange(true)
        }}
        className={`inline-flex h-7 items-center gap-1.5 rounded-full px-3 font-medium transition-colors duration-[200ms] ${
          on ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
        }`}
      >
        <Sparkles aria-hidden="true" className="size-3" />
        {vi ? vi.withAi : "With SightUI + AI"}
      </button>
    </div>
  )
}

export function UseCaseSceneView({ useCase }: { useCase: UseCase }) {
  const lang = useLang()
  const vi = lang === "vi" ? SITE_VI.useCases : null
  const uc = localizeUseCase(useCase, lang)
  const [aiOn, setAiOn] = useState(true)
  const [viewTab, setViewTab] = useState<"ui" | "json">("ui")
  const [maskMode, setMaskMode] = useState<"solid" | "blur">("solid")
  const [robotMode, setRobotMode] = useState<MachineMode>(
    uc.scene.type === "machine" ? uc.scene.mode : "auto"
  )
  const [acked, setAcked] = useState<Record<string, boolean>>({})
  const [jumped, setJumped] = useState<string | null>(null)
  const [userPaused, setUserPaused] = useState(false)
  const [inView, setInView] = useState(true)
  const [reducedMotion, setReducedMotion] = useState(false)
  const imgRef = useRef<HTMLImageElement | null>(null)
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const stageBoxRef = useRef<HTMLDivElement | null>(null)
  const scene = uc.scene
  const isPhone = uc.sector === "phone"
  const aspect = uc.aspect === "photo" ? "aspect-[4/3]" : "aspect-video"
  const hasVideo = Boolean(uc.video)

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const sync = () => setReducedMotion(mq.matches)
    sync()
    mq.addEventListener("change", sync)
    return () => mq.removeEventListener("change", sync)
  }, [])

  useEffect(() => {
    const node = stageBoxRef.current
    if (!node || !hasVideo || typeof IntersectionObserver === "undefined") return
    const io = new IntersectionObserver(
      ([entry]) => setInView(Boolean(entry?.isIntersecting)),
      { threshold: 0.25 }
    )
    io.observe(node)
    return () => io.disconnect()
  }, [hasVideo])

  useEffect(() => {
    const v = videoRef.current
    if (!v || !hasVideo) return
    if (inView && !reducedMotion && !userPaused) {
      v.play().catch(() => {})
    } else {
      v.pause()
    }
  }, [hasVideo, inView, reducedMotion, userPaused, aiOn, viewTab])

  const audience = viewTab === "json" ? ("agent" as const) : ("user" as const)
  const tabUid = useId()
  const tracks = useTracks(hasVideo ? useCase.slug : null)
  const liveFrames = useVideoDetections(videoRef, { mode: "recorded", frames: tracks })

  const staticDetections = useMemo(() => ("detections" in scene ? scene.detections : []), [scene])
  const rawDetections = hasVideo ? liveFrames : staticDetections
  const isPlaying = inView && !reducedMotion && !userPaused
  const detections = useOlaDetections(rawDetections, isPlaying && hasVideo && aiOn)
  const decorative = detections
  const phases = useMemo(
    () => resolveScenarioPhases(useCase, uc, lang),
    [useCase, uc, lang]
  )
  const { activePhase, selectPhase } = useScenarioPhase({
    videoRef,
    hasVideo,
    isPlaying: isPlaying && aiOn,
    reducedMotion,
  })
  const hasCriticalFireNow = useMemo(
    () => detections.some((d) => /smoke|runaway|78/i.test(d.label)),
    [detections]
  )
  const friendlyLabelMap = useMemo(
    () => buildFriendlyLabelMap(detections, lang),
    [detections, lang]
  )
  const agentBundle = useMemo(
    () =>
      buildAgentActionAndCode({
        slug: useCase.slug,
        components: useCase.components,
        detections: detections.length > 0 ? detections : tracks[0]?.detections ?? staticDetections,
      }),
    [useCase.slug, useCase.components, detections, tracks, staticDetections]
  )

  const samplePayload = useMemo(() => {
    const sampleDetections = (detections.length > 0 ? detections : tracks[0]?.detections ?? staticDetections).slice(0, 4)
    const payload: Record<string, unknown> = {
      camera_id: useCase.slug,
      backend: useCase.backend,
      ui_components: useCase.components.map((c) => `@sightui/${c}`),
      detections: sampleDetections.map((d) => ({
        label: d.label,
        confidence: Number(d.confidence.toFixed(2)),
        box: d.box.map((n) => Number(n.toFixed(3))),
      })),
    }
    if (scene.type === "overlay") {
      payload.triage = scene.insights.map((ins) => ({
        priority: ins.level.toUpperCase(),
        title: ins.title,
        action: ins.detail,
      }))
    } else if (scene.type === "capture") {
      payload.checklist = scene.checklist
    } else if (scene.type === "answer") {
      payload.vlm_response = {
        question: scene.question,
        answer: scene.answer,
        certainty: scene.certainty,
      }
    } else if (scene.type === "machine") {
      payload.machine = {
        unit: scene.name,
        mode: robotMode,
        doing: scene.doing,
        approval_request: scene.request,
      }
    } else if (scene.type === "glance") {
      payload.hud_cue = scene.cue
    }
    return JSON.stringify(payload, null, 2)
  }, [detections, tracks, staticDetections, useCase.slug, useCase.backend, useCase.components, scene, robotMode])

  const stage = (() => {
    const stageSizeClass = isPhone
      ? "relative h-full w-full overflow-hidden bg-black"
      : `relative w-full overflow-hidden rounded-[14px] border border-white/12 bg-black shadow-inner ${aspect}`
    const mediaFit: "contain" | "cover" = isPhone ? "cover" : "contain"
    const surfaceMode = getScenarioSurfaceMode(useCase.slug)

    // A standing person: crop the floor, never the face.
    const anchorTop = isPhone && useCase.slug === "ai-photo-director"

    const mediaNode = (
      <ViewTransition name={`uc-media-${useCase.slug}`} share="morph" default="none">
        {hasVideo && uc.video ? (
          <video
            ref={videoRef}
            poster={useCase.image}
            muted
            loop
            playsInline
            preload="auto"
            aria-label={useCase.imageAlt}
            className={`h-full w-full ${isPhone ? "object-cover" : "object-contain"} ${anchorTop ? "object-top" : ""}`}
          >
            {uc.video.webm && <source src={uc.video.webm} type="video/webm" />}
            <source src={uc.video.mp4} type="video/mp4" />
          </video>
        ) : (
          <img
            ref={imgRef}
            src={useCase.image}
            alt={useCase.imageAlt}
            className={
              isPhone || scene.type === "capture"
                ? "h-full w-full object-cover"
                : "h-full w-full object-contain"
            }
          />
        )}
      </ViewTransition>
    )

    const isCapture = scene.type === "capture" && !surfaceMode
    const isGlance = scene.type === "glance"
    const hasAr = useCase.slug in AR_SCENES
    const cuePhases = AR_SCENES[useCase.slug]
    const showCue = !cuePhases || cuePhases.includes(activePhase)

    return (
      <div ref={stageBoxRef} className={stageSizeClass}>
        {isCapture && aiOn ? (
          <CaptureGuide
            state={scene.state}
            hint={scene.hint}
            shape={scene.shape ?? "rect"}
            progress={scene.progress}
            labels={lang === "vi" ? WIDGET_LABELS_VI.captureGuide : undefined}
            className="h-full"
          >
            {mediaNode}
          </CaptureGuide>
        ) : (
          mediaNode
        )}
        {aiOn && scene.type === "privacy" && (
          <>
            <PrivacyMask
              media={hasVideo ? videoRef : imgRef}
              detections={detections}
              fit={mediaFit}
              mode={maskMode}
            />
            <PrivacyIdentificationOverlay
              media={hasVideo ? videoRef : imgRef}
              detections={detections}
              fit={mediaFit}
              audience={audience}
              className="z-10"
            />
          </>
        )}
        {aiOn && hasAr && audience === "user" ? (
          <ScenarioArOverlay
            slug={useCase.slug}
            media={hasVideo ? videoRef : imgRef}
            detections={decorative}
            phase={activePhase}
            fit={mediaFit}
            anchorTop={anchorTop}
          />
        ) : aiOn && scene.type !== "privacy" && decorative.length > 0 && surfaceMode ? (
          <ScenarioSurfaceOverlay
            slug={useCase.slug}
            media={hasVideo ? videoRef : imgRef}
            mode={surfaceMode}
            detections={decorative}
            fit={mediaFit}
            audience={audience}
            className="z-10"
          />
        ) : aiOn && scene.type !== "privacy" && decorative.length > 0 ? (
          <DetectionOverlay
            media={hasVideo ? videoRef : imgRef}
            detections={decorative}
            fit={mediaFit}
            labels={audience === "user" ? friendlyLabelMap : undefined}
            className="z-10"
          />
        ) : null}
        <FeedSafeFrame className="z-[9]" />
        {aiOn && (
          <CameraPhaseViewportEffects
            slug={useCase.slug}
            activePhase={activePhase}
            phases={phases}
            hasCriticalFireNow={hasCriticalFireNow}
            isPhone={isPhone}
            isGlance={isGlance}
            lang={lang}
          />
        )}
        {aiOn && useCase.slug === "warehouse-robot-supervision" && (
          <WarehouseSlamMiniMapOverlay videoRef={videoRef} detections={detections} />
        )}
        {aiOn && useCase.slug === "ev-parking-fire-watch" && (
          <EvThermalPipOverlay videoRef={videoRef} detections={detections} />
        )}
        {aiOn && isGlance && showCue && (
          <div className="pointer-events-none absolute inset-x-0 bottom-3.5 z-10 flex justify-center px-3">
            <GlanceCue
              cues={[scene.cue]}
              className="[--sight-cue-size:14px] px-3.5 py-1.5"
            />
          </div>
        )}
        {!isPhone && (!isCapture || hasVideo) && (
          <span
            className={`pointer-events-none absolute left-3 z-20 hidden items-center gap-1.5 rounded-full bg-[#09090b]/88 px-2.5 py-1 font-mono text-[11px] text-zinc-100 ring-1 ring-white/15 backdrop-blur-md @lg:inline-flex ${
              isCapture ? "top-8" : "top-3"
            }`}
          >
            <span className={`size-1.5 rounded-full ${aiOn ? "sight-live-pulse bg-[#4ADE80]" : "bg-zinc-400"}`} />
            {aiOn ? (vi ? vi.aiOn : "AI layer on") : vi ? vi.rawFeed : "Raw feed"}
            {hasVideo && aiOn && detections.length > 0 && (
              <span className="ml-1 border-l border-white/15 pl-1.5 text-zinc-300 tabular-nums">
                <NumberReel value={detections.length} /> {vi ? vi.trackedCount : "tracked"}
              </span>
            )}
          </span>
        )}
        {hasVideo && (
          <button
            type="button"
            onClick={() => {
              playSound("toggle")
              setUserPaused((p) => !p)
            }}
            className={`absolute right-3 z-20 inline-flex h-8 items-center rounded-full border border-white/20 bg-[#09090b]/90 px-3.5 text-xs font-medium text-[#FAFAFA] backdrop-blur-sm transition-transform hover:bg-[#18181c] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA] ${
              isGlance ? "top-3" : "bottom-3"
            }`}
          >
            {isPlaying ? (vi ? vi.pauseVideo : "Pause") : vi ? vi.playVideo : "Play"}
          </button>
        )}
      </div>
    )
  })()

  const panel = (() => {
    if (!aiOn) {
      return (
        <div
          className={
            isPhone
              ? "flex flex-col gap-1.5 py-1"
              : "flex h-full flex-col justify-center gap-2 rounded-xl border border-dashed border-border bg-card p-4"
          }
        >
          <span className="text-[12px] font-medium text-muted-foreground">
            {vi ? vi.withoutAiLabel : "Without AI"}
          </span>
          <p className="text-[14px] leading-relaxed text-foreground">{uc.withoutAi}</p>
          <p className="text-[13px] text-muted-foreground">
            {vi ? vi.withoutAiHint : "Switch on the AI layer to see what changes."}
          </p>
        </div>
      )
    }

    const hasCustomDomain = hasScenarioDomainWidget(useCase.slug)

    // Inside the 375x812 iPhone bottom sheet, render ONE cohesive, flat, zero-scroll native sheet!
    if (isPhone && hasCustomDomain) {
      return <ScenarioDomainWidgets slug={useCase.slug} variant="sheet" />
    }

    const basePanelSurface = isPhone
      ? "flex flex-col divide-y divide-white/10"
      : "flex flex-col divide-y divide-border/75 rounded-xl border border-border bg-card px-4 py-1"

    const baseSceneNode = (() => {
      switch (scene.type) {
        case "overlay":
          return (
            <div className={basePanelSurface}>
              {scene.insights.map((ins) => {
                const style = INSIGHT_STYLE[ins.level]
                const Icon = style.icon
                const actionable = ins.level === "critical" || ins.level === "warning"
                const isAck = Boolean(acked[ins.title])
                return (
                  <div key={ins.title} className="flex flex-col gap-1 py-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className={`inline-flex items-center gap-1.5 text-[12px] font-semibold ${style.tone}`}>
                        <Icon aria-hidden="true" className="size-3.5 shrink-0" />
                        {lang === "vi" ? style.labelVi : style.labelEn}
                      </span>
                      {actionable && (
                        <button
                          type="button"
                          onClick={() => {
                            playSound("confirm")
                            setAcked((prev) => ({ ...prev, [ins.title]: !prev[ins.title] }))
                          }}
                          className={`inline-flex h-7 shrink-0 items-center gap-1 rounded-full border px-2.5 text-xs font-medium transition-colors ${
                            isAck
                              ? "border-emerald-500/40 bg-emerald-500/10 text-foreground"
                              : "border-border bg-secondary text-foreground hover:border-foreground/30"
                          }`}
                        >
                          {isAck && <Check aria-hidden="true" className="size-3 text-[var(--sight-ok)]" />}
                          <span>
                            {isAck
                              ? lang === "vi"
                                ? "Đã xử lý"
                                : "Handled"
                              : lang === "vi"
                                ? "Xác nhận"
                                : "Dispatch"}
                          </span>
                        </button>
                      )}
                    </div>
                    <div className="text-[13.5px] font-semibold leading-snug text-foreground">
                      {ins.title}
                    </div>
                    <p className="text-[13px] leading-relaxed text-muted-foreground">
                      {ins.detail}
                    </p>
                  </div>
                )
              })}
            </div>
          )
        case "capture":
          return (
            <div className="flex flex-col gap-2" data-capture-checklist="">
              <div className="flex items-center justify-between">
                <span className="text-[12.5px] font-semibold text-foreground">
                  {vi ? vi.guidedChecklist : "Guided checklist"}
                </span>
                <span className="font-mono text-[12px] tabular-nums text-muted-foreground">
                  {scene.checklist.filter((c) => c.done).length}/{scene.checklist.length}
                </span>
              </div>
              <div className={basePanelSurface}>
                {scene.checklist.map((item, i) => {
                  const missingOrAnomaly = !item.done && isDetectedAnomaly(item.label)
                  return (
                    <div
                      key={item.label}
                      data-checklist-item=""
                      className="flex items-center gap-2.5 py-2.5"
                    >
                      <DetectedObjectIcon
                        text={item.label}
                        className={`size-4 shrink-0 ${
                          item.done
                            ? "text-[var(--sight-ok)]"
                            : missingOrAnomaly
                              ? "text-[var(--sight-warning)]"
                              : "text-muted-foreground"
                        }`}
                      />
                      <span
                        className={`min-w-0 flex-1 text-[13px] leading-snug ${
                          item.done ? "font-medium text-foreground" : "text-muted-foreground"
                        }`}
                      >
                        {i + 1}. {item.label}
                      </span>
                      {item.done ? (
                        <CheckCircle2 aria-hidden="true" className="size-4 shrink-0 text-[var(--sight-ok)]" />
                      ) : missingOrAnomaly ? (
                        <AlertTriangle aria-hidden="true" className="size-4 shrink-0 text-[var(--sight-warning)]" />
                      ) : (
                        <Circle aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          )
        case "answer":
          return (
            <div className="flex flex-col gap-2">
              <VisionAnswer
                state="answered"
                data={{
                  question: scene.question,
                  answer: scene.answer,
                  certainty: scene.certainty,
                  evidence: scene.evidence,
                }}
                labels={lang === "vi" ? WIDGET_LABELS_VI.visionAnswer : undefined}
                onAsk={() => {}}
                onEvidence={(ev) =>
                  setJumped(
                    `${vi ? vi.jumpedPrefix : "Jumped to evidence"} ${ev.cameraId ?? ""} · ${ev.time}s`
                  )
                }
                className={isPhone ? "rounded-none border-0 bg-transparent p-0" : "rounded-xl"}
              />
              {jumped && <p className="text-xs text-muted-foreground tabular-nums">{jumped}</p>}
            </div>
          )
        case "machine":
          return (
            <div className="flex flex-col gap-2">
              <MachineStatus
                name={scene.name}
                mode={robotMode}
                doing={
                  lang === "vi"
                    ? robotMode === "stopped"
                      ? SITE_VI.hero.robotDoing.stopped
                      : robotMode === "auto"
                        ? "Đang đi theo đường vòng đã duyệt"
                        : scene.doing
                    : robotMode === "stopped"
                      ? "Halted by operator"
                      : robotMode === "auto"
                        ? "Following approved detour"
                        : scene.doing
                }
                next={scene.next}
                battery={scene.battery}
                latencyMs={scene.latencyMs}
                request={robotMode === "awaiting" ? scene.request : undefined}
                labels={lang === "vi" ? WIDGET_LABELS_VI.machineStatus : undefined}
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
              {robotMode !== scene.mode && (
                <button
                  type="button"
                  onClick={() => {
                    playSound("tick")
                    setRobotMode(scene.mode)
                  }}
                  className="w-fit rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-foreground hover:bg-muted"
                >
                  {vi ? vi.resetScenario : "Reset scenario"}
                </button>
              )}
            </div>
          )
        case "glance":
          return (
            <div className={isPhone ? "flex flex-col gap-2" : "flex flex-col gap-2 rounded-xl border border-border bg-card p-4"}>
              <span className="text-[12.5px] font-semibold text-foreground">
                {vi ? vi.whyThisCue : "Why this cue"}
              </span>
              <p className="text-[13.5px] leading-relaxed text-foreground">
                {scene.reason}
              </p>
              <ul className="flex flex-col gap-1 border-t border-border/70 pt-2 text-[12.5px] text-muted-foreground">
                {vi ? (
                  vi.glanceBullets.map((line) => <li key={line}>{line}</li>)
                ) : (
                  <>
                    <li>• One cue at a time, five words or fewer</li>
                    <li>• Direction shown by arrow and text</li>
                    <li>• Clears automatically when the risk is gone</li>
                  </>
                )}
              </ul>
            </div>
          )
        case "privacy":
          return (
            <div className="flex flex-col gap-2.5 rounded-xl border border-border bg-card p-4">
              <span className="text-[13px] font-semibold text-foreground">
                {vi ? vi.maskingTitle : "Masking"}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {(["solid", "blur"] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    aria-pressed={maskMode === m}
                    onClick={() => {
                      playSound("toggle")
                      setMaskMode(m)
                    }}
                    className={`inline-flex h-8 items-center rounded-full border px-3 text-xs font-medium transition-colors ${
                      maskMode === m
                        ? "border-foreground bg-primary text-primary-foreground"
                        : "border-border bg-background text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {vi
                      ? m === "solid"
                        ? vi.solidMask
                        : vi.blurMask
                      : m === "solid"
                        ? "Solid mask"
                        : "Blur mask"}
                  </button>
                ))}
              </div>
              <p className="border-t border-border/70 pt-2.5 text-[13px] leading-relaxed text-muted-foreground">
                {vi
                  ? vi.maskDisclaimer
                  : "UI masking does not change the video bytes. Store redacted video on the server for real compliance."}
              </p>
            </div>
          )
        case "events":
          return (
            <div className="h-[260px]">
              <EventList
                events={scene.events}
                cameraNames={scene.cameraNames}
                typeLabels={scene.typeLabels}
                labels={lang === "vi" ? WIDGET_LABELS_VI.eventList : undefined}
              />
            </div>
          )
      }
    })()

    return (
      <div className="flex flex-col gap-3">
        {hasCustomDomain && <ScenarioDomainWidgets slug={useCase.slug} variant="card" />}
        {baseSceneNode}
      </div>
    )
  })()

  const detectedStrip =
    aiOn && detections.length > 0 ? (
      <div
        data-detected-items=""
        className="flex flex-wrap items-center gap-2 py-1"
      >
        <span className="mr-1 text-[12px] font-medium text-muted-foreground">
          {lang === "vi" ? "Nhận diện:" : "Detected:"}
        </span>
        {detections.map((d, idx) => {
          const anomaly = isDetectedAnomaly(d.label)
          const friendlyText = humanizeDetectionLabel(d.label, lang)
          return (
            <span
              key={`${d.label}-${idx}`}
              data-detected-chip=""
              className={`inline-flex items-center gap-1.5 rounded-full border bg-card px-2.5 py-1 text-xs ${
                anomaly ? "border-[var(--sight-warning)]/45" : "border-border"
              }`}
            >
              <DetectedObjectIcon
                text={d.label}
                className={`size-3.5 shrink-0 ${
                  anomaly ? "text-[var(--sight-warning)]" : "text-[var(--sight-ok)]"
                }`}
              />
              <span className="font-medium text-foreground">{friendlyText}</span>
              <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
                {Math.round(d.confidence * 100)}%
              </span>
            </span>
          )
        })}
      </div>
    ) : null

  const toolbar = (
    <div className="flex flex-wrap items-center justify-between gap-2.5">
      <AiToggle on={aiOn} onChange={setAiOn} />

      <div className="flex flex-wrap items-center gap-2">
        {isPhone && (
          <span className="inline-flex items-center gap-1 rounded-full border border-border bg-background px-2.5 py-1 font-mono text-[11px] text-foreground">
            <Smartphone aria-hidden="true" className="size-3" />
            {vi ? vi.phoneUiBadge : "Mobile 375×812 UI"}
          </span>
        )}
        <div
          role="group"
          data-output-switcher=""
          aria-label={
            lang === "vi"
              ? "Chọn đầu ra cho Người dùng hoặc cho AI Agent & Code"
              : "Choose End-User UI output or AI Agent & Code output"
          }
          className="inline-flex rounded-full border border-border bg-background p-0.5 text-xs"
        >
          <button
            type="button"
            aria-pressed={viewTab === "ui"}
            onClick={() => {
              playSound("tick")
              setViewTab("ui")
            }}
            className={`relative inline-flex h-7 items-center gap-1.5 rounded-full px-3 font-medium transition-colors ${
              viewTab === "ui"
                ? "text-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {viewTab === "ui" && (
              <motion.span
                layoutId={`${tabUid}-view-pill`}
                aria-hidden="true"
                transition={{ type: "spring", stiffness: 460, damping: 34 }}
                className="absolute inset-0 rounded-full bg-secondary"
              />
            )}
            <User aria-hidden="true" className="relative z-10 size-3.5 text-[var(--sight-ok)]" />
            <span className="relative z-10">
              {lang === "vi" ? "Cho người dùng" : "User UI"}
            </span>
          </button>
          <button
            type="button"
            aria-pressed={viewTab === "json"}
            onClick={() => {
              playSound("tick")
              setViewTab("json")
            }}
            className={`relative inline-flex h-7 items-center gap-1.5 rounded-full px-3 font-mono text-[11px] transition-colors ${
              viewTab === "json"
                ? "font-medium text-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {viewTab === "json" && (
              <motion.span
                layoutId={`${tabUid}-view-pill`}
                aria-hidden="true"
                transition={{ type: "spring", stiffness: 460, damping: 34 }}
                className="absolute inset-0 rounded-full bg-secondary"
              />
            )}
            <Bot aria-hidden="true" className="relative z-10 size-3.5 text-[var(--sight-active)]" />
            <span className="relative z-10">
              {lang === "vi" ? "Cho AI Agent · Code" : "AI Agent · JSON"}
            </span>
          </button>
        </div>
      </div>
    </div>
  )

  const agentConsole = (
    <div className="flex flex-col gap-3" data-agent-output="">
      {/* 1. Structured MCP / Function-Calling Action for AI Agents */}
      <div className="overflow-hidden rounded-xl border border-border bg-[#0b0b0e] text-zinc-100">
        <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-[#121217] px-3.5 py-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#38BDF8]">
            <Terminal aria-hidden="true" className="size-3.5" />
            {lang === "vi"
              ? `1. Lệnh gọi hàm cho AI Agent (${agentBundle.toolName})`
              : `1. AI Agent Tool Call (${agentBundle.toolName})`}
          </span>
          <CopyButton
            text={`${agentBundle.toolName}(${agentBundle.toolArgsJson})`}
            label={lang === "vi" ? "Chép Tool Call" : "Copy Call"}
          />
        </div>
        <div className="p-3 font-mono text-[11.5px] leading-relaxed text-zinc-200">
          <div className="text-[#4ADE80]">{agentBundle.toolName}(</div>
          <div className="whitespace-pre-wrap pl-3 text-zinc-200">{agentBundle.toolArgsJson}</div>
          <div className="text-[#4ADE80]">)</div>
        </div>
      </div>

      {/* 2. Raw Vision Tensor & Coordinate Payload (bbox [x, y, w, h], confidence, triage) */}
      <div className="overflow-hidden rounded-xl border border-border bg-[#0b0b0e] text-zinc-100">
        <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-[#121217] px-3.5 py-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-zinc-200">
            <Bot aria-hidden="true" className="size-3.5 text-[#4ADE80]" />
            {lang === "vi"
              ? "2. Tọa độ chuẩn hóa [x, y, w, h] & JSON Stream"
              : "2. Normalized [x, y, w, h] & Vision JSON"}
          </span>
          <CopyButton text={samplePayload} label={lang === "vi" ? "Chép JSON" : "Copy JSON"} />
        </div>
        <pre
          tabIndex={0}
          role="region"
          aria-label={lang === "vi" ? "Dữ liệu JSON đầu ra cho AI Agent" : "Algorithm JSON output"}
          className="sight-no-scrollbar max-h-[240px] overflow-auto p-3.5 font-mono text-[12px] leading-relaxed text-zinc-200 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#60A5FA]"
        >
          <code>{samplePayload}</code>
        </pre>
      </div>

      {/* 3. Ready-to-Paste SightUI React / TSX Code */}
      <div className="overflow-hidden rounded-xl border border-border bg-[#0b0b0e] text-zinc-100">
        <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-[#121217] px-3.5 py-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-zinc-200">
            <Code2 aria-hidden="true" className="size-3.5 text-[#FACC15]" />
            {lang === "vi"
              ? "3. Mã tích hợp SightUI Component (TSX)"
              : "3. SightUI Component Integration (TSX)"}
          </span>
          <CopyButton
            text={agentBundle.tsxSnippet}
            label={lang === "vi" ? "Chép TSX" : "Copy TSX"}
          />
        </div>
        <div className="whitespace-pre-wrap p-3.5 font-mono text-[11.5px] leading-relaxed text-zinc-200">
          {agentBundle.tsxSnippet}
        </div>
      </div>
    </div>
  )

  if (isPhone) {
    return (
      <div className="@container flex flex-col gap-5 border-t border-border/70 pt-5">
        {toolbar}

        {viewTab === "json" ? (
          <div className="grid grid-cols-1 gap-5 @3xl:grid-cols-[340px_minmax(0,1fr)] @3xl:items-start">
            <div className="flex flex-col gap-2">
              <div className="mx-auto aspect-[9/16] w-full max-w-[336px] overflow-hidden rounded-2xl border border-white/15 bg-[#09090b] p-1">
                {stage}
              </div>
              <div className="px-1 font-mono text-[11.5px] text-muted-foreground">
                {lang === "vi"
                  ? "HUD kỹ thuật: X/Y/W/H chuẩn hóa [0..1] · Nội suy 60 FPS"
                  : "Agent HUD: normalized X/Y/W/H [0..1] · 60 FPS Ola"}
              </div>
            </div>
            <div className="min-w-0">{agentConsole}</div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 @3xl:grid-cols-[412px_minmax(0,1fr)] @3xl:items-center">
            <PhoneFrame
              title={vi ? vi.phoneAppTitle : "Mobile Camera AI"}
              statusLabel={aiOn ? (vi ? vi.aiOn : "AI layer on") : vi ? vi.rawFeed : "Raw feed"}
              trackedLabel={
                hasVideo && aiOn && detections.length > 0 ? (
                  <>
                    <NumberReel value={detections.length} /> {vi ? vi.trackedCount : "tracked"}
                  </>
                ) : undefined
              }
              aiOn={aiOn}
              cameraArea={stage}
              bottomSheet={panel}
            />

            <div className="flex min-w-0 flex-col gap-3.5">
              {aiOn && (
                <ScenarioPhaseBar
                  phases={phases}
                  activePhase={activePhase}
                  onSelectPhase={selectPhase}
                  lang={lang}
                />
              )}
              {aiOn && <ScenarioBottomStatsBar slug={useCase.slug} detections={detections} />}
              <SightCompareCards withoutAi={uc.withoutAi} withAi={uc.withAi} />
            </div>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="@container flex flex-col gap-4 border-t border-border/70 pt-5">
      {toolbar}

      {viewTab === "json" ? (
        <div className="grid grid-cols-1 gap-4 @3xl:grid-cols-[minmax(0,1fr)_440px] @5xl:grid-cols-[minmax(0,1fr)_480px] @3xl:items-start">
          <div className="flex min-w-0 flex-col gap-2">
            <div className="rounded-2xl bg-[#09090b] p-1 ring-1 ring-white/10">{stage}</div>
            <div className="flex items-center justify-between px-1 font-mono text-[11.5px] text-muted-foreground">
              <span>
                {lang === "vi"
                  ? "HUD kỹ thuật cho AI Agent · Tọa độ chuẩn hóa [x, y, w, h]"
                  : "Agent Coordinate HUD · Normalized [x, y, w, h]"}
              </span>
              <span className="text-[var(--sight-ok)]">12→60 FPS</span>
            </div>
          </div>
          <div className="min-w-0">{agentConsole}</div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 @3xl:grid-cols-[minmax(0,1fr)_360px] @5xl:grid-cols-[minmax(0,1fr)_400px] @3xl:items-start">
          <div className="flex min-w-0 flex-col gap-3">
            <div className="rounded-2xl bg-[#09090b] p-1 ring-1 ring-white/10">{stage}</div>
            {aiOn && (
              <ScenarioPhaseBar
                phases={phases}
                activePhase={activePhase}
                onSelectPhase={selectPhase}
                lang={lang}
              />
            )}
            {aiOn && <ScenarioBottomStatsBar slug={useCase.slug} detections={detections} />}
            {detectedStrip}
          </div>
          <div className="min-w-0">{panel}</div>
        </div>
      )}
    </div>
  )
}
