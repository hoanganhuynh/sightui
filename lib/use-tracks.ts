"use client"

import { useEffect, useState } from "react"
import { TRACKS } from "@/content/tracks"
import type { DetectionFrame } from "@/registry/sightui/lib/sightui"

const EMPTY: DetectionFrame[] = []

/** Loads one clip's recorded tracks on demand; empty until its chunk arrives. */
export function useTracks(slug: string | null): DetectionFrame[] {
  const [loaded, setLoaded] = useState<{ slug: string; frames: DetectionFrame[] } | null>(null)

  useEffect(() => {
    if (!slug) return
    let live = true
    TRACKS[slug]?.().then(
      (frames) => live && setLoaded({ slug, frames }),
      () => {} // Offline or a stale deploy: the video still plays without its overlay.
    )
    return () => {
      live = false
    }
  }, [slug])

  return loaded?.slug === slug ? loaded.frames : EMPTY
}
