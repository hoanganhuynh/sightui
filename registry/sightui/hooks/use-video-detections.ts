"use client"

import { useEffect, useState } from "react"
import {
  frameAt,
  type Detection,
  type DetectionFrame,
} from "@/registry/sightui/lib/sightui"

export type VideoDetectionSource =
  | { mode: "recorded"; frames: DetectionFrame[] }
  | { mode: "live"; frame: DetectionFrame | null }

export type UseVideoDetectionsOptions = {
  staleAfterMs?: number
}

const EMPTY_DETECTIONS: Detection[] = []

/**
 * Synchronize detections with a `<video>` element in recorded mode or expire stale live frames.
 */
export function useVideoDetections(
  video: React.RefObject<HTMLVideoElement | null>,
  source: VideoDetectionSource,
  options?: UseVideoDetectionsOptions
): Detection[] {
  const staleAfterMs = options?.staleAfterMs ?? 500
  const maxAgeSec = Math.max(0, staleAfterMs) / 1000

  const recordedFrames = source.mode === "recorded" ? source.frames : null
  const liveFrame = source.mode === "live" ? source.frame : null

  const [recordedDetections, setRecordedDetections] = useState<Detection[]>(
    EMPTY_DETECTIONS
  )
  const [expiredLiveFrame, setExpiredLiveFrame] = useState<DetectionFrame | null>(
    null
  )

  // Live mode: measure staleness from browser arrival time, not camera clock.
  useEffect(() => {
    if (source.mode !== "live" || !liveFrame) {
      return
    }
    const timer = setTimeout(() => {
      setExpiredLiveFrame(liveFrame)
    }, Math.max(0, staleAfterMs))

    return () => {
      clearTimeout(timer)
    }
  }, [source.mode, liveFrame, staleAfterMs])

  // Recorded mode: sync on video frames, seeks, metadata, and playback.
  useEffect(() => {
    if (source.mode !== "recorded" || !recordedFrames) {
      return
    }

    const el = video.current
    if (!el) {
      return
    }

    let cancelled = false
    let rafId: number | null = null
    let rvfcId: number | null = null
    let lastMatched: DetectionFrame | null | undefined = undefined

    const syncAt = (time: number) => {
      if (cancelled) return
      const matched = frameAt(recordedFrames, time, maxAgeSec)
      if (matched !== lastMatched) {
        lastMatched = matched
        setRecordedDetections(matched ? matched.detections : EMPTY_DETECTIONS)
      }
    }

    const hasRvfc = typeof el.requestVideoFrameCallback === "function"

    const scheduleFrameSync = () => {
      if (cancelled) return
      if (hasRvfc) {
        if (rvfcId !== null && typeof el.cancelVideoFrameCallback === "function") {
          el.cancelVideoFrameCallback(rvfcId)
        }
        rvfcId = el.requestVideoFrameCallback((_now, metadata) => {
          rvfcId = null
          syncAt(metadata.mediaTime)
          if (!cancelled && !el.paused && !el.ended) {
            scheduleFrameSync()
          }
        })
      } else if (!el.paused && !el.ended) {
        rafId = requestAnimationFrame(() => {
          rafId = null
          syncAt(el.currentTime)
          if (!cancelled && !el.paused && !el.ended) {
            scheduleFrameSync()
          }
        })
      }
    }

    const onSyncEvent = () => {
      syncAt(el.currentTime)
    }

    const onPlay = () => {
      syncAt(el.currentTime)
      scheduleFrameSync()
    }

    syncAt(el.currentTime)
    if (!el.paused && !el.ended) {
      scheduleFrameSync()
    } else if (hasRvfc) {
      // One-shot rvfc catches frame updates after seeks on paused videos as well.
      scheduleFrameSync()
    }

    el.addEventListener("loadedmetadata", onSyncEvent)
    el.addEventListener("loadeddata", onSyncEvent)
    el.addEventListener("seeked", onSyncEvent)
    el.addEventListener("timeupdate", onSyncEvent)
    el.addEventListener("play", onPlay)

    return () => {
      cancelled = true
      if (rafId !== null) cancelAnimationFrame(rafId)
      if (rvfcId !== null && typeof el.cancelVideoFrameCallback === "function") {
        el.cancelVideoFrameCallback(rvfcId)
      }
      el.removeEventListener("loadedmetadata", onSyncEvent)
      el.removeEventListener("loadeddata", onSyncEvent)
      el.removeEventListener("seeked", onSyncEvent)
      el.removeEventListener("timeupdate", onSyncEvent)
      el.removeEventListener("play", onPlay)
    }
  }, [video, source.mode, recordedFrames, maxAgeSec])

  if (source.mode === "live") {
    if (!liveFrame || expiredLiveFrame === liveFrame) {
      return EMPTY_DETECTIONS
    }
    return liveFrame.detections
  }

  return recordedDetections
}
