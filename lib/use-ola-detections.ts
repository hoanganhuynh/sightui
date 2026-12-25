"use client"

import { useEffect, useRef, useState } from "react"
import Ola, { type OlaObject } from "ola"
import type { Detection } from "@/registry/sightui/lib/sightui"

type BoxVec = {
  x: number
  y: number
  w: number
  h: number
}

type TrackEntry = {
  ola: OlaObject<BoxVec>
  target: BoxVec
  lastSeen: number
}

const JUMP_CUT_THRESHOLD = 0.28
const CONVERGENCE_EPSILON = 0.00025

export function detectionTrackKey(d: Detection, index: number): string {
  return d.id ?? `${d.label}::${index}`
}

/**
 * Continuous real-time inertial box & anchor smoother powered by Ola.
 * Converts discrete 12-FPS recorded keyframe tracks into 60/120-FPS continuous
 * motion without harsh corners when mid-transition targets update, while
 * snapping cleanly across scene cuts or video loop boundaries.
 */
export function useOlaDetections(
  detections: Detection[],
  active: boolean,
  smoothingMs = 105
): Detection[] {
  const tracksRef = useRef<Map<string, TrackEntry>>(new Map())
  const latestRef = useRef<Detection[]>(detections)
  const [smoothed, setSmoothed] = useState<Detection[]>(detections)

  useEffect(() => {
    latestRef.current = detections
    if (!active || detections.length === 0) {
      tracksRef.current.clear()
      return
    }

    const now = typeof performance !== "undefined" ? performance.now() : Date.now()
    const map = tracksRef.current
    const activeKeys = new Set<string>()

    detections.forEach((d, idx) => {
      const key = detectionTrackKey(d, idx)
      activeKeys.add(key)
      const [x, y, w, h] = d.box
      const nextTarget: BoxVec = { x, y, w, h }
      const existing = map.get(key)

      if (!existing) {
        map.set(key, {
          ola: Ola(nextTarget, smoothingMs),
          target: nextTarget,
          lastSeen: now,
        })
        return
      }

      const jumpDist = Math.hypot(x - existing.ola.x, y - existing.ola.y)
      if (jumpDist > JUMP_CUT_THRESHOLD) {
        // Video looped or cut across scene: snap cleanly without flying backward
        map.set(key, {
          ola: Ola(nextTarget, smoothingMs),
          target: nextTarget,
          lastSeen: now,
        })
        return
      }

      existing.ola.set(nextTarget, smoothingMs)
      existing.target = nextTarget
      existing.lastSeen = now
    })

    for (const [k, entry] of map.entries()) {
      if (!activeKeys.has(k) && now - entry.lastSeen > 600) {
        map.delete(k)
      }
    }
  }, [detections, active, smoothingMs])

  useEffect(() => {
    if (!active) return

    let rafId = 0
    const tick = () => {
      const current = latestRef.current
      const map = tracksRef.current
      if (current.length > 0 && map.size > 0) {
        const nextList: Detection[] = current.map((d, idx) => {
          const entry = map.get(detectionTrackKey(d, idx))
          if (!entry) return d
          return {
            ...d,
            box: [entry.ola.x, entry.ola.y, entry.ola.w, entry.ola.h],
          }
        })

        setSmoothed((prev) => {
          if (prev.length !== nextList.length) return nextList
          for (let i = 0; i < nextList.length; i++) {
            const p = prev[i]
            const n = nextList[i]
            if (
              p.label !== n.label ||
              p.id !== n.id ||
              p.confidence !== n.confidence ||
              Math.abs(p.box[0] - n.box[0]) > CONVERGENCE_EPSILON ||
              Math.abs(p.box[1] - n.box[1]) > CONVERGENCE_EPSILON ||
              Math.abs(p.box[2] - n.box[2]) > CONVERGENCE_EPSILON ||
              Math.abs(p.box[3] - n.box[3]) > CONVERGENCE_EPSILON
            ) {
              return nextList
            }
          }
          return prev
        })
      }
      rafId = window.requestAnimationFrame(tick)
    }

    rafId = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(rafId)
  }, [active])

  return active ? (smoothed.length === detections.length ? smoothed : detections) : detections
}
