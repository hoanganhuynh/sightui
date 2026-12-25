"use client"

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react"
import { cn } from "@/lib/utils"
import {
  boxToView,
  fitRect,
  type Detection,
  type Fit,
  type Size,
} from "@/registry/sightui/lib/sightui"

export type PrivacyMaskProps = {
  media: React.RefObject<HTMLVideoElement | HTMLImageElement | null>
  detections: Detection[]
  fit?: Fit
  labels?: string[]
  mode?: "solid" | "blur"
  padding?: number
  holdMs?: number
  className?: string
}

type HeldMask = {
  key: string
  id?: string
  label: string
  box: Detection["box"]
}

type MaskTrackerState = {
  snapshotKey: string
  active: Detection[]
  held: HeldMask[]
  seq: number
}

function readMediaIntrinsicSize(
  el: HTMLVideoElement | HTMLImageElement | null
): Size {
  if (!el) return { width: 0, height: 0 }
  if ("videoWidth" in el) {
    return { width: el.videoWidth, height: el.videoHeight }
  }
  return { width: el.naturalWidth, height: el.naturalHeight }
}

function boxesOverlap(a: Detection["box"], b: Detection["box"]): boolean {
  const ax2 = a[0] + a[2]
  const ay2 = a[1] + a[3]
  const bx2 = b[0] + b[2]
  const by2 = b[1] + b[3]
  return a[0] < bx2 && ax2 > b[0] && a[1] < by2 && ay2 > b[1]
}

function supportsBackdropFilter(): boolean {
  if (typeof CSS === "undefined" || typeof CSS.supports !== "function") {
    return false
  }
  return (
    CSS.supports("backdrop-filter", "blur(1px)") ||
    CSS.supports("-webkit-backdrop-filter", "blur(1px)")
  )
}

const subscribeNoop = () => () => {}

const DEFAULT_MASK_LABELS = ["face", "plate"]

/**
 * UI-level privacy mask for sensitive detections such as faces and license plates.
 * Note: UI masking does not alter the underlying video stream; server-side redaction is required for security.
 */
export function PrivacyMask({
  media,
  detections,
  fit = "contain",
  labels = DEFAULT_MASK_LABELS,
  mode = "solid",
  padding = 0.1,
  holdMs = 1000,
  className,
}: PrivacyMaskProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const [sizes, setSizes] = useState<{ view: Size; media: Size }>({
    view: { width: 0, height: 0 },
    media: { width: 0, height: 0 },
  })

  const canBlur = useSyncExternalStore(
    subscribeNoop,
    () => mode === "blur" && supportsBackdropFilter(),
    () => false
  )

  useEffect(() => {
    const container = containerRef.current
    const el = media.current

    const measure = () => {
      const nextView = container
        ? {
            width: container.clientWidth || container.getBoundingClientRect().width,
            height:
              container.clientHeight || container.getBoundingClientRect().height,
          }
        : { width: 0, height: 0 }
      const nextMedia = readMediaIntrinsicSize(media.current)

      setSizes((prev) => {
        if (
          prev.view.width === nextView.width &&
          prev.view.height === nextView.height &&
          prev.media.width === nextMedia.width &&
          prev.media.height === nextMedia.height
        ) {
          return prev
        }
        return { view: nextView, media: nextMedia }
      })
    }

    measure()

    const ro =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => measure())
        : null
    if (ro && container) ro.observe(container)
    if (ro && el) ro.observe(el)

    if (el) {
      el.addEventListener("loadedmetadata", measure)
      el.addEventListener("loadeddata", measure)
      el.addEventListener("resize", measure)
      el.addEventListener("load", measure)
    }

    return () => {
      ro?.disconnect()
      if (el) {
        el.removeEventListener("loadedmetadata", measure)
        el.removeEventListener("loadeddata", measure)
        el.removeEventListener("resize", measure)
        el.removeEventListener("load", measure)
      }
    }
  }, [media])

  const labelKey = labels.join("\0")
  const active = useMemo(() => {
    const maskSet = new Set(labels)
    return detections.filter((d) => maskSet.has(d.label))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [detections, labelKey])

  const snapshotKey = useMemo(
    () =>
      `${labelKey}|${holdMs}|${active
        .map((d) => `${d.id ?? ""}:${d.label}:${d.box.join(",")}`)
        .join(";")}`,
    [labelKey, holdMs, active]
  )

  const [tracker, setTracker] = useState<MaskTrackerState>(() => ({
    snapshotKey,
    active,
    held: [],
    seq: 0,
  }))

  if (tracker.snapshotKey !== snapshotKey) {
    const maskSet = new Set(labels)
    let nextSeq = tracker.seq
    const newlyHeld: HeldMask[] = []

    if (holdMs > 0) {
      for (const prev of tracker.active) {
        if (!maskSet.has(prev.label)) continue
        const stillPresent = prev.id
          ? active.some((a) => a.id === prev.id && a.label === prev.label)
          : active.some(
              (a) =>
                !a.id &&
                a.label === prev.label &&
                boxesOverlap(a.box, prev.box)
            )
        if (!stillPresent) {
          nextSeq += 1
          newlyHeld.push({
            key: prev.id
              ? `held:${prev.label}:${prev.id}:${nextSeq}`
              : `held:${prev.label}:${nextSeq}`,
            id: prev.id,
            label: prev.label,
            box: prev.box,
          })
        }
      }
    }

    const surviving = tracker.held.filter((h) => {
      if (!maskSet.has(h.label)) return false
      if (h.id) {
        return !active.some((a) => a.id === h.id && a.label === h.label)
      }
      return !active.some(
        (a) => !a.id && a.label === h.label && boxesOverlap(a.box, h.box)
      )
    })

    setTracker({
      snapshotKey,
      active,
      held: [...surviving, ...newlyHeld],
      seq: nextSeq,
    })
  }

  const heldKeys = tracker.held.map((h) => h.key).join("\0")

  useEffect(() => {
    if (tracker.held.length === 0) return
    const timers = tracker.held.map((item) =>
      setTimeout(() => {
        setTracker((prev) => ({
          ...prev,
          held: prev.held.filter((h) => h.key !== item.key),
        }))
      }, Math.max(0, holdMs))
    )
    return () => {
      for (const timer of timers) clearTimeout(timer)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [heldKeys, holdMs])

  const frame = fitRect(sizes.media, sizes.view, fit)
  const effectiveMode: "solid" | "blur" =
    mode === "blur" && canBlur ? "blur" : "solid"

  const allMasks = [
    ...active.map((d, i) => ({
      key: d.id ? `active:${d.label}:${d.id}` : `active:${d.label}:${i}`,
      label: d.label,
      box: d.box,
    })),
    ...tracker.held.map((h) => ({
      key: h.key,
      label: h.label,
      box: h.box,
    })),
  ]

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className
      )}
    >
      {frame &&
        allMasks.map((item) => {
          const r = boxToView(item.box, frame)
          if (
            !Number.isFinite(r.x) ||
            !Number.isFinite(r.y) ||
            !Number.isFinite(r.width) ||
            !Number.isFinite(r.height)
          ) {
            return null
          }
          const padX = r.width * padding
          const padY = r.height * padding
          const left = r.x - padX
          const top = r.y - padY
          const width = Math.max(0, r.width + 2 * padX)
          const height = Math.max(0, r.height + 2 * padY)

          return (
            <div
              key={item.key}
              data-mask=""
              data-label={item.label}
              data-mode={effectiveMode}
              style={{
                position: "absolute",
                left,
                top,
                width,
                height,
                borderRadius: 4,
                opacity: 1,
                backgroundColor:
                  effectiveMode === "blur"
                    ? "rgba(18, 18, 18, 0.35)"
                    : "rgb(18, 18, 18)",
                backdropFilter:
                  effectiveMode === "blur" ? "blur(16px)" : undefined,
                WebkitBackdropFilter:
                  effectiveMode === "blur" ? "blur(16px)" : undefined,
              }}
            />
          )
        })}
    </div>
  )
}
