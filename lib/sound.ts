"use client"

import { useEffect, useRef, useSyncExternalStore, type RefObject } from "react"
import type { Detection } from "@/registry/sightui/lib/sightui"

const cameraEvents = {
  "ev-parking-fire-watch": (labels: string) =>
    /battery smoke|thermal runaway/.test(labels) ? "warning" : labels.includes("heat spike") ? "lock" : null,
  "home-gym-coach": (labels: string) => labels.includes("squat") ? "click-soft" : null,
  "gesture-gaze-cabin-control": (labels: string) =>
    labels.includes("two-finger gesture") && labels.includes("driver glance") ? "success" : null,
  "warehouse-robot-supervision": (labels: string, phase: number) =>
    phase === 2 && labels.includes("blocked pallet") ? "warning" : null,
  "glasses-sign-translation": (labels: string, phase: number) =>
    phase === 2 && labels.includes("no entry sign") ? "lock" : null,
}

export function hasCameraSound(slug: string): slug is keyof typeof cameraEvents {
  return Object.hasOwn(cameraEvents, slug)
}

const SOUND_STORAGE_KEY = "sightui-camera-sound"
const SOUND_EVENT = "sightui-sound-change"
let preference = false

function subscribe(callback: () => void) {
  window.addEventListener(SOUND_EVENT, callback)
  window.addEventListener("storage", callback)
  return () => {
    window.removeEventListener(SOUND_EVENT, callback)
    window.removeEventListener("storage", callback)
  }
}

export function isSoundEnabled(): boolean {
  if (typeof window === "undefined") return false
  try {
    return localStorage.getItem(SOUND_STORAGE_KEY) === "on"
  } catch {
    return preference
  }
}

function getServerSnapshot(): boolean {
  return false
}

export function useSoundEnabled(): boolean {
  return useSyncExternalStore(subscribe, isSoundEnabled, getServerSnapshot)
}

export function setSoundEnabled(enabled: boolean): void {
  if (typeof window === "undefined") return
  try {
    preference = enabled
    localStorage.setItem(SOUND_STORAGE_KEY, enabled ? "on" : "off")
  } catch {
    // Ignore storage failures in sandboxed contexts.
  }
  window.dispatchEvent(new Event(SOUND_EVENT))
}

/** One cue per detected event per visit, even when the recorded clip loops. */
export function useCameraSound(
  slug: string,
  detections: Detection[],
  playing: boolean,
  video: RefObject<HTMLVideoElement | null>,
  phase: number
) {
  const enabled = useSoundEnabled()
  const heard = useRef(new Set<string>())
  const cue = hasCameraSound(slug)
    ? cameraEvents[slug](detections.map((d) => d.label).join(" "), phase)
    : null

  useEffect(() => {
    heard.current.clear()
  }, [slug])

  useEffect(() => {
    if (!enabled || !playing || !cue || heard.current.has(cue)) return
    const el = video.current
    if (!el || el.paused || el.seeking || document.hidden || el.closest("dialog") !== document.querySelector("dialog[open]")) return
    const clip = new Audio(`/sfx/${cue}.mp3`)
    clip.volume = cue === "warning" ? 0.4 : 0.3
    heard.current.add(cue)
    void clip.play().catch(() => heard.current.delete(cue))
    return () => clip.pause()
  }, [cue, enabled, playing, slug, video])
}
