"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { PauseIcon as Pause, PlayIcon as Play } from "@/registry/sightui/icons"
import { FeedSafeFrame } from "@/components/site/camera-chrome"
import { CarScreenFrame, IMacFrame } from "@/components/site/device-frames"
import { PhoneFrame } from "@/components/site/phone-frame"
import { ScenarioArOverlay } from "@/components/site/scenario-ar-overlay"
import { WarehouseMiniMap } from "@/components/site/warehouse-mini-map"
import { CameraPhaseViewportEffects } from "@/components/site/scenario-phase-bar"
import { ScenarioSurfaceOverlay } from "@/components/site/scenario-surface-overlay"
import { GlanceReason, MachinePanel } from "@/components/site/scene-panels"
import { SceneStoryBars, useSceneStory, type SceneStory } from "@/components/site/scene-story"
import { SightCompareCards } from "@/components/site/sight-compare-cards"
import type { UseCase } from "@/content/use-cases"
import { buildFriendlyLabelMap } from "@/lib/humanize-detection"
import { useLang } from "@/lib/i18n"
import { useCameraSound } from "@/lib/sound"
import { useOlaDetections } from "@/lib/use-ola-detections"
import { useTracks } from "@/lib/use-tracks"
import { useVideoDetections } from "@/registry/sightui/hooks/use-video-detections"
import type { Detection } from "@/registry/sightui/lib/sightui"
import { DetectionOverlay } from "@/registry/sightui/ui/detection-overlay"
import { GlanceCue, type Cue } from "@/registry/sightui/ui/glance-cue"
import type { MachineMode } from "@/registry/sightui/ui/machine-status"

export type HeroLiveContext = "aim-phone" | "supervise-robot" | "glance-car" | "glance-glasses"

type TabProps = { useCase: UseCase; canPlay: boolean; reducedMotion: boolean }

/**
 * The four non-CCTV hero tabs. Each plays the real footage of its use case and takes its overlay, copy,
 * phases, numbers and comparison from the same components as the detail panel. Loaded when a tab is opened.
 */
export function HeroLiveTab({ context, ...props }: TabProps & { context: HeroLiveContext }) {
  if (context === "aim-phone") return <PhoneTab {...props} />
  if (context === "supervise-robot") return <RobotTab {...props} />
  if (context === "glance-car") return <CarTab {...props} />
  return <GlassesTab {...props} />
}

/* ---------- shared clip plumbing ---------- */

function useClip({ useCase, canPlay, reducedMotion }: TabProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [paused, setPaused] = useState(false)
  const playing = canPlay && !paused
  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    if (playing) v.play().catch(() => {})
    else v.pause()
  }, [playing])
  const frames = useTracks(useCase.slug)
  const rawDetections = useVideoDetections(videoRef, { mode: "recorded", frames })
  const detections = useOlaDetections(rawDetections, playing)
  const story = useSceneStory({ useCase, videoRef, isPlaying: playing, reducedMotion })
  useCameraSound(useCase.slug, rawDetections, playing, videoRef, story.activePhase)
  const toggle = useCallback(() => setPaused((p) => !p), [])
  return { videoRef, playing, toggle, detections, story }
}

type VideoRef = React.RefObject<HTMLVideoElement | null>

function ClipVideo({ videoRef, useCase, cover = false }: { videoRef: VideoRef; useCase: UseCase; cover?: boolean }) {
  return (
    <video
      ref={videoRef}
      muted
      loop
      playsInline
      preload="metadata"
      poster={useCase.image}
      aria-label={useCase.imageAlt}
      className={`h-full w-full ${cover ? "object-cover" : "object-contain"}`}
    >
      {useCase.video?.webm && <source src={useCase.video.webm} type="video/webm" />}
      {useCase.video && <source src={useCase.video.mp4} type="video/mp4" />}
    </video>
  )
}

/** Pause control required for footage that loops longer than five seconds. */
function PauseButton({ playing, onToggle, className = "" }: { playing: boolean; onToggle: () => void; className?: string }) {
  const vi = useLang() === "vi"
  return (
    <button
      type="button"
      data-keep-out=""
      onClick={() => {
        onToggle()
      }}
      className={`pointer-events-auto absolute z-20 inline-flex h-8 items-center gap-1.5 rounded-full border border-white/20 bg-[#09090b]/88 px-3 text-xs font-medium text-zinc-50 backdrop-blur-sm transition-transform hover:bg-[#18181c] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA] ${className}`}
    >
      {playing ? <Pause aria-hidden="true" className="size-3" /> : <Play aria-hidden="true" className="size-3" />}
      {playing ? (vi ? "Tạm dừng" : "Pause") : vi ? "Phát tiếp" : "Play"}
    </button>
  )
}

/** Phone-width stages: corner marks only, the cue or status card below carries the words. */
function CompactMarks({ videoRef, detections }: { videoRef: VideoRef; detections: Detection[] }) {
  return (
    <div className="pointer-events-none absolute inset-0 z-10 sm:hidden">
      <DetectionOverlay media={videoRef} detections={detections} fit="contain" frameStyle="corners" showLabel={false} showConfidence={false} />
    </div>
  )
}

function StagePhase({ story, isGlance = false }: { story: SceneStory; isGlance?: boolean }) {
  return (
    <CameraPhaseViewportEffects
      slug={story.uc.slug}
      activePhase={story.activePhase}
      phases={story.phases}
      hasCriticalFireNow={false}
      isPhone={false}
      isGlance={isGlance}
      lang={story.lang}
    />
  )
}

/** Landscape scenes: picture, phases and numbers on the left; the outcome panel and comparison on the right. */
function WideScene({
  story,
  detections,
  stage,
  children,
}: {
  story: SceneStory
  detections: Detection[]
  stage: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <div className="sight-panel-enter grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
      <div className="flex min-w-0 flex-col gap-3">
        {stage}
        <SceneStoryBars story={story} detections={detections} />
      </div>
      <div className="flex min-w-0 flex-col gap-3">
        {children}
        <SightCompareCards
          withoutAi={story.uc.withoutAi}
          withAi={story.uc.withAi}
          compact
          className="lg:grid-cols-1"
        />
      </div>
    </div>
  )
}

/* ---------- Aim · Phone ---------- */

function PhoneTab(props: TabProps) {
  const { videoRef, playing, toggle, detections, story } = useClip(props)
  const { uc, lang } = story
  const vi = lang === "vi"
  const [showPose, setShowPose] = useState(true)

  return (
    <div className="sight-panel-enter grid grid-cols-1 gap-6 py-2 lg:grid-cols-[minmax(460px,0.85fr)_minmax(0,1fr)] lg:items-center lg:gap-10 lg:py-6 lg:pr-10">
      <PhoneFrame
        title={vi ? "Tập tại nhà" : "Home workout"}
        statusLabel={vi ? "Hiệp 3 · 8/12" : "Set 3 · 8/12"}
        aiOn={showPose}
        cameraArea={
          <>
            <ClipVideo videoRef={videoRef} useCase={uc} cover />
            {showPose && detections.length > 0 && (
              <ScenarioSurfaceOverlay
                slug={uc.slug}
                media={videoRef}
                mode="pose-stick"
                detections={detections}
                fit="cover"
                audience="user"
                className="z-10"
              />
            )}
            <PauseButton playing={playing} onToggle={toggle} className="right-3 top-3" />
          </>
        }
        bottomSheet={
          <div className="flex items-center justify-between gap-2 py-2">
            <div className="min-w-0">
              <p className="text-xs text-zinc-400">Goblet squat · 16 kg</p>
              {showPose && uc.scene.type === "glance" && (
                <p className="mt-1 text-sm font-medium text-amber-300">{uc.scene.cue.text}</p>
              )}
              {!showPose && <p className="mt-1 text-sm">{vi ? "Camera thường" : "Plain camera"}</p>}
            </div>
            <button
              type="button"
              aria-pressed={showPose}
              onClick={() => {
                setShowPose(!showPose)
              }}
              className="shrink-0 rounded-full border border-white/20 px-3 py-2 text-xs font-medium aria-pressed:bg-white aria-pressed:text-black"
            >
              {vi ? "Khung xương" : "Skeleton"}
            </button>
          </div>
        }
      />

      <div className="flex min-w-0 flex-col gap-3.5">
        <div className="flex flex-col gap-2 pb-1">
          <h3 className="text-balance text-2xl font-medium tracking-[-0.02em] text-foreground">{uc.title}</h3>
          <p className="text-pretty text-[14.5px] leading-relaxed text-muted-foreground">{uc.tagline}</p>
        </div>
        <SceneStoryBars story={story} detections={detections} />
        <SightCompareCards withoutAi={uc.withoutAi} withAi={uc.withAi} />
      </div>
    </div>
  )
}

/* ---------- Supervise · Robot ---------- */

function RobotTab(props: TabProps) {
  const lang = useLang()
  const { videoRef, playing, toggle, detections, story } = useClip(props)
  const { scene } = story.uc
  const [mode, setMode] = useState<MachineMode>("awaiting")
  const labels = useMemo(() => buildFriendlyLabelMap(detections, lang), [detections, lang])

  return (
    <WideScene
      story={story}
      detections={detections}
      stage={
        <IMacFrame inset>
          <div data-label-area="" className="@container relative h-full w-full overflow-hidden bg-black">
            <ClipVideo videoRef={videoRef} useCase={story.uc} />
            <div className="absolute inset-0 z-10 hidden sm:block">
              <DetectionOverlay media={videoRef} detections={detections} fit="contain" labels={labels} />
            </div>
            <CompactMarks videoRef={videoRef} detections={detections} />
            <FeedSafeFrame className="z-[9]" />
            <StagePhase story={story} />
            <WarehouseMiniMap videoRef={videoRef} detections={detections} />
            <PauseButton playing={playing} onToggle={toggle} className="bottom-3 right-3" />
          </div>
        </IMacFrame>
      }
    >
      {scene.type === "machine" && <MachinePanel scene={scene} mode={mode} onModeChange={setMode} />}
    </WideScene>
  )
}

/* ---------- Glance · Car ---------- */

function CarTab(props: TabProps) {
  const { videoRef, playing, toggle, detections, story } = useClip(props)
  const { scene } = story.uc

  return (
    <WideScene
      story={story}
      detections={detections}
      stage={
        <CarScreenFrame className="px-1 py-2 sm:px-4 sm:py-4">
          <div data-label-area="" className="@container relative h-full w-full overflow-hidden bg-black">
            <ClipVideo videoRef={videoRef} useCase={story.uc} />
            <ScenarioArOverlay
              slug={story.uc.slug}
              media={videoRef}
              detections={detections}
              phase={story.activePhase}
              fit="contain"
            />
            <FeedSafeFrame className="z-[9]" />
            <StagePhase story={story} isGlance />
            <PauseButton playing={playing} onToggle={toggle} className="right-3 top-3 sm:bottom-4 sm:top-auto" />
          </div>
        </CarScreenFrame>
      }
    >
      <h3 className="text-lg font-semibold leading-snug tracking-tight">{story.uc.title}</h3>
      {scene.type === "glance" && (
        <p className="text-sm leading-relaxed text-muted-foreground">{scene.reason}</p>
      )}
    </WideScene>
  )
}

function StageCue({ cue }: { cue: Cue }) {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-3 z-20 flex justify-center px-3 sm:bottom-4">
      <GlanceCue cues={[cue]} className="px-3 py-1.5 [--sight-cue-size:13px] sm:px-4 sm:py-2 sm:[--sight-cue-size:18px]" />
    </div>
  )
}

/* ---------- Glance · Glasses ---------- */

function GlassesTab(props: TabProps) {
  const { videoRef, playing, toggle, detections, story } = useClip(props)
  const { scene } = story.uc

  return (
    <WideScene
      story={story}
      detections={detections}
      stage={
        <div className="rounded-2xl bg-[#09090b] p-1 ring-1 ring-white/10">
          <div className="@container relative aspect-video w-full overflow-hidden rounded-[14px] border border-white/12 bg-black">
            <ClipVideo videoRef={videoRef} useCase={story.uc} />
            <ScenarioArOverlay
              slug={story.uc.slug}
              media={videoRef}
              detections={detections}
              phase={story.activePhase}
              fit="contain"
            />
            <FeedSafeFrame className="z-[9]" />
            <StagePhase story={story} isGlance />
            {scene.type === "glance" && story.activePhase === 2 && <StageCue cue={scene.cue} />}
            <PauseButton playing={playing} onToggle={toggle} className="right-3 top-3" />
          </div>
        </div>
      }
    >
      {scene.type === "glance" && <GlanceReason reason={scene.reason} />}
    </WideScene>
  )
}
