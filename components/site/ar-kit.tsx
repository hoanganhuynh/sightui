"use client"

import type { SiteIcon } from "@/components/site/sight-icons"
import { useEffect, useRef, type ReactNode, type RefObject } from "react"

/**
 * Drawing kit shared by every AR scene: light, ground projection and glass.
 *
 * Glow is built from stacked strokes, never SVG filters, because the whole layer
 * repaints on each video frame. Dots are drawn as one path of zero-length
 * segments with round caps, so a cloud of them costs a single element.
 */

export const C = {
  ice: "#EAF7FF",
  cyan: "#67E8F9",
  mint: "#6EF3B5",
  amber: "#FFCB66",
  coral: "#FF8073",
  violet: "#C0B2FF",
} as const
export type Tone = keyof typeof C

/** Deeper partner of each tone for large fills, so light on the road stays rich instead of milky. */
const DEEP: Record<Tone, string> = {
  ice: "#8FC4E8",
  cyan: "#0FB5E0",
  mint: "#0CCB86",
  amber: "#FFA51F",
  coral: "#FF4B3A",
  violet: "#8E74FF",
}


export type Media = RefObject<HTMLVideoElement | HTMLImageElement | null>
export type Box = { x: number; y: number; w: number; h: number; x2: number; y2: number; cx: number; cy: number; label: string }
export type Pt = readonly [number, number]

export type Ctx = {
  VW: number
  VH: number
  /** Seconds into the clip. */
  t: number
  phase: 1 | 2 | 3
  vi: boolean
  /** Unique prefix for SVG ids. */
  uid: string
  media: Media
  /** Tracked object in video units, undefined while off screen. */
  r: (id: string) => Box | undefined
  tr: (en: string, vi: string) => string
  /** Part of the clip left visible after cropping, 0 to 1 from its top. */
  top: number
  bottom: number
  /** Video-unit y at a fraction of the visible height. */
  seen: (u: number) => number
  /** Rendered height of the whole clip in CSS pixels. */
  ph: number
}
export type Layers = { under?: ReactNode; svg?: ReactNode; ui?: ReactNode }

export const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v))
export const mix = (a: number, b: number, t: number) => a + (b - a) * t
export const poly = (pts: readonly Pt[]) => pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ")
export const line = (pts: readonly Pt[]) => pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join("")

/** Smooth path through points (quadratic through midpoints). */
export function curve(pts: readonly Pt[]) {
  if (pts.length < 3) return line(pts)
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`
  for (let i = 1; i < pts.length - 1; i++) {
    const end = i === pts.length - 2 ? pts[i + 1] : [(pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2]
    d += `Q${pts[i][0].toFixed(1)} ${pts[i][1].toFixed(1)} ${end[0].toFixed(1)} ${end[1].toFixed(1)}`
  }
  return d
}

/** x of an edge running up the screen, at row `y`. */
function xAt(pts: readonly Pt[], y: number) {
  const i = clamp(pts.findIndex((p) => p[1] <= y), 1, pts.length - 1)
  const [a, b] = [pts[i - 1], pts[i]]
  return mix(a[0], b[0], a[1] === b[1] ? 1 : clamp((a[1] - y) / (a[1] - b[1])))
}

export function arc(cx: number, cy: number, rx: number, ry: number, a0: number, a1: number) {
  const p = (a: number) => {
    const k = (a * Math.PI) / 180
    return `${(cx + Math.cos(k) * rx).toFixed(1)} ${(cy + Math.sin(k) * ry).toFixed(1)}`
  }
  return `M${p(a0)}A${rx.toFixed(1)} ${ry.toFixed(1)} 0 ${Math.abs(a1 - a0) > 180 ? 1 : 0} ${a1 > a0 ? 1 : 0} ${p(a1)}`
}

/** Repeatable noise in 0..1, so a cloud keeps its shape between frames. */
export const noise = (i: number) => {
  const v = Math.sin(i * 127.1 + 11.7) * 43758.5453
  return v - Math.floor(v)
}

/** Ease between two moments of the clip, 0 before and 1 after. */
export const ramp = (t: number, from: number, to: number) => {
  const u = clamp((t - from) / (to - from))
  return u * u * (3 - 2 * u)
}

export type Ground = {
  vx: number
  vy: number
  /** Ground point: X is the offset at the near edge, Z the depth (1 = near edge). */
  at: (X: number, Z: number) => Pt
  depth: (y: number) => number
  side: (x: number, y: number) => number
  /** Near-edge units covered by one step of depth. */
  f: number
}

/** Flat road seen in perspective, from its vanishing point and the row where the bonnet starts. */
export function ground(vx: number, vy: number, near = 760, f = 1300): Ground {
  const k = near - vy
  return {
    vx,
    vy,
    f,
    at: (X, Z) => [vx + X / Z, vy + k / Z],
    depth: (y) => k / Math.max(1, y - vy),
    side: (x, y) => ((x - vx) * k) / Math.max(1, y - vy),
  }
}

/* ---------- drawn primitives ---------- */

/** Neon line: dark seat for snow and sun, two halos, a coloured tube and a hot core. */
export function Glow({ d, tone, w = 5, dash, o = 1 }: { d: string; tone: Tone; w?: number; dash?: string; o?: number }) {
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={o} strokeDasharray={dash}>
      <path d={d} stroke="#020a12" strokeOpacity={0.3} strokeWidth={w + 5} />
      <path d={d} stroke={C[tone]} strokeOpacity={0.1} strokeWidth={w * 5.5} />
      <path d={d} stroke={C[tone]} strokeOpacity={0.24} strokeWidth={w * 2.7} />
      <path d={d} stroke={C[tone]} strokeWidth={w} />
      <path d={d} stroke="#fff" strokeOpacity={0.75} strokeWidth={Math.max(1.2, w * 0.3)} />
    </g>
  )
}

/** Points as one path of round caps. */
export const dots = (pts: readonly Pt[]) => pts.map((p) => `M${p[0].toFixed(1)} ${p[1].toFixed(1)}h.01`).join("")

/** Lidar returns: three interleaved sets of points that shimmer out of step. */
export function Cloud({ g, pts, tone, s = 5, o = 1 }: { g: Ctx; pts: readonly Pt[]; tone: Tone; s?: number; o?: number }) {
  return (
    <g fill="none" strokeLinecap="round" opacity={o}>
      {[0, 1, 2].map((k) => (
        <path
          key={k}
          d={dots(pts.filter((_, i) => i % 3 === k))}
          stroke={k === 2 ? C.ice : C[tone]}
          strokeWidth={k === 2 ? s * 0.75 : s}
          opacity={0.72 + 0.28 * Math.sin(g.t * 5 + k * 2.1)}
        />
      ))}
    </g>
  )
}

/** Path of light laid on the ground, with solid chevrons travelling away from the viewer. */
export function Ribbon({ g, id, l, r, tone, chevrons = true }: { g: Ctx; id: string; l: readonly Pt[]; r: readonly Pt[]; tone: Tone; chevrons?: boolean }) {
  const top = Math.min(l[l.length - 1][1], r[r.length - 1][1])
  const bottom = Math.max(l[0][1], r[0][1])
  const gid = `${g.uid}-${id}`
  /** Strip between two fractions of the width; below 0 or above 1 spills past the edges. */
  const strip = (a: number, b: number) => {
    const at = (k: number) => l.map((p, i): Pt => [mix(p[0], r[i][0], k), mix(p[1], r[i][1], k)])
    return `${curve(at(a))}${curve([...at(b)].reverse()).replace("M", "L")}Z`
  }
  const fade = (key: string, near: number, mid: number, far: number, color: string = C[tone]) => (
    <linearGradient id={`${gid}-${key}`} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1={bottom} y2={top}>
      <stop offset="0" stopColor={color} stopOpacity={0} />
      <stop offset="0.14" stopColor={color} stopOpacity={near} />
      <stop offset="0.55" stopColor={color} stopOpacity={mid} />
      <stop offset="1" stopColor={color} stopOpacity={far} />
    </linearGradient>
  )
  // Chevrons advance by screen row, so uneven control points never bunch them up.
  const point = (k: number, s: number): Pt => {
    const y = mix(bottom, top, s)
    return [mix(xAt(l, y), xAt(r, y), k), y]
  }
  return (
    <g>
      <defs>
        {fade("spill", 0.24, 0.16, 0, DEEP[tone])}
        {fade("body", 0.66, 0.46, 0.06, DEEP[tone])}
        {fade("beam", 0.5, 0.42, 0.1)}
        {fade("edge", 0.95, 0.8, 0.12)}
      </defs>
      <path d={strip(-0.26, 1.26)} fill={`url(#${gid}-spill)`} />
      <path d={strip(0, 1)} fill={`url(#${gid}-body)`} />
      <path d={strip(0.36, 0.64)} fill={`url(#${gid}-beam)`} opacity={0.42} />
      <g fill="none" stroke={`url(#${gid}-edge)`} strokeLinecap="round">
        {[l, r].map((e, i) => (
          <g key={i}>
            <path d={curve(e)} strokeWidth={16} opacity={0.28} />
            <path d={curve(e)} strokeWidth={4.5} />
          </g>
        ))}
      </g>
      {chevrons &&
        [0, 1, 2].map((k) => {
          const u = ((k + g.t * 0.9) % 3) / 3
          return [0, 1, 2].map((j) => {
            // Three nested arrows per pulse; each step is shorter further away.
            const s = (1 - Math.pow(1 - u, 1.6)) * 0.86 + j * 0.052 * (1 - u * 0.75)
            const rise = 0.075 * (1 - u * 0.62)
            const thick = 0.026 * (1 - u * 0.6)
            return (
              <polygon
                key={`${k}-${j}`}
                points={poly([point(0.27, s), point(0.5, s + rise), point(0.73, s), point(0.73, s + thick), point(0.5, s + rise + thick), point(0.27, s + thick)])}
                fill="#fff"
                opacity={Math.sin(clamp(u * 1.04) * Math.PI) * (0.4 + j * 0.27)}
              />
            )
          })
        })}
    </g>
  )
}

/** Ground pulse: a lit wavefront trailed by dotted echoes. */
export function Ripple({ g, x, y, rx, ry, tone, n = 3 }: { g: Ctx; x: number; y: number; rx: number; ry: number; tone: Tone; n?: number }) {
  return (
    <g fill="none" stroke={C[tone]} strokeLinecap="round">
      {Array.from({ length: n }, (_, k) => {
        const u = (((k / n + g.t * 0.45) % 1) + 1) % 1
        const q = 0.3 + u * 0.7
        return (
          <g key={k} opacity={Math.min(1, u * 6) * (1 - u)}>
            <ellipse cx={x} cy={y} rx={rx * q} ry={ry * q} strokeWidth={18 - u * 8} opacity={0.24} />
            <ellipse cx={x} cy={y} rx={rx * q} ry={ry * q} strokeWidth={5 - u * 2} />
            <ellipse cx={x} cy={y} rx={rx * q * 0.86} ry={ry * q * 0.86} strokeWidth={4} strokeDasharray="0.1 13" opacity={0.8} />
          </g>
        )
      })}
    </g>
  )
}

/** Sensor sweep from the viewer's own car: dotted arcs rolling out along the road. */
export function Sweep({ g, p, tone, reach = 5, o = 1 }: { g: Ctx; p: Ground; tone: Tone; reach?: number; o?: number }) {
  return (
    <g fill="none" stroke={C[tone]} strokeLinecap="round" opacity={o}>
      {Array.from({ length: 5 }, (_, k) => {
        const u = ((k / 5 + g.t * 0.24) % 1 + 1) % 1
        const R = mix(0.12, 1, u * u) * reach * p.f * 0.5
        const pts = Array.from({ length: 25 }, (_, i): Pt => {
          const a = mix(-62, 62, i / 24) * (Math.PI / 180)
          return p.at(Math.sin(a) * R, 1 + (Math.cos(a) * R) / p.f)
        })
        return (
          <g key={k} opacity={Math.min(1, u * 5) * (1 - u)}>
            <path d={line(pts)} strokeWidth={mix(12, 4, u)} opacity={0.16} />
            <path d={line(pts)} strokeWidth={mix(5.5, 2.5, u)} strokeDasharray={`0.1 ${mix(15, 7, u).toFixed(1)}`} />
          </g>
        )
      })}
    </g>
  )
}

/** Glass volume around an object: `near` is the face towards us, `k` how far it runs to the vanishing point. */
export function Cuboid({ near, vp, k, tone, o = 1 }: { near: readonly [number, number, number, number]; vp: Pt; k: number; tone: Tone; o?: number }) {
  const [x, y, x2, y2] = near
  const back = (p: Pt): Pt => [mix(p[0], vp[0], k), mix(p[1], vp[1], k)]
  const flip = (x + x2) / 2 < vp[0]
  const s = flip ? x2 : x
  const side: Pt[] = [[s, y], back([s, y]), back([s, y2]), [s, y2]]
  const q = Math.min(x2 - x, y2 - y) * 0.2
  return (
    <g opacity={o} strokeLinejoin="round" strokeLinecap="round">
      <polygon points={poly(side)} fill={C[tone]} fillOpacity={0.2} stroke={C[tone]} strokeOpacity={0.75} strokeWidth={2.5} />
      <rect x={x} y={y} width={x2 - x} height={y2 - y} fill={C[tone]} fillOpacity={0.07} stroke={C[tone]} strokeOpacity={0.5} strokeWidth={2.5} />
      <path d={`M${x} ${y + q}V${y}H${x + q}M${x2 - q} ${y}H${x2}V${y + q}M${x2} ${y2 - q}V${y2}H${x2 - q}M${x + q} ${y2}H${x}V${y2 - q}`} fill="none" stroke={C.ice} strokeWidth={5} />
    </g>
  )
}

export const Dot = ({ x, y, tone, s = 8 }: { x: number; y: number; tone: Tone; s?: number }) => (
  <g>
    <circle cx={x} cy={y} r={s * 2.8} fill={C[tone]} opacity={0.16} />
    <circle cx={x} cy={y} r={s * 2} fill="none" stroke={C[tone]} strokeWidth={s * 0.22} opacity={0.7} />
    <circle cx={x} cy={y} r={s} fill="#fff" stroke={C[tone]} strokeWidth={s * 0.5} />
  </g>
)

/**
 * Quiets the footage so light can sit on top of it. `focus` keeps one
 * object in full colour, which is how the eye finds the hazard first.
 */
export function Grade({ g, focus }: { g: Ctx; focus?: { x: number; y: number; rx: number; ry: number } }) {
  const pc = (v: number, all: number) => `${((v / all) * 100).toFixed(2)}%`
  const mask = focus
    ? `radial-gradient(ellipse ${pc(focus.rx, g.VW)} ${pc(focus.ry, g.VH)} at ${pc(focus.x, g.VW)} ${pc(focus.y, g.VH)}, transparent 45%, #000 100%)`
    : undefined
  const tune = "saturate(.5) brightness(.72) contrast(1.06)"
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,18,38,.42),rgba(5,18,38,.08)_38%,rgba(5,18,38,.3))]"
      style={{ backdropFilter: tune, WebkitBackdropFilter: tune, maskImage: mask, WebkitMaskImage: mask }}
    />
  )
}

/* ---------- HTML instruments ---------- */

export const GLASS =
  "bg-[linear-gradient(155deg,rgba(18,36,56,.82),rgba(5,12,22,.84))] text-white shadow-[0_12px_32px_rgba(0,0,0,0.42),inset_0_1px_0_rgba(255,255,255,0.14)] ring-1 ring-white/15 backdrop-blur-md"

/** Chip pinned to a video point. `main` chips survive on small screens. */
export function Chip({
  g,
  x,
  y,
  side = "r",
  icon: Icon,
  tone,
  title,
  sub,
  main = false,
}: {
  g: Ctx
  x: number
  y: number
  side?: "l" | "r" | "c"
  icon: SiteIcon
  tone: Tone
  title: string
  sub?: string
  main?: boolean
}) {
  const shift = side === "r" ? 0 : side === "l" ? -100 : -50
  const at = clamp(x / g.VW, 0.02, 0.98)
  // Keep clear of the phase chip (top) and the Pause button / glance cue (bottom),
  // which take fixed pixels and would cover chips on short stages.
  const px = g.ph > 0 ? 1 / g.ph : 0
  const lo = Math.max(mix(g.top, g.bottom, 0.13), g.top + 62 * px)
  const hi = Math.min(mix(g.top, g.bottom, 0.84), g.bottom - 66 * px)
  const ty = lo <= hi ? clamp(y / g.VH, lo, hi) : (lo + hi) / 2
  // On narrow stages a chip keeps its side while its title fits there; otherwise it
  // slides by its own position, which always fits (left edge at*(W-cw) >= 0, right <= W).
  const span = (54 + title.length * 7.5) / 335
  const fits = side === "r" ? at + span <= 1 : side === "l" ? at >= span : Math.min(at, 1 - at) >= span / 2
  return (
    <div
      data-ar-chip=""
      className={`absolute w-max max-w-[260px] [transform:translate(var(--chip-narrow),-50%)] @lg:[transform:translate(var(--chip-wide),-50%)] items-center gap-2 rounded-[14px] p-1 pr-3 ${GLASS} ${main ? "flex" : "hidden @lg:flex"}`}
      style={{
        left: `${at * 100}%`,
        top: `${ty * 100}%`,
        ["--chip-wide" as string]: `${shift}%`,
        ["--chip-narrow" as string]: `${fits ? shift : -at * 100}%`,
      }}
    >
      <span
        className="grid size-[30px] shrink-0 place-items-center self-center rounded-[10px]"
        style={{ background: `linear-gradient(150deg, ${C[tone]}4d, ${C[tone]}14)`, boxShadow: `inset 0 0 0 1px ${C[tone]}66, 0 0 18px ${C[tone]}3d` }}
      >
        <Icon aria-hidden="true" className="size-4" style={{ color: C[tone] }} />
      </span>
      <span className="flex min-w-0 flex-col py-0.5">
        <span className="text-[13px] font-semibold leading-tight tracking-[-0.01em] tabular-nums">{title}</span>
        {sub && <span className="hidden text-[11px] leading-snug text-white/80 tabular-nums @lg:block">{sub}</span>}
      </span>
    </div>
  )
}

/** Instrument docked in a corner of the frame; wide stages only. */
export function Dock({ at = "bl", w = 148, children }: { at?: "bl" | "br" | "tr" | "l" | "r"; w?: number; children: ReactNode }) {
  const pos = { bl: "bottom-3 left-3", br: "bottom-14 right-3", tr: "right-3 top-14", l: "left-3 top-1/2 -translate-y-1/2", r: "right-3 top-1/2 -translate-y-1/2" }[at]
  return (
    <div data-ar-dock="" className={`absolute hidden flex-col gap-1.5 rounded-[18px] p-2.5 @lg:flex ${pos} ${GLASS}`} style={{ width: w }}>
      {children}
    </div>
  )
}
export const DockTitle = ({ children, tone = "ice" }: { children: ReactNode; tone?: Tone }) => (
  <span className="text-[11px] font-medium leading-tight" style={{ color: C[tone] }}>
    {children}
  </span>
)

/** Live zoom of a region of the running video. */
export function Loupe({ g, box, className, zoomPad = 0.15 }: { g: Ctx; box: Box | undefined; className?: string; zoomPad?: number }) {
  const ref = useRef<HTMLCanvasElement | null>(null)
  const { media, VW, VH, t } = g
  useEffect(() => {
    const el = media.current
    const cv = ref.current
    const c = cv?.getContext("2d")
    if (!el || !cv || !c || !box) return
    const mw = "videoWidth" in el ? el.videoWidth : el.naturalWidth
    const mh = "videoHeight" in el ? el.videoHeight : el.naturalHeight
    if (!mw || ("readyState" in el && el.readyState < 2)) return
    // Grow the shorter side so the crop matches the lens and never stretches.
    const k = mw / VW
    const ratio = cv.width / cv.height
    let w = box.w * (1 + zoomPad * 2) * k
    let h = box.h * (1 + zoomPad * 2) * k
    if (w / h > ratio) h = w / ratio
    else w = h * ratio
    const x = clamp(box.cx * k - w / 2, 0, Math.max(0, mw - w))
    const y = clamp((box.cy / VH) * mh - h / 2, 0, Math.max(0, mh - h))
    c.drawImage(el, x, y, w, h, 0, 0, cv.width, cv.height)
  }, [media, VW, VH, t, box, zoomPad])
  return <canvas ref={ref} width={240} height={240} aria-hidden="true" className={className} />
}

/** Freezes a frame of the video the first time `on` turns true. */
export function Snapshot({ g, on }: { g: Ctx; on: boolean }) {
  const ref = useRef<HTMLCanvasElement | null>(null)
  const { media } = g
  useEffect(() => {
    const c = ref.current?.getContext("2d")
    const el = media.current
    if (!c || !el) return
    if (on) c.drawImage(el, 0, 0, 160, 90)
    else c.clearRect(0, 0, 160, 90)
  }, [on, media])
  return <canvas ref={ref} width={160} height={90} aria-hidden="true" className={`aspect-video w-full rounded-md ring-1 ${on ? "ring-white/60" : "bg-white/10 ring-white/15"}`} />
}

export function Ring({ value, tone, children, size = 46 }: { value: number; tone: Tone; children: ReactNode; size?: number }) {
  return (
    <span className="relative inline-flex shrink-0 items-center justify-center" style={{ width: size, height: size }}>
      <svg viewBox="0 0 40 40" className="absolute inset-0 -rotate-90" aria-hidden="true">
        <circle cx="20" cy="20" r="17" fill="none" stroke="rgba(255,255,255,.16)" strokeWidth="4" />
        <circle cx="20" cy="20" r="17" fill="none" stroke={C[tone]} strokeWidth="4" strokeLinecap="round" strokeDasharray={`${clamp(value) * 106.8} 107`} />
      </svg>
      <span className="text-[13px] font-semibold tabular-nums">{children}</span>
    </span>
  )
}
