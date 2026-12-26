"use client"

import { Ban, DoorOpen, Droplets } from "lucide-react"
import { ArrowUpIcon as ArrowUp, ScanIcon as ScanLine, WarningIcon as TriangleAlert } from "@/registry/sightui/icons"
import {
  C,
  Chip,
  Cloud,
  Cuboid,
  Dock,
  DockTitle,
  Glow,
  Grade,
  Ribbon,
  Ripple,
  Sweep,
  arc,
  clamp,
  curve,
  dots,
  ground,
  line,
  mix,
  noise,
  poly,
  ramp,
  type Box,
  type Ctx,
  type Ground,
  type Layers,
  type Pt,
  type Tone,
} from "@/components/site/ar-kit"

/** Vanishing point of the door clip, read off the lane markings: [seconds, x]. */
const DOOR_VP: Pt[] = [[0, 690], [1.3, 640], [2.5, 548], [3.4, 530], [4.2, 568], [5.05, 588]]
const DOOR_VY = 22
/** Row where the bonnet hides the road. */
const BONNET = 752

const keyed = (keys: readonly Pt[], t: number) => {
  const i = keys.findIndex((k) => k[0] > t)
  if (i < 0) return keys[keys.length - 1][1]
  if (i === 0) return keys[0][1]
  const [a, b] = [keys[i - 1], keys[i]]
  return mix(a[1], b[1], (t - a[0]) / (b[0] - a[0]))
}

/** Lane-wide strip on the road whose centre follows `offset` at each depth. */
function lane(p: Ground, half: number, offset: (z: number) => number, far = 62, n = 15) {
  const edge = (side: number) =>
    Array.from({ length: n + 1 }, (_, i): Pt => {
      const z = p.depth(mix(BONNET, far, i / n))
      return p.at(offset(z) + side * half, z)
    })
  return { l: edge(-1), r: edge(1) }
}

/** The arc a door sweeps, laid on the road as a dotted pad with a low curtain of light. */
function SweepZone({ g, p, X, Z, R, o }: { g: Ctx; p: Ground; X: number; Z: number; R: number; o: number }) {
  const from = 160
  const to = 292
  const at = (a: number, r: number): Pt => {
    const k = (a * Math.PI) / 180
    return p.at(X + Math.cos(k) * r, Math.max(0.5, Z + (Math.sin(k) * r) / p.f))
  }
  const rim = (r: number) => Array.from({ length: 19 }, (_, i) => at(mix(from, to, i / 18), r))
  const step = R / 8
  const pad: Pt[] = []
  for (let i = -8; i <= 3; i++)
    for (let j = -8; j <= 3; j++) {
      const r = Math.hypot(i, j) * step
      const a = ((Math.atan2(j, i) * 180) / Math.PI + 360) % 360
      if (r < R * 0.94 && r > step * 0.5 && a >= from && a <= to) pad.push(p.at(X + i * step, Math.max(0.5, Z + (j * step) / p.f)))
    }
  const edge = rim(R)
  const wall = (h: number) => poly([...edge, ...[...edge].reverse().map((q): Pt => [q[0], q[1] - h / Z])])
  const pulse = (g.t * 0.7) % 1
  return (
    <g opacity={o}>
      <polygon points={poly([at(from, 0), ...edge])} fill={C.amber} fillOpacity={0.26} />
      <path d={dots(pad)} stroke="#FFF1CF" strokeWidth={clamp(10 / Z, 3, 7)} strokeLinecap="round" fill="none" opacity={0.9} />
      <Glow d={line(rim(R * mix(0.2, 0.96, pulse)))} tone="amber" w={3} o={1 - pulse} />
      {[34, 72, 118].map((h) => <polygon key={h} points={wall(h)} fill={C.amber} fillOpacity={0.13} />)}
      <Glow d={line(edge)} tone="amber" w={5.5} />
    </g>
  )
}

/** Small top view: what the car is about to do, without reading a word. */
function DoorPlan({ g, bend }: { g: Ctx; bend: number }) {
  const u = clamp(g.t / 5)
  const near = mix(52, 132, u)
  const open = mix(6, 62, u)
  const x = (y: number) => 43 - 11 * bend * Math.exp(-Math.pow((y - open - 8) / 26, 2))
  const path = Array.from({ length: 15 }, (_, i): Pt => [x(80 - i * 6), 80 - i * 6])
  return (
    <Dock at="bl" w={124}>
      <svg viewBox="0 0 104 112" aria-hidden="true" className="rounded-[10px]">
        <rect width="104" height="112" rx="10" fill="rgba(103,232,249,.06)" />
        <path d="M14 0V112" stroke={C.amber} strokeOpacity=".7" strokeWidth="1.8" strokeDasharray="9 8" strokeDashoffset={-u * 90} />
        <path d="M70 0V112" stroke="#fff" strokeOpacity=".4" strokeWidth="1.4" strokeDasharray="4 5" strokeDashoffset={-u * 90} />
        <path d={line(path)} fill="none" stroke={C.mint} strokeOpacity=".28" strokeWidth="19" />
        <path d={line(path)} fill="none" stroke={C.mint} strokeWidth="2.2" strokeLinecap="round" />
        <g fill="rgba(234,247,255,.2)" stroke={C.ice} strokeOpacity=".7" strokeWidth="1.3">
          <rect x="76" y={near} width="19" height="34" rx="6" />
          <rect x="76" y={open} width="19" height="34" rx="6" stroke={C.amber} strokeOpacity="1" />
          <rect x="76" y={open - 44} width="19" height="34" rx="6" />
        </g>
        <path d={`M76 ${open + 9}L59 ${open + 11}A17 17 0 0 0 76 ${open + 26}Z`} fill={C.amber} fillOpacity=".5" stroke={C.amber} strokeWidth="1.6" strokeLinejoin="round" />
        <g transform="translate(43 90)">
          <circle r={10 + ((g.t * 14) % 14)} fill="none" stroke={C.cyan} strokeOpacity={0.6 * (1 - ((g.t * 14) % 14) / 14)} />
          <rect x="-8.5" y="-13" width="17" height="31" rx="6" fill={C.ice} />
          <path d="M-5.5 -4q5.5-4 11 0l-1.4 5h-8.2z" fill="#0b1a28" />
        </g>
      </svg>
      <DockTitle>{g.tr("Seen from above", "Nhìn từ trên xuống")}</DockTitle>
    </Dock>
  )
}

export const DRIVING_SCENES: Record<string, (g: Ctx) => Layers> = {
  /* The road answers the door: its swing lights up and the safe path leans away. */
  "predictive-cutin-blindspot": (g) => {
    const door = g.r("open-door")
    const wheel = g.r("front-wheel")
    const car = g.r("parked-car")
    if (!door) return {}
    const p = ground(keyed(DOOR_VP, g.t), DOOR_VY, BONNET)
    const zDoor = clamp(p.depth(door.y2), 1.12, 6)
    const hinge = p.side(door.x + door.w * 0.78, door.y2)
    const R = (hinge - p.side(door.x, door.y2)) * 1.35
    const bend = ramp(g.t, 0.7, 2.2)
    const smooth = (v: number) => ramp(v, 0, 1)
    const path = lane(p, 232, (z) => -190 * bend * smooth((z - 1) / Math.max(0.5, zDoor * 0.8 - 1)) * (1 - smooth((z - zDoor * 1.3) / (zDoor * 1.4))))
    const at = (a: number, b: number): Pt => [door.x + door.w * a, door.y + door.h * b]
    const shape = [at(0.01, 0.98), at(0, 0.46), at(0.06, 0.1), at(0.36, 0), at(0.72, 0.03), at(0.86, 0.32)]
    // Returns inside the door panel: the corner above its curved shoulder stays empty.
    const hits = Array.from({ length: 84 }, (_, i): Pt => [noise(i), noise(i + 300)])
      .filter(([a, b]) => b > 0.42 - a * 1.5 && b < 0.96 - a * 0.12)
      .map(([a, b]) => at(0.05 + a * 0.76, b))
    const k = 0.2
    const passing = 1 - ramp(g.t, 2.7, 3.5)
    return {
      under: <Grade g={g} focus={{ x: door.cx + door.w * 0.25, y: door.cy, rx: door.w * 1.9 + 60, ry: door.h * 0.95 + 50 }} />,
      svg: (
        <>
          <defs>
            <clipPath id={`${g.uid}-road`}>
              <rect x="-100" y="0" width="1800" height={BONNET} />
            </clipPath>
          </defs>
          <g clipPath={`url(#${g.uid}-road)`}>
            <Sweep g={g} p={p} tone="cyan" o={mix(0.95, 0.4, bend)} />
            <Ribbon g={g} id="path" tone="mint" l={path.l} r={path.r} />
            <SweepZone g={g} p={p} X={hinge} Z={zDoor} R={R} o={mix(0.55, 1, bend)} />
          </g>
          {car && passing > 0 && (
            <Cuboid near={[p.vx + (car.x - p.vx) / (1 - k), car.y, car.x2 > 1590 ? 1720 : car.x2, car.y2]} vp={[p.vx, DOOR_VY]} k={k} tone="cyan" o={0.8 * passing} />
          )}
          {wheel && wheel.w > 46 && (
            <g opacity={passing}>
              <ellipse cx={wheel.cx} cy={wheel.cy} rx={wheel.w * 0.5} ry={wheel.h * 0.5} fill={C.cyan} fillOpacity={0.12} />
              <Glow d={arc(wheel.cx, wheel.cy, wheel.w * 0.5, wheel.h * 0.5, g.t * 90, g.t * 90 + 250)} tone="cyan" w={3.5} />
            </g>
          )}
          <Cloud g={g} pts={hits} tone="amber" s={clamp(door.w / 26, 3.4, 8)} o={0.9} />
          <Glow d={curve(shape)} tone="amber" w={clamp(door.w / 30, 4, 7)} />
        </>
      ),
      ui: (
        <>
          <DoorPlan g={g} bend={bend} />
          <Chip g={g} main x={door.x - 22} y={door.y + door.h * 0.4} side="l" icon={DoorOpen} tone="amber" title={g.tr("Door opening", "Cửa đang mở")} sub={g.tr("An arm is pushing it out", "Có tay đang đẩy cửa ra")} />
        </>
      ),
    }
  },

  /* The sign's time window becomes a clock that stays after the sign is gone. */
  "time-gated-traffic-signs": (g) => {
    const sign = g.r("turn-sign") ?? g.r("turn-sign-far")
    const arrow = g.r("left-arrow-near") ?? g.r("left-arrow")
    const cones = ["cone-1", "cone-2", "cone-3", "cone-4"].map(g.r).filter((b): b is Box => Boolean(b))
    const fence = [...cones].sort((a, b) => b.y2 - a.y2)
    return {
      under: <Grade g={g} />,
      svg: (
        <>
          <Ribbon g={g} id="straight" tone="mint" l={[[500, 740], [620, 500], [742, 280]]} r={[[1050, 740], [960, 500], [872, 280]]} />
          {arrow && (
            <g>
              <Ripple g={g} x={arrow.cx} y={arrow.cy} rx={arrow.w * 0.95} ry={arrow.h * 1.4 + 10} tone="coral" n={2} />
              <ellipse cx={arrow.cx} cy={arrow.cy} rx={arrow.w * 0.66} ry={arrow.h * 0.95 + 8} fill={C.coral} fillOpacity={0.3} />
              <Glow d={arc(arrow.cx, arrow.cy, arrow.w * 0.66, arrow.h * 0.95 + 8, 0, 359)} tone="coral" w={5} />
              <Glow d={line([[arrow.x + arrow.w * 0.08, arrow.y - arrow.h * 0.2], [arrow.x2 - arrow.w * 0.08, arrow.y2 + arrow.h * 0.2]])} tone="coral" w={7} />
            </g>
          )}
          {fence.slice(1).map((c, i) => {
            const n = fence[i]
            return [0.3, 0.55, 0.8].map((q) => (
              <polygon key={`${i}-${q}`} points={poly([[n.cx, n.y2 - 6], [c.cx, c.y2 - 4], [c.cx, c.y2 - 4 - c.h * q], [n.cx, n.y2 - 6 - n.h * q]])} fill={C.amber} fillOpacity={0.14} />
            ))
          })}
          {fence.length > 1 && <Glow d={line(fence.map((c): Pt => [c.cx, c.y2 - 5]))} tone="amber" w={4} />}
          {fence.map((c, i) => (
            <g key={i}>
              <ellipse cx={c.cx} cy={c.y2 - 4} rx={c.w * 0.9} ry={c.w * 0.28} fill={C.amber} fillOpacity={0.28} />
              <Glow d={arc(c.cx, c.y2 - 4, c.w * 0.9, c.w * 0.28, 0, 359)} tone="amber" w={clamp(c.w / 16, 2.5, 5)} />
            </g>
          ))}
          {sign && (
            <>
              <circle cx={sign.cx} cy={sign.y + sign.h * 0.34} r={Math.max(24, sign.w * 0.66)} fill={C.coral} fillOpacity={0.14} stroke={C.coral} strokeOpacity={0.5} strokeWidth={3} />
              {[0, 180].map((a) => (
                <Glow key={a} d={arc(sign.cx, sign.y + sign.h * 0.34, Math.max(30, sign.w * 0.8), Math.max(30, sign.w * 0.8), a + g.t * 70, a + 78 + g.t * 70)} tone="coral" w={5} />
              ))}
            </>
          )}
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
    const rim = p ? Array.from({ length: 96 }, (_, i): Pt => {
      const a = noise(i) * Math.PI * 2
      const q = 1.12 + noise(i + 500) * 0.5
      return [p.cx + Math.cos(a) * p.w * 0.5 * q, p.cy + Math.sin(a) * p.h * 0.5 * q]
    }) : []
    return {
      under: <Grade g={g} focus={p ? { x: p.cx, y: p.cy, rx: p.w * 1.3, ry: p.h * 1.9 } : undefined} />,
      svg: (
        <>
          <defs>
            <linearGradient id={`${g.uid}-depth`} x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#0FB5E0" stopOpacity="0.1" />
              <stop offset="1" stopColor="#0FB5E0" stopOpacity="0.46" />
            </linearGradient>
            <clipPath id={`${g.uid}-water`}>
              <polygon points="850,125 1210,125 1600,270 1600,655 1330,655" />
            </clipPath>
          </defs>
          <g clipPath={`url(#${g.uid}-water)`}>
            <rect x="830" y="120" width="780" height="540" fill={`url(#${g.uid}-depth)`} />
            {[190, 270, 360, 460, 570].map((y, i) => (
              <g key={y} fill="none" stroke={C.cyan} strokeLinecap="round">
                <path d={wave(y, 5 + i * 2)} strokeWidth={10 + i * 3} opacity={0.16} />
                <path d={wave(y, 5 + i * 2)} strokeWidth={2 + i * 0.8} opacity={0.9} />
                <path d={wave(y + 24 + i * 5, 5 + i * 2)} strokeWidth={2.5 + i * 0.6} strokeDasharray="0.1 14" opacity={0.7} />
              </g>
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
              <Cloud g={g} pts={rim} tone="coral" s={5.5} o={0.85} />
              {[0, 1, 2, 3].map((k) => (
                <ellipse key={k} cx={p.cx} cy={p.cy + k * p.h * 0.09} rx={(p.w / 2) * (1.08 - k * 0.22)} ry={(p.h / 2) * (1.08 - k * 0.22)} fill={k === 3 ? C.coral : "none"} fillOpacity={0.45} stroke={C.coral} strokeWidth={Math.max(2, 5 - k * 1.2)} opacity={1 - k * 0.16} />
              ))}
              <Glow d={arc(p.cx, p.cy, p.w * 0.54, p.h * 0.54, 0, 359)} tone="coral" w={5} />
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
    // Filled bands behind the arcs: the closer the wall, the more of them light up.
    const band = (cx: number, dir: 1 | -1, v: number) =>
      [2, 1, 0].map((k) => {
        const rx = 120 + k * 66
        const ry = 92 + k * 52
        const a0 = dir > 0 ? -78 : 258
        const a1 = dir > 0 ? 6 : 174
        return <path key={k} d={`${arc(cx, 640, rx, ry, a0, a1)}L${cx} 640Z`} fill={C[toneOf(v)]} fillOpacity={k <= 2 - Math.round(v * 2) ? 0.16 : 0.05} />
      })
    return {
      under: <Grade g={g} />,
      svg: (
        <>
          {band(330, -1, left)}
          {band(1270, 1, right)}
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
}
