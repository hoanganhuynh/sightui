"use client"

import { cn } from "@/lib/utils"
import type { Point } from "@/registry/sightui/lib/sightui"

export type MapTone = "neutral" | "active" | "ok" | "warn" | "critical"

export type MapZone = {
  id: string
  box: [x: number, y: number, w: number, h: number]
  label?: string
  tone?: MapTone
}

export type MapMarker = {
  id: string
  at: Point
  kind?: "robot" | "person" | "vehicle" | "pin"
  /** Degrees clockwise, 0 points up. Draws a view cone. */
  heading?: number
  label?: string
  tone?: MapTone
}

export type MiniMapProps = {
  label: string
  zones?: MapZone[]
  path?: Point[]
  route?: Point[]
  markers?: MapMarker[]
  /** Width divided by height of the place being drawn. */
  aspect?: number
  className?: string
}

const TONE: Record<MapTone, string> = {
  neutral: "#D4D6D9",
  active: "#7CC7FF",
  ok: "#7BEDB0",
  warn: "#FFB84D",
  critical: "#FF7A6B",
}

const UNIT = 100
const cone = "M0 0L-15 -30A34 34 0 0 1 15 -30Z"

const MAP_CSS = `
@keyframes sight-map-ping{from{transform:scale(.6);opacity:.8}to{transform:scale(2.4);opacity:0}}
.sight-map-ping{transform-box:fill-box;transform-origin:center;animation:sight-map-ping 2.4s ease-out infinite}
@media (prefers-reduced-motion:reduce){.sight-map-ping{animation:none;opacity:0}}
`

function MarkerShape({ marker }: { marker: MapMarker }) {
  const color = TONE[marker.tone ?? (marker.kind === "person" ? "ok" : "active")]
  if (marker.kind === "robot" || marker.kind === "vehicle") {
    const isRobot = marker.kind === "robot"
    return (
      <g transform={`rotate(${marker.heading ?? 0})`}>
        <rect x={isRobot ? -5 : -4.5} y={isRobot ? -5 : -7.5} width={isRobot ? 10 : 9} height={isRobot ? 10 : 15} rx={3} fill="#fff" />
        <path d={isRobot ? "M-2 1L0 -1.8L2 1" : "M-2.6 -2.6H2.6"} fill="none" stroke="#17191B" strokeWidth={1.3} strokeLinecap="round" strokeLinejoin="round" />
      </g>
    )
  }
  return (
    <>
      <circle className="sight-map-ping" r={4} fill={color} />
      <circle r={4} fill={color} stroke="#17191B" strokeWidth={1.4} />
    </>
  )
}

/** Top view of the place: areas, the way travelled, the way ahead and who is where. */
export function MiniMap({ label, zones = [], path = [], route = [], markers = [], aspect = 1.6, className }: MiniMapProps) {
  const [w, h] = [UNIT * aspect, UNIT]
  const at = ([x, y]: Point) => `${(x * w).toFixed(1)} ${(y * h).toFixed(1)}`
  const line = (pts: Point[]) => pts.map((p, i) => `${i ? "L" : "M"}${at(p)}`).join("")
  const names = [...markers, ...zones].flatMap((item) => (item.label ? [item.label] : []))

  return (
    <div
      role="img"
      aria-label={names.length > 0 ? `${label}: ${names.join(", ")}` : label}
      data-mini-map=""
      className={cn(
        "relative w-full overflow-hidden rounded-[16px] bg-[#17191B] bg-[radial-gradient(rgba(255,255,255,.13)_1px,transparent_1.2px)] bg-[length:12px_12px] text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,.09),inset_0_1px_0_rgba(255,255,255,.14)]",
        className
      )}
      style={{ aspectRatio: aspect }}
    >
      <style href="sightui-map" precedence="default">
        {MAP_CSS}
      </style>
      <svg aria-hidden="true" viewBox={`0 0 ${w} ${h}`} className="absolute inset-0 h-full w-full">
        {zones.map((zone) => {
          const color = TONE[zone.tone ?? "neutral"]
          const [x, y, zw, zh] = zone.box
          return (
            <rect
              key={zone.id}
              data-zone={zone.id}
              x={x * w}
              y={y * h}
              width={zw * w}
              height={zh * h}
              rx={3}
              fill={color}
              fillOpacity={zone.tone ? 0.18 : 0.07}
              stroke={color}
              strokeOpacity={zone.tone ? 0.7 : 0.28}
              strokeWidth={0.7}
            />
          )
        })}
        {route.length > 1 && (
          <path d={line(route)} fill="none" stroke="#fff" strokeOpacity={0.6} strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="0.1 4" />
        )}
        {path.length > 1 && (
          <path d={line(path)} fill="none" stroke={TONE.active} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
        )}
        {markers.map((marker) => (
          <g key={marker.id} transform={`translate(${at(marker.at)})`}>
            {marker.heading !== undefined && (
              <path d={cone} fill={TONE[marker.tone ?? "active"]} fillOpacity={0.24} transform={`rotate(${marker.heading})`} />
            )}
            <g data-marker={marker.id}>
              <MarkerShape marker={marker} />
            </g>
          </g>
        ))}
      </svg>
      {zones.map((zone) =>
        zone.label ? (
          <span
            key={zone.id}
            aria-hidden="true"
            className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[11px] font-medium leading-none tabular-nums text-white/85"
            style={{ left: `${(zone.box[0] + zone.box[2] / 2) * 100}%`, top: `${(zone.box[1] + zone.box[3] / 2) * 100}%` }}
          >
            {zone.label}
          </span>
        ) : null
      )}
      {markers.map((marker) =>
        marker.label ? (
          <span
            key={marker.id}
            aria-hidden="true"
            className={cn(
              "absolute whitespace-nowrap rounded-full bg-white/95 px-2 py-1 text-[11px] font-semibold leading-none text-[#111315]",
              marker.at[0] > 0.62 ? "-translate-x-[calc(100%+12px)]" : "translate-x-3",
              "-translate-y-1/2"
            )}
            style={{ left: `${marker.at[0] * 100}%`, top: `${marker.at[1] * 100}%` }}
          >
            {marker.label}
          </span>
        ) : null
      )}
    </div>
  )
}
