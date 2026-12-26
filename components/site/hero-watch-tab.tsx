"use client"

import dynamic from "next/dynamic"
import { useEffect, useRef, useState } from "react"
import { FeedSafeFrame } from "@/components/site/camera-chrome"
import { IMacFrame } from "@/components/site/device-frames"
import { CameraPhaseViewportEffects } from "@/components/site/scenario-phase-bar"
import { SceneStoryBars, useSceneStory } from "@/components/site/scene-story"
import { SightCompareCards } from "@/components/site/sight-compare-cards"
import { SITE_VI, WIDGET_LABELS_VI } from "@/content/i18n/site-vi"
import type { UseCase } from "@/content/use-cases"
import { useCameraSound } from "@/lib/sound"
import { useOlaDetections } from "@/lib/use-ola-detections"
import { useTracks } from "@/lib/use-tracks"
import { useVideoDetections } from "@/registry/sightui/hooks/use-video-detections"
import { EventList } from "@/registry/sightui/ui/event-list"

const ThermalOverlay = dynamic(() => import("./scenario-surface-overlay").then((m) => m.ScenarioSurfaceOverlay))
const ThermalMonitor = dynamic(() => import("./scenario-domain-widgets").then((m) => m.EvThermalPipOverlay))

/** Viewfinder trace shown until the feed is ready (900 ms at least, 2.5 s at most). */
function useCalibrationTrace(videoRef: React.RefObject<HTMLVideoElement | null>, skip: boolean) {
  const [isDone, setIsDone] = useState(skip)
  const [elapsedSec, setElapsedSec] = useState(0)

  useEffect(() => {
    // CSS hides the trace for reduced-motion users; nothing to animate.
    if (skip || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const start = performance.now()
    let isReady = false
    const video = videoRef.current
    const onReady = () => {
      isReady = true
    }
    if (video) {
      if (video.readyState >= 2) isReady = true
      video.addEventListener("loadeddata", onReady)
    }
    const id = window.setInterval(() => {
      const elapsed = performance.now() - start
      setElapsedSec(elapsed / 1000)
      if ((isReady && elapsed > 900) || elapsed > 2500) {
        setIsDone(true)
        window.clearInterval(id)
      }
    }, 80)
    return () => {
      window.clearInterval(id)
      video?.removeEventListener("loadeddata", onReady)
    }
  }, [videoRef, skip])

  return { isDone: skip || isDone, elapsedSec }
}

/**
 * The CCTV tab. It is its own component so that leaving and reopening the tab mounts a fresh video
 * together with the hooks that follow it; otherwise the boxes stay tied to the video that is gone.
 */
export function HeroWatchTab({
  useCase,
  inView,
  reducedMotion,
  skipTrace,
}: {
  useCase: UseCase
  inView: boolean
  reducedMotion: boolean
  skipTrace: boolean
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [thermal, setThermal] = useState(true)
  const [userPaused, setUserPaused] = useState<boolean | null>(null)
  const trace = useCalibrationTrace(videoRef, skipTrace)
  const isPlaying = inView && !(userPaused ?? reducedMotion)

  const story = useSceneStory({ useCase, videoRef, isPlaying, reducedMotion })
  const { lang, uc } = story
  const vi = lang === "vi" ? SITE_VI.hero : null

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    if (isPlaying) video.play().catch(() => {})
    else video.pause()
  }, [isPlaying])

  const frames = useTracks(uc.slug)
  const rawDetections = useVideoDetections(videoRef, { mode: "recorded", frames })
  const detections = useOlaDetections(rawDetections, isPlaying)
  useCameraSound(uc.slug, rawDetections, isPlaying && thermal, videoRef, story.activePhase)
  const critical = detections.some((d) => /smoke|runaway|78/i.test(d.label))
  const { scene } = uc

  return (
    <div className="sight-panel-enter grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
      <div className="flex min-w-0 flex-col gap-3">
        <IMacFrame inset>
          <div className="@container relative h-full w-full overflow-hidden bg-black">
            <video
              ref={videoRef}
              data-hero-video=""
              muted
              loop
              playsInline
              preload="auto"
              poster={uc.image}
              aria-label={uc.imageAlt}
              className="h-full w-full object-contain"
            >
              {uc.video?.webm && <source src={uc.video.webm} type="video/webm" />}
              {uc.video && <source src={uc.video.mp4} type="video/mp4" />}
            </video>
            {thermal && (
              <>
                <ThermalOverlay slug={uc.slug} media={videoRef} detections={detections} mode="thermal-isotherm" fit="contain" audience="user" />
                <ThermalMonitor detections={detections} />
              </>
            )}
            <FeedSafeFrame />

            <div aria-hidden="true" data-done={trace.isDone} className="sight-trace">
              <div className="sight-trace-grid absolute inset-0" />
              <span className="sight-trace-corner left-4 top-4 border-l-2 border-t-2" />
              <span className="sight-trace-corner right-4 top-4 border-r-2 border-t-2" style={{ animationDelay: "60ms" }} />
              <span className="sight-trace-corner bottom-4 left-4 border-b-2 border-l-2" style={{ animationDelay: "120ms" }} />
              <span className="sight-trace-corner bottom-4 right-4 border-b-2 border-r-2" style={{ animationDelay: "180ms" }} />
              <span className="absolute left-10 top-5 font-mono text-[11px] text-zinc-200">
                {vi ? vi.calibrating : "CAM-01 · 1280×720 · calibrating"}
              </span>
              <span className="absolute bottom-5 right-10 font-mono text-[11px] tabular-nums text-zinc-200">
                t+{trace.elapsedSec.toFixed(2)}s
              </span>
            </div>

            {thermal && (trace.isDone || reducedMotion) && (
              <CameraPhaseViewportEffects
                slug={uc.slug}
                activePhase={story.activePhase}
                phases={story.phases}
                hasCriticalFireNow={critical}
                isPhone={false}
                lang={lang}
              />
            )}

            <button
              type="button"
              data-keep-out=""
              onClick={() => {
                setUserPaused(isPlaying)
              }}
              className="absolute bottom-2 left-2 z-20 sm:bottom-3 sm:left-auto sm:right-3 inline-flex h-8 items-center rounded-full border border-white/20 bg-[#09090b]/90 px-3.5 text-xs font-medium text-[#FAFAFA] backdrop-blur-sm transition-transform hover:bg-[#18181c] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
            >
              {isPlaying ? (vi ? vi.pause : "Pause") : vi ? vi.play : "Play"}
            </button>
          </div>
        </IMacFrame>
        <SceneStoryBars story={story} detections={detections} />
      </div>

      <div className="flex min-w-0 flex-col gap-3">
        <h3 className="text-lg font-semibold leading-snug tracking-tight">{uc.title}</h3>
        <div className="flex items-center justify-between gap-2">
          <span className="text-sm font-medium">{vi ? "Nhật ký sự kiện" : "Event log"}</span>
          <button
            type="button"
            aria-pressed={thermal}
            onClick={() => setThermal((shown) => !shown)}
            className="rounded-full border border-border px-3 py-2 text-xs font-medium aria-pressed:bg-primary aria-pressed:text-primary-foreground"
          >
            {vi ? "Lớp nhiệt" : "Thermal overlay"}
          </button>
        </div>
        {scene.type === "events" && (
          <div className="h-44">
            <EventList
              events={scene.events.filter((event) => event.cameraId === "bay-12")}
              cameraNames={scene.cameraNames}
              typeLabels={scene.typeLabels}
              labels={vi ? WIDGET_LABELS_VI.eventList : undefined}
              selectedId={story.activePhase === 3 ? "ev-cut" : story.activePhase === 2 ? "ev-heat" : null}
              onSelect={(event) => story.selectPhase(event.id === "ev-cut" ? 3 : 2)}
            />
          </div>
        )}
        <SightCompareCards withoutAi={uc.withoutAi} withAi={uc.withAi} compact className="lg:grid-cols-1" />
      </div>
    </div>
  )
}
