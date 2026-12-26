"use client"

import type { Point } from "@/registry/sightui/lib/sightui"
import { AR_TONE, ArSheet, useArLayer, type ArAnchor, type ArTone } from "@/registry/sightui/ui/ar-layer"

export type ArCuboidProps = {
  at: ArAnchor
  vanish?: Point
  depth?: number
  tone?: ArTone
}

const poly = (pts: Point[]) => pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ")

/** Gives a flat detection some volume by running its corners towards the vanishing point of the scene. */
export function ArCuboid({ at, vanish = [0.5, 0.4], depth = 0.22, tone = "info" }: ArCuboidProps) {
  const { locate, toView } = useArLayer()
  const box = locate(at)
  if (!box || box.width === 0) return null

  const [vx, vy] = toView(vanish)
  const k = Math.min(0.9, Math.max(0, depth))
  const back = ([x, y]: Point): Point => [x + (vx - x) * k, y + (vy - y) * k]
  const [l, t, r, b] = [box.x, box.y, box.x + box.width, box.y + box.height]
  const front: Point[] = [[l, t], [r, t], [r, b], [l, b]]
  const rear = front.map(back)
  const [btl, btr, bbr, bbl] = rear

  // Only the walls that face the camera are drawn: those on the side of the vanishing point.
  const walls: { id: string; pts: Point[] }[] = [
    ...(vx > r ? [{ id: "right", pts: [front[1], btr, bbr, front[2]] }] : []),
    ...(vx < l ? [{ id: "left", pts: [front[0], btl, bbl, front[3]] }] : []),
    ...(vy < t ? [{ id: "top", pts: [front[0], btl, btr, front[1]] }] : []),
    ...(vy > b ? [{ id: "bottom", pts: [front[3], bbl, bbr, front[2]] }] : []),
  ]
  const color = AR_TONE[tone]
  const arm = Math.min(box.width, box.height) * 0.2

  return (
    <ArSheet>
      <g data-ar-cuboid="" strokeLinejoin="round" strokeLinecap="round">
        <polygon data-face="back" points={poly(rear)} fill="none" stroke={color} strokeOpacity={0.4} strokeWidth={1} strokeDasharray="2 4" />
        {walls.map((wall) => (
          <polygon key={wall.id} data-face={wall.id} points={poly(wall.pts)} fill={color} fillOpacity={0.16} stroke={color} strokeOpacity={0.6} strokeWidth={1.25} />
        ))}
        <polygon data-face="front" points={poly(front)} fill={color} fillOpacity={0.05} stroke={color} strokeOpacity={0.4} strokeWidth={1.25} />
        <path
          d={`M${l} ${t + arm}V${t}H${l + arm}M${r - arm} ${t}H${r}V${t + arm}M${r} ${b - arm}V${b}H${r - arm}M${l + arm} ${b}H${l}V${b - arm}`}
          fill="none"
          stroke="#fff"
          strokeWidth={2}
        />
      </g>
    </ArSheet>
  )
}
