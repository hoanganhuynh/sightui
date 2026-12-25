"use client"

import { useSyncExternalStore } from "react"

export type SoundCue = "tick" | "toggle" | "confirm" | "alert"

const SOUND_STORAGE_KEY = "sightui-sound"
const SOUND_EVENT = "sightui-sound-change"

let sharedCtx: AudioContext | null = null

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
    return localStorage.getItem(SOUND_STORAGE_KEY) !== "off"
  } catch {
    return true
  }
}

function getServerSnapshot(): boolean {
  return true
}

export function useSoundEnabled(): boolean {
  return useSyncExternalStore(subscribe, isSoundEnabled, getServerSnapshot)
}

export function setSoundEnabled(enabled: boolean): void {
  if (typeof window === "undefined") return
  try {
    localStorage.setItem(SOUND_STORAGE_KEY, enabled ? "on" : "off")
  } catch {
    // Ignore storage failures in sandboxed contexts.
  }
  window.dispatchEvent(new Event(SOUND_EVENT))
}

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null
  const Ctor =
    window.AudioContext ||
    (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
  if (!Ctor) return null
  if (!sharedCtx) {
    sharedCtx = new Ctor()
  }
  if (sharedCtx.state === "suspended") {
    sharedCtx.resume().catch(() => {})
  }
  return sharedCtx
}

function tone(
  ctx: AudioContext,
  startOffset: number,
  duration: number,
  startFreq: number,
  endFreq: number,
  type: OscillatorType,
  peakGain: number
) {
  const now = ctx.currentTime + startOffset
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()

  osc.type = type
  osc.frequency.setValueAtTime(startFreq, now)
  if (endFreq !== startFreq) {
    osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration)
  }

  gain.gain.setValueAtTime(0.0001, now)
  gain.gain.exponentialRampToValueAtTime(peakGain, now + Math.min(0.004, duration * 0.25))
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration)

  osc.connect(gain)
  gain.connect(ctx.destination)
  osc.start(now)
  osc.stop(now + duration + 0.005)
}

/** Play a subtle Web Audio UI cue when sound is enabled and triggered by user gesture. */
export function playSound(cue: SoundCue, force = false): void {
  if (!force && !isSoundEnabled()) return
  try {
    const ctx = getAudioContext()
    if (!ctx) return
    switch (cue) {
      case "tick":
        tone(ctx, 0, 0.018, 1180, 620, "sine", 0.022)
        break
      case "toggle":
        tone(ctx, 0, 0.028, 560, 820, "triangle", 0.02)
        break
      case "confirm":
        tone(ctx, 0, 0.045, 880, 880, "sine", 0.018)
        tone(ctx, 0.036, 0.07, 1320, 1320, "sine", 0.02)
        break
      case "alert":
        tone(ctx, 0, 0.055, 520, 420, "triangle", 0.024)
        break
    }
  } catch {
    // Headless or policy-restricted audio environments silently skip.
  }
}
