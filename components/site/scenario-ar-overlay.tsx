"use client"

import { useEffect, useId, useRef, useState, type ReactNode, type RefObject } from "react"
import {
  ArrowUp,
  Baby,
  Ban,
  Bike,
  Camera,
  Car,
  CircleParking,
  CloudUpload,
  DoorOpen,
  Droplets,
  Eye,
  Footprints,
  Hand,
  LogOut,
  Moon,
  PawPrint,
  ScanLine,
  ShieldCheck,
  Smartphone,
  Sun,
  TriangleAlert,
  Volume2,
  Wallet,
  type LucideIcon,
} from "lucide-react"
import { useLang } from "@/lib/i18n"
import { fitRect, type Detection, type Fit, type Rect, type Size } from "@/registry/sightui/lib/sightui"

/**
 * One distinct AR interface per scenario, anchored to tracked objects.
 * Plain boxes are deliberately absent: the raw boxes live in the "AI Agent" view.
 *
 * Graphics are drawn in video space (1600 units on the long side), chips and
 * instruments are HTML so their type never drops below 11px.
 */

const C = {
  ice: "#EAF7FF",
  cyan: "#67E8F9",
  mint: "#6EF3B5",
  amber: "#FFCB66",
  coral: "#FF8073",
  violet: "#C0B2FF",
} as const
type Tone = keyof typeof C

type Media = RefObject<HTMLVideoElement | HTMLImageElement | null>
type Box = { x: number; y: number; w: number; h: number; x2: number; y2: number; cx: number; cy: number; label: string }
type Pt = readonly [number, number]

type Ctx = {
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
type Layers = { under?: ReactNode; svg?: ReactNode; ui?: ReactNode }

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v))
const mix = (a: number, b: number, t: number) => a + (b - a) * t
const poly = (pts: readonly Pt[]) => pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ")
const line = (pts: readonly Pt[]) => pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join("")

/** Smooth path through points (quadratic through midpoints). */
function curve(pts: readonly Pt[]) {
  if (pts.length < 3) return line(pts)
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`
  for (let i = 1; i < pts.length - 1; i++) {
    const end = i === pts.length - 2 ? pts[i + 1] : [(pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2]
    d += `Q${pts[i][0].toFixed(1)} ${pts[i][1].toFixed(1)} ${end[0].toFixed(1)} ${end[1].toFixed(1)}`
  }
  return d
}

function along(pts: readonly Pt[], u: number): Pt {
  const s = clamp(u) * (pts.length - 1)
  const i = Math.min(pts.length - 2, Math.floor(s))
  return [mix(pts[i][0], pts[i + 1][0], s - i), mix(pts[i][1], pts[i + 1][1], s - i)]
}

function arc(cx: number, cy: number, rx: number, ry: number, a0: number, a1: number) {
  const p = (a: number) => {
    const k = (a * Math.PI) / 180
    return `${(cx + Math.cos(k) * rx).toFixed(1)} ${(cy + Math.sin(k) * ry).toFixed(1)}`
  }
  return `M${p(a0)}A${rx.toFixed(1)} ${ry.toFixed(1)} 0 ${Math.abs(a1 - a0) > 180 ? 1 : 0} ${a1 > a0 ? 1 : 0} ${p(a1)}`
}

/* ---------- drawn primitives ---------- */

/** Bright core over a wide soft stroke: reads on both snow and night. */
function Glow({ d, tone, w = 5, dash, o = 1 }: { d: string; tone: Tone; w?: number; dash?: string; o?: number }) {
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={o}>
      <path d={d} stroke="#04121b" strokeOpacity={0.32} strokeWidth={w + 5} strokeDasharray={dash} />
      <path d={d} stroke={C[tone]} strokeOpacity={0.24} strokeWidth={w * 3.2} strokeDasharray={dash} />
      <path d={d} stroke={C[tone]} strokeWidth={w} strokeDasharray={dash} />
    </g>
  )
}

/** Light carpet laid on the ground, with chevrons travelling away from the viewer. */
function Ribbon({ g, id, l, r, tone, chevrons = true }: { g: Ctx; id: string; l: Pt[]; r: Pt[]; tone: Tone; chevrons?: boolean }) {
  const top = Math.min(l[l.length - 1][1], r[r.length - 1][1])
  const bottom = Math.max(l[0][1], r[0][1])
  const gid = `${g.uid}-${id}`
  return (
    <g>
      <defs>
        <linearGradient id={gid} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1={bottom} y2={top}>
          <stop offset="0" stopColor={C[tone]} stopOpacity="0.1" />
          <stop offset="0.45" stopColor={C[tone]} stopOpacity="0.42" />
          <stop offset="1" stopColor={C[tone]} stopOpacity="0.04" />
        </linearGradient>
      </defs>
      <path d={`${curve(l)}L${r[r.length - 1].join(" ")}${curve([...r].reverse()).replace("M", "L")}Z`} fill={`url(#${gid})`} />
      <Glow d={curve(l)} tone={tone} w={4} o={0.85} />
      <Glow d={curve(r)} tone={tone} w={4} o={0.85} />
      {chevrons &&
        [0, 1, 2, 3].map((k) => {
          const u = ((k + g.t * 1.1) % 4) / 4
          const s = 1 - Math.pow(1 - u, 1.7)
          const a = along(l, s)
          const b = along(r, s)
          const tip = [(along(l, s + 0.09)[0] + along(r, s + 0.09)[0]) / 2, along(l, s + 0.09)[1]] as Pt
          return (
            <path
              key={k}
              d={line([[mix(a[0], b[0], 0.24), mix(a[1], b[1], 0.24)], tip, [mix(a[0], b[0], 0.76), mix(a[1], b[1], 0.76)]])}
              fill="none"
              stroke={C.ice}
              strokeWidth={mix(11, 2.5, s)}
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity={Math.sin(u * Math.PI) * 0.95}
            />
          )
        })}
    </g>
  )
}

/** Ground ripples spreading out of a point. */
function Ripple({ g, x, y, rx, ry, tone, n = 3 }: { g: Ctx; x: number; y: number; rx: number; ry: number; tone: Tone; n?: number }) {
  return (
    <g fill="none" stroke={C[tone]}>
      {Array.from({ length: n }, (_, k) => {
        const u = ((k / n + g.t * 0.45) % 1 + 1) % 1
        return <ellipse key={k} cx={x} cy={y} rx={rx * (0.35 + u * 0.65)} ry={ry * (0.35 + u * 0.65)} strokeWidth={6 - u * 3} opacity={(1 - u) * 0.95} />
      })}
    </g>
  )
}

const Dot = ({ x, y, tone, s = 8 }: { x: number; y: number; tone: Tone; s?: number }) => (
  <g>
    <circle cx={x} cy={y} r={s * 2.2} fill={C[tone]} opacity={0.22} />
    <circle cx={x} cy={y} r={s} fill={C.ice} stroke={C[tone]} strokeWidth={s * 0.55} />
  </g>
)

/* ---------- HTML instruments ---------- */

const GLASS = "bg-[#06131c]/72 text-white shadow-[0_8px_28px_rgba(0,0,0,0.35)] ring-1 ring-white/20 backdrop-blur-md"

/** Chip pinned to a video point. `main` chips survive on small screens. */
function Chip({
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
  icon: LucideIcon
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
  const lo = Math.max(mix(g.top, g.bottom, 0.13), g.top + 58 * px)
  const hi = Math.min(mix(g.top, g.bottom, 0.84), g.bottom - 64 * px)
  const ty = lo <= hi ? clamp(y / g.VH, lo, hi) : (lo + hi) / 2
  // On narrow stages the chip slides by its own position, so it always fits
  // inside the frame (left edge at*(W-cw) >= 0, right edge <= W) wherever it lands.
  return (
    <div
      data-ar-chip=""
      className={`absolute w-max max-w-[250px] [transform:translate(var(--chip-narrow),-50%)] @lg:[transform:translate(var(--chip-wide),-50%)] items-center gap-2 rounded-[14px] py-1.5 pl-2 pr-3 ${GLASS} ${main ? "flex" : "hidden @lg:flex"}`}
      style={{
        left: `${at * 100}%`,
        top: `${ty * 100}%`,
        ["--chip-wide" as string]: `${shift}%`,
        ["--chip-narrow" as string]: `${-at * 100}%`,
      }}
    >
      <Icon aria-hidden="true" className="size-4 shrink-0" style={{ color: C[tone] }} />
      <span className="flex min-w-0 flex-col">
        <span className="text-[12.5px] font-semibold leading-tight tabular-nums">{title}</span>
        {sub && <span className="hidden text-[11px] leading-snug text-white/80 tabular-nums @lg:block">{sub}</span>}
      </span>
    </div>
  )
}

/** Instrument docked in a corner of the frame; wide stages only. */
function Dock({ at = "bl", w = 148, children }: { at?: "bl" | "br" | "tr" | "l" | "r"; w?: number; children: ReactNode }) {
  const pos = { bl: "bottom-3 left-3", br: "bottom-14 right-3", tr: "right-3 top-14", l: "left-3 top-1/2 -translate-y-1/2", r: "right-3 top-1/2 -translate-y-1/2" }[at]
  return (
    <div data-ar-dock="" className={`absolute hidden flex-col gap-1.5 rounded-[18px] p-2.5 @lg:flex ${pos} ${GLASS}`} style={{ width: w }}>
      {children}
    </div>
  )
}
const DockTitle = ({ children, tone = "ice" }: { children: ReactNode; tone?: Tone }) => (
  <span className="text-[11px] font-medium leading-tight" style={{ color: C[tone] }}>
    {children}
  </span>
)

/** Live zoom of a region of the running video. */
function Loupe({ g, box, className, zoomPad = 0.15 }: { g: Ctx; box: Box | undefined; className?: string; zoomPad?: number }) {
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
function Snapshot({ g, on }: { g: Ctx; on: boolean }) {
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

function Ring({ value, tone, children, size = 46 }: { value: number; tone: Tone; children: ReactNode; size?: number }) {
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

/* ---------- scenes ---------- */

const SCENES: Record<string, (g: Ctx) => Layers> = {
  /* Safe path bends around the area the door will sweep. */
  "predictive-cutin-blindspot": (g) => {
    const door = g.r("open-door")
    const wheel = g.r("front-wheel")
    if (!door) return {}
    const hy = door.y2
    const near = clamp((hy - 240) / 420)
    const reach = door.w * 1.15
    const swing: Pt = [door.x2 - door.w * 0.15, hy]
    const edge = door.x - reach * 0.75
    return {
      svg: (
        <>
          <Ribbon
            g={g}
            id="path"
            tone="mint"
            l={[[mix(480, 360, near), 760], [mix(560, 500, near), 330], [592, 80]]}
            r={[[mix(960, 880, near), 760], [Math.min(edge, 780), Math.max(hy, 330)], [622, 80]]}
          />
          <path d={`${arc(swing[0], swing[1], reach * 1.25, door.h * 0.2 + 14, 180, 60)}L${swing[0]} ${swing[1]}Z`} fill={C.amber} opacity={0.3} />
          {[0.4, 0.7, 1].map((k) => (
            <Glow key={k} d={arc(swing[0], swing[1], reach * 1.25 * k, (door.h * 0.2 + 14) * k, 180, 62)} tone="amber" w={k === 1 ? 5 : 2.5} o={k === 1 ? 1 : 0.6} />
          ))}
          <Glow d={line([[door.x, door.y + 10], [door.x, hy]])} tone="amber" w={6} />
          {wheel && wheel.w > 46 && (
            <>
              <ellipse cx={wheel.cx} cy={wheel.cy} rx={wheel.w * 0.46} ry={wheel.h * 0.47} fill="none" stroke={C.cyan} strokeWidth={4} strokeDasharray="16 10" />
              <Glow d={line([[wheel.x - 6, wheel.y2], [wheel.x - wheel.w * 0.9, wheel.y2 + wheel.h * 0.34]])} tone="cyan" w={4} />
            </>
          )}
        </>
      ),
      ui: (
        <>
          <Chip g={g} main x={door.x - 16} y={door.y + door.h * 0.45} side="l" icon={DoorOpen} tone="amber" title={g.tr("Door opening", "Cửa đang mở")} sub={g.tr("An arm is pushing it out", "Có tay đang đẩy cửa ra")} />
          <Chip g={g} x={mix(660, 560, near)} y={650} side="c" icon={ArrowUp} tone="mint" title={g.tr("Keep slightly left", "Đi lệch trái một chút")} />
        </>
      ),
    }
  },

  /* The sign's time window becomes a clock that stays after the sign is gone. */
  "time-gated-traffic-signs": (g) => {
    const sign = g.r("turn-sign") ?? g.r("turn-sign-far")
    const arrow = g.r("left-arrow-near") ?? g.r("left-arrow")
    const cones = ["cone-1", "cone-2", "cone-3", "cone-4"].map(g.r).filter((b): b is Box => Boolean(b))
    return {
      svg: (
        <>
          <Ribbon g={g} id="straight" tone="mint" l={[[500, 740], [620, 500], [742, 280]]} r={[[1050, 740], [960, 500], [872, 280]]} />
          {arrow && (
            <g>
              <ellipse cx={arrow.cx} cy={arrow.cy} rx={arrow.w * 0.66} ry={arrow.h * 0.95 + 8} fill={C.coral} fillOpacity={0.32} stroke={C.coral} strokeWidth={5} />
              <Glow d={line([[arrow.x + arrow.w * 0.08, arrow.y - arrow.h * 0.2], [arrow.x2 - arrow.w * 0.08, arrow.y2 + arrow.h * 0.2]])} tone="coral" w={7} />
            </g>
          )}
          {cones.map((c, i) => (
            <g key={i}>
              <Glow d={line([[c.cx, c.y + c.h * 0.45], [900, 262]])} tone="amber" w={3} dash="4 14" />
              <ellipse cx={c.cx} cy={c.y2 - 4} rx={c.w * 0.85} ry={c.w * 0.26} fill="none" stroke={C.amber} strokeWidth={5} />
            </g>
          ))}
          {sign && <circle cx={sign.cx} cy={sign.y + sign.h * 0.34} r={Math.max(24, sign.w * 0.66)} fill="none" stroke={C.coral} strokeWidth={6} strokeDasharray="20 10" />}
        </>
      ),
      ui: (
        <>
          <Dock at="bl" w={138}>
            <svg viewBox="0 0 120 120" aria-hidden="true">
              <circle cx="60" cy="60" r="48" fill="none" stroke="rgba(255,255,255,.14)" strokeWidth="9" />
              {Array.from({ length: 24 }, (_, h) => (
                <line key={h} x1="60" y1="18" x2="60" y2={h % 6 ? 21 : 25} stroke="#fff" strokeOpacity={h % 6 ? 0.35 : 0.9} strokeWidth="1.6" transform={`rotate(${h * 15} 60 60)`} />
              ))}
              <path d={arc(60, 60, 48, 48, 0, 45)} stroke={C.coral} strokeWidth="9" strokeLinecap="round" fill="none" />
              <line x1="60" y1="60" x2="60" y2="24" stroke={C.ice} strokeWidth="3" strokeLinecap="round" transform={`rotate(${123 + g.t * 0.6} 60 60)`} />
              <circle cx="60" cy="60" r="4.5" fill={C.ice} />
              <text x="60" y="88" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="600">08:12</text>
            </svg>
            <DockTitle tone="coral">{g.tr("No left turn 06:00 to 09:00", "Cấm rẽ trái 06:00 đến 09:00")}</DockTitle>
            <span className="text-[11px] leading-snug text-white/80">{g.tr("Lifts in 48 minutes", "Hết hiệu lực sau 48 phút")}</span>
          </Dock>
          {arrow && <Chip g={g} main x={arrow.cx} y={arrow.y - 60} side="c" icon={Ban} tone="coral" title={g.tr("No left turn now", "Giờ này cấm rẽ trái")} />}
          <Chip g={g} x={775} y={640} side="c" icon={ArrowUp} tone="mint" title={g.tr("Go straight", "Đi thẳng")} />
        </>
      ),
    }
  },

  /* The road surface gets depth: a carved bowl and a waterline. */
  "pothole-flood-depth": (g) => {
    const p = g.r("pothole")
    const suv = g.r("lead-suv")
    const wave = (y: number, amp: number) =>
      curve(Array.from({ length: 11 }, (_, i) => [900 + i * 72, y + Math.sin(i * 1.3 + g.t * 3 + y) * amp] as Pt))
    return {
      svg: (
        <>
          <defs>
            <clipPath id={`${g.uid}-water`}>
              <polygon points="850,125 1210,125 1600,270 1600,655 1330,655" />
            </clipPath>
          </defs>
          <g clipPath={`url(#${g.uid}-water)`}>
            <rect x="830" y="120" width="780" height="540" fill={C.cyan} opacity={0.14} />
            {[190, 270, 360, 460, 570].map((y, i) => (
              <path key={y} d={wave(y, 5 + i * 2)} fill="none" stroke={C.cyan} strokeWidth={2.5 + i} opacity={0.8} />
            ))}
          </g>
          {p && (
            <Ribbon
              g={g}
              id="around"
              tone="mint"
              l={[[430, 650], [360, Math.min(620, p.cy + 40)], [500, 150], [560, 60]]}
              r={[[900, 650], [Math.max(560, p.x - 24), Math.min(620, p.cy + 40)], [600, 150], [600, 60]]}
            />
          )}
          {p && (
            <g>
              {[0, 1, 2, 3].map((k) => (
                <ellipse key={k} cx={p.cx} cy={p.cy + k * p.h * 0.09} rx={(p.w / 2) * (1.08 - k * 0.22)} ry={(p.h / 2) * (1.08 - k * 0.22)} fill={k === 3 ? C.coral : "none"} fillOpacity={0.35} stroke={C.coral} strokeWidth={Math.max(2, 6 - k * 1.4)} opacity={1 - k * 0.16} />
              ))}
              {[-0.8, -0.3, 0.3, 0.8].map((k) => (
                <line key={k} x1={p.cx + k * p.w * 0.52} y1={p.cy + Math.sqrt(1 - k * k) * p.h * 0.5} x2={p.cx + k * p.w * 0.2} y2={p.cy + p.h * 0.36} stroke={C.coral} strokeWidth={2} opacity={0.7} />
              ))}
            </g>
          )}
          {suv && <Glow d={wave(suv.y2 - 8, 4).replace(/^M/, "M")} tone="cyan" w={4} />}
          <g transform="translate(1470 300)">
            <line x1="0" y1="0" x2="0" y2="300" stroke={C.ice} strokeWidth="5" strokeLinecap="round" />
            {Array.from({ length: 7 }, (_, i) => (
              <line key={i} x1="0" y1={i * 50} x2={i % 2 ? 16 : 30} y2={i * 50} stroke={C.ice} strokeWidth="4" strokeLinecap="round" />
            ))}
            <rect x="-9" y={300 - 200 * clamp(g.t / 2.2)} width="18" height={200 * clamp(g.t / 2.2)} rx="9" fill={C.cyan} />
          </g>
        </>
      ),
      ui: (
        <>
          {p && <Chip g={g} main x={p.x - 20} y={p.cy - 10} side="l" icon={TriangleAlert} tone="coral" title={g.tr("Pothole, pass left", "Ổ gà, lách trái")} sub={g.tr("Edge under your right wheel", "Mép hố ngay bánh phải")} />}
          <Chip g={g} main={!p} x={1440} y={430} side="l" icon={Droplets} tone="cyan" title={g.tr("Water about 28 cm", "Nước khoảng 28 cm")} sub={g.tr("Too deep for a low car", "Quá sâu với xe gầm thấp")} />
        </>
      ),
    }
  },

  /* Parking-sensor arcs on the bonnet plus a live top view of the squeeze. */
  "parking-360-narrow-alley": (g) => {
    const pillar = g.r("pillar")
    const right = pillar ? clamp((pillar.y2 - 400) / 300) : 0
    const left = clamp((g.t - 2.9) / 1.4)
    const toneOf = (v: number): Tone => (v > 0.66 ? "coral" : v > 0.3 ? "amber" : "mint")
    const side = (cx: number, dir: 1 | -1, v: number) =>
      [0, 1, 2].map((k) => (
        <Glow
          key={k}
          d={arc(cx, 640, 120 + k * 66, 92 + k * 52, dir > 0 ? -78 : 258, dir > 0 ? 6 : 174)}
          tone={toneOf(v)}
          w={k <= 2 - Math.round(v * 2) ? 11 : 4}
          o={k <= 2 - Math.round(v * 2) ? 1 : 0.35}
        />
      ))
    const tight = Math.max(left, right)
    return {
      svg: (
        <>
          <Glow d={curve([[160, 735], [330, 560], [560, 492]])} tone="ice" w={3} o={0.7} />
          <Glow d={curve([[1440, 735], [1270, 560], [1040, 492]])} tone="ice" w={3} o={0.7} />
          {side(330, -1, left)}
          {side(1270, 1, right)}
        </>
      ),
      ui: (
        <>
          <Dock at="bl" w={128}>
            <svg viewBox="0 0 110 120" aria-hidden="true">
              <rect x="0" y="0" width="10" height="120" rx="3" fill={C[toneOf(left)]} opacity={0.35 + left * 0.6} />
              <rect x="100" y={mix(-10, 62, clamp(g.t / 3.4))} width="10" height="44" rx="3" fill={C[toneOf(right)]} opacity={0.45 + right * 0.55} />
              <g transform={`translate(${mix(34, 28, left) + right * 3} 26) rotate(${mix(3, -8, left)} 22 40)`}>
                <rect width="44" height="82" rx="13" fill="rgba(255,255,255,.14)" stroke="#fff" strokeWidth="2" />
                <path d="M8 22q14-9 28 0l-3 12H11zM11 62h22l3 8q-14 6-28 0z" fill="#fff" opacity=".55" />
              </g>
            </svg>
            <DockTitle>{g.tr("Seen from above", "Nhìn từ trên xuống")}</DockTitle>
          </Dock>
          {tight > 0.3 && (
            <Chip
              g={g}
              main
              x={left > right ? 400 : 1200}
              y={390}
              side={left > right ? "r" : "l"}
              icon={left > right ? ScanLine : ScanLine}
              tone={toneOf(tight)}
              title={left > right ? g.tr("Wall close on the left", "Sát tường bên trái") : g.tr("Pillar on the right, 10 cm", "Cột bên phải, còn 10 cm")}
              sub={left > right ? g.tr("Ease the wheel right", "Trả lái sang phải") : g.tr("Keep the wheel steady", "Giữ thẳng lái")}
            />
          )}
        </>
      ),
    }
  },

  /* The picture itself is relit: dark rider lifted, headlight glare dimmed. */
  "night-fog-vision-boost": (g) => {
    const bike = g.r("cyclist")
    const lamp = g.r("oncoming")
    const edge = g.r("road-edge")
    const at = (b: Box, grow: number) => ({
      left: `${((b.cx - (b.w * grow) / 2) / g.VW) * 100}%`,
      top: `${((b.cy - (b.h * grow) / 2) / g.VH) * 100}%`,
      width: `${((b.w * grow) / g.VW) * 100}%`,
      height: `${((b.h * grow) / g.VH) * 100}%`,
    })
    const mask = "radial-gradient(closest-side, #000 62%, transparent)"
    return {
      under: (
        <>
          {bike && <div className="absolute" style={{ ...at(bike, 1.45), backdropFilter: "brightness(2.9) contrast(.96) saturate(1.25)", WebkitBackdropFilter: "brightness(2.9) contrast(.96) saturate(1.25)", maskImage: mask, WebkitMaskImage: mask }} />}
          {lamp && <div className="absolute" style={{ ...at(lamp, 4.6), backdropFilter: "brightness(.6) sepia(.35)", WebkitBackdropFilter: "brightness(.6) sepia(.35)", maskImage: "radial-gradient(closest-side, #000, transparent)", WebkitMaskImage: "radial-gradient(closest-side, #000, transparent)" }} />}
        </>
      ),
      svg: (
        <>
          {edge && <Glow d={line([[edge.x, edge.y], [edge.x2, edge.y2]])} tone="cyan" w={6} />}
          {bike && (
            <>
              {[[0.27, 0.78], [0.72, 0.82]].map(([a, b]) => (
                <ellipse key={a} cx={bike.x + bike.w * a} cy={bike.y + bike.h * b} rx={bike.w * 0.21} ry={bike.h * 0.17} fill="none" stroke={C.mint} strokeWidth={6} />
              ))}
              <Glow d={arc(bike.cx + bike.w * 0.05, bike.y + bike.h * 0.38, bike.w * 0.5, bike.h * 0.42, 165, 375)} tone="mint" w={5} />
              {edge && bike.x > edge.x2 && (
                <>
                  <Glow d={line([[edge.x2 + 14, edge.y2 - 18], [bike.x - 6, edge.y2 - 18]])} tone="amber" w={4} />
                  <Glow d={line([[edge.x2 + 14, edge.y2 - 36], [edge.x2 + 14, edge.y2]])} tone="amber" w={4} />
                  <Glow d={line([[bike.x - 6, edge.y2 - 36], [bike.x - 6, edge.y2]])} tone="amber" w={4} />
                </>
              )}
            </>
          )}
        </>
      ),
      ui: (
        <>
          {bike && <Chip g={g} main x={bike.x - 18} y={bike.y + bike.h * 0.3} side="l" icon={Bike} tone="mint" title={g.tr("Cyclist, no front light", "Xe đạp không đèn trước")} sub={g.tr("Right shoulder, ease off", "Lề phải, giảm ga nhẹ")} />}
          {lamp && <Chip g={g} x={lamp.x2 + 26} y={lamp.cy - 90} side="r" icon={Sun} tone="amber" title={g.tr("Glare dimmed", "Đã dịu chói")} />}
        </>
      ),
    }
  },

  /* Eyelid state drawn on the face, eye openness as a live trace. */
  "cabin-drowsy-medical-alert": (g) => {
    const f = g.r("face")
    const e = g.r("eyes")
    if (!f || !e) return {}
    const closed = /closed/.test(e.label)
    const secs = clamp(g.t - 0.83, 0, 2.9)
    const tone: Tone = closed ? (secs > 1.5 ? "coral" : "amber") : "mint"
    const at = (a: number, b: number): Pt => [f.x + f.w * a, f.y + f.h * b]
    const M: [number, number][] = [
      [0.5, 0.06], [0.22, 0.14], [0.78, 0.14], [0.1, 0.36], [0.9, 0.36], [0.5, 0.3], [0.3, 0.32], [0.7, 0.32],
      [0.5, 0.58], [0.38, 0.62], [0.62, 0.62], [0.16, 0.62], [0.84, 0.62], [0.36, 0.77], [0.64, 0.77], [0.5, 0.74], [0.5, 0.82], [0.28, 0.87], [0.72, 0.87], [0.5, 0.97],
    ]
    const L = [[0, 1], [0, 2], [0, 5], [1, 3], [2, 4], [1, 6], [2, 7], [6, 5], [7, 5], [3, 6], [4, 7], [5, 8], [6, 9], [7, 10], [8, 9], [8, 10], [3, 11], [4, 12], [11, 9], [12, 10], [9, 15], [10, 15], [13, 15], [14, 15], [13, 16], [14, 16], [11, 13], [12, 14], [11, 17], [12, 18], [13, 17], [14, 18], [17, 19], [18, 19], [16, 19]]
    const open = (s: number) => (s < 0.7 ? 1 : s < 0.95 ? 1 - (s - 0.7) * 4 : s < 3.6 ? 0.04 : s < 3.85 ? (s - 3.6) * 4 : 0.94)
    return {
      svg: (
        <>
          <g stroke={C.ice} strokeWidth={1.8} opacity={0.42}>
            {L.map(([a, b]) => {
              const p = at(...M[a])
              const q = at(...M[b])
              return <line key={`${a}-${b}`} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} />
            })}
          </g>
          {M.map((m, i) => {
            const p = at(...m)
            return <circle key={i} cx={p[0]} cy={p[1]} r={3.4} fill={C.ice} opacity={0.85} />
          })}
          {[0.19, 0.81].map((k) => {
            const x = e.x + e.w * k
            const rx = e.w * 0.19
            return closed ? (
              <Glow key={k} d={arc(x, e.cy - 2, rx, 15, 172, 8)} tone={tone} w={7} />
            ) : (
              <g key={k}>
                <ellipse cx={x} cy={e.cy} rx={rx} ry={17} fill="none" stroke={C.mint} strokeWidth={5} />
                <circle cx={x} cy={e.cy} r={7} fill={C.mint} />
              </g>
            )
          })}
          {closed && <Glow d={arc(f.cx, f.cy, f.w * 0.72, f.h * 0.62, -90, -89 + 358 * clamp(secs / 2.9))} tone={tone} w={9} />}
        </>
      ),
      ui: (
        <>
          <Dock at="l" w={158}>
            <DockTitle>{g.tr("Eye openness", "Độ mở mắt")}</DockTitle>
            <svg viewBox="0 0 140 54" aria-hidden="true">
              <line x1="0" x2="140" y1="44" y2="44" stroke="#fff" strokeOpacity=".2" />
              <path d={line(Array.from({ length: 61 }, (_, i) => [i * 2.33, 46 - open(i / 12) * 38] as Pt))} fill="none" stroke="#fff" strokeOpacity=".28" strokeWidth="2" />
              <path d={line(Array.from({ length: Math.max(2, Math.round(clamp(g.t, 0, 5) * 12)) }, (_, i) => [i * 2.33, 46 - open(i / 12) * 38] as Pt))} fill="none" stroke={C[tone]} strokeWidth="3.4" strokeLinejoin="round" strokeLinecap="round" />
              <circle cx={clamp(g.t, 0, 5) * 28} cy={46 - open(g.t) * 38} r="4.5" fill={C[tone]} />
            </svg>
            <span className="text-[11px] leading-snug text-white/80">{g.tr("Processed in the car only", "Chỉ xử lý ngay trên xe")}</span>
          </Dock>
          <Chip
            g={g}
            main
            x={f.x2 + 120}
            y={f.y + f.h * 0.34}
            side="r"
            icon={closed ? Moon : Eye}
            tone={tone}
            title={closed ? g.tr(`Eyes shut ${secs.toFixed(1)} s`, `Mắt nhắm ${secs.toFixed(1).replace(".", ",")} giây`) : g.tr("Awake", "Đang tỉnh")}
            sub={closed ? (/nodding/.test(f.label) ? g.tr("Head is dropping", "Đầu đang gục xuống") : g.tr("Longer than a blink", "Lâu hơn một cái chớp")) : g.tr("Eyes on the road", "Mắt nhìn đường")}
          />
        </>
      ),
    }
  },

  /* Occupied seats light up on a car plan; belt check drawn on the child. */
  "child-pet-cabin-check": (g) => {
    const b = g.r("baby")
    const d = g.r("dog")
    const breath = Math.sin(g.t * 2.6)
    return {
      svg: (
        <>
          {b && (
            <>
              {[0, 1, 2].map((k) => (
                <ellipse key={k} cx={b.cx} cy={b.y + b.h * 0.6} rx={b.w * (0.62 + k * 0.2 + breath * 0.03)} ry={b.h * (0.54 + k * 0.14 + breath * 0.02)} fill="none" stroke={C.mint} strokeWidth={5 - k * 1.3} opacity={0.95 - k * 0.3} />
              ))}
              <Glow d={line([[b.x + b.w * 0.3, b.y + b.h * 0.44], [b.cx, b.y + b.h * 0.7], [b.x + b.w * 0.7, b.y + b.h * 0.44]])} tone="cyan" w={5} />
              <Glow d={line([[b.x + b.w * 0.24, b.y + b.h * 0.76], [b.cx, b.y + b.h * 0.7], [b.x + b.w * 0.76, b.y + b.h * 0.76]])} tone="cyan" w={5} />
              <Dot x={b.cx} y={b.y + b.h * 0.7} tone="cyan" s={7} />
            </>
          )}
          {d && (
            <>
              <Glow d={arc(d.cx, d.cy + 10, d.w * 0.56, d.h * 0.62, 150, 390)} tone="amber" w={5} />
              <Ripple g={g} x={d.cx} y={d.y2 - 6} rx={d.w * 0.6} ry={30} tone="amber" n={2} />
            </>
          )}
        </>
      ),
      ui: (
        <>
          <Dock at="bl" w={122}>
            <svg viewBox="0 0 100 128" aria-hidden="true">
              <rect x="10" y="2" width="80" height="124" rx="26" fill="rgba(255,255,255,.08)" stroke="#fff" strokeOpacity=".55" strokeWidth="2" />
              <path d="M22 34q28-15 56 0" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="2" />
              {[[22, 42, 0], [56, 42, 0], [20, 80, 1], [41, 80, 0], [62, 80, 2]].map(([x, y, who]) => (
                <rect key={`${x}-${y}`} x={x} y={y} width={y === 42 ? 23 : 18} height="26" rx="7" fill={who === 1 ? C.mint : who === 2 ? C.amber : "rgba(255,255,255,.14)"} opacity={who ? 0.75 + breath * 0.2 : 1} />
              ))}
            </svg>
            <DockTitle>{g.tr("2 on board in the back", "Hàng sau còn 2 bé")}</DockTitle>
          </Dock>
          {b && <Chip g={g} main x={b.x - 90} y={b.y + 30} side="l" icon={Baby} tone="mint" title={g.tr("Baby, belt on", "Em bé, đã cài dây")} sub={g.tr("Calm, sitting well", "Nằm yên, ngồi đúng ghế")} />}
          {d && <Chip g={g} x={d.cx} y={d.y - 60} side="c" icon={PawPrint} tone="amber" title={g.tr("Dog on the seat", "Bé cún trên ghế")} />}
        </>
      ),
    }
  },

  /* A quiet bubble: sound waves flatten as they reach the sleeper. */
  "cabin-comfort-auto-tune": (g) => {
    const z = g.r("rear-row")
    const s = g.r("sleeper")
    if (!z || !s) return {}
    const on = clamp((g.t - 1.2) / 1.4)
    const wave = (y: number, k: number) =>
      curve(
        Array.from({ length: 34 }, (_, i) => {
          const x = 620 + i * 27
          const calm = 1 - on * clamp((x - z.x + 120) / 170)
          return [x, y + Math.sin(i * 0.95 - g.t * 7 + k) * 24 * calm * clamp(i / 4)] as Pt
        })
      )
    return {
      svg: (
        <>
          <defs>
            <radialGradient id={`${g.uid}-calm`}>
              <stop offset="0.35" stopColor={C.violet} stopOpacity="0.05" />
              <stop offset="0.93" stopColor={C.violet} stopOpacity="0.34" />
              <stop offset="1" stopColor={C.ice} stopOpacity="0.6" />
            </radialGradient>
          </defs>
          {[430, 480, 530].map((y, k) => (
            <path key={y} d={wave(y, k)} fill="none" stroke={C.cyan} strokeWidth={5} strokeLinecap="round" opacity={0.8 - k * 0.14} />
          ))}
          <ellipse cx={z.cx} cy={z.cy + 10} rx={z.w * 0.6 * mix(0.8, 1, on)} ry={z.h * 0.68 * mix(0.8, 1, on)} fill={`url(#${g.uid}-calm)`} opacity={on} />
          {[0, 1, 2].map((k) => (
            <Glow key={k} d={curve([[1000 + k * 110, 150], [1040 + k * 110, 205 + k * 8], [mix(1090, 1190, on) + k * 120, mix(330, 232, on)], [mix(1100, 1380, on) + k * 70, mix(420, 268, on)]])} tone="ice" w={3} dash={`${mix(26, 8, on)} 16`} o={0.75} />
          ))}
          <Glow d={arc(s.cx - 8, s.cy, s.w * 0.62, s.h * 0.62, 120, 300)} tone="violet" w={4} />
        </>
      ),
      ui: (
        <>
          <Chip g={g} main x={z.cx} y={z.y - 26} side="c" icon={Moon} tone="violet" title={g.tr("Quiet zone on", "Đã bật vùng ngủ yên")} sub={g.tr("Speaker down 6 dB, fan at 1", "Loa giảm 6 dB, quạt mức 1")} />
          <Chip g={g} x={690} y={620} side="c" icon={Volume2} tone="cyan" title={g.tr("Sound stays up front", "Âm thanh giữ ở ghế trước")} />
        </>
      ),
    }
  },

  /* The dark dashboard screen wakes up and answers the hand. */
  "gesture-gaze-cabin-control": (g) => {
    const h = g.r("hand")
    const s = g.r("screen")
    const eye = g.r("gaze")
    if (!h || !s) return {}
    const live = /gesture/.test(h.label)
    const v = Math.round(mix(62, 38, clamp((g.t - 2.1) / 1.5)))
    const at = (a: number, b: number): Pt => [h.x + h.w * a, h.y + h.h * b]
    const bones: Pt[][] = [
      [at(0.44, 0.98), at(0.42, 0.6), at(0.56, 0.36), at(0.72, 0.03)],
      [at(0.42, 0.6), at(0.74, 0.4), at(0.88, 0.14)],
      [at(0.44, 0.98), at(0.8, 0.62)],
      [at(0.44, 0.98), at(0.16, 0.56)],
    ]
    return {
      svg: (
        <>
          {eye && live && <polygon points={poly([[eye.cx + 40, eye.cy + 6], [s.x + 60, s.y + 24], [s.x2 - 40, s.y + 40]])} fill={C.violet} opacity={0.2} />}
          {live ? (
            <>
              {bones.map((b, i) => <Glow key={i} d={line(b)} tone="cyan" w={4} />)}
              {bones.flat().map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={7} fill={C.ice} />)}
              <Ripple g={g} x={at(0.8, 0.08)[0]} y={at(0.8, 0.08)[1]} rx={76} ry={76} tone="cyan" n={2} />
            </>
          ) : (
            <Glow d={arc(h.cx, h.cy, h.w * 0.62, h.h * 0.6, 200, 340)} tone="mint" w={5} />
          )}
        </>
      ),
      ui: (
        <>
          <div
            className={`absolute flex flex-col justify-center gap-[6%] rounded-[8px] px-[1.6%] transition-opacity duration-300 ${live || g.t > 2 ? "opacity-100" : "opacity-0"}`}
            style={{ left: `${(s.x / g.VW) * 100 + 9}%`, top: `${(s.y / g.VH) * 100 + 3}%`, width: `${(s.w / g.VW) * 100 - 10.5}%`, height: `${(s.h / g.VH) * 100 - 8}%`, transform: "rotate(3deg)" }}
          >
            <span className="flex items-center gap-1.5 text-white">
              <Volume2 aria-hidden="true" className="size-4 shrink-0" style={{ color: C.cyan }} />
              <span className="text-[clamp(14px,3cqw,30px)] font-semibold leading-none tabular-nums">{v}%</span>
            </span>
            <span className="block h-1.5 overflow-hidden rounded-full bg-white/20">
              <span className="block h-full rounded-full" style={{ width: `${v}%`, background: C.cyan }} />
            </span>
          </div>
          <Chip g={g} main x={h.x - 24} y={h.y - 30} side="l" icon={Hand} tone={live ? "cyan" : "mint"} title={live ? g.tr("Two fingers: volume", "Hai ngón: âm lượng") : g.tr("Hand on the wheel", "Tay đang giữ vô lăng")} sub={live ? g.tr("Glance confirmed", "Đã xác nhận bằng ánh mắt") : undefined} />
        </>
      ),
    }
  },

  /* A calm perimeter that changes mood with intent, not with every motion. */
  "sentry-smart-guard": (g) => {
    const walker = g.r("passer-by")
    const v = g.r("visitor")
    const k = g.r("door-handle")
    const touch = v && /handle/.test(v.label)
    const tone: Tone = touch ? "coral" : v ? "amber" : "mint"
    const dwell = clamp(g.t - 1.7, 0, 2.4)
    return {
      svg: (
        <>
          {[1, 0.74, 0.5].map((q, i) => (
            <Glow key={q} d={arc(900, 860, 860 * q, 330 * q, 178, 268)} tone={tone} w={i === 0 ? 7 : 4} o={1 - i * 0.24} dash={i === 0 ? undefined : "20 16"} />
          ))}
          <Ripple g={g} x={900} y={860} rx={860} ry={330} tone={tone} n={2} />
          {walker && !v && (
            <>
              <ellipse cx={walker.cx} cy={walker.y2 - 4} rx={58} ry={15} fill={C.mint} fillOpacity={0.25} stroke={C.mint} strokeWidth={4} />
              <Glow d={line([[walker.cx + 60, walker.y2 - 4], [walker.cx + 150, walker.y2 + 4]])} tone="mint" w={4} dash="4 14" />
            </>
          )}
          {k && touch && (
            <>
              <Ripple g={g} x={k.cx} y={k.cy} rx={120} ry={120} tone="coral" />
              <Dot x={k.cx} y={k.cy} tone="coral" s={10} />
            </>
          )}
        </>
      ),
      ui: (
        <>
          {walker && !v && <Chip g={g} main x={walker.cx} y={walker.y - 34} side="c" icon={Footprints} tone="mint" title={g.tr("Just passing by", "Chỉ đi ngang qua")} sub={g.tr("Ignored, nothing saved", "Bỏ qua, không lưu hình")} />}
          {v && <Chip g={g} main x={Math.min(v.x2 + 30, 900)} y={touch ? (k?.y ?? 500) - 120 : 300} side="r" icon={touch ? Hand : TriangleAlert} tone={tone} title={touch ? g.tr("Hand at the door", "Có tay với tới cửa") : g.tr("Leaning on the window", "Đang áp sát cửa kính")} sub={touch ? g.tr("Lights flashing, clip saved", "Nháy đèn, đã lưu clip 10 giây") : g.tr("Timing how long they stay", "Đang đếm thời gian nán lại")} />}
          {v && (
            <Dock at="tr" w={132}>
              <span className="flex items-center gap-2">
                <Ring value={dwell / 2.4} tone={tone}>{dwell.toFixed(0)}s</Ring>
                <DockTitle>{g.tr("Time beside the car", "Thời gian đứng sát xe")}</DockTitle>
              </span>
            </Dock>
          )}
        </>
      ),
    }
  },

  /* Coaching lines: where the driver looks, where the hands sit. */
  "novice-driver-trip-coach": (g) => {
    const h = g.r("head")
    const lh = g.r("left-hand")
    const rh = g.r("right-hand")
    const m = g.r("mirror")
    if (!h || !lh) return {}
    const check = /check/.test(h.label)
    const cx = 1160
    const cy = 665
    const angle = (b: Box) => (Math.atan2((b.cy - cy) / 250, (b.cx - cx) / 178) * 180) / Math.PI
    const grip = (b: Box) => <Glow d={arc(cx, cy, 178, 250, angle(b) - 24, angle(b) + 24)} tone="mint" w={13} />
    const eye: Pt = check ? [h.x + h.w * 0.78, h.y + h.h * 0.55] : [h.x2 - 6, h.y + h.h * 0.52]
    return {
      svg: (
        <>
          <defs>
            <linearGradient id={`${g.uid}-gaze`} x1="0" x2="1">
              <stop offset="0" stopColor={C.cyan} stopOpacity="0.55" />
              <stop offset="1" stopColor={C.cyan} stopOpacity="0" />
            </linearGradient>
          </defs>
          <polygon points={poly(check && m ? [eye, [m.x2 + 40, m.y - 40], [m.x2 + 40, m.y2 + 30]] : [eye, [1540, 90], [1540, 400]])} fill={`url(#${g.uid}-gaze)`} />
          <Dot x={eye[0]} y={eye[1]} tone="cyan" s={7} />
          {check && m && <Glow d={arc(m.cx, m.cy, m.w * 0.68, m.h * 0.8, 0, 359)} tone="cyan" w={6} />}
          <ellipse cx={cx} cy={cy} rx={178} ry={250} fill="none" stroke={C.ice} strokeOpacity={0.45} strokeWidth={4} strokeDasharray="6 14" />
          {grip(lh)}
          {rh ? grip(rh) : <Glow d={arc(cx, cy, 178, 250, -10, 40)} tone="amber" w={8} dash="4 20" />}
        </>
      ),
      ui: (
        <>
          <Chip g={g} main x={check ? (m?.x2 ?? 1100) + 60 : 1120} y={check ? 330 : 190} side="r" icon={Eye} tone="cyan" title={check ? g.tr("Checks mirror and side", "Liếc gương và bên hông") : g.tr("Eyes on the road", "Mắt nhìn đường")} sub={check ? g.tr("Well done, before moving over", "Tốt, nhìn trước khi chuyển làn") : undefined} />
          <Chip g={g} x={cx - 210} y={820} side="l" icon={Hand} tone={rh ? "mint" : "amber"} title={rh ? g.tr("Both hands on", "Đủ hai tay") : g.tr("One hand off", "Đang rời một tay")} />
        </>
      ),
    }
  },

  /* The pillar is lifted off the wall into a phone card. */
  "basement-pillar-memory": (g) => {
    const p = g.r("pillar")
    const c = g.r("pillar-code")
    const e = g.r("exit-sign")
    if (!p || !c) return {}
    const saved = g.phase === 3
    const q = 34
    return {
      svg: (
        <>
          <Glow d={`M${p.x} ${p.y + q}V${p.y}H${p.x + q}M${p.x2 - q} ${p.y}H${p.x2}V${p.y + q}M${p.x2} ${p.y2 - q}V${p.y2}H${p.x2 - q}M${p.x + q} ${p.y2}H${p.x}V${p.y2 - q}`} tone="ice" w={7} />
          {!saved && <Glow d={line([[p.x + 8, mix(p.y, p.y2, (g.t * 0.7) % 1)], [p.x2 - 8, mix(p.y, p.y2, (g.t * 0.7) % 1)]])} tone="cyan" w={5} />}
          <rect x={c.x - 8} y={c.y - 8} width={c.w + 16} height={c.h + 16} rx={14} fill="none" stroke={C.cyan} strokeWidth={5} />
          {[0, 1, 2, 3].map((k) => {
            const u = (k / 4 + g.t * 0.5) % 1
            const x = mix(p.x, 330, u)
            return <circle key={k} cx={x} cy={mix(p.cy, 560, u) - Math.sin(u * Math.PI) * 90} r={8 * (1 - u * 0.4)} fill={C.cyan} opacity={Math.sin(u * Math.PI)} />
          })}
          {e && [0, 1, 2].map((k) => (
            <Glow key={k} d={line([[e.x - 24 - k * 34, e.cy - 18], [e.x - 44 - k * 34, e.cy], [e.x - 24 - k * 34, e.cy + 18]])} tone="mint" w={6} o={0.35 + 0.65 * (Math.floor(g.t * 4) % 3 === k ? 1 : 0)} />
          ))}
        </>
      ),
      ui: (
        <>
          <Dock at="bl" w={150}>
            <Loupe g={g} box={p} className="aspect-[4/3] w-full rounded-[12px] object-cover" zoomPad={0.02} />
            <span className="flex items-baseline justify-between gap-1">
              <span className="text-[19px] font-bold leading-none">B2 · E14</span>
              <Smartphone aria-hidden="true" className="size-3.5 self-center text-white/75" />
            </span>
            <DockTitle tone={saved ? "mint" : "ice"}>{saved ? g.tr("Saved to your phone", "Đã lưu vào điện thoại") : g.tr("Yellow zone, reading", "Khu vàng, đang đọc")}</DockTitle>
          </Dock>
          <Chip g={g} main x={p.x2 + 28} y={p.y2 - 20} side="r" icon={Car} tone="cyan" title={g.tr("Parked at B2, E14", "Xe ở B2, cột E14")} sub={g.tr("Yellow pillar beside you", "Cột vàng ngay cạnh xe")} />
          {e && <Chip g={g} x={e.cx} y={e.y - 48} side="c" icon={LogOut} tone="mint" title={g.tr("Exit to the left", "Lối ra bên trái")} />}
        </>
      ),
    }
  },

  /* The crossing becomes a drawn path, replayed on a small plan. */
  "auto-crash-reconstruction": (g) => {
    const car = g.r("crossing-car")
    const P: [number, number, number][] = [[2, 1504, 355], [2.5, 1416, 387], [3, 1264, 474], [3.5, 1008, 589], [4, 560, 675], [4.5, 280, 690], [5, 110, 567]]
    const done = P.filter((p) => p[0] <= g.t + 0.05).map((p) => [p[1], p[2]] as Pt)
    const all = P.map((p) => [p[1], p[2]] as Pt)
    const u = clamp((g.t - 1.6) / 3.2)
    return {
      svg: (
        <>
          <g opacity={1 - clamp((g.t - 2.9) * 3)}>
            <Ribbon g={g} id="ego" tone="cyan" l={[[560, 730], [690, 520], [770, 300]]} r={[[1060, 730], [930, 520], [840, 300]]} />
          </g>
          <Glow d={curve(all)} tone="amber" w={4} dash="4 18" o={0.7} />
          {done.length > 1 && <Glow d={curve(done)} tone="amber" w={8} />}
          {done.map((p, i) => (
            <ellipse key={i} cx={p[0]} cy={p[1]} rx={22 + i * 4} ry={8 + i * 1.5} fill={C.amber} fillOpacity={0.35} stroke={C.amber} strokeWidth={4} />
          ))}
          {g.t > 3.1 && <Ripple g={g} x={800} y={640} rx={190} ry={56} tone="coral" n={2} />}
        </>
      ),
      ui: (
        <>
          <Dock at="bl" w={150}>
            <svg viewBox="0 0 120 104" aria-hidden="true">
              <path d="M44 0V104M76 0V104M0 34H120M0 66H120" stroke="#fff" strokeOpacity=".35" strokeWidth="1.6" />
              <path d="M60 4V100" stroke={C.cyan} strokeOpacity=".5" strokeWidth="2" strokeDasharray="3 5" />
              <path d="M116 46Q80 44 60 52T8 62" fill="none" stroke={C.amber} strokeWidth="2" strokeDasharray="3 5" />
              <rect x="54" y={mix(96, 62, clamp(g.t / 5))} width="12" height="20" rx="4" fill={C.cyan} />
              <rect x={mix(118, 4, u)} y={mix(40, 55, u)} width="20" height="12" rx="4" fill={C.amber} />
            </svg>
            <DockTitle>{g.tr("Replay from above", "Dựng lại từ trên cao")}</DockTitle>
          </Dock>
          {car && <Chip g={g} main x={clamp(car.cx, 260, 1360)} y={car.y - 44} side="c" icon={Car} tone="amber" title={g.tr("Crosses right to left", "Cắt từ phải sang trái")} sub={g.t > 3.1 ? g.tr("Closest moment, frame locked", "Lúc gần nhất, đã khóa khung hình") : g.tr("Path being recorded", "Đang ghi đường đi")} />}
        </>
      ),
    }
  },

  /* The glovebox is a guarded volume; reaching in opens a log entry. */
  "valet-garage-guard": (g) => {
    const a = g.r("attendant")
    const b = g.r("glovebox")
    if (!b) return {}
    const open = /open/.test(b.label)
    const reach = a && /reaching/.test(a.label)
    const tone: Tone = open ? "coral" : reach ? "amber" : "mint"
    const dx = 46
    const dy = -34
    return {
      svg: (
        <>
          <g fill={C[tone]} fillOpacity={open ? 0.24 : 0.1} stroke={C[tone]} strokeWidth={4} strokeLinejoin="round">
            <polygon points={poly([[b.x, b.y], [b.x + dx, b.y + dy], [b.x2 + dx, b.y + dy], [b.x2, b.y]])} />
            <polygon points={poly([[b.x2, b.y], [b.x2 + dx, b.y + dy], [b.x2 + dx, b.y2 + dy], [b.x2, b.y2]])} />
            <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={6} />
          </g>
          {open && <Ripple g={g} x={b.cx} y={b.cy} rx={b.w * 0.8} ry={b.h * 0.9} tone="coral" />}
        </>
      ),
      ui: (
        <>
          <Chip g={g} main x={b.x - 20} y={b.y - 30} side="l" icon={open ? TriangleAlert : ShieldCheck} tone={tone} title={open ? g.tr("Glovebox opened", "Hộc đồ bị mở") : reach ? g.tr("Hand near the glovebox", "Tay gần hộc đồ") : g.tr("Glovebox closed", "Hộc đồ đang đóng")} sub={open ? g.tr("Owner told, clip saved", "Đã báo chủ xe, lưu clip") : g.tr("Watched while you are away", "Canh giúp khi bạn vắng mặt")} />
          <Dock at="tr" w={164}>
            <DockTitle>{g.tr("While staff has the key", "Khi nhân viên giữ chìa")}</DockTitle>
            {[
              [1, g.tr("Passenger door opened", "Mở cửa bên phụ")],
              [2.2, g.tr("Glovebox opened", "Mở hộc đồ")],
              [3.5, g.tr("Glovebox closed", "Đóng hộc đồ")],
            ].map(([at, text]) => (
              <span key={text} className={`flex items-center gap-1.5 text-[11px] leading-tight transition-opacity duration-300 ${g.t >= Number(at) ? "opacity-100" : "opacity-35"}`}>
                <span className="size-1.5 shrink-0 rounded-full" style={{ background: at === 2.2 ? C.coral : C.mint }} />
                {text}
              </span>
            ))}
          </Dock>
        </>
      ),
    }
  },

  /* Magnifier travels with the scuff; the rim gets its own inspection ring. */
  "rental-exterior-360-diff": (g) => {
    const s = g.r("scuff")
    const w = g.r("wheel")
    const wide = s && s.x2 > 1240
    return {
      svg: (
        <>
          {w && (
            <g fill="none">
              <ellipse cx={w.x + w.w * 0.44} cy={w.y + w.h * 0.54} rx={w.w * 0.36} ry={w.h * 0.36} stroke={C.mint} strokeWidth={5} strokeDasharray="3 15" strokeLinecap="round" />
              <Glow d={arc(w.x + w.w * 0.44, w.y + w.h * 0.54, w.w * 0.42, w.h * 0.42, g.t * 90, g.t * 90 + 80)} tone="mint" w={6} />
            </g>
          )}
          {s && (
            <>
              <Glow d={curve(Array.from({ length: 9 }, (_, i) => [s.x + (s.w * i) / 8, s.cy + Math.sin(i * 2.4) * s.h * 0.3] as Pt))} tone="coral" w={4} />
              <Glow d={line([[s.x, s.y2 + 16], [s.x2, s.y2 + 16]])} tone="ice" w={3} />
              <Glow d={line([[s.x, s.y2 + 6], [s.x, s.y2 + 26]])} tone="ice" w={3} />
              <Glow d={line([[s.x2, s.y2 + 6], [s.x2, s.y2 + 26]])} tone="ice" w={3} />
              {!wide && <Glow d={curve([[s.x2 + 6, s.y], [s.x2 + 120, s.y - 60], [1250, 400]])} tone="coral" w={3} />}
            </>
          )}
        </>
      ),
      ui: (
        <>
          {s && (
            <div className={`absolute aspect-square w-[19%] min-w-[74px] overflow-hidden rounded-full ring-[3px] ring-[#FF8073] shadow-[0_10px_34px_rgba(0,0,0,.45)] ${wide ? "left-[40%]" : "right-[4%]"} top-[22%]`}>
              <Loupe g={g} box={s} className="size-full" zoomPad={0.04} />
            </div>
          )}
          {s ? (
            <Chip g={g} main x={s.x - 14} y={s.y - 74} side={s.x > 700 ? "l" : "r"} icon={ScanLine} tone="coral" title={g.tr("New scuff, about 11 cm", "Vết quẹt mới, khoảng 11 cm")} sub={g.tr("Not there at pickup", "Lúc giao xe chưa có")} />
          ) : (
            <Chip g={g} main x={1240} y={520} side="l" icon={ShieldCheck} tone="mint" title={g.tr("Rim and tyre fine", "Mâm và lốp còn tốt")} />
          )}
        </>
      ),
    }
  },

  /* Forgotten things stand up in light so nobody can miss them. */
  "rideshare-lost-item-scan": (g) => {
    const items = [
      { b: g.r("wallet"), icon: Wallet, title: g.tr("Wallet", "Ví da") },
      { b: g.r("phone"), icon: Smartphone, title: g.tr("Phone", "Điện thoại") },
    ]
    const door = g.r("door")
    const shut = door && /closed/.test(door.label)
    const tone: Tone = shut ? "amber" : "cyan"
    const lift = 190 * clamp(g.t / 0.9)
    return {
      svg: (
        <>
          <defs>
            <linearGradient id={`${g.uid}-beam`} x1="0" x2="0" y1="1" y2="0">
              <stop offset="0" stopColor={C[tone]} stopOpacity="0.6" />
              <stop offset="1" stopColor={C[tone]} stopOpacity="0" />
            </linearGradient>
          </defs>
          {items.map(({ b }, i) =>
            b ? (
              <g key={i}>
                <polygon points={poly([[b.x + 6, b.cy], [b.x2 - 6, b.cy], [b.x2 + 14, b.cy - lift], [b.x - 14, b.cy - lift]])} fill={`url(#${g.uid}-beam)`} />
                <Ripple g={g} x={b.cx} y={b.cy + 6} rx={b.w * 0.95} ry={b.h * 0.8} tone={tone} n={shut ? 3 : 2} />
                <Glow d={arc(b.cx, b.cy + 4, b.w * 0.6, b.h * 0.56, 0, 359)} tone={tone} w={5} />
              </g>
            ) : null
          )}
          {door && !shut && <Glow d={arc(door.x + 20, 640, 470, 74, 0, 78)} tone="ice" w={4} dash="14 14" />}
        </>
      ),
      ui: (
        <>
          {items.map(({ b, icon, title }, i) => b && <Chip key={i} g={g} main x={i ? b.x : b.x2} y={b.cy - lift - 26} side={i ? "r" : "l"} icon={icon} tone={tone} title={title} />)}
          {shut && <Chip g={g} main x={1330} y={330} side="c" icon={DoorOpen} tone="amber" title={g.tr("Rider still nearby", "Khách còn ở gần")} sub={g.tr("Call them back now", "Gọi lại ngay kẻo xa")} />}
        </>
      ),
    }
  },

  /* A free bay is painted onto the asphalt before you reach it. */
  "crowd-curb-parking-map": (g) => {
    const bay = g.r("free-bay")
    const sign = g.r("parking-sign")
    const cars = [g.r("car-near"), g.r("car-far")]
    const Q: Pt[] = bay
      ? [[bay.x, bay.y], [bay.x + bay.w * 0.36, bay.y], [Math.min(1600, bay.x + bay.w * 1.12), bay.y + bay.h * 0.62], [Math.min(1600, bay.x + bay.w * 1.12), bay.y2], [bay.x + bay.w * 0.68, bay.y2]]
      : []
    return {
      svg: (
        <>
          {cars.map((c, i) => c && <ellipse key={i} cx={c.cx} cy={c.y2 - c.h * 0.06} rx={c.w * 0.56} ry={c.h * 0.13} fill="#fff" fillOpacity={0.12} stroke="#fff" strokeOpacity={0.6} strokeWidth={4} strokeDasharray="10 12" />)}
          {bay && (
            <g>
              <polygon points={poly(Q)} fill={C.mint} fillOpacity={0.3 + 0.08 * Math.sin(g.t * 5)} />
              <Glow d={`${line(Q)}Z`} tone="mint" w={7} />
              <g transform={`translate(${bay.x + bay.w * 0.56} ${bay.y + bay.h * 0.58}) skewX(24) scale(1 .62)`}>
                <text textAnchor="middle" dominantBaseline="central" fontSize={bay.h * 0.62} fontWeight={800} fill={C.ice}>P</text>
              </g>
            </g>
          )}
          {sign && <circle cx={sign.cx} cy={sign.cy} r={Math.max(26, sign.h * 0.72)} fill="none" stroke={C.cyan} strokeWidth={5} strokeDasharray="14 8" />}
        </>
      ),
      ui: (
        <>
          <Dock at="bl" w={132}>
            <svg viewBox="0 0 112 74" aria-hidden="true">
              <rect x="0" y="16" width="112" height="28" rx="6" fill="rgba(255,255,255,.1)" />
              <path d="M4 30H108" stroke="#fff" strokeOpacity=".5" strokeWidth="2" strokeDasharray="6 6" />
              {[8, 42].map((x) => <rect key={x} x={x} y="52" width="28" height="15" rx="4" fill="rgba(255,255,255,.35)" />)}
              <rect x="76" y="52" width="30" height="15" rx="4" fill={bay ? C.mint : "none"} stroke={C.mint} strokeWidth="2" strokeDasharray={bay ? undefined : "4 4"} />
              <circle cx={mix(8, 88, clamp(g.t / 5))} cy="30" r="6" fill={C.cyan} stroke="#fff" strokeWidth="2" />
            </svg>
            <DockTitle tone={bay ? "mint" : "ice"}>{bay ? g.tr("1 free bay shared", "Đã chia sẻ 1 chỗ trống") : g.tr("Two taken so far", "Hai chỗ đã có xe")}</DockTitle>
          </Dock>
          {bay ? (
            <Chip g={g} main x={bay.x + bay.w * 0.4} y={bay.y - 40} side="c" icon={CircleParking} tone="mint" title={g.tr("Free, fits your car", "Còn trống, vừa xe bạn")} sub={g.tr("About 5.8 m, parking allowed", "Khoảng 5,8 m, được phép đỗ")} />
          ) : (
            sign && <Chip g={g} main x={sign.x2 + 34} y={sign.cy} side="r" icon={CircleParking} tone="cyan" title={g.tr("Parking allowed here", "Đoạn này được đỗ")} />
          )}
        </>
      ),
    }
  },

  /* An editor rides along: framing, a beauty curve and a filling film strip. */
  "roadtrip-vlog-highlight": (g) => {
    const sea = g.r("sea-view")
    const bend = g.r("bend")
    const score = (s: number) => clamp(0.2 + 0.72 * clamp((s - 0.9) / 2.2) + 0.05 * Math.sin(s * 5))
    const hot = score(g.t) > 0.7
    const N = Math.max(2, Math.round(clamp(g.t, 0.1, 5) * 10))
    return {
      svg: (
        <>
          {sea && (
            <>
              <Glow d={`M${sea.x} ${sea.y + 80}V${sea.y + 40}q0-22 22-22H${sea.x + 90}M${sea.x2 - 90} ${sea.y + 18}H${sea.x2 - 24}q22 0 22 22V${sea.y + 80}M${sea.x2 - 2} ${sea.y2 - 70}V${sea.y2 - 24}q0 22-22 22H${sea.x2 - 90}M${sea.x + 90} ${sea.y2 - 2}H${sea.x + 22}q-22 0-22-22V${sea.y2 - 70}`} tone="ice" w={6} />
              <path d={`M${sea.x} ${sea.y + sea.h * 0.34}H${sea.x2}M${sea.x} ${sea.y + sea.h * 0.67}H${sea.x2}M${sea.x + sea.w * 0.34} ${sea.y + 18}V${sea.y2}M${sea.x + sea.w * 0.67} ${sea.y + 18}V${sea.y2}`} stroke="#fff" strokeOpacity={0.4} strokeWidth={2} />
            </>
          )}
          {bend && <Glow d={curve([[bend.x2, bend.y2], [bend.x + bend.w * 0.15, bend.y + bend.h * 0.75], [bend.x + bend.w * 0.5, bend.y + bend.h * 0.45], [bend.x + bend.w * 0.62, bend.y]])} tone="amber" w={6} />}
        </>
      ),
      ui: (
        <>
          <Dock at="bl" w={214}>
            <DockTitle>{g.tr("Today's 60 second film", "Phim 60 giây hôm nay")}</DockTitle>
            <svg viewBox="0 0 200 34" aria-hidden="true">
              <path d={`${line(Array.from({ length: N }, (_, i) => [i * 4, 32 - score(i / 10) * 28] as Pt))}L${(N - 1) * 4} 34L0 34Z`} fill={C.amber} opacity={0.3} />
              <path d={line(Array.from({ length: N }, (_, i) => [i * 4, 32 - score(i / 10) * 28] as Pt))} fill="none" stroke={C.amber} strokeWidth="2.6" strokeLinejoin="round" />
            </svg>
            <span className="grid grid-cols-3 gap-1.5">
              {[1.9, 3, 4.2].map((s) => <Snapshot key={s} g={g} on={g.t >= s} />)}
            </span>
          </Dock>
          {sea && <Chip g={g} main x={sea.cx} y={sea.y2 + 40} side="c" icon={hot ? Camera : Sun} tone="amber" title={hot ? g.tr("Keeping this moment", "Giữ khoảnh khắc này") : g.tr("The sea is coming up", "Sắp thấy biển")} sub={hot ? g.tr("Golden light, open view", "Nắng vàng, tầm nhìn mở") : undefined} />}
        </>
      ),
    }
  },

  /* Following distance as steps on the road; the cut-in is not your fault. */
  "ubi-driving-behavior-score": (g) => {
    const lead = g.r("lead-suv")
    const blue = g.r("cut-in-car")
    const front = blue && blue.x > 120 ? blue : lead
    const cutting = blue && /cutting/.test(blue.label)
    const sliding = cutting && g.t < 1.9
    const y0 = 730
    const y1 = front ? front.y2 + 8 : 400
    const gap = clamp((y0 - y1) / 330)
    const tone: Tone = gap > 0.7 ? "mint" : gap > 0.35 ? "amber" : "coral"
    const n = 6
    return {
      svg: (
        <>
          {front &&
            Array.from({ length: n }, (_, i) => {
              const u = i / (n - 1)
              const y = mix(y0, y1, 1 - Math.pow(1 - u, 1.35))
              const half = mix(330, 60, clamp((y0 - y) / 430))
              return y0 - y1 > 24 && <Glow key={i} d={line([[830 - half, y], [830 + half, y]])} tone={tone} w={mix(12, 4, u)} o={0.35 + 0.65 * (Math.floor(g.t * 7) % n === i ? 1 : 0.4)} />
            })}
          {sliding && blue && <Glow d={curve([[Math.max(40, blue.x + 60), blue.y2 + 26], [blue.cx + 60, blue.y2 + 20], [840, 560], [850, 440]])} tone="amber" w={8} />}
          {sliding && blue && <Glow d={line([[822, 472], [850, 436], [882, 470]])} tone="amber" w={8} />}
        </>
      ),
      ui: (
        <>
          <Dock at="bl" w={150}>
            <span className="flex items-center gap-2">
              <Ring value={0.93} tone="mint" size={52}>93</Ring>
              <DockTitle>{g.tr("Safe driving score this month", "Điểm lái an toàn tháng này")}</DockTitle>
            </span>
            {blue && <span className="text-[11px] leading-snug text-white/85">{g.tr("This cut-in: 0 points lost", "Lần tạt đầu này: trừ 0 điểm")}</span>}
          </Dock>
          {blue ? (
            <Chip g={g} main x={Math.min(blue.x2 + 30, 1180)} y={blue.y + 70} side="r" icon={cutting ? TriangleAlert : ShieldCheck} tone={cutting ? "amber" : "mint"} title={cutting ? g.tr("Cut in from the left", "Bị tạt đầu từ bên trái") : tone === "coral" ? g.tr("Making room again", "Đang giãn khoảng cách") : g.tr("You made room again", "Bạn đã giãn khoảng cách")} sub={cutting ? g.tr("Not counted against you", "Không tính lỗi cho bạn") : g.tr("Good reaction, score kept", "Xử lý tốt, giữ nguyên điểm")} />
          ) : (
            lead && <Chip g={g} main x={lead.x2 + 40} y={lead.y2} side="r" icon={ShieldCheck} tone="mint" title={g.tr("Good distance", "Khoảng cách tốt")} />
          )}
        </>
      ),
    }
  },

  /* A quiet shield between two people, and proof leaving the car unseen. */
  "rideshare-driver-sos": (g) => {
    const p = g.r("passenger")
    const d = g.r("driver")
    if (!d) return {}
    const x = d.x - 24
    return {
      svg: (
        <>
          <defs>
            <linearGradient id={`${g.uid}-veil`} x1="1" x2="0">
              <stop offset="0" stopColor={C.cyan} stopOpacity="0.55" />
              <stop offset="1" stopColor={C.cyan} stopOpacity="0" />
            </linearGradient>
          </defs>
          <Glow d={arc(d.cx, d.cy, d.w * 0.78, d.h * 0.72, 100, 440)} tone="cyan" w={4} o={0.75} />
          {p && (
            <>
              <path d={`M${x} 170Q${x - 34} 400 ${x} 650H${x - 150}Q${x - 184} 400 ${x - 150} 170Z`} fill={`url(#${g.uid}-veil)`} opacity={0.75 + 0.2 * Math.sin(g.t * 6)} />
              <Glow d={curve([[x, 170], [x - 30, 400], [x, 650]])} tone="cyan" w={6} />
              {[0, 1, 2].map((k) => (
                <Glow key={k} d={arc(p.x + 40, p.y2 - 50, 60 + k * 40, 44 + k * 30, 110, 250)} tone="amber" w={5} o={0.35 + 0.65 * (Math.floor(g.t * 5) % 3 === k ? 1 : 0.2)} />
              ))}
            </>
          )}
        </>
      ),
      ui: (
        <>
          {p && <Chip g={g} main x={p.x - 70} y={p.y + 10} side="l" icon={TriangleAlert} tone="amber" title={g.tr("Rear rider leaning in", "Khách sau chồm lên")} sub={g.tr("Arms past the front seats", "Tay vượt qua hàng ghế trước")} />}
          <Dock at="bl" w={176}>
            <span className="flex items-center gap-1.5">
              <CloudUpload aria-hidden="true" className="size-4 shrink-0" style={{ color: p ? C.mint : C.ice }} />
              <DockTitle tone={p ? "mint" : "ice"}>{p ? g.tr("Sending silently", "Đang gửi trong im lặng") : g.tr("All calm", "Mọi thứ bình thường")}</DockTitle>
            </span>
            <span className="flex gap-1">
              {Array.from({ length: 12 }, (_, i) => (
                <span key={i} className="h-1.5 flex-1 rounded-full" style={{ background: p && i / 12 < clamp((g.t - 1.4) / 3.2) ? C.mint : "rgba(255,255,255,.18)" }} />
              ))}
            </span>
            <span className="text-[11px] leading-snug text-white/80">{g.tr("No sound, no light in the cabin", "Trong xe không kêu, không sáng")}</span>
          </Dock>
        </>
      ),
    }
  },

  /* What the wearer sees: meaning in place of foreign signs. */
  "glasses-sign-translation": (g) => {
    const s = g.r("no-entry")
    const m = g.r("menu-board")
    const big = m && m.h > 230
    return {
      svg: (
        <>
          {s && (
            <>
              <Glow d={arc(s.cx, s.cy, s.w * 0.6, s.h * 0.6, 0, 359)} tone="ice" w={5} />
              <Glow d={arc(s.cx, s.cy, s.w * 0.72, s.h * 0.72, g.t * 110, g.t * 110 + 70)} tone="cyan" w={6} />
            </>
          )}
          {m && (
            <>
              <Glow d={`M${m.x} ${m.y + 24}V${m.y}H${m.x + 24}M${m.x2 - 24} ${m.y2}H${m.x2}V${m.y2 - 24}`} tone="cyan" w={5} />
              {big && <Glow d={curve([[m.x - 6, m.cy], [m.x - 90, m.cy - 20], [560, 430]])} tone="cyan" w={3} />}
            </>
          )}
        </>
      ),
      ui: (
        <>
          {s && <Chip g={g} main x={s.x - 24} y={Math.max(s.cy, 130)} side="l" icon={Ban} tone="coral" title={g.tr("No entry for vehicles", "Cấm xe đi vào")} sub={g.tr("Walking is fine", "Đi bộ vẫn qua được")} />}
          {big && (
            <div className={`absolute left-[7%] top-[42%] hidden w-[27%] max-w-[250px] items-center gap-3 rounded-[20px] p-2.5 @lg:flex ${GLASS}`}>
              <Loupe g={g} box={m} className="aspect-square w-[46%] shrink-0 rounded-[13px]" zoomPad={-0.02} />
              <span className="flex min-w-0 flex-col gap-1">
                <span className="text-[13px] font-semibold leading-tight">{g.tr("Today's menu", "Thực đơn hôm nay")}</span>
                <span className="text-[11px] leading-snug text-white/80">{g.tr("Handwritten, 5 dishes. Look closer to read it.", "Viết tay, 5 món. Nhìn gần thêm để đọc.")}</span>
              </span>
            </div>
          )}
        </>
      ),
    }
  },

  /* Paper is flattened, then the notebook gets added up in front of you. */
  "paper-ledger-ocr": (g) => {
    const r = g.r("receipt")
    const total = g.r("total")
    const sm = g.r("smudge")
    const flat = r && /flat/.test(r.label)
    const rows = 9
    const done = Math.floor(clamp((g.t - 2.9) / 1) * rows)
    return {
      svg: (
        <>
          {r && !flat && [0, 0.25, 0.5, 0.75, 1].map((k) => (
            <Glow key={k} d={curve([[r.x, mix(r.y, r.y2, k)], [r.cx, mix(r.y, r.y2, k) + 26 * (1 - clamp(g.t / 2.4))], [r.x2, mix(r.y, r.y2, k)]])} tone="cyan" w={3} o={0.8} />
          ))}
          {r && flat && (
            <>
              <Glow d={line([[r.x + 14, r.y + 14], [r.x2 - 52, r.y + 4], [r.x2 - 4, r.y2 - 22], [r.x + 46, r.y2 - 4], [r.x + 14, r.y + 14]])} tone="mint" w={5} />
              <Glow d={line([[r.x + 24, mix(r.y, r.y2, (g.t * 0.6) % 1)], [r.x2 - 22, mix(r.y, r.y2, (g.t * 0.6) % 1) - 8]])} tone="cyan" w={4} />
            </>
          )}
          {g.t > 2.9 &&
            Array.from({ length: rows }, (_, i) => (
              <g key={i} opacity={i < done ? 1 : 0.15}>
                <Glow d={line([[704 + i * 8, 500 + i * 35.5], [792 + i * 8, 492 + i * 35.5]])} tone="mint" w={3} />
              </g>
            ))}
          {total && done >= rows && <Glow d={arc(total.cx, total.cy, total.w * 0.62, total.h * 0.72, 0, 359)} tone="amber" w={6} />}
          {sm && flat && <Glow d={arc(sm.cx + 6, sm.cy, sm.w * 0.62, sm.h * 0.68, 0, 359)} tone="amber" w={6} />}
        </>
      ),
      ui: (
        <>
          {sm && flat && (
            <div className="absolute left-[7%] flex items-center gap-2" style={{ top: `${(g.top + 0.025) * 100}%` }}>
              <span className="block size-[74px] overflow-hidden rounded-full ring-[3px] ring-[#FFCB66] shadow-[0_8px_26px_rgba(0,0,0,.4)]">
                <Loupe g={g} box={sm} className="size-full" zoomPad={0} />
              </span>
              <span className={`rounded-[12px] px-2.5 py-1.5 text-[12px] font-semibold ${GLASS}`}>{g.tr("83 or 33?", "83 hay 33?")}</span>
            </div>
          )}
          {!flat && r && <Chip g={g} main x={r.cx} y={r.y - 60} side="c" icon={ScanLine} tone="cyan" title={g.tr("Flattening the paper", "Đang vuốt phẳng giấy")} />}
          {done >= rows && (
            <div
              className={`absolute left-1/2 flex w-max -translate-x-1/2 items-center gap-3 rounded-[16px] px-3 py-2 ${GLASS}`}
              style={{ top: `${Math.min(mix(g.top, g.bottom, 0.66), g.bottom - (g.ph > 0 ? 118 / g.ph : 0)) * 100}%` }}
            >
              <span className="flex flex-col text-[11px] leading-tight text-white/80">{g.tr("9 rows add up to", "Cộng 9 dòng")}<b className="text-[16px] text-white tabular-nums">{g.tr("13,235", "13.235")}</b></span>
              <span aria-hidden="true" className="text-[18px] font-semibold" style={{ color: C.amber }}>≠</span>
              <span className="flex flex-col text-[11px] leading-tight text-white/80">{g.tr("Written total", "Tổng ghi trên sổ")}<b className="text-[16px] tabular-nums" style={{ color: C.amber }}>{g.tr("3,104", "3.104")}</b></span>
            </div>
          )}
        </>
      ),
    }
  },

  /* A director: light first, then the walk, then the shutter. */
  "ai-photo-director": (g) => {
    const p = g.r("person")
    const f = g.r("face")
    const ready = Boolean(f) && g.t > 2.9
    const back = g.t < 0.75
    const y = g.seen(0.74)
    const u = clamp((g.t - 0.7) / 2.2)
    const [a, z] = [g.seen(0.13), g.seen(0.86)]
    return {
      svg: (
        <>
          <path d={`M300 0V1600M600 0V1600M0 ${g.seen(1 / 3)}H900M0 ${g.seen(2 / 3)}H900`} stroke="#fff" strokeOpacity={ready ? 0.6 : 0.28} strokeWidth={3} />
          {f && back && <g stroke={C.amber} strokeWidth={7} strokeLinecap="round">{Array.from({ length: 14 }, (_, i) => {
            const a = (i / 14) * Math.PI * 2 + g.t * 0.4
            return <line key={i} x1={f.cx + Math.cos(a) * f.w * 0.72} y1={f.cy + Math.sin(a) * f.h * 0.66} x2={f.cx + Math.cos(a) * f.w * 0.95} y2={f.cy + Math.sin(a) * f.h * 0.88} />
          })}</g>}
          {!back && !ready && (
            <>
              <Glow d={arc(450, y - 40, 330, 96, 160, 20)} tone="cyan" w={7} dash="6 20" />
              <Dot x={450 + Math.cos(mix(2.8, 0.35, u)) * 330} y={y - 40 + Math.sin(mix(2.8, 0.35, u)) * 96} tone="cyan" s={20} />
            </>
          )}
          {ready && f && (
            <>
              <Glow d={arc(f.cx - 8, f.cy, f.w * 0.64, f.h * 0.62, -60, 60)} tone="amber" w={9} />
              <Glow d={line([[860, f.y - 60], [f.x2 + 40, f.cy - 20]])} tone="amber" w={5} dash="4 18" />
            </>
          )}
          {ready && p && <Glow d={`M60 ${a + 60}V${a + 20}q0-20 20-20H150M750 ${a}H820q20 0 20 20V${a + 60}M840 ${z - 60}V${z - 20}q0 20-20 20H750M150 ${z}H80q-20 0-20-20V${z - 60}`} tone="mint" w={8} />}
        </>
      ),
      ui: (
        <Chip
          g={g}
          main
          x={450}
          y={ready ? y : y + 90}
          side="c"
          icon={back ? Sun : ready ? Camera : Footprints}
          tone={back ? "amber" : ready ? "mint" : "cyan"}
          title={back ? g.tr("Light is behind them", "Đang bị ngược sáng") : ready ? g.tr("Beautiful, tap now", "Đẹp rồi, bấm chụp") : g.tr("Walk round to the side", "Đi vòng sang bên")}
        />
      ),
    }
  },
}



export function ScenarioArOverlay({
  slug,
  media,
  detections,
  phase,
  fit = "contain",
  anchorTop = false,
}: {
  slug: string
  media: Media
  detections: Detection[]
  phase: 1 | 2 | 3
  fit?: Fit
  /** The media uses `object-top`, so cropping only removes the bottom. */
  anchorTop?: boolean
}) {
  const lang = useLang()
  const uid = useId().replace(/:/g, "")
  const rootRef = useRef<HTMLDivElement | null>(null)
  const [size, setSize] = useState<{ view: Size; media: Size } | null>(null)

  useEffect(() => {
    const root = rootRef.current
    const el = media.current
    if (!root || !el) return
    const measure = () => {
      const m = "videoWidth" in el ? { width: el.videoWidth, height: el.videoHeight } : { width: el.naturalWidth, height: el.naturalHeight }
      setSize({ view: { width: root.clientWidth, height: root.clientHeight }, media: m })
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(root)
    const events = ["loadedmetadata", "load"] as const
    events.forEach((n) => el.addEventListener(n, measure))
    return () => {
      ro.disconnect()
      events.forEach((n) => el.removeEventListener(n, measure))
    }
  }, [media])

  // The clip's own clock drives every animation, so pausing freezes the scene.
  const [seconds, setSeconds] = useState(0)
  useEffect(() => {
    const el = media.current
    if (!el || !("currentTime" in el)) return
    let raf = 0
    const sync = () => {
      setSeconds(el.currentTime)
      cancelAnimationFrame(raf)
      if (!el.paused) raf = requestAnimationFrame(sync)
    }
    sync()
    const events = ["play", "seeked", "loadeddata"] as const
    events.forEach((n) => el.addEventListener(n, sync))
    return () => {
      cancelAnimationFrame(raf)
      events.forEach((n) => el.removeEventListener(n, sync))
    }
  }, [media])

  const fitted: Rect | null = size ? fitRect(size.media, size.view, fit) : null
  const frame = fitted && anchorTop ? { ...fitted, y: 0 } : fitted
  const portrait = size ? size.media.height > size.media.width : false
  const VW = portrait ? 900 : 1600
  const VH = portrait ? 1600 : 900
  const vi = lang === "vi"

  let layers: Layers = {}
  if (frame && size) {
    const top = clamp(-frame.y / frame.height)
    const bottom = clamp((size.view.height - frame.y) / frame.height)
    layers =
      SCENES[slug]?.({
        VW,
        VH,
        t: seconds,
        phase,
        vi,
        uid,
        media,
        top,
        bottom,
        seen: (u) => mix(top, bottom, u) * VH,
        ph: frame.height,
        tr: (en, viText) => (vi ? viText : en),
        r: (id) => {
          const d = detections.find((q) => q.id === id)
          if (!d) return undefined
          const [x, y, w, h] = d.box
          return { x: x * VW, y: y * VH, w: w * VW, h: h * VH, x2: (x + w) * VW, y2: (y + h) * VH, cx: (x + w / 2) * VW, cy: (y + h / 2) * VH, label: d.label }
        },
      }) ?? {}
  }

  return (
    <div ref={rootRef} data-ar-scene={slug} className="pointer-events-none absolute inset-0 z-10 select-none overflow-hidden @container">
      {frame && (
        <div className="absolute" style={{ left: frame.x, top: frame.y, width: frame.width, height: frame.height }}>
          {layers.under}
          <svg viewBox={`0 0 ${VW} ${VH}`} preserveAspectRatio="none" aria-hidden="true" className="absolute inset-0 size-full">
            {layers.svg}
          </svg>
          {layers.ui}
        </div>
      )}
    </div>
  )
}
