/* eslint-disable @next/next/no-img-element */
"use client"

import type { SiteIcon } from "@/components/site/sight-icons"
import { useId, type ReactNode } from "react"
import { DoorOpen, SolarPanel, Soup, Volleyball } from "lucide-react"
import { PedestrianIcon, PlantIcon as Leaf } from "@/registry/sightui/icons"
import { AR_GLASS, AR_TONE } from "@/registry/sightui/ui/ar-layer"
import { useLang } from "@/lib/i18n"
import { cn } from "@/lib/utils"

const { info: SKY, warn: AMBER, critical: ROSE } = AR_TONE

/** A ring that marks one spot: soft disc, bright line and a small gap, so it reads as a lens and not a box. */
function SpotRing({ cx, cy, r, color }: { cx: number; cy: number; r: number; color: string }) {
  return (
    <g transform={`translate(${cx} ${cy}) rotate(-50)`}>
      <circle r={r} fill={color} fillOpacity={0.14} />
      <circle r={r} fill="none" stroke={color} strokeOpacity={0.35} strokeWidth={12} />
      <circle r={r} fill="none" stroke={color} strokeWidth={4.5} strokeLinecap="round" pathLength={100} strokeDasharray="82 18" />
    </g>
  )
}

const MESH_CENTER = { x: 262, y: 322, rx: 168, ry: 122 }
const MESH_RIM = Array.from({ length: 11 }, (_, i) => {
  const a = (i / 11) * Math.PI * 2
  return {
    x: Math.round(MESH_CENTER.x + Math.cos(a) * MESH_CENTER.rx),
    y: Math.round(MESH_CENTER.y + Math.sin(a) * MESH_CENTER.ry),
  }
})
const MESH_CORE = Array.from({ length: 5 }, (_, i) => {
  const a = (i / 5) * Math.PI * 2 + 0.4
  return {
    x: Math.round(MESH_CENTER.x + Math.cos(a) * MESH_CENTER.rx * 0.46),
    y: Math.round(MESH_CENTER.y + Math.sin(a) * MESH_CENTER.ry * 0.46),
  }
})
const MESH_LINES = MESH_RIM.map((p, i) => {
  const next = MESH_RIM[(i + 1) % MESH_RIM.length]
  const core = MESH_CORE[Math.floor((i / MESH_RIM.length) * MESH_CORE.length)]
  return `M${next.x} ${next.y}L${p.x} ${p.y}L${core.x} ${core.y}L${next.x} ${next.y}`
}).join("")

export type SceneArtKey = "door" | "leaf" | "meal" | "robot" | "solar" | "ball"

type SceneArtSpec = {
  slug: string
  image: string
  height: number
  Icon: SiteIcon
  tone: string
  label: { en: string; vi: string }
  /** Drawn in the photo's own 520-wide pixel space, so every mark sits on the thing it names. */
  marks: ReactNode
}

function DoorWarning() {
  const id = useId()
  return (
    <>
      <defs>
        <linearGradient id={id} x2="0" y2="1">
          <stop stopColor={SKY} stopOpacity="0" />
          <stop offset=".55" stopColor={SKY} stopOpacity=".28" />
          <stop offset="1" stopColor={SKY} stopOpacity=".05" />
        </linearGradient>
      </defs>
      <path d="M6 347 108 48H137L284 347Z" fill={`url(#${id})`} />
      <path d="M6 347 108 48M284 347 137 48" fill="none" stroke={SKY} strokeWidth="1.6" opacity=".8" />
      {[0, 1, 2].map((step) => (
        <path key={step} d="M-26 9 0 0 26 9V14L0 6 -26 14Z"
          transform={`translate(${131 + step * 3} ${166 + step * 30}) scale(${0.65 + step * 0.2})`}
          fill="#d8f6ff" opacity={0.45 + step * 0.23} />
      ))}
      <path d="M216 98 214 48Q215 12 230 12L274 13 262 43 251 99Z"
        fill={AMBER} fillOpacity=".22" stroke={AMBER} strokeWidth="2" strokeLinejoin="round" />
      <path d="M253 100 215 100 185 123 241 132Z" fill={AMBER} fillOpacity=".27" />
      <path d="M215 100 185 123 241 132" fill="none" stroke={AMBER} strokeWidth="2" />
      <circle cx="215" cy="100" r="13" fill={AMBER} fillOpacity=".24" />
      <circle cx="215" cy="100" r="5" fill="white" stroke={AMBER} strokeWidth="2.5" />
    </>
  )
}

const SCENE_ART: Record<SceneArtKey, SceneArtSpec> = {
  door: {
    slug: "predictive-cutin-blindspot",
    image: "car-cutin-predict",
    height: 347,
    Icon: DoorOpen,
    tone: AMBER,
    label: { en: "Door opening", vi: "Cửa đang mở" },
    marks: <DoorWarning />,
  },
  leaf: {
    slug: "orchard-crop-doctor",
    image: "plant-leaf",
    height: 469,
    Icon: Leaf,
    tone: AMBER,
    label: { en: "3 leaf spots", vi: "3 đốm bệnh" },
    marks: (
      <>
        <SpotRing cx={157} cy={150} r={58} color={AMBER} />
        <SpotRing cx={210} cy={278} r={60} color={AMBER} />
        <SpotRing cx={488} cy={226} r={62} color={AMBER} />
      </>
    ),
  },
  meal: {
    slug: "meal-3d-calorie-scan",
    image: "meal-3d-scan",
    height: 470,
    Icon: Soup,
    tone: SKY,
    label: { en: "Portion measured", vi: "Đã đo khẩu phần" },
    marks: (
      <>
        <path d={MESH_LINES} fill={SKY} fillOpacity={0.1} stroke={SKY} strokeOpacity={0.75} strokeWidth={2.5} strokeLinejoin="round" />
        {[...MESH_RIM, ...MESH_CORE].map((p) => (
          <circle key={`${p.x}-${p.y}`} cx={p.x} cy={p.y} r={6.5} fill="#fff" stroke={SKY} strokeWidth={3} />
        ))}
      </>
    ),
  },
  robot: {
    slug: "warehouse-robot-supervision",
    image: "warehouse-robot",
    height: 485,
    Icon: PedestrianIcon,
    tone: AMBER,
    label: { en: "Paused · Person ahead", vi: "Đã dừng · Có người" },
    marks: (
      <>
        <ellipse cx={318} cy={211} rx={49} ry={13} fill={AMBER} fillOpacity={0.28} stroke={AMBER} strokeWidth={3} />
        <ellipse cx={318} cy={211} rx={68} ry={21} fill="none" stroke={AMBER} strokeDasharray="7 6" strokeWidth={3} />
        <path d="M260 258H383L395 274H248Z" fill={ROSE} fillOpacity={0.45} stroke={ROSE} strokeWidth={3} />
        <path d="M270 260l-10 12m30-12-10 12m30-12-10 12m30-12-10 12m30-12-10 12m30-12-10 12" stroke="white" strokeWidth={5} />
        <path d="M279 298L288 280M367 298L358 280" stroke={SKY} strokeWidth={4} strokeLinecap="round" />
      </>
    ),
  },
  solar: {
    slug: "drone-solar-inspection",
    image: "drone-solar",
    height: 383,
    Icon: SolarPanel,
    tone: ROSE,
    label: { en: "Cracked panel", vi: "Tấm pin bị nứt" },
    marks: (
      <>
        <path d="M218 112L196 162 168 190 190 226 202 266 220 306" fill={ROSE} fillOpacity={0.2} stroke={ROSE} strokeOpacity={0.35} strokeWidth={16} strokeLinejoin="round" strokeLinecap="round" />
        <path d="M218 112L196 162 168 190 190 226 202 266 220 306M290 120L258 190 292 262 322 325" fill="none" stroke={ROSE} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round" />
        {[[218, 112], [168, 190], [220, 306], [258, 190], [322, 325]].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={7} fill="#fff" stroke={ROSE} strokeWidth={3} />
        ))}
      </>
    ),
  },
  ball: {
    slug: "racket-swing-analyzer",
    image: "racket-swing",
    height: 343,
    Icon: Volleyball,
    tone: SKY,
    label: { en: "Ball path", vi: "Đường bóng" },
    marks: (
      <>
        <path d="M506 92C390-22 176 6 74 92" fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" strokeDasharray="1 20" />
        <path d="M46 162L118 312" fill="none" stroke={SKY} strokeWidth={4} strokeLinecap="round" strokeDasharray="3 13" />
        <ellipse cx={123} cy={321} rx={50} ry={16} fill="none" stroke={SKY} strokeWidth={4} />
        <SpotRing cx={46} cy={120} r={50} color={SKY} />
      </>
    ),
  },
}

export const SCENE_ART_KEYS = Object.keys(SCENE_ART) as SceneArtKey[]

export function sceneArtSlug(scene: SceneArtKey): string {
  return SCENE_ART[scene].slug
}

/** A real scene photo with its AR layer and one plain-language finding. */
export function SceneArt({
  scene,
  chipSide = "left",
  className,
}: {
  scene: SceneArtKey
  chipSide?: "left" | "right"
  className?: string
}) {
  const lang = useLang()
  const { image, height, Icon, tone, label, marks } = SCENE_ART[scene]
  return (
    <span className={cn("relative block overflow-hidden bg-[#18181c]", className)}>
      <img
        src={`/demo/hero-cards/${image}.webp`}
        alt=""
        width={520}
        height={height}
        loading="lazy"
        decoding="async"
        className="block h-full w-full object-cover"
      />
      <svg
        aria-hidden="true"
        viewBox={`0 0 520 ${height}`}
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full drop-shadow-[0_1px_2px_#0006]"
      >
        {marks}
      </svg>
      <span
        className={cn(
          AR_GLASS,
          "absolute bottom-2.5 inline-flex items-center gap-1.5 rounded-full py-1 pl-1 pr-3 text-[12px] font-medium",
          scene === "door" && "bg-black/80 text-white",
          chipSide === "left" ? "left-2.5" : "right-2.5"
        )}
      >
        <span
          className="grid size-6 place-items-center rounded-full"
          style={{ color: tone, backgroundColor: `color-mix(in srgb, ${tone} 22%, transparent)` }}
        >
          <Icon aria-hidden="true" className="size-3.5" />
        </span>
        {lang === "vi" ? label.vi : label.en}
      </span>
    </span>
  )
}
