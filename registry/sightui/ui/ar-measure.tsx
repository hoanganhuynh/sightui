"use client"

import { cn } from "@/lib/utils"
import { AR_CHIP, AR_TONE, ArSheet, ArStroke, useArLayer, type ArAnchor, type ArTone } from "@/registry/sightui/ui/ar-layer"

export type ArMeasureProps = {
  from: ArAnchor
  to: ArAnchor
  label: string
  tone?: ArTone
  className?: string
}

const TICK_PX = 8

/** A tape measure on the picture: two end marks, a line and the reading in the middle. */
export function ArMeasure({ from, to, label, tone = "neutral", className }: ArMeasureProps) {
  const { locate } = useArLayer()
  const a = locate(from)
  const b = locate(to)
  if (!a || !b) return null

  const [ax, ay] = [a.x + a.width / 2, a.y + a.height / 2]
  const [bx, by] = [b.x + b.width / 2, b.y + b.height / 2]
  const length = Math.hypot(bx - ax, by - ay) || 1
  const [nx, ny] = [(-(by - ay) / length) * TICK_PX, ((bx - ax) / length) * TICK_PX]
  const tick = (x: number, y: number) => `M${x - nx} ${y - ny}L${x + nx} ${y + ny}`

  return (
    <div data-ar-measure="" className="contents">
      <ArSheet>
        <ArStroke d={`M${ax} ${ay}L${bx} ${by}${tick(ax, ay)}${tick(bx, by)}`} tone="neutral" width={1.5} />
      </ArSheet>
      <span
        data-reading=""
        className={cn("absolute left-0 top-0", AR_CHIP, className)}
        style={{ transform: `translate3d(${(ax + bx) / 2}px, ${(ay + by) / 2}px, 0) translate(-50%, -50%)` }}
      >
        {tone !== "neutral" && (
          <span aria-hidden="true" className="size-2 rounded-[2.5px]" style={{ backgroundColor: AR_TONE[tone] }} />
        )}
        {label}
      </span>
    </div>
  )
}
