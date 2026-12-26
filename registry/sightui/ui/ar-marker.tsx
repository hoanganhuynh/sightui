"use client"

import { AR_TONE, ArSheet, useArLayer, type ArAnchor, type ArTone } from "@/registry/sightui/ui/ar-layer"

export type ArMarkerKind = "ring" | "ground" | "pin"

export type ArMarkerProps = {
  at: ArAnchor
  kind?: ArMarkerKind
  tone?: ArTone
  scale?: number
  pulse?: boolean
}

const MIN_RADIUS_PX = 14
const POINT_RADIUS_PX = 26
/** How flat a circle on the floor looks from a normal camera height. */
const GROUND_RATIO = 0.28

const spin = { transformBox: "fill-box", transformOrigin: "center" } as const

/** Points at one thing without boxing it in: a lens ring, a light on the floor, or a small pin. */
export function ArMarker({ at, kind = "ring", tone = "info", scale = 1, pulse = true }: ArMarkerProps) {
  const { locate } = useArLayer()
  const box = locate(at)
  if (!box) return null

  const color = AR_TONE[tone]
  const cx = box.x + box.width / 2
  const isPoint = box.width === 0 && box.height === 0
  const cy = kind === "ground" ? box.y + box.height : box.y + box.height / 2

  if (kind === "pin") {
    return (
      <ArSheet>
        <g data-ar-marker="pin">
          <circle cx={cx} cy={cy} r={10 * scale} fill="#0B0D0F" fillOpacity={0.35} stroke="#fff" strokeOpacity={0.6} />
          <circle cx={cx} cy={cy} r={4.5 * scale} fill={color} />
        </g>
      </ArSheet>
    )
  }

  if (kind === "ground") {
    const rx = Math.max(MIN_RADIUS_PX, isPoint ? POINT_RADIUS_PX : box.width * 0.62) * scale
    const ry = rx * GROUND_RATIO
    return (
      <ArSheet>
        <g data-ar-marker="ground">
          <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#0B0D0F" fillOpacity={0.34} stroke="#0B0D0F" strokeOpacity={0.4} strokeWidth={5} />
          <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={color} fillOpacity={0.24} stroke={color} strokeWidth={2.25} />
          <ellipse cx={cx} cy={cy} rx={rx * 0.6} ry={ry * 0.6} fill={color} fillOpacity={0.42} />
          <ellipse cx={cx} cy={cy} rx={rx * 0.2} ry={ry * 0.2} fill="#fff" />
          {pulse &&
            [0, 1].map((i) => (
              <ellipse
                key={i}
                cx={cx}
                cy={cy}
                rx={rx * 1.35}
                ry={ry * 1.35}
                fill="none"
                stroke={color}
                strokeWidth={1.75}
                style={{ ...spin, animation: `sight-ar-pulse 2.8s ${i * -1.4}s ease-out infinite` }}
              />
            ))}
        </g>
      </ArSheet>
    )
  }

  const r = Math.max(MIN_RADIUS_PX, isPoint ? POINT_RADIUS_PX : Math.max(box.width, box.height) * 0.6) * scale
  const tick = Math.min(9, r * 0.3)
  return (
    <ArSheet>
      <g data-ar-marker="ring" fill="none" strokeLinecap="round">
        <circle cx={cx} cy={cy} r={r} fill="#0B0D0F" fillOpacity={0.1} stroke="#0B0D0F" strokeOpacity={0.3} strokeWidth={3.5} />
        <circle cx={cx} cy={cy} r={r} stroke="#fff" strokeOpacity={0.55} strokeWidth={1.25} />
        {[0, 90, 180, 270].map((turn) => (
          <path
            key={turn}
            d={`M${cx} ${cy - r - tick / 2}V${cy - r + tick / 2}`}
            stroke="#fff"
            strokeWidth={1.75}
            transform={`rotate(${turn} ${cx} ${cy})`}
          />
        ))}
        <circle
          cx={cx}
          cy={cy}
          r={r}
          stroke={color}
          strokeWidth={3}
          pathLength={100}
          strokeDasharray="22 78"
          style={pulse ? { ...spin, animation: "sight-ar-turn 7s linear infinite" } : undefined}
        />
      </g>
    </ArSheet>
  )
}
