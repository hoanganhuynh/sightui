"use client"

import { useCallback, useLayoutEffect, useRef, useState, type ComponentProps, type PointerEvent, type RefObject } from "react"
import Link from "next/link"

const prefersMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: no-preference)").matches &&
  window.matchMedia("(pointer: fine)").matches

/**
 * Magnetic lean: the element drifts a few pixels toward the pointer.
 * Writes --mx / --my so the transition stays on the compositor (CSS `translate`).
 */
export function useMagnetic<T extends HTMLElement>(strength = 6) {
  const onPointerMove = useCallback(
    (e: PointerEvent<T>) => {
      if (!prefersMotion()) return
      const el = e.currentTarget
      const r = el.getBoundingClientRect()
      const dx = ((e.clientX - r.left) / r.width - 0.5) * 2
      const dy = ((e.clientY - r.top) / r.height - 0.5) * 2
      el.style.setProperty("--mx", `${(dx * strength).toFixed(2)}px`)
      el.style.setProperty("--my", `${(dy * strength).toFixed(2)}px`)
    },
    [strength]
  )
  const onPointerLeave = useCallback((e: PointerEvent<T>) => {
    e.currentTarget.style.setProperty("--mx", "0px")
    e.currentTarget.style.setProperty("--my", "0px")
  }, [])
  return { onPointerMove, onPointerLeave }
}

/** Next.js Link with magnetic lean + bounce lift (see .sight-magnetic in motion.css). */
export function MagneticLink({ className = "", ...props }: ComponentProps<typeof Link>) {
  const handlers = useMagnetic<HTMLAnchorElement>(5)
  return <Link {...props} {...handlers} className={`sight-magnetic ${className}`} />
}

/**
 * Sliding segmented-control indicator. Place inside a `.sight-seg` container whose
 * items carry `data-seg-item` and `aria-selected`/`aria-pressed="true"` when active.
 */
export function SegIndicator({
  containerRef,
  activeKey,
  light = false,
}: {
  containerRef: RefObject<HTMLElement | null>
  activeKey: string
  light?: boolean
}) {
  const indicatorRef = useRef<HTMLSpanElement | null>(null)
  const [animate, setAnimate] = useState(false)

  useLayoutEffect(() => {
    const container = containerRef.current
    const indicator = indicatorRef.current
    if (!container || !indicator) return

    const measure = () => {
      const active = container.querySelector<HTMLElement>(
        '[data-seg-item][aria-selected="true"], [data-seg-item][aria-pressed="true"]'
      )
      if (!active) {
        indicator.style.setProperty("--seg-ready", "0")
        container.dataset.segReady = "false"
        return
      }
      indicator.style.setProperty("--seg-x", `${active.offsetLeft}px`)
      indicator.style.setProperty("--seg-y", `${active.offsetTop}px`)
      indicator.style.setProperty("--seg-w", `${active.offsetWidth}px`)
      indicator.style.setProperty("--seg-h", `${active.offsetHeight}px`)
      indicator.style.setProperty("--seg-ready", "1")
      container.dataset.segReady = "true"
    }

    measure()
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null
    ro?.observe(container)
    return () => ro?.disconnect()
  }, [containerRef, activeKey])

  useLayoutEffect(() => {
    const id = requestAnimationFrame(() => setAnimate(true))
    return () => cancelAnimationFrame(id)
  }, [])

  return (
    <span
      ref={indicatorRef}
      aria-hidden="true"
      data-animate={animate}
      className={`sight-seg-indicator ${light ? "sight-seg-light" : ""}`}
    />
  )
}

/** Rolling digit reel for live numbers. Screen readers get the plain value. */
export function NumberReel({ value, className = "" }: { value: number | string; className?: string }) {
  const text = String(value)
  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="sight-reel">
        {text.split("").map((ch, i) =>
          /\d/.test(ch) ? (
            <span key={`${text.length}-${i}`} className="sight-reel-col" style={{ ["--digit" as string]: Number(ch) }}>
              {Array.from({ length: 10 }, (_, d) => (
                <span key={d}>{d}</span>
              ))}
            </span>
          ) : (
            <span key={`${text.length}-${i}`}>{ch}</span>
          )
        )}
      </span>
    </span>
  )
}
