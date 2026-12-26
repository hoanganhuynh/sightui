"use client"

import { useId } from "react"
import type { Point } from "@/registry/sightui/lib/sightui"
import { AR_TONE, ArSheet, ArStroke, useArLayer, type ArTone } from "@/registry/sightui/ui/ar-layer"

export type ArPathProps = {
  points: Point[]
  variant?: "lane" | "trail"
  width?: [near: number, far: number]
  progress?: number
  chevrons?: boolean
  tone?: ArTone
}

const SAMPLES_PER_SEGMENT = 14
const CHEVRON_COUNT = 6

const mix = (a: number, b: number, t: number) => a + (b - a) * t
const toPath = (pts: Point[]) => pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join("")

/** Smooth curve through every given point (Catmull-Rom), returned as closely spaced points. */
function smooth(points: Point[]): Point[] {
  const at = (i: number) => points[Math.min(points.length - 1, Math.max(0, i))]
  const out: Point[] = [points[0]]
  for (let i = 0; i < points.length - 1; i++) {
    const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)]
    for (let k = 1; k <= SAMPLES_PER_SEGMENT; k++) {
      const t = k / SAMPLES_PER_SEGMENT
      const axis = (n: 0 | 1) =>
        0.5 *
        (2 * p1[n] +
          (p2[n] - p0[n]) * t +
          (2 * p0[n] - 5 * p1[n] + 4 * p2[n] - p3[n]) * t * t +
          (3 * p1[n] - p0[n] - 3 * p2[n] + p3[n]) * t * t * t)
      out.push([axis(0), axis(1)])
    }
  }
  return out
}

/** The first `share` (0 to 1) of a line, measured along its length. */
function firstPart(points: Point[], share: number): Point[] {
  const lengths = points.slice(1).map((p, i) => Math.hypot(p[0] - points[i][0], p[1] - points[i][1]))
  let left = lengths.reduce((sum, l) => sum + l, 0) * Math.min(1, Math.max(0, share))
  const out: Point[] = [points[0]]
  for (let i = 0; i < lengths.length && left > 0; i++) {
    const t = Math.min(1, left / (lengths[i] || 1))
    out.push([mix(points[i][0], points[i + 1][0], t), mix(points[i][1], points[i + 1][1], t)])
    left -= lengths[i]
  }
  return out
}

/**
 * A way through the scene. `lane` lays light on the ground with arrows that run away from the viewer;
 * `trail` draws where something has been and where it is heading.
 */
export function ArPath({
  points,
  variant = "lane",
  width = [0.3, 0.05],
  progress = 1,
  chevrons = true,
  tone = "ok",
}: ArPathProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "")
  const { toView, frame } = useArLayer()
  if (points.length < 2) return null

  const line = smooth(points.map(toView))

  if (variant === "trail") {
    const done = firstPart(line, progress)
    const head = done[done.length - 1]
    return (
      <ArSheet>
        <g data-ar-path="trail">
          <path d={toPath(line)} fill="none" stroke="#fff" strokeOpacity={0.8} strokeWidth={2.5} strokeLinecap="round" strokeDasharray="0.1 8" />
          <g data-travelled="">
            <ArStroke d={toPath(done)} tone={tone} width={2.25} />
          </g>
          <circle cx={head[0]} cy={head[1]} r={9} fill={AR_TONE[tone]} fillOpacity={0.25} />
          <circle cx={head[0]} cy={head[1]} r={4} fill="#fff" />
        </g>
      </ArSheet>
    )
  }

  const nearY = line[0][1]
  const farY = line[line.length - 1][1]
  const halfAt = (i: number) => {
    const y = line[i][1]
    const t = Math.abs(farY - nearY) < 1 ? i / (line.length - 1) : (y - nearY) / (farY - nearY)
    return (mix(width[0], width[1], Math.min(1, Math.max(0, t))) * frame.width) / 2
  }
  const left = line.map(([x, y], i): Point => [x - halfAt(i), y])
  const right = line.map(([x, y], i): Point => [x + halfAt(i), y])

  /** Point across the lane: `k` from left edge (0) to right edge (1), `s` from near (0) to far (1). */
  const across = (k: number, s: number): Point => {
    const f = Math.min(1, Math.max(0, s)) * (line.length - 1)
    const i = Math.min(line.length - 2, Math.floor(f))
    const edge = (side: Point[]) => [mix(side[i][0], side[i + 1][0], f - i), mix(side[i][1], side[i + 1][1], f - i)]
    const [a, b] = [edge(left), edge(right)]
    return [mix(a[0], b[0], k), mix(a[1], b[1], k)]
  }

  const color = AR_TONE[tone]
  return (
    <ArSheet>
      <defs>
        {(["body", "edge"] as const).map((part) => (
          <linearGradient key={part} id={`${uid}-${part}`} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1={nearY} y2={farY}>
            <stop offset="0" stopColor={color} stopOpacity={0} />
            <stop offset="0.14" stopColor={color} stopOpacity={part === "body" ? 0.42 : 0.95} />
            <stop offset="0.6" stopColor={color} stopOpacity={part === "body" ? 0.22 : 0.75} />
            <stop offset="1" stopColor={color} stopOpacity={part === "body" ? 0 : 0.1} />
          </linearGradient>
        ))}
      </defs>
      <g data-ar-path="lane">
        <path d={`${toPath(left)}${toPath([...right].reverse()).replace("M", "L")}Z`} fill={`url(#${uid}-body)`} />
        {[left, right].map((edge, i) => (
          <g key={i} fill="none" stroke={`url(#${uid}-edge)`} strokeLinecap="round">
            <path d={toPath(edge)} strokeWidth={6} opacity={0.22} />
            <path d={toPath(edge)} strokeWidth={1.75} />
          </g>
        ))}
        {chevrons &&
          Array.from({ length: CHEVRON_COUNT }, (_, i) => {
            const u = i / CHEVRON_COUNT
            const s = 0.1 + (1 - Math.pow(1 - u, 1.6)) * 0.74
            const rise = 0.085 * (1 - u * 0.7)
            const thick = 0.026 * (1 - u * 0.7)
            const shape = [
              across(0.26, s),
              across(0.5, s + rise),
              across(0.74, s),
              across(0.74, s + thick),
              across(0.5, s + rise + thick),
              across(0.26, s + thick),
            ]
            return (
              <path
                key={i}
                data-chevron=""
                d={`${toPath(shape)}Z`}
                fill="#fff"
                opacity={0.85 - u * 0.35}
                style={{ animation: `sight-ar-chase 1.8s ${(i * 0.16 - 1.8).toFixed(2)}s linear infinite` }}
              />
            )
          })}
      </g>
    </ArSheet>
  )
}
