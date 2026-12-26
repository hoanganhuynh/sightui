"use client"

import { useMemo } from "react"
import {
  ScenarioPhaseBar,
  resolveScenarioPhases,
  useScenarioPhase,
} from "@/components/site/scenario-phase-bar"
import { ScenarioBottomStatsBar } from "@/components/site/scenario-stats-bar"
import { localizeUseCase } from "@/content/i18n/use-cases-vi"
import type { UseCase } from "@/content/use-cases"
import { useLang } from "@/lib/i18n"
import type { Detection } from "@/registry/sightui/lib/sightui"

type VideoRef = React.RefObject<HTMLVideoElement | null>

/** Localized copy and the live phase of a scene, read from its own footage. */
export function useSceneStory({
  useCase,
  videoRef,
  isPlaying,
  reducedMotion,
}: {
  useCase: UseCase
  videoRef: VideoRef
  isPlaying: boolean
  reducedMotion: boolean
}) {
  const lang = useLang()
  const uc = useMemo(() => localizeUseCase(useCase, lang), [useCase, lang])
  const phases = useMemo(() => resolveScenarioPhases(useCase, uc, lang), [useCase, uc, lang])
  const { activePhase, selectPhase } = useScenarioPhase({
    videoRef,
    hasVideo: true,
    isPlaying,
    reducedMotion,
  })
  return { uc, phases, activePhase, selectPhase, lang }
}

export type SceneStory = ReturnType<typeof useSceneStory>

/** The phase strip and outcome numbers that sit under a scene, on the home hero as in the detail panel. */
export function SceneStoryBars({ story, detections }: { story: SceneStory; detections: Detection[] }) {
  return (
    <>
      <ScenarioPhaseBar
        phases={story.phases}
        activePhase={story.activePhase}
        onSelectPhase={story.selectPhase}
        lang={story.lang}
      />
      <ScenarioBottomStatsBar slug={story.uc.slug} detections={detections} />
    </>
  )
}
