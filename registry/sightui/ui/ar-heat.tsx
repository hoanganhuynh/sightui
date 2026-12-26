"use client"

import { useEffect, useRef } from "react"
import { cn } from "@/lib/utils"
import type { Point } from "@/registry/sightui/lib/sightui"
import { AR_GLASS, useArLayer } from "@/registry/sightui/ui/ar-layer"

export type ArHeatPoint = {
  at: Point
  /** 0 is calm, 1 is the hottest or busiest. */
  value: number
  /** Reach of this spot as a share of the picture width. */
  radius?: number
}

export type ArHeatProps = {
  points: ArHeatPoint[]
  opacity?: number
  legend?: [low: string, high: string]
  className?: string
}

const GRID_WIDTH = 192
const DEFAULT_RADIUS = 0.12
/** Below this heat nothing is drawn, so the picture stays clean around each spot. */
const FLOOR = 0.12

const STOPS: [stop: number, r: number, g: number, b: number, a: number][] = [
  [FLOOR, 74, 58, 255, 0],
  [0.24, 62, 96, 255, 0.72],
  [0.42, 78, 205, 255, 0.76],
  [0.6, 255, 226, 92, 0.82],
  [0.8, 255, 146, 46, 0.88],
  [1, 255, 66, 58, 0.94],
]

/** 256 colour steps, so painting a frame is one table lookup per cell. */
const RAMP: Uint8ClampedArray = (() => {
  const out = new Uint8ClampedArray(256 * 4)
  for (let i = 0; i < 256; i++) {
    const v = i / 255
    const next = STOPS.findIndex((s) => s[0] >= v)
    if (next <= 0) continue
    const [a, b] = [STOPS[next - 1], STOPS[next]]
    const t = (v - a[0]) / (b[0] - a[0])
    const channel = (n: 1 | 2 | 3 | 4) => a[n] + (b[n] - a[n]) * t
    out.set([channel(1), channel(2), channel(3), channel(4) * 255], i * 4)
  }
  return out
})()

function paint(ctx: CanvasRenderingContext2D, points: ArHeatPoint[], width: number, height: number): void {
  const image = ctx.createImageData(width, height)
  const spots = points.map((p) => ({
    x: p.at[0] * width,
    y: p.at[1] * height,
    v: Math.min(1, Math.max(0, p.value)),
    r2: Math.pow((p.radius ?? DEFAULT_RADIUS) * width, 2) || 1,
  }))
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      let calm = 1
      for (const s of spots) {
        const d2 = ((x - s.x) * (x - s.x) + (y - s.y) * (y - s.y)) / s.r2
        // Smooth spots that melt into each other and never add up past 1.
        if (d2 < 1) calm *= 1 - s.v * (1 - d2) * (1 - d2)
      }
      const step = Math.round((1 - calm) * 255) * 4
      if (RAMP[step + 3] > 0) image.data.set(RAMP.subarray(step, step + 4), (y * width + x) * 4)
    }
  }
  ctx.putImageData(image, 0, 0)
}

/** Soft heat field painted on the picture: temperature, crowding, moisture, pressure or dwell time. */
export function ArHeat({ points, opacity = 0.78, legend, className }: ArHeatProps) {
  const { frame } = useArLayer()
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const height = Math.max(1, Math.round((GRID_WIDTH * frame.height) / frame.width))

  useEffect(() => {
    const ctx = canvasRef.current?.getContext("2d")
    if (ctx) paint(ctx, points, GRID_WIDTH, height)
  }, [points, height])

  return (
    <div data-ar-heat="" className="contents">
      <canvas
        ref={canvasRef}
        width={GRID_WIDTH}
        height={height}
        aria-hidden="true"
        className={cn("absolute", className)}
        style={{ left: frame.x, top: frame.y, width: frame.width, height: frame.height, opacity }}
      />
      {legend && (
        <span
          className={cn(
            "absolute bottom-3 right-3 flex w-max items-center gap-2 rounded-full px-3 py-1.5 text-[11.5px] font-medium leading-none tabular-nums",
            AR_GLASS
          )}
        >
          <span>{legend[0]}</span>
          <span
            aria-hidden="true"
            className="h-1.5 w-16 rounded-full bg-[linear-gradient(90deg,#3E60FF,#4ECDFF_32%,#FFE25C_58%,#FF922E_80%,#FF423A)]"
          />
          <span>{legend[1]}</span>
        </span>
      )}
    </div>
  )
}
