"use client"

import { cn } from "@/lib/utils"

export type DialTone = "neutral" | "active" | "ok" | "warn" | "critical"

export type DialTarget = {
  id: string
  label: string
  /** Degrees from straight ahead. Negative is left, positive is right. */
  bearing: number
  /** 0 is right beside you, 1 is at the edge of the dial. */
  distance?: number
  detail?: string
  tone?: DialTone
}

export type DirectionDialProps = {
  targets: DialTarget[]
  label?: string
  /** Total angle shown, centred on straight ahead. */
  span?: number
  labels?: { left?: string; ahead?: string; right?: string; none?: string }
  className?: string
}

const TONE: Record<DialTone, string> = {
  neutral: "#F4F5F6",
  active: "#7CC7FF",
  ok: "#7BEDB0",
  warn: "#FFB84D",
  critical: "#FF7A6B",
}

const AHEAD_DEGREES = 12
const CENTER = { x: 100, y: 98 }
const RADIUS = 76
const DOTS = 11

const DIAL_CSS = `
@keyframes sight-dial-run{0%,70%,100%{opacity:.3}25%{opacity:1}}
.sight-dial-dot{animation:sight-dial-run 1.8s linear infinite}
@media (prefers-reduced-motion:reduce){.sight-dial-dot{animation:none}}
`

/** Which way to look: a half-circle with one light per thing around you. */
export function DirectionDial({ targets, label = "Around you", span = 180, labels, className }: DirectionDialProps) {
  const text = { left: "Left", ahead: "Ahead", right: "Right", none: "Nothing nearby", ...labels }
  const half = Math.max(1, span / 2)
  const point = (bearing: number, r: number) => {
    const angle = (((Math.min(half, Math.max(-half, bearing)) / half) * 90 - 90) * Math.PI) / 180
    return { x: CENTER.x + Math.cos(angle) * r, y: CENTER.y + Math.sin(angle) * r }
  }
  const sideOf = (bearing: number) =>
    Math.abs(bearing) <= AHEAD_DEGREES ? text.ahead : bearing < 0 ? text.left : text.right

  return (
    <section
      aria-label={label}
      data-direction-dial=""
      className={cn(
        "flex flex-col gap-3 rounded-[20px] bg-[#17191B] bg-[radial-gradient(rgba(255,255,255,.1)_1px,transparent_1.2px)] bg-[length:14px_14px] p-4 text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,.09),inset_0_1px_0_rgba(255,255,255,.14)]",
        className
      )}
    >
      <style href="sightui-dial" precedence="default">
        {DIAL_CSS}
      </style>
      <svg aria-hidden="true" viewBox="0 0 200 112" className="mx-auto w-full max-w-[320px]">
        <path d={`M${CENTER.x - RADIUS} ${CENTER.y}A${RADIUS} ${RADIUS} 0 0 1 ${CENTER.x + RADIUS} ${CENTER.y}`} fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={1} strokeLinecap="round" strokeDasharray="0.1 4" />
        {Array.from({ length: 13 }, (_, i) => {
          const bearing = -half + (i * span) / 12
          const isMain = i % 3 === 0
          const [a, b] = [point(bearing, RADIUS - (isMain ? 5 : 2.5)), point(bearing, RADIUS + (isMain ? 3 : 2))]
          return <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#fff" strokeOpacity={isMain ? 0.85 : 0.45} strokeWidth={1.1} strokeLinecap="round" />
        })}
        {targets.map((target) => {
          const reach = RADIUS * Math.min(1, Math.max(0.3, target.distance ?? 1))
          const end = point(target.bearing, reach)
          const color = TONE[target.tone ?? "neutral"]
          return (
            <g key={target.id} data-target={target.id}>
              {Array.from({ length: DOTS }, (_, i) => {
                const dot = point(target.bearing, 14 + ((reach - 20) * i) / DOTS)
                return <circle key={i} className="sight-dial-dot" cx={dot.x} cy={dot.y} r={0.9} fill={color} style={{ animationDelay: `${(i * 0.1 - 1.8).toFixed(1)}s` }} />
              })}
              <circle cx={end.x} cy={end.y} r={8.5} fill={color} fillOpacity={0.2} />
              <circle cx={end.x} cy={end.y} r={4.2} fill={color} />
            </g>
          )
        })}
        <rect x={CENTER.x - 11} y={CENTER.y - 5.5} width={22} height={11} rx={4} fill="#2B2E31" stroke="#fff" strokeOpacity={0.3} strokeWidth={0.8} />
      </svg>
      {targets.length === 0 ? (
        <p className="text-center text-[13px] text-white/75">{text.none}</p>
      ) : (
        <ul className="flex flex-col gap-1.5">
          {targets.map((target) => (
            <li key={target.id} className="flex items-center gap-2.5 text-[13px] leading-snug">
              <span aria-hidden="true" className="size-2 shrink-0 rounded-[2.5px]" style={{ backgroundColor: TONE[target.tone ?? "neutral"] }} />
              <span className="min-w-0 flex-1 truncate font-semibold">{target.label}</span>
              <span className="shrink-0 tabular-nums text-white/75">
                {[sideOf(target.bearing), target.detail].filter(Boolean).join(" · ")}
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
