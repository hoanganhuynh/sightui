/* eslint-disable @next/next/no-img-element */
"use client"

import { useEffect, useRef, useState, ViewTransition } from "react"
import { AlertTriangle, CheckCircle2, Circle, Info, Siren, Smartphone, Sparkles } from "lucide-react"
import { NumberReel, SegIndicator } from "@/components/site/motion"
import { AdaptiveVisionOverlay } from "@/components/site/adaptive-vision-overlay"
import { FeedSafeFrame } from "@/components/site/camera-chrome"
import { DetectedObjectIcon, isDetectedAnomaly } from "@/components/site/object-icon"
import { PhoneFrame } from "@/components/site/phone-frame"
import { SITE_VI, WIDGET_LABELS_VI } from "@/content/i18n/site-vi"
import { localizeUseCase } from "@/content/i18n/use-cases-vi"
import { useLang } from "@/lib/i18n"
import { playSound } from "@/lib/sound"
import {
  VISION_MODES,
  getUseCaseVisionMode,
  type VisionModeId,
} from "@/lib/use-case-taxonomy"
import { useVideoDetections } from "@/registry/sightui/hooks/use-video-detections"
import { DetectionOverlay } from "@/registry/sightui/ui/detection-overlay"
import { PrivacyMask } from "@/registry/sightui/ui/privacy-mask"
import { CaptureGuide } from "@/registry/sightui/ui/capture-guide"
import { VisionAnswer } from "@/registry/sightui/ui/vision-answer"
import { MachineStatus, type MachineMode } from "@/registry/sightui/ui/machine-status"
import { GlanceCue } from "@/registry/sightui/ui/glance-cue"
import { EventList } from "@/registry/sightui/ui/event-list"
import type { Insight, UseCase } from "@/content/use-cases"

const INSIGHT_STYLE: Record<Insight["level"], { icon: typeof Info; tone: string; border: string }> = {
  critical: { icon: Siren, tone: "text-[var(--sight-critical)]", border: "border-[var(--sight-critical)]/40" },
  warning: { icon: AlertTriangle, tone: "text-[var(--sight-warning)]", border: "border-[var(--sight-warning)]/40" },
  ok: { icon: CheckCircle2, tone: "text-[var(--sight-ok)]", border: "border-border" },
  info: { icon: Info, tone: "text-[var(--sight-active)]", border: "border-border" },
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
        className={`inline-flex h-7 items-center rounded-full px-3 font-medium transition-colors duration-[250ms] ${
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
        className={`inline-flex h-7 items-center gap-1.5 rounded-full px-3 font-medium transition-colors duration-[250ms] ${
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
  const [maskMode, setMaskMode] = useState<"solid" | "blur">("solid")
  const [robotMode, setRobotMode] = useState<MachineMode>(
    uc.scene.type === "machine" ? uc.scene.mode : "auto"
  )
  const [jumped, setJumped] = useState<string | null>(null)
  const [userPaused, setUserPaused] = useState(false)
  const [inView, setInView] = useState(true)
  const [reducedMotion, setReducedMotion] = useState(false)
  const defaultVision = getUseCaseVisionMode(useCase)
  const [visionMode, setVisionMode] = useState<VisionModeId>(defaultVision)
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
  }, [hasVideo, inView, reducedMotion, userPaused, aiOn])

  const liveFrames = useVideoDetections(videoRef, {
    mode: "recorded",
    frames: uc.frames ?? [],
  })

  const staticDetections = "detections" in scene ? scene.detections : []
  const detections = hasVideo && uc.frames ? liveFrames : staticDetections
  const decorative = detections.map((d) => ({ ...d, id: undefined }))
  const isPlaying = inView && !reducedMotion && !userPaused

  const stage = (() => {
    const stageSizeClass = isPhone
      ? "relative h-full w-full overflow-hidden bg-black"
      : `relative w-full overflow-hidden rounded-xl border border-white/10 bg-black ${aspect}`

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
            className="h-full w-full object-contain"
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
              scene.type === "capture"
                ? "h-full w-full object-cover"
                : "h-full w-full object-contain"
            }
          />
        )}
      </ViewTransition>
    )

    const isCapture = scene.type === "capture"
    const isGlance = scene.type === "glance"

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
          <PrivacyMask
            media={hasVideo ? videoRef : imgRef}
            detections={detections}
            fit="contain"
            mode={maskMode}
          />
        )}
        {aiOn && (
          <AdaptiveVisionOverlay
            media={hasVideo ? videoRef : imgRef}
            mode={visionMode}
            detections={detections}
            fit="contain"
            className="z-[8]"
          />
        )}
        {aiOn && scene.type !== "privacy" && decorative.length > 0 && (
          <DetectionOverlay
            media={hasVideo ? videoRef : imgRef}
            detections={decorative}
            fit="contain"
            className="z-10"
          />
        )}
        <FeedSafeFrame className="z-[9]" />
        {aiOn && isGlance && (
          <div className="pointer-events-none absolute inset-x-0 bottom-4 z-10 flex justify-center">
            <GlanceCue cues={[scene.cue]} />
          </div>
        )}
        {(!isCapture || hasVideo) && (
          <span
            className={`pointer-events-none absolute left-3 z-20 inline-flex items-center gap-1.5 rounded-full bg-[#09090b]/85 px-2.5 py-1 font-mono text-[11px] text-zinc-100 ${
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
        <div className="flex h-full flex-col justify-center gap-2 rounded-xl border border-dashed border-border p-4">
          <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
            {vi ? vi.withoutAiLabel : "Without AI"}
          </span>
          <p className="text-[15px] leading-relaxed text-foreground">{uc.withoutAi}</p>
          <p className="text-[13px] text-muted-foreground">
            {vi ? vi.withoutAiHint : "Switch on the AI layer to see what changes."}
          </p>
        </div>
      )
    }

    switch (scene.type) {
      case "overlay":
        return (
          <div className="flex flex-col gap-2">
            <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              {vi ? vi.aiDecisions : "AI decisions"}
            </span>
            {scene.insights.map((ins) => {
              const style = INSIGHT_STYLE[ins.level]
              const Icon = style.icon
              return (
                <div key={ins.title} className={`sight-panel-enter flex items-start gap-2.5 rounded-xl border bg-background p-3 ${style.border}`}>
                  <Icon aria-hidden="true" className={`mt-0.5 size-4 shrink-0 ${style.tone}`} />
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[13px] font-medium text-foreground">{ins.title}</span>
                    <span className="text-[12px] text-muted-foreground">{ins.detail}</span>
                  </div>
                </div>
              )
            })}
          </div>
        )
      case "capture":
        return (
          <div className="flex flex-col gap-2" data-capture-checklist="">
            <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              {vi ? vi.guidedChecklist : "Guided checklist"}
            </span>
            {scene.checklist.map((item, i) => {
              const missingOrAnomaly = !item.done && isDetectedAnomaly(item.label)
              return (
                <div
                  key={item.label}
                  data-checklist-item=""
                  className={`sight-panel-enter flex items-center gap-3 rounded-xl border bg-background p-3 ${
                    missingOrAnomaly ? "border-[var(--sight-warning)]/45" : "border-border"
                  }`}
                >
                  <span
                    className={`inline-flex size-8 shrink-0 items-center justify-center rounded-lg border ${
                      item.done
                        ? "border-border bg-secondary text-foreground"
                        : missingOrAnomaly
                          ? "border-[var(--sight-warning)]/45 bg-secondary text-foreground"
                          : "border-border bg-secondary text-muted-foreground"
                    }`}
                  >
                    <DetectedObjectIcon text={item.label} className="size-4" />
                  </span>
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
              className="rounded-xl"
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
                className="w-fit rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-foreground hover:bg-muted"
              >
                {vi ? vi.resetScenario : "Reset scenario"}
              </button>
            )}
          </div>
        )
      case "glance":
        return (
          <div className="flex flex-col gap-2">
            <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              {vi ? vi.whyThisCue : "Why this cue"}
            </span>
            <div className="sight-panel-enter rounded-xl border border-border bg-background p-3 text-[13px] text-foreground">
              {scene.reason}
            </div>
            <ul className="flex flex-col gap-1.5 text-[12px] text-muted-foreground">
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
          <div className="flex flex-col gap-2">
            <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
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
                    maskMode === m ? "border-foreground bg-primary text-primary-foreground" : "border-border bg-background text-muted-foreground hover:text-foreground"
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
            <p className="rounded-xl border border-border bg-background p-3 text-[12px] text-muted-foreground">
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

  const detectedStrip =
    aiOn && scene.type !== "privacy" && detections.length > 0 ? (
      <div
        data-detected-items=""
        className="flex flex-wrap items-center gap-1.5"
      >
        <span className="mr-1 font-mono text-[10.5px] uppercase tracking-wider text-muted-foreground">
          {lang === "vi" ? "Vật thể nhận diện" : "Detected items"}
        </span>
        {detections.map((d, idx) => {
          const anomaly = isDetectedAnomaly(d.label)
          return (
            <span
              key={`${d.label}-${idx}`}
              data-detected-chip=""
              className={`inline-flex items-center gap-1.5 rounded-lg border bg-background px-2.5 py-1 text-xs ${
                anomaly ? "border-[var(--sight-warning)]/45" : "border-border"
              }`}
            >
              <DetectedObjectIcon
                text={d.label}
                className={`size-3.5 shrink-0 ${
                  anomaly ? "text-[var(--sight-warning)]" : "text-[var(--sight-ok)]"
                }`}
              />
              <span className="font-medium text-foreground">{d.label}</span>
              <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
                {Math.round(d.confidence * 100)}%
              </span>
            </span>
          )
        })}
      </div>
    ) : null

  if (isPhone) {
    const phoneBullets = vi
      ? vi.phoneSpecBullets
      : [
          "Live camera feed fills the top half so fingers never block detected parts.",
          "AI decisions, checklists, and touch actions live in the bottom thumb drawer.",
          "Flip Plain camera vs SightUI + AI above to inspect the full 375×812 workflow.",
        ]

    return (
      <div className="sight-surface flex flex-col gap-4 rounded-2xl border border-border bg-card p-3.5 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <AiToggle on={aiOn} onChange={setAiOn} />
            {aiOn && (
              <div
                role="group"
                aria-label={lang === "vi" ? "Chế độ lớp thị giác AI" : "Adaptive AI vision layer"}
                className="flex flex-wrap items-center gap-1"
              >
                {VISION_MODES.map((m) => {
                  const active = visionMode === m.id
                  return (
                    <button
                      key={m.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        playSound("tick")
                        setVisionMode(m.id)
                      }}
                      className={`inline-flex h-7 items-center gap-1.5 rounded-full border px-2.5 font-mono text-[10.5px] transition-colors ${
                        active
                          ? "border-foreground bg-foreground text-background font-medium"
                          : "border-border bg-background text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className="size-1.5 rounded-full"
                        style={{ backgroundColor: m.accent }}
                      />
                      <span>{lang === "vi" ? m.shortVi : m.shortEn}</span>
                    </button>
                  )
                })}
              </div>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-muted-foreground">
            <span className="inline-flex items-center gap-1 rounded-full border border-border bg-background px-2.5 py-0.5 text-foreground">
              <Smartphone aria-hidden="true" className="size-3" />
              {vi ? vi.phoneUiBadge : "Mobile 375×812 UI"}
            </span>
            <span>{vi ? vi.stagedNote : "Staged reference footage"}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[375px_minmax(0,1fr)] lg:items-start">
          <PhoneFrame
            title={vi ? vi.phoneAppTitle : "Mobile Camera AI"}
            statusLabel={aiOn ? (vi ? vi.aiOn : "AI layer on") : vi ? vi.rawFeed : "Raw feed"}
            aiOn={aiOn}
            cameraArea={stage}
            bottomSheet={
              <div className="flex flex-col gap-3">
                {detectedStrip}
                {panel}
              </div>
            }
          />

          <div className="flex min-w-0 flex-col gap-3 rounded-2xl border border-border bg-background p-4 sm:p-5">
            <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              375 × 812 pt · Handheld UX
            </span>
            <h2 className="text-lg font-medium tracking-[-0.015em] text-foreground">
              {vi ? vi.phoneSpecHeading : "Built at 375×812 for one-handed mobile reach"}
            </h2>
            <ul className="flex flex-col gap-2 text-[13px] leading-relaxed text-muted-foreground">
              {phoneBullets.map((line) => (
                <li key={line} className="flex items-start gap-2">
                  <CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[var(--sight-ok)]" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <div className="mt-1 grid grid-cols-1 gap-2.5 border-t border-border/70 pt-3 sm:grid-cols-2">
              <div className="rounded-xl border border-border bg-card p-3">
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  {vi ? vi.plainCamera : "Plain camera"}
                </span>
                <p className="mt-1 text-[13px] leading-snug text-muted-foreground">{uc.withoutAi}</p>
              </div>
              <div className="rounded-xl border border-border bg-card p-3">
                <span className="font-mono text-[10px] uppercase tracking-wider text-foreground">
                  {vi ? vi.withAi : "With SightUI + AI"}
                </span>
                <p className="mt-1 text-[13px] leading-snug text-foreground">{uc.withAi}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="sight-surface flex flex-col gap-3.5 rounded-2xl border border-border bg-card p-3.5 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <AiToggle on={aiOn} onChange={setAiOn} />
          {aiOn && (
            <div
              role="group"
              aria-label={lang === "vi" ? "Chế độ lớp thị giác AI" : "Adaptive AI vision layer"}
              className="flex flex-wrap items-center gap-1"
            >
              {VISION_MODES.map((m) => {
                const active = visionMode === m.id
                return (
                  <button
                    key={m.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      playSound("tick")
                      setVisionMode(m.id)
                    }}
                    className={`inline-flex h-7 items-center gap-1.5 rounded-full border px-2.5 font-mono text-[10.5px] transition-colors ${
                      active
                        ? "border-foreground bg-foreground text-background font-medium"
                        : "border-border bg-background text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="size-1.5 rounded-full"
                      style={{ backgroundColor: m.accent }}
                    />
                    <span>{lang === "vi" ? m.shortVi : m.shortEn}</span>
                  </button>
                )
              })}
            </div>
          )}
        </div>
        <span className="font-mono text-[11px] text-muted-foreground">
          {vi ? vi.stagedNote : "Staged reference footage"}
        </span>
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_360px] xl:grid-cols-[minmax(0,1fr)_400px] lg:items-start">
        <div className="flex min-w-0 flex-col gap-2.5">
          {stage}
          {detectedStrip}
        </div>
        <div className="min-w-0">{panel}</div>
      </div>
    </div>
  )
}
