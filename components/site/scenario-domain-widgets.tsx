/* eslint-disable @next/next/no-img-element */
"use client"

import { useEffect, useState } from "react"
import {
  Activity,
  ArrowRight,
  Award,
  BadgeCheck,
  Boxes,
  Bug,
  Check,
  ChefHat,
  Clock3,
  Coins,
  Dumbbell,
  FileWarning,
  Flame,
  FlaskConical,
  Gauge,
  HardHat,
  Leaf,
  Lock,
  MapPin,
  Music,
  Plus,
  Receipt,
  ScanLine,
  ShieldCheck,
  ShoppingCart,
  TrendingUp,
  Trophy,
  Type,
  UserCheck,
  Utensils,
  Wrench,
} from "lucide-react"
import { useLang } from "@/lib/i18n"
import { playSound } from "@/lib/sound"
import type { Detection } from "@/registry/sightui/lib/sightui"

const DOMAIN_WIDGET_SLUGS = new Set([
  "hotel-room-inspection",
  "fridge-recipe-waste",
  "grocery-health-ar",
  "home-gym-coach",
  "insurance-60s-claim",
  "sports-ai-referee",
  "racket-swing-analyzer",
  "physio-rehab-coach",
  "kids-living-encyclopedia",
  "skin-nail-health-tracker",
  "orchard-crop-doctor",
  "meal-3d-calorie-scan",
  "warehouse-robot-supervision",
  "construction-safety-progress",
  "retail-store-operations",
  "luxury-auth-check",
  "vocational-training-coach",
  "music-instrument-tutor",
])

export function hasScenarioDomainWidget(slug: string): boolean {
  return DOMAIN_WIDGET_SLUGS.has(slug)
}

/**
 * Vector-illustrated Face-ID portrait badge with corner optical reticle ticks.
 */
function PortraitFaceBadge({
  variant,
  accent,
  matchPct,
}: {
  variant: "welder" | "foreman" | "crane" | "warehouse" | "cashier"
  accent: string
  matchPct: string
}) {
  const helmetColor =
    variant === "welder"
      ? "#FBBF24"
      : variant === "foreman"
        ? "#FAFAFA"
        : variant === "crane"
          ? "#38BDF8"
          : variant === "warehouse"
            ? "#4ADE80"
            : "#818CF8"
  const vestColor =
    variant === "cashier"
      ? "#3B82F6"
      : variant === "warehouse"
        ? "#22C55E"
        : "#EAB308"

  return (
    <div className="relative flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border bg-[#121217]">
      <svg viewBox="0 0 44 44" aria-hidden="true" className="size-11">
        <rect width="44" height="44" fill="#121217" />
        <path d="M8 42c1.5-8 6.5-12 14-12s12.5 4 14 12H8Z" fill="#27272A" />
        <path d="M13 31.5 17.5 42h-4L11 33.5l2-2Zm18 0L26.5 42h4l2.5-8.5-2-2Z" fill={vestColor} opacity="0.88" />
        <circle cx="22" cy="19.5" r="7" fill="#E4C3A8" />
        {variant === "cashier" ? (
          <>
            <path d="M14.8 18.5c0-5 3.2-8.2 7.2-8.2s7.2 3.2 7.2 8.2c-1.5-2.2-3.8-3.2-7.2-3.2s-5.7 1-7.2 3.2Z" fill="#18181B" />
            <path d="M14.5 19.5a7.5 7.5 0 0 1 15 0" fill="none" stroke={helmetColor} strokeWidth="1.6" />
            <circle cx="14.5" cy="20" r="1.8" fill={helmetColor} />
          </>
        ) : (
          <>
            <path d="M14 17c.6-4.6 3.8-7.4 8-7.4s7.4 2.8 8 7.4H14Z" fill={helmetColor} />
            <rect x="12.8" y="16.5" width="18.4" height="2" rx="1" fill={helmetColor} />
          </>
        )}
        <path
          d="M5 10V5h5M34 5h5v5M39 34v5h-5M10 39H5v-5"
          fill="none"
          stroke={accent}
          strokeWidth="1.4"
          strokeOpacity="0.9"
        />
      </svg>
      <span
        style={{ backgroundColor: "#09090b" }}
        className="absolute bottom-0 right-0 rounded-tl px-1 font-mono text-[11px] font-semibold leading-tight text-zinc-100 tabular-nums"
      >
        {matchPct}
      </span>
    </div>
  )
}

/**
 * Crisp overhead culinary illustration for the synthesized A+B+C fridge recipe dish.
 */
function SynthesizedDishThumb({ mode }: { mode: "skillet" | "soup" }) {
  return (
    <svg viewBox="0 0 96 72" aria-hidden="true" className="h-full w-full bg-[#161412]">
      <defs>
        <radialGradient id={`pan-glow-${mode}`} cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor={mode === "skillet" ? "#FDE047" : "#FEF08A"} stopOpacity="0.95" />
          <stop offset="65%" stopColor={mode === "skillet" ? "#F59E0B" : "#EAB308"} stopOpacity="0.88" />
          <stop offset="100%" stopColor={mode === "skillet" ? "#B45309" : "#CA8A04"} stopOpacity="0.85" />
        </radialGradient>
      </defs>
      <rect width="96" height="72" fill="#1F1915" />
      {mode === "skillet" ? (
        <rect x="74" y="32" width="20" height="7" rx="3" fill="#27272A" stroke="#52525B" strokeWidth="1" />
      ) : (
        <circle cx="48" cy="36" r="31" fill="none" stroke="#E4E4E7" strokeOpacity="0.3" strokeWidth="2" />
      )}
      <circle
        cx="46"
        cy="36"
        r="28"
        fill={mode === "skillet" ? "#18181B" : "#F4F4F5"}
        stroke={mode === "skillet" ? "#52525B" : "#D4D4D8"}
        strokeWidth="2.2"
      />
      <circle cx="46" cy="36" r="23.5" fill={`url(#pan-glow-${mode})`} />
      <path
        d="M31 28c5-4 13-3 17 2s11 3 14-1M28 40c6 4 14 2 19-2s10-2 15 3"
        fill="none"
        stroke="#FEF9C3"
        strokeWidth="3.2"
        strokeLinecap="round"
        opacity="0.85"
      />
      <ellipse cx="36" cy="31" rx="6.5" ry="3.8" transform="rotate(-24 36 31)" fill="#15803D" stroke="#4ADE80" strokeWidth="0.9" />
      <ellipse cx="55" cy="41" rx="7" ry="4" transform="rotate(18 55 41)" fill="#166534" stroke="#4ADE80" strokeWidth="0.9" />
      <ellipse cx="42" cy="46" rx="6" ry="3.5" transform="rotate(8 42 46)" fill="#15803D" stroke="#86EFAC" strokeWidth="0.8" />
      <ellipse cx="54" cy="27" rx="5.5" ry="3.2" transform="rotate(-35 54 27)" fill="#166534" stroke="#4ADE80" strokeWidth="0.8" />
      {[
        [45, 34],
        [49, 37],
        [39, 38],
        [51, 32],
        [44, 41],
      ].map(([sx, sy], idx) => (
        <circle key={idx} cx={sx} cy={sy} r="1.9" fill="#DCFCE7" stroke="#16A34A" strokeWidth="1" />
      ))}
    </svg>
  )
}

function sampleRobotPose(t: number): { x: number; y: number; angleDeg: number } {
  const p0: [number, number] = [108, 121]
  const p1: [number, number] = [110, 96]
  const p2: [number, number] = [134, 72]
  const p3: [number, number] = [114, 41]
  const mt = 1 - t
  const x =
    mt * mt * mt * p0[0] +
    3 * mt * mt * t * p1[0] +
    3 * mt * t * t * p2[0] +
    t * t * t * p3[0]
  const y =
    mt * mt * mt * p0[1] +
    3 * mt * mt * t * p1[1] +
    3 * mt * t * t * p2[1] +
    t * t * t * p3[1]
  const dx =
    3 * mt * mt * (p1[0] - p0[0]) +
    6 * mt * t * (p2[0] - p1[0]) +
    3 * t * t * (p3[0] - p2[0])
  const dy =
    3 * mt * mt * (p1[1] - p0[1]) +
    6 * mt * t * (p2[1] - p1[1]) +
    3 * t * t * (p3[1] - p2[1])
  const angleDeg = (Math.atan2(dx, -dy) * 180) / Math.PI
  return { x, y, angleDeg }
}

/**
 * Floating Architectural 2D Top-View LiDAR SLAM Warehouse Floorplan Map
 * ("map dạng top view map á. tới đâu thì highlight lên chỗ đó").
 */
export function WarehouseSlamMiniMapOverlay({
  videoRef,
  detections,
}: {
  videoRef?: React.RefObject<HTMLVideoElement | null>
  detections?: Detection[]
}) {
  const lang = useLang()
  const vi = lang === "vi"
  const [videoProg, setVideoProg] = useState<number | null>(null)

  useEffect(() => {
    const el = videoRef?.current
    if (!el) return
    let raf = 0
    const tick = () => {
      if (el.duration > 0 && Number.isFinite(el.duration)) {
        setVideoProg(Math.max(0, Math.min(1, el.currentTime / el.duration)))
      }
      if (!el.paused && !el.ended) raf = requestAnimationFrame(tick)
    }
    const onPlay = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(tick)
    }
    const onTime = () => {
      if (el.duration > 0 && Number.isFinite(el.duration)) {
        setVideoProg(Math.max(0, Math.min(1, el.currentTime / el.duration)))
      }
    }
    onTime()
    if (!el.paused) onPlay()
    el.addEventListener("play", onPlay)
    el.addEventListener("timeupdate", onTime)
    el.addEventListener("seeked", onTime)
    return () => {
      cancelAnimationFrame(raf)
      el.removeEventListener("play", onPlay)
      el.removeEventListener("timeupdate", onTime)
      el.removeEventListener("seeked", onTime)
    }
  }, [videoRef])

  const detProg = (() => {
    const pallet = detections?.find((d) => /pallet/i.test(d.label))
    if (!pallet) return 0.52
    return Math.max(0, Math.min(1, (pallet.box[1] - 0.39) / 0.3))
  })()

  const progress = videoProg ?? detProg
  const robot = sampleRobotPose(progress)

  const trailSteps = 14
  const trailD = Array.from({ length: trailSteps + 1 }, (_, i) => {
    const pt = sampleRobotPose((i / trailSteps) * Math.max(0.04, progress))
    return `${i === 0 ? "M" : "L"} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`
  }).join(" ")

  const bayRows = [
    { idx: 1, y: 99, h: 17, leftCode: "L12-1", rightCode: "R12-1", leftCnt: 12, rightCnt: 16 },
    { idx: 2, y: 78, h: 17, leftCode: "L12-2", rightCode: "R12-2", leftCnt: 12, rightCnt: 16 },
    { idx: 3, y: 57, h: 17, leftCode: "L12-3", rightCode: "R12-3", leftCnt: 12, rightCnt: 16 },
    { idx: 4, y: 36, h: 17, leftCode: "L12-4", rightCode: "R12-4", leftCnt: 12, rightCnt: 16 },
  ]

  const lidarFrontY = robot.y - 20
  const getBayState = (bayY: number, bayH: number): "unscanned" | "scanning" | "scanned" => {
    const cy = bayY + bayH / 2
    if (cy < lidarFrontY - 3) return "unscanned"
    if (cy <= robot.y + 8) return "scanning"
    return "scanned"
  }

  const activeBayNum = Math.min(4, Math.max(1, Math.ceil(progress * 4 + 0.2)))
  const scannedCartons = bayRows.reduce((sum, b) => {
    const st = getBayState(b.y, b.h)
    return st === "unscanned" ? sum : sum + b.leftCnt + b.rightCnt
  }, 0)

  const palletActive = robot.y <= 98 && robot.y >= 52
  const palletPassed = robot.y < 52
  const staffHighlighted = lidarFrontY <= 44

  return (
    <div
      data-warehouse-minimap=""
      className="pointer-events-none absolute bottom-3 left-3 z-20 hidden w-[232px] overflow-hidden rounded-xl border border-white/20 bg-[#09090b]/92 p-2.5 text-zinc-100 shadow-lg backdrop-blur-md sm:block"
    >
      <div className="mb-1.5 flex items-center justify-between font-mono text-[11px]">
        <span className="inline-flex items-center gap-1.5 font-semibold text-[#2DD4BF]">
          <span className="sight-live-pulse size-1.5 rounded-full bg-[#2DD4BF]" />
          {vi ? "Bản đồ kho SLAM" : "Top-View SLAM"}
        </span>
        <span className="font-semibold text-[#5EEAD4] tabular-nums">
          {vi ? `Ô B${activeBayNum}/4` : `Bay ${activeBayNum}/4`}
        </span>
      </div>

      <svg
        viewBox="0 0 216 138"
        aria-hidden="true"
        className="h-[122px] w-full rounded-lg border border-white/10 bg-[#0b1017]"
      >
        <path
          d="M0 18h216M0 36h216M0 57h216M0 78h216M0 99h216M0 120h216M36 0v138M72 0v138M108 0v138M144 0v138M180 0v138"
          stroke="rgba(148,163,184,0.08)"
          strokeWidth="0.8"
        />
        <rect x="2" y="36" width="6" height="80" rx="1.5" fill="rgba(51,65,85,0.3)" stroke="rgba(100,116,139,0.22)" strokeWidth="0.8" />
        <rect x="208" y="36" width="6" height="80" rx="1.5" fill="rgba(51,65,85,0.3)" stroke="rgba(100,116,139,0.22)" strokeWidth="0.8" />
        <line x1="14" y1="31" x2="202" y2="31" stroke="rgba(148,163,184,0.22)" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="108" y1="33" x2="108" y2="128" stroke="rgba(148,163,184,0.14)" strokeWidth="0.9" strokeDasharray="2 4" />

        {bayRows.map((bay) => {
          const state = getBayState(bay.y, bay.h)
          const cy = bay.y + bay.h / 2
          const fill =
            state === "scanning"
              ? "rgba(45,212,191,0.28)"
              : state === "scanned"
                ? "rgba(16,185,129,0.16)"
                : "rgba(30,41,59,0.36)"
          const stroke =
            state === "scanning"
              ? "#2DD4BF"
              : state === "scanned"
                ? "#34D399"
                : "rgba(148,163,184,0.24)"
          const textPrimary =
            state === "scanning" ? "#F0FDFA" : state === "scanned" ? "#D1FAE5" : "#64748B"
          const textCount =
            state === "scanning" ? "#5EEAD4" : state === "scanned" ? "#6EE7B7" : "#475569"

          return (
            <g key={bay.idx}>
              {state === "scanning" && (
                <>
                  <line x1={robot.x} y1={robot.y} x2={70} y2={cy} stroke="#2DD4BF" strokeOpacity="0.62" strokeWidth="1.1" strokeDasharray="2 2" />
                  <line x1={robot.x} y1={robot.y} x2={146} y2={cy} stroke="#2DD4BF" strokeOpacity="0.62" strokeWidth="1.1" strokeDasharray="2 2" />
                  <circle cx={70} cy={cy} r="2.2" fill="#5EEAD4" />
                  <circle cx={146} cy={cy} r="2.2" fill="#5EEAD4" />
                </>
              )}
              <rect x="14" y={bay.y} width="56" height={bay.h} rx="2.2" fill={fill} stroke={stroke} strokeWidth={state === "scanning" ? 1.6 : 1.05} />
              <line x1="42" y1={bay.y} x2="42" y2={bay.y + bay.h} stroke={stroke} strokeOpacity="0.35" strokeWidth="0.8" />
              <text x="17.5" y={bay.y + 11.5} fill={textPrimary} fontSize="7.2" fontWeight="600" fontFamily="monospace">
                {bay.leftCode}
              </text>
              <text x="45.5" y={bay.y + 11.5} fill={textCount} fontSize="7" fontWeight="600" fontFamily="monospace">
                {bay.leftCnt}b
              </text>

              <rect x="146" y={bay.y} width="56" height={bay.h} rx="2.2" fill={fill} stroke={stroke} strokeWidth={state === "scanning" ? 1.6 : 1.05} />
              <line x1="174" y1={bay.y} x2="174" y2={bay.y + bay.h} stroke={stroke} strokeOpacity="0.35" strokeWidth="0.8" />
              <text x="149.5" y={bay.y + 11.5} fill={textPrimary} fontSize="7.2" fontWeight="600" fontFamily="monospace">
                {bay.rightCode}
              </text>
              <text x="177.5" y={bay.y + 11.5} fill={textCount} fontSize="7" fontWeight="600" fontFamily="monospace">
                {bay.rightCnt}b
              </text>
            </g>
          )
        })}

        {palletActive && (
          <rect x="72" y="73" width="36" height="19" rx="3.5" fill="none" stroke="#FBBF24" strokeOpacity="0.45" strokeWidth="2.4" />
        )}
        <rect
          x="74"
          y="75"
          width="32"
          height="15"
          rx="2.2"
          fill={palletActive ? "rgba(251,191,36,0.34)" : palletPassed ? "rgba(251,191,36,0.18)" : "rgba(51,65,85,0.4)"}
          stroke={palletActive || palletPassed ? "#FBBF24" : "rgba(148,163,184,0.35)"}
          strokeWidth={palletActive ? 1.5 : 1}
        />
        <text x="90" y="84.8" textAnchor="middle" fill={palletActive || palletPassed ? "#FEF08A" : "#94A3B8"} fontSize="6.6" fontWeight="700" fontFamily="monospace">
          PALLET
        </text>

        <circle
          cx="112"
          cy="21"
          r={staffHighlighted ? 9.5 : 7}
          fill={staffHighlighted ? "rgba(74,222,128,0.25)" : "rgba(74,222,128,0.08)"}
          stroke={staffHighlighted ? "#4ADE80" : "rgba(74,222,128,0.35)"}
          strokeWidth={staffHighlighted ? 1.2 : 0.8}
          strokeDasharray={staffHighlighted ? undefined : "2 2"}
        />
        <circle cx="112" cy="21" r="3.4" fill={staffHighlighted ? "#4ADE80" : "#22C55E"} />
        <text x="112" y="10" textAnchor="middle" fill={staffHighlighted ? "#BBF7D0" : "#86EFAC"} fontSize="7.2" fontWeight="600" fontFamily="monospace">
          NV Huy #204
        </text>

        <path d="M 108 121 C 110 96, 134 72, 114 41" fill="none" stroke="rgba(45,212,191,0.28)" strokeWidth="1.4" strokeDasharray="3 3" />
        <path d={trailD} fill="none" stroke="#2DD4BF" strokeWidth="2.3" strokeLinecap="round" />

        <g transform={`translate(${robot.x.toFixed(1)} ${robot.y.toFixed(1)}) rotate(${robot.angleDeg.toFixed(1)})`}>
          <path d="M 0 0 L -26 -26 A 36 36 0 0 1 26 -26 Z" fill="rgba(45,212,191,0.19)" />
          <line x1="0" y1="0" x2="-24" y2="-25" stroke="#2DD4BF" strokeOpacity="0.45" strokeWidth="0.9" />
          <line x1="0" y1="0" x2="24" y2="-25" stroke="#2DD4BF" strokeOpacity="0.45" strokeWidth="0.9" />
          <rect x="-8.5" y="-5" width="2.2" height="10" rx="1" fill="#0F172A" stroke="#94A3B8" strokeWidth="0.6" />
          <rect x="6.3" y="-5" width="2.2" height="10" rx="1" fill="#0F172A" stroke="#94A3B8" strokeWidth="0.6" />
          <rect x="-6.8" y="-7.5" width="13.6" height="15" rx="3.5" fill="#2DD4BF" stroke="#09090B" strokeWidth="1" />
          <circle cx="0" cy="-1.5" r="2.6" fill="#09090B" />
          <circle cx="0" cy="-1.5" r="1.1" fill="#5EEAD4" />
        </g>
      </svg>

      <div className="mt-1.5 flex items-center justify-between font-mono text-[11px] text-zinc-300">
        <span className="text-zinc-400">{vi ? "Tới đâu sáng tới đó" : "Live bay sweep"}</span>
        <span className="font-semibold text-[#4ADE80] tabular-nums">
          {scannedCartons}/112 {vi ? "thùng" : "boxes"}
        </span>
      </div>
    </div>
  )
}

/**
 * Picture-in-Picture False-Color FLIR Thermal IR Monitor for `ev-parking-fire-watch`.
 */
export function EvThermalPipOverlay({
  videoRef,
  detections,
}: {
  videoRef?: React.RefObject<HTMLVideoElement | null>
  detections?: Detection[]
}) {
  const lang = useLang()
  const vi = lang === "vi"
  const [prog, setProg] = useState(0.35)

  useEffect(() => {
    const el = videoRef?.current
    if (!el) return
    let raf = 0
    const tick = () => {
      if (el.duration > 0 && Number.isFinite(el.duration)) {
        setProg(Math.max(0, Math.min(1, el.currentTime / el.duration)))
      }
      if (!el.paused && !el.ended) raf = requestAnimationFrame(tick)
    }
    const onPlay = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(tick)
    }
    const onTime = () => {
      if (el.duration > 0 && Number.isFinite(el.duration)) {
        setProg(Math.max(0, Math.min(1, el.currentTime / el.duration)))
      }
    }
    onTime()
    if (!el.paused) onPlay()
    el.addEventListener("play", onPlay)
    el.addEventListener("timeupdate", onTime)
    el.addEventListener("seeked", onTime)
    return () => {
      cancelAnimationFrame(raf)
      el.removeEventListener("play", onPlay)
      el.removeEventListener("timeupdate", onTime)
      el.removeEventListener("seeked", onTime)
    }
  }, [videoRef])

  const hasSmoke = detections?.some((d) => /smoke|runaway|78/i.test(d.label)) ?? false
  const liveTemp = hasSmoke
    ? (74 + Math.min(5.2, prog * 5.2)).toFixed(1)
    : (56.4 + prog * 18).toFixed(1)
  const coreRadius = 7 + prog * 6

  return (
    <div
      data-ev-thermal-pip=""
      className={`pointer-events-none absolute bottom-3 left-3 z-20 hidden w-[236px] overflow-hidden rounded-xl border p-2.5 text-zinc-100 shadow-lg backdrop-blur-md sm:block ${
        hasSmoke ? "border-red-400/70 bg-[#14080a]/92" : "border-amber-400/45 bg-[#09090b]/92"
      }`}
    >
      <div className="mb-1.5 flex items-center justify-between font-mono text-[11px]">
        <span className="inline-flex items-center gap-1.5 font-semibold text-[#FBBF24]">
          <Flame aria-hidden="true" className="size-3.5 text-[#F97316]" />
          {vi ? "Camera nhiệt IR" : "Thermal IR Feed"}
        </span>
        <span className={`font-bold tabular-nums ${hasSmoke ? "text-red-300" : "text-amber-300"}`}>
          {liveTemp}°C
        </span>
      </div>

      <svg
        viewBox="0 0 212 110"
        aria-hidden="true"
        className="h-[100px] w-full rounded-lg border border-white/10 bg-[#120924]"
      >
        <defs>
          <radialGradient id="ir-ambient" cx="50%" cy="45%" r="70%">
            <stop offset="0%" stopColor="#1E1038" />
            <stop offset="100%" stopColor="#0B0616" />
          </radialGradient>
          <radialGradient id="ir-ev-cool" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0.65" />
            <stop offset="65%" stopColor="#1D4ED8" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#312E81" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="ir-scooter-hot" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FEF9C3" />
            <stop offset="28%" stopColor="#FACC15" />
            <stop offset="58%" stopColor="#F97316" />
            <stop offset="82%" stopColor="#DC2626" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#7C2D12" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="212" height="110" fill="url(#ir-ambient)" />
        <path d="M0 32h212M74 16v62M148 12v86" stroke="rgba(139,92,246,0.18)" strokeWidth="1.2" />
        <path d="M8 98 L72 64 M110 98 L138 64" stroke="rgba(139,92,246,0.14)" strokeWidth="1" />

        <ellipse cx="42" cy="56" rx="28" ry="16" fill="url(#ir-ev-cool)" />
        <rect x="20" y="45" width="42" height="20" rx="5" fill="rgba(14,165,233,0.22)" stroke="#38BDF8" strokeWidth="1" />
        <text x="21" y="41" fill="#7DD3FC" fontSize="7.2" fontWeight="600" fontFamily="monospace">
          EV 34°C
        </text>

        <path d="M126 70h22l4-18M136 78h24l4-20" fill="none" stroke="#6366F1" strokeOpacity="0.55" strokeWidth="2" />
        <path d="M138 92h38l5-34" fill="none" stroke="#A855F7" strokeWidth="2.4" strokeLinecap="round" />
        {hasSmoke && (
          <ellipse cx="158" cy="54" rx="16" ry="26" fill="url(#ir-scooter-hot)" opacity="0.55" />
        )}
        <circle cx="158" cy="86" r={coreRadius * 1.9} fill="url(#ir-scooter-hot)" />
        <rect x="148" y="80" width="20" height="11" rx="2" fill="none" stroke="#FEF08A" strokeWidth="1.1" />
        <line x1="152" y1="86" x2="164" y2="86" stroke="#09090B" strokeWidth="0.9" />
        <line x1="158" y1="80" x2="158" y2="92" stroke="#09090B" strokeWidth="0.9" />

        <text x="150" y="29" textAnchor="end" fill={hasSmoke ? "#FCA5A5" : "#FDE047"} fontSize="7.2" fontWeight="700" fontFamily="monospace">
          {hasSmoke ? (vi ? "CHÁY PIN!" : "FIRE!") : vi ? "PIN NÓNG NGẦM" : "PRE-FIRE"}
        </text>
        <text x="150" y="39" textAnchor="end" fill="#FDBA74" fontSize="6.8" fontFamily="monospace">
          Scooter #12 · +4.8°C/p
        </text>
      </svg>

      <div className="mt-1.5 flex items-center gap-2 font-mono text-[11px] text-zinc-300">
        <span>20°C</span>
        <div
          className="h-1.5 flex-1 rounded-full"
          style={{
            background:
              "linear-gradient(90deg, #1E1B4B 0%, #2563EB 30%, #EA580C 60%, #FACC15 82%, #FEF9C3 100%)",
          }}
        />
        <span className="font-semibold text-amber-300">85°C</span>
      </div>
    </div>
  )
}

/**
 * Flat, single-depth post-algorithm domain panels distilled per Impeccable craft rules:
 * - `variant="sheet"` sits directly on the iPhone bottom sheet (`#111114`) with zero outer border, zero nested cards, and zero scrollbars.
 * - `variant="card"` renders a single clean card border on widescreen layouts with hairline dividers inside.
 */
export function ScenarioDomainWidgets({
  slug,
  variant = "card",
}: {
  slug: string
  variant?: "card" | "sheet"
}) {
  const lang = useLang()
  const vi = lang === "vi"
  const [dishIdx, setDishIdx] = useState<0 | 1>(0)
  const [guestAlertSent, setGuestAlertSent] = useState(false)
  const [claimApproved, setClaimApproved] = useState(false)

  const shell =
    variant === "sheet"
      ? "flex flex-col gap-2.5"
      : "flex flex-col gap-3 rounded-xl border border-border bg-card p-4"

  // 1. HOTEL & AIRBNB ROOM CHECKOUT
  if (slug === "hotel-room-inspection") {
    const minibarLines = [
      { itemVi: "Bia Heineken (2 lon)", itemEn: "Heineken Lager (2 cans)", price: "90.000₫", charged: true },
      { itemVi: "Coca-Cola + Red Bull (2 lon)", itemEn: "Coca-Cola + Red Bull (2 cans)", price: "95.000₫", charged: true },
      { itemVi: "Nước suối miễn phí (còn đủ 4/4)", itemEn: "Complimentary water (4/4 intact)", price: "0₫", charged: false },
    ]

    return (
      <div className={shell} data-domain-widget="hotel-minibar-bill">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-foreground">
            <Receipt aria-hidden="true" className="size-4 text-[var(--sight-warning)]" />
            {vi ? "Kiểm đếm Minibar & hoàn cọc" : "Minibar count & deposit refund"}
          </span>
          <span className="font-mono text-[12px] font-semibold text-[var(--sight-ok)] tabular-nums">
            {vi ? "Hoàn 815.000₫" : "Refund 815k₫"}
          </span>
        </div>

        <div className="flex flex-col divide-y divide-border/70 border-y border-border/70">
          {minibarLines.map((row) => (
            <div key={row.itemEn} className="flex items-center justify-between gap-2 py-1.5 text-[13px]">
              <span className="truncate text-foreground">{vi ? row.itemVi : row.itemEn}</span>
              <span
                className={`shrink-0 font-mono text-[13px] font-semibold tabular-nums ${
                  row.charged ? "text-[var(--sight-warning)]" : "text-[var(--sight-ok)]"
                }`}
              >
                {row.price}
              </span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between gap-2 pt-0.5">
          <span className="inline-flex min-w-0 items-center gap-1.5 text-[12.5px] text-muted-foreground">
            <FileWarning aria-hidden="true" className="size-3.5 shrink-0 text-[var(--sight-warning)]" />
            <span className="truncate">
              {vi ? "Quên dây sạc & tờ giấy trên bàn" : "Charger & desk sheet left behind"}
            </span>
          </span>
          <button
            type="button"
            onClick={() => {
              playSound("confirm")
              setGuestAlertSent((v) => !v)
            }}
            className="inline-flex h-7 shrink-0 items-center gap-1 rounded-full border border-border bg-secondary px-3 text-xs font-medium text-foreground hover:border-foreground/35"
          >
            {guestAlertSent && <Check aria-hidden="true" className="size-3 text-[var(--sight-ok)]" />}
            <span>{guestAlertSent ? (vi ? "Đã báo" : "Sent") : vi ? "Báo khách" : "Notify"}</span>
          </button>
        </div>
      </div>
    )
  }

  // 2. FRIDGE SCAN -> VISUAL A + B + C = FINISHED DISH
  if (slug === "fridge-recipe-waste") {
    const recipes = [
      {
        mode: "skillet" as const,
        nameVi: "Trứng áp chảo cải bó xôi & hành lá",
        nameEn: "Skillet Spinach & Scallion Eggs",
        metaVi: "12 phút · 340 kcal · 24g đạm · Giải cứu cải bó xôi <24h",
        metaEn: "12 min · 340 kcal · 24g protein · Rescues expiring spinach",
      },
      {
        mode: "soup" as const,
        nameVi: "Canh cải bó xôi trứng trần thanh mát",
        nameEn: "Clear Baby Spinach & Egg-Drop Soup",
        metaVi: "10 phút · 215 kcal · 16g đạm · Nấu nhanh 1 nồi nóng",
        metaEn: "10 min · 215 kcal · 16g protein · Quick 1-pot broth",
      },
    ]
    const activeDish = recipes[dishIdx]

    return (
      <div className={shell} data-domain-widget="fridge-abc-recipe">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-foreground">
            <ChefHat aria-hidden="true" className="size-4 text-[var(--sight-ok)]" />
            {vi ? "Ghép nguyên liệu A + B + C" : "Ingredients A + B + C → Dish"}
          </span>
          <div className="inline-flex rounded-full border border-border bg-secondary p-0.5 text-[11.5px]">
            {recipes.map((rc, idx) => (
              <button
                key={rc.nameEn}
                type="button"
                onClick={() => {
                  playSound("tick")
                  setDishIdx(idx as 0 | 1)
                }}
                className={`rounded-full px-2.5 py-0.5 font-medium transition-colors ${
                  dishIdx === idx ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {vi ? `Món ${idx + 1}` : `Dish ${idx + 1}`}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1.15fr)] items-center gap-1.5 py-1">
          <div className="flex min-w-0 flex-col gap-1">
            <img src="/demo/fridge-ing-spinach.jpg" alt="" className="h-11 w-full rounded-lg object-cover" />
            <span className="truncate text-[11.5px] font-medium text-[var(--sight-warning)]">
              {vi ? "Cải bó xôi" : "Spinach"}
            </span>
          </div>
          <Plus aria-hidden="true" className="size-3.5 shrink-0 text-muted-foreground" />
          <div className="flex min-w-0 flex-col gap-1">
            <img src="/demo/fridge-ing-eggs.jpg" alt="" className="h-11 w-full rounded-lg object-cover" />
            <span className="truncate text-[11.5px] font-medium text-foreground">
              {vi ? "Trứng gà" : "Eggs"}
            </span>
          </div>
          <Plus aria-hidden="true" className="size-3.5 shrink-0 text-muted-foreground" />
          <div className="flex min-w-0 flex-col gap-1">
            <img src="/demo/fridge-ing-scallions.jpg" alt="" className="h-11 w-full rounded-lg object-cover" />
            <span className="truncate text-[11.5px] font-medium text-foreground">
              {vi ? "Hành lá" : "Scallions"}
            </span>
          </div>
          <ArrowRight aria-hidden="true" className="size-3.5 shrink-0 text-[var(--sight-ok)]" />
          <div className="flex min-w-0 flex-col gap-1">
            <div className="h-11 w-full overflow-hidden rounded-lg">
              <SynthesizedDishThumb mode={activeDish.mode} />
            </div>
            <span className="truncate text-[11.5px] font-semibold text-[var(--sight-ok)]">
              {vi ? "Món hoàn chỉnh" : "Ready dish"}
            </span>
          </div>
        </div>

        <div className="border-t border-border/70 pt-2">
          <div className="text-[13.5px] font-semibold text-foreground">
            {vi ? activeDish.nameVi : activeDish.nameEn}
          </div>
          <p className="mt-0.5 text-[12.5px] text-muted-foreground">
            {vi ? activeDish.metaVi : activeDish.metaEn}
          </p>
        </div>
      </div>
    )
  }

  // 3. GROCERY SHELF HEALTH AR
  if (slug === "grocery-health-ar") {
    const jars = [
      {
        img: "/demo/grocery-jar-1.jpg",
        nameVi: "Sốt Cà Húng Quế",
        nameEn: "Basil Marinara",
        verdictVi: "Nên chọn",
        verdictEn: "Safe pick",
        tone: "text-[var(--sight-ok)]",
        detailVi: "Cà chua 84% · Dầu olive · Chỉ 2g đường",
        detailEn: "Tomatoes 84% · Olive oil · 2g sugar",
      },
      {
        img: "/demo/grocery-jar-2.jpg",
        nameVi: "Sốt Cà Ngọt Cổ Điển",
        nameEn: "Sweet Pasta Sauce",
        verdictVi: "Tránh dị ứng",
        verdictEn: "Allergen",
        tone: "text-[var(--sight-critical)]",
        detailVi: "Có vết đậu phộng · Si-rô ngô 18g đường",
        detailEn: "Peanut trace · Corn syrup 18g sugar",
      },
      {
        img: "/demo/grocery-jar-3.jpg",
        nameVi: "Sốt Phô Mai Nướng",
        nameEn: "Roasted Cream Sauce",
        verdictVi: "Muối cao",
        verdictEn: "High sodium",
        tone: "text-[var(--sight-warning)]",
        detailVi: "Natri 680mg (34% ngày) · Kem sữa béo",
        detailEn: "Sodium 680mg (34% DV) · Heavy cream",
      },
    ]

    return (
      <div className={shell} data-domain-widget="grocery-ingredients-ar">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-foreground">
            <FlaskConical aria-hidden="true" className="size-4 text-[var(--sight-active)]" />
            {vi ? "Bóc tách thành phần 3 hũ sốt" : "Live ingredient breakdown"}
          </span>
          <span className="text-[11.5px] text-muted-foreground">
            {vi ? "Kiêng đậu phộng" : "Peanut-free"}
          </span>
        </div>

        <div className="flex flex-col divide-y divide-border/70 border-t border-border/70">
          {jars.map((j) => (
            <div key={j.nameEn} className="flex items-center gap-2.5 py-2">
              <img src={j.img} alt="" className="h-10 w-8 shrink-0 rounded object-cover" />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate text-[13px] font-semibold text-foreground">
                    {vi ? j.nameVi : j.nameEn}
                  </span>
                  <span className={`shrink-0 text-[12px] font-semibold ${j.tone}`}>
                    {vi ? j.verdictVi : j.verdictEn}
                  </span>
                </div>
                <p className="truncate text-[12.5px] text-muted-foreground">
                  {vi ? j.detailVi : j.detailEn}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  // 4. HOME GYM 3D POSE COACH
  if (slug === "home-gym-coach") {
    const stats = [
      { labelVi: "Số lần lặp", labelEn: "Reps (Set 3)", val: "8 / 12", sub: "16 kg" },
      { labelVi: "Tốc độ nâng", labelEn: "Mean velocity", val: "0.64 m/s", sub: "VBT" },
      { labelVi: "Lực & công suất", labelEn: "Force · Power", val: "284 N", sub: "245 W" },
      { labelVi: "Độ sâu & tay tạ", labelEn: "Depth & grip", val: "88°", sub: vi ? "Ôm chuẩn" : "Tucked" },
    ]
    return (
      <div className={shell} data-domain-widget="home-gym-vbt">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-foreground">
            <Dumbbell aria-hidden="true" className="size-4 text-[var(--sight-ok)]" />
            {vi ? "Chấm điểm Goblet Squat" : "Goblet Squat VBT Score"}
          </span>
          <span className="font-mono text-[13px] font-semibold text-[var(--sight-ok)] tabular-nums">
            91 / 100
          </span>
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 border-t border-border/70 pt-2.5">
          {stats.map((s) => (
            <div key={s.labelEn} className="flex flex-col">
              <span className="text-[11.5px] text-muted-foreground">{vi ? s.labelVi : s.labelEn}</span>
              <div className="flex items-baseline gap-1.5">
                <span className="font-mono text-[14px] font-semibold text-foreground tabular-nums">{s.val}</span>
                <span className="text-[12px] text-muted-foreground">{s.sub}</span>
              </div>
            </div>
          ))}
        </div>

        <p className="border-t border-border/70 pt-2 text-[12.5px] text-muted-foreground">
          {vi
            ? "Nhắc chỉnh: Gối phải hơi chụm 7° ở đáy nhịp squat — mở nhẹ gối theo mũi chân."
            : "Form cue: Right knee caves 7° inward at bottom — drive knees outward."}
        </p>
      </div>
    )
  }

  // 5. AUTO INSURANCE 60S CLAIM
  if (slug === "insurance-60s-claim") {
    const costLines = [
      { nameVi: "Gò phục hồi móp cản sau (18×12 cm)", nameEn: "Rear bumper reshape (18×12 cm)", cost: "1.450.000₫" },
      { nameVi: "Sơn vi tính bạc 3 lớp & đánh bóng", nameEn: "3-stage metallic paint & labor", cost: "2.800.000₫" },
      { nameVi: "Khấu trừ miễn thường hợp đồng", nameEn: "Policy deductible", cost: "-500.000₫" },
    ]

    return (
      <div className={shell} data-domain-widget="insurance-payout">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-foreground">
            <Coins aria-hidden="true" className="size-4 text-[var(--sight-warning)]" />
            {vi ? "Định giá thiệt hại Mức 2/5" : "Level 2/5 Damage Appraisal"}
          </span>
          <span className="text-[12px] font-medium text-[var(--sight-ok)]">
            {vi ? "Đèn hậu 0₫" : "Lights intact"}
          </span>
        </div>

        <div className="flex flex-col divide-y divide-border/70 border-y border-border/70">
          {costLines.map((c) => (
            <div key={c.nameEn} className="flex items-center justify-between gap-2 py-1.5 text-[13px]">
              <span className="truncate text-foreground">{vi ? c.nameVi : c.nameEn}</span>
              <span className="shrink-0 font-mono font-semibold text-foreground tabular-nums">{c.cost}</span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between gap-2 pt-0.5">
          <div>
            <span className="text-[11.5px] text-muted-foreground">
              {vi ? "Duyệt chi trả ròng" : "Approved net payout"}
            </span>
            <div className="font-mono text-[15px] font-bold text-[var(--sight-ok)] tabular-nums">3.750.000₫</div>
          </div>
          <button
            type="button"
            onClick={() => {
              playSound("confirm")
              setClaimApproved((v) => !v)
            }}
            className="inline-flex h-8 items-center gap-1.5 rounded-full bg-primary px-3.5 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            {claimApproved && <Check aria-hidden="true" className="size-3.5" />}
            <span>{claimApproved ? (vi ? "Đã giải ngân" : "Disbursed") : vi ? "Nhận bồi thường" : "Approve payout"}</span>
          </button>
        </div>
      </div>
    )
  }

  // 6. SPORTS AI REFEREE & RACKET SWING ANALYZER
  if (slug === "sports-ai-referee" || slug === "racket-swing-analyzer") {
    const isReferee = slug === "sports-ai-referee"
    return (
      <div className={shell} data-domain-widget="sports-hawkeye">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-foreground">
            <Trophy aria-hidden="true" className="size-4 text-[var(--sight-warning)]" />
            {isReferee
              ? vi
                ? "Quỹ đạo bóng Hawk-Eye"
                : "Hawk-Eye Ball Trajectory"
              : vi
                ? "Phân tích cú vung vợt"
                : "Swing Arc Biomechanics"}
          </span>
          <span className="font-mono text-[13px] font-semibold text-[var(--sight-ok)] tabular-nums">
            {isReferee ? "68 km/h" : "87 / 100"}
          </span>
        </div>

        <div className="grid grid-cols-2 divide-x divide-border/70 border-t border-border/70 pt-2.5">
          <div className="pr-3">
            <span className="text-[11.5px] text-muted-foreground">
              {isReferee ? (vi ? "Điểm chạm biên" : "Line call") : vi ? "Tốc độ & góc vợt" : "Paddle speed"}
            </span>
            <div className="mt-0.5 font-mono text-[14px] font-semibold text-[var(--sight-warning)]">
              {isReferee ? (vi ? "Ngoài +2.4 cm" : "OUT +2.4 cm") : "74 km/h · 104°"}
            </div>
          </div>
          <div className="pl-3">
            <span className="text-[11.5px] text-muted-foreground">
              {isReferee ? (vi ? "Độ cao & độ xoáy" : "Apex & spin") : vi ? "Điểm cần chỉnh" : "Primary fix"}
            </span>
            <div className="mt-0.5 text-[13.5px] font-semibold text-foreground">
              {isReferee ? "1.84 m · 1420 rpm" : vi ? "Hạ gối thêm 12°" : "Bend knees +12°"}
            </div>
          </div>
        </div>
      </div>
    )
  }

  // 7. PHYSIO REHAB COACH
  if (slug === "physio-rehab-coach") {
    return (
      <div className={shell} data-domain-widget="physio-rom">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-foreground">
            <Activity aria-hidden="true" className="size-4 text-[var(--sight-ok)]" />
            {vi ? "Biên độ duỗi khớp gối (Lần 6/10)" : "Knee Extension ROM (Rep 6/10)"}
          </span>
          <span className="font-mono text-[13px] font-semibold text-[var(--sight-ok)] tabular-nums">
            166° / 165°
          </span>
        </div>
        <div className="grid grid-cols-3 divide-x divide-border/70 border-t border-border/70 pt-2.5">
          <div className="pr-2">
            <span className="text-[11.5px] text-muted-foreground">{vi ? "Góc mở" : "Range"}</span>
            <div className="font-mono text-[14px] font-semibold text-foreground tabular-nums">92°→166°</div>
          </div>
          <div className="px-2">
            <span className="text-[11.5px] text-muted-foreground">{vi ? "Tốc độ" : "Tempo"}</span>
            <div className="font-mono text-[14px] font-semibold text-[var(--sight-ok)] tabular-nums">42°/s</div>
          </div>
          <div className="pl-2">
            <span className="text-[11.5px] text-muted-foreground">{vi ? "Cân xứng" : "Symmetry"}</span>
            <div className="font-mono text-[14px] font-semibold text-foreground tabular-nums">94%</div>
          </div>
        </div>
      </div>
    )
  }

  // 8. KIDS LIVING ENCYCLOPEDIA — Flat, warm, breathable dual discovery sheet (zero nested boxes, zero scrollbar!)
  if (slug === "kids-living-encyclopedia") {
    return (
      <div className={shell} data-domain-widget="kids-bio-pair">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[13.5px] font-semibold text-foreground">
            {vi ? "Khám phá thiên nhiên quanh bé" : "Backyard Nature Discovery"}
          </span>
          <span className="text-[11.5px] font-medium text-muted-foreground">
            {vi ? "Song ngữ VI · EN" : "Bilingual EN · VI"}
          </span>
        </div>

        <div className="flex flex-col divide-y divide-border/70 border-t border-border/70">
          <div className="flex items-start gap-3 py-2.5">
            <Bug aria-hidden="true" className="mt-0.5 size-4.5 shrink-0 text-[var(--sight-warning)]" />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-[13.5px] font-semibold text-foreground">
                  {vi ? "Bọ rùa 7 chấm" : "7-Spot Ladybug"}
                </span>
                <span className="text-[12px] text-muted-foreground">Ladybug · Coccinella</span>
              </div>
              <p className="mt-0.5 text-[12.5px] leading-snug text-muted-foreground">
                {vi
                  ? "Áo đỏ chấm đen báo hiệu cho chim biết, mỗi ngày giúp cây bắt tới 50 con rệp!"
                  : "Bright red spots warn birds away while eating 50 garden aphids every day!"}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 pt-2.5">
            <Leaf aria-hidden="true" className="mt-0.5 size-4.5 shrink-0 text-[var(--sight-ok)]" />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-[13.5px] font-semibold text-foreground">
                  {vi ? "Lá dâm bụt răng cưa" : "Serrated Hibiscus Leaf"}
                </span>
                <span className="text-[12px] text-muted-foreground">Hibiscus · Leaf</span>
              </div>
              <p className="mt-0.5 text-[12.5px] leading-snug text-muted-foreground">
                {vi
                  ? "Mạng gân lá tỏa đều dẫn nước và ánh nắng để nuôi nụ hoa nở rực rỡ."
                  : "Branched leaf veins carry water and sunlight to feed blooming flowers."}
              </p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // 9. SURFACE SCAN DIAGNOSTICS: Skin Dermoscopy & Orchard Leaf Blight
  if (slug === "skin-nail-health-tracker" || slug === "orchard-crop-doctor") {
    const isSkin = slug === "skin-nail-health-tracker"
    return (
      <div className={shell} data-domain-widget="surface-scan-card">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-foreground">
            <ScanLine aria-hidden="true" className="size-4 text-[var(--sight-active)]" />
            {isSkin
              ? vi
                ? "Đối chiếu vi bề mặt da & thước mm"
                : "Surface Scan & 10 mm Calibration"
              : vi
                ? "Quét bề mặt lá & đếm ổ nấm"
                : "Leaf Surface Scan & Lesion Count"}
          </span>
          <span className="font-mono text-[12.5px] font-semibold text-[var(--sight-ok)] tabular-nums">
            {isSkin ? "Ø 2.1 mm · Δ0.0" : vi ? "7 ổ đốm" : "7 lesions"}
          </span>
        </div>
        <p className="border-t border-border/70 pt-2 text-[13px] leading-relaxed text-muted-foreground">
          {isSkin
            ? vi
              ? "Thước chuẩn 10.0 mm đã khóa tỷ lệ · Đường viền đối xứng 96%, kích thước và sắc tố giữ nguyên so với ảnh gốc Tháng 3."
              : "10.0 mm scale locked · 96% border symmetry, diameter and pigment unchanged vs March baseline."
            : vi
              ? "Tách rõ 7 ổ đốm vòng nấm sớm (chiếm 18% diện tích mặt lá). Khuyến nghị tỉa bỏ lá gốc bị bệnh và phun Mancozeb."
              : "Isolated 7 concentric Early Blight spots (18% leaf area). Prune affected lower foliage."}
        </p>
      </div>
    )
  }

  // 10. 3D MEAL CALORIE & MACRO SCAN
  if (slug === "meal-3d-calorie-scan") {
    return (
      <div className={shell} data-domain-widget="meal-3d-macros">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-foreground">
            <Utensils aria-hidden="true" className="size-4 text-[var(--sight-active)]" />
            {vi ? "Thể tích quét 3D (680 ml)" : "3D Mesh Volume (680 ml)"}
          </span>
          <span className="font-mono text-[14px] font-bold text-[var(--sight-ok)] tabular-nums">542 kcal</span>
        </div>
        <div className="grid grid-cols-3 divide-x divide-border/70 border-t border-border/70 pt-2.5">
          <div className="pr-2">
            <span className="text-[11.5px] text-muted-foreground">{vi ? "Chất đạm" : "Protein"}</span>
            <div className="font-mono text-[14px] font-semibold text-[var(--sight-ok)]">34 g</div>
          </div>
          <div className="px-2">
            <span className="text-[11.5px] text-muted-foreground">{vi ? "Tinh bột" : "Carbs"}</span>
            <div className="font-mono text-[14px] font-semibold text-foreground">62 g</div>
          </div>
          <div className="pl-2">
            <span className="text-[11.5px] text-muted-foreground">{vi ? "Chất béo" : "Fat"}</span>
            <div className="font-mono text-[14px] font-semibold text-foreground">16 g</div>
          </div>
        </div>
      </div>
    )
  }

  // 11. WAREHOUSE ROBOT: Verified Staff Identity + Rack SKU Inventory Count (single flat card)
  if (slug === "warehouse-robot-supervision") {
    return (
      <div className={shell} data-domain-widget="warehouse-robot">
        <div className="flex items-center gap-3">
          <PortraitFaceBadge variant="warehouse" accent="#4ADE80" matchPct="99%" />
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <span className="truncate text-[14px] font-semibold text-foreground">
                Trần Quốc Huy · <span className="font-mono text-[12px] text-muted-foreground">#WH-204</span>
              </span>
              <span className="shrink-0 font-mono text-[12px] font-medium text-[var(--sight-ok)] tabular-nums">
                4.2 m
              </span>
            </div>
            <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[12.5px] text-muted-foreground">
              <span className="inline-flex items-center gap-1">
                <Clock3 aria-hidden="true" className="size-3.5" />
                {vi ? "Ca Sáng · 5g18p" : "Shift A · 5h18m"}
              </span>
              <span className="inline-flex items-center gap-1">
                <MapPin aria-hidden="true" className="size-3.5" />
                {vi ? "Nhân viên kiểm kho · Lối 12" : "Inventory Picker · Aisle 12"}
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 divide-x divide-border/70 border-t border-border/70 pt-3">
          <div className="pr-3">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-foreground">
                <Boxes aria-hidden="true" className="size-3.5 text-[var(--sight-active)]" />
                {vi ? "Kệ trái L-12" : "Rack L-12"}
              </span>
              <span className="font-mono text-[13px] font-semibold text-[var(--sight-ok)] tabular-nums">48</span>
            </div>
            <p className="mt-0.5 text-[12.5px] text-muted-foreground">
              {vi ? "Nguồn 24V · Đầy kệ" : "24V Power · Full"}
            </p>
          </div>
          <div className="pl-3">
            <div className="flex items-center justify-between">
              <span className="text-[12.5px] font-semibold text-foreground">
                {vi ? "Kệ phải R-12" : "Rack R-12"}
              </span>
              <span className="font-mono text-[13px] font-semibold text-[var(--sight-active)] tabular-nums">64</span>
            </div>
            <p className="mt-0.5 text-[12.5px] text-muted-foreground">
              {vi ? "Vỏ cảm biến IoT · Trống 2 ô" : "IoT Enclosures · 2 open"}
            </p>
          </div>
        </div>
      </div>
    )
  }

  // 12. CONSTRUCTION SAFETY & PROGRESS (single flat divided roster card)
  if (slug === "construction-safety-progress") {
    const workers = [
      {
        id: "#CW-108",
        name: "Lê Văn Hùng",
        roleVi: "Thợ hàn Khu B · 7g20p",
        roleEn: "Welder Zone B · 7h20m",
        variant: "welder" as const,
        match: "99%",
        warn: true,
        statusVi: "Hàn cách phuy 1.8m · Dưới vùng cẩu",
        statusEn: "Hot-work 1.8m from drums · Crane zone",
      },
      {
        id: "#CW-114",
        name: "Nguyễn Minh Tuấn",
        roleVi: "Tổ trưởng sắt T5 · 7g35p",
        roleEn: "Rebar Lead L5 · 7h35m",
        variant: "foreman" as const,
        match: "99%",
        warn: false,
        statusVi: "Đủ mũ + dây an toàn · 14.2 m²/giờ",
        statusEn: "Full PPE + harness · 14.2 m²/hr",
      },
      {
        id: "#CW-129",
        name: "Phạm Hoàng Nam",
        roleVi: "Lái cẩu tháp #02 · 7g05p",
        roleEn: "Tower Crane #02 · 7h05m",
        variant: "crane" as const,
        match: "98%",
        warn: false,
        statusVi: "Đã khóa quay ngang khi có người dưới tải",
        statusEn: "Slew-lock active while crew below hook",
      },
    ]

    return (
      <div className={shell} data-domain-widget="construction-workforce">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-foreground">
            <HardHat aria-hidden="true" className="size-4 text-[var(--sight-warning)]" />
            {vi ? "Danh sách ca trực & hiệu suất" : "Crew Roster & Safety"}
          </span>
          <span className="inline-flex items-center gap-1 font-mono text-[12px] font-semibold text-[var(--sight-ok)] tabular-nums">
            <TrendingUp aria-hidden="true" className="size-3.5" />
            93% · AT 84
          </span>
        </div>

        <div className="flex flex-col divide-y divide-border/70 border-t border-border/70">
          {workers.map((w) => (
            <div key={w.id} className="flex items-start gap-2.5 py-2.5 first:pt-2.5 last:pb-0">
              <PortraitFaceBadge
                variant={w.variant}
                accent={w.warn ? "#FBBF24" : "#4ADE80"}
                matchPct={w.match}
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate text-[13.5px] font-semibold text-foreground">{w.name}</span>
                  <span className="shrink-0 font-mono text-[11.5px] text-muted-foreground">{w.id}</span>
                </div>
                <div className="text-[12px] text-muted-foreground">{vi ? w.roleVi : w.roleEn}</div>
                <p className={`mt-0.5 text-[12.5px] font-medium ${w.warn ? "text-[var(--sight-warning)]" : "text-[var(--sight-ok)]"}`}>
                  {vi ? w.statusVi : w.statusEn}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  // 13. RETAIL SUPERMARKET
  if (slug === "retail-store-operations") {
    return (
      <div className={shell} data-domain-widget="retail-smart-pos">
        <div className="flex items-center gap-3">
          <PortraitFaceBadge variant="cashier" accent="#818CF8" matchPct="99%" />
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <span className="truncate text-[13.5px] font-semibold text-foreground">
                {vi ? "Thu ngân Quầy 2: Nguyễn Thu Minh" : "Lane 2: Nguyen Thu Minh"}
              </span>
              <span className="font-mono text-[12px] text-[var(--sight-ok)]">#CS-04</span>
            </div>
            <div className="mt-0.5 text-[12.5px] text-muted-foreground">
              {vi ? "Trực 3 giờ 42 phút · Tốc độ 24 món/phút" : "On duty 3h 42m · 24 items/min"}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 divide-x divide-border/70 border-t border-border/70 pt-3">
          <div className="pr-3">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-foreground">
                <UserCheck aria-hidden="true" className="size-3.5 text-[var(--sight-ok)]" />
                {vi ? "Khách A" : "Shopper A"}
              </span>
              <span className="font-mono text-[13px] font-semibold text-[var(--sight-ok)]">5 / 5</span>
            </div>
            <p className="mt-0.5 text-[12.5px] text-muted-foreground">
              {vi ? "Khớp đủ hóa đơn POS" : "All 5 items billed"}
            </p>
          </div>
          <div className="pl-3">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-foreground">
                <ShoppingCart aria-hidden="true" className="size-3.5 text-[var(--sight-warning)]" />
                {vi ? "Khách B" : "Shopper B"}
              </span>
              <span className="font-mono text-[13px] font-semibold text-[var(--sight-warning)]">4 / 5</span>
            </div>
            <p className="mt-0.5 text-[12.5px] font-medium text-[var(--sight-warning)]">
              {vi ? "Sót 1 gói dưới đáy xe" : "1 item under cart"}
            </p>
          </div>
        </div>
      </div>
    )
  }

  // 14. LUXURY LEATHER MACRO AUTH & DEBOSSED BRAND IDENTIFICATION ("SOHN")
  if (slug === "luxury-auth-check") {
    const checks = [
      {
        icon: "type" as const,
        labelVi: "Logo dập chìm SOHN & giãn chữ",
        labelEn: "Debossed SOHN wordmark & kerning",
        val: "98.8%",
      },
      {
        icon: "scan" as const,
        labelVi: "Vân da Pebble tự nhiên (14.2 hạt/cm²)",
        labelEn: "Natural pebble calfskin topology",
        val: "98.4%",
      },
      {
        icon: "check" as const,
        labelVi: "Chỉ yên ngựa 9.2 mũi/inch · nghiêng 18°",
        labelEn: "Saddle stitch 9.2 SPI · 18° slant",
        val: "99.1%",
      },
      {
        icon: "lock" as const,
        labelVi: "Khóa xoay kim loại Palladium vát CNC",
        labelEn: "Palladium CNC turn-lock chamfer",
        val: "97.6%",
      },
    ]

    return (
      <div className={shell} data-domain-widget="luxury-macro-auth">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <Award aria-hidden="true" className="size-5 shrink-0 text-[var(--sight-warning)]" />
            <div>
              <div className="text-[14px] font-semibold text-foreground">
                {vi ? "Thương hiệu: " : "Identified Brand: "}
                <span className="font-mono text-[var(--sight-warning)]">SOHN</span>
              </div>
              <div className="text-[12px] text-muted-foreground">
                {vi ? "Da Pebble Calfskin · Khóa xoay Palladium" : "Pebble Calfskin · Palladium Clasp"}
              </div>
            </div>
          </div>
          <span className="shrink-0 font-mono text-[12.5px] font-semibold text-[var(--sight-ok)] tabular-nums">
            {vi ? "Chính hãng 98.6%" : "Auth 98.6%"}
          </span>
        </div>

        <div className="flex flex-col divide-y divide-border/70 border-t border-border/70">
          {checks.map((c) => (
            <div key={c.labelEn} className="flex items-center justify-between gap-2 py-1.5 text-[12.5px]">
              <span className="inline-flex min-w-0 items-center gap-2 text-foreground">
                {c.icon === "type" ? (
                  <Type aria-hidden="true" className="size-3.5 shrink-0 text-[var(--sight-warning)]" />
                ) : c.icon === "scan" ? (
                  <ScanLine aria-hidden="true" className="size-3.5 shrink-0 text-[var(--sight-active)]" />
                ) : c.icon === "lock" ? (
                  <Lock aria-hidden="true" className="size-3.5 shrink-0 text-[var(--sight-active)]" />
                ) : (
                  <ShieldCheck aria-hidden="true" className="size-3.5 shrink-0 text-[var(--sight-ok)]" />
                )}
                <span className="truncate">{vi ? c.labelVi : c.labelEn}</span>
              </span>
              <span className="shrink-0 font-mono font-semibold text-[var(--sight-ok)] tabular-nums">{c.val}</span>
            </div>
          ))}
        </div>
      </div>
    )
  }

  // 15. VOCATIONAL PCB SOLDERING COACH
  if (slug === "vocational-training-coach") {
    return (
      <div className={shell} data-domain-widget="pcb-solder-verify">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-foreground">
            <Wrench aria-hidden="true" className="size-4 text-[var(--sight-ok)]" />
            {vi ? "Chân Đi-ốt D1 → Lỗ hàn R4 (Bo PCB)" : "Diode D1 Lead → PCB Pad R4"}
          </span>
          <span className="font-mono text-[12.5px] font-semibold text-[var(--sight-ok)]">±0.2 mm</span>
        </div>
        <p className="border-t border-border/70 pt-2 text-[13px] leading-relaxed text-muted-foreground">
          {vi
            ? "Chân linh kiện xỏ đúng tâm lỗ đồng R4 · Mũi hàn 350°C nghiêng chuẩn 45° tiếp xúc đồng thời cả chân và pad."
            : "Axial lead seated in plated hole R4 · 350°C iron tip angled at 45° heating both lead and pad."}
        </p>
      </div>
    )
  }

  // 16. MUSIC INSTRUMENT TUTOR
  if (slug === "music-instrument-tutor") {
    const notes = [
      { note: "C4", viName: "Đô · Ngón trỏ (Ngăn 1)", enName: "Index · B1", ok: true },
      { note: "E3", viName: "Mi · Ngón giữa (Ngăn 2)", enName: "Middle · D2", ok: true },
      { note: "G3", viName: "Sol · Dây 3 buông", enName: "Open G string", ok: true },
      { note: "C3", viName: "Đô · Áp út (nâng nhẹ)", enName: "Ring · A3 (arch)", ok: false },
    ]
    return (
      <div className={shell} data-domain-widget="guitar-chord-notes">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-foreground">
            <Music aria-hidden="true" className="size-4 text-[var(--sight-ok)]" />
            {vi ? "Hợp âm Đô trưởng (C Major)" : "C Major Chord Notes"}
          </span>
          <span className="font-mono text-[12.5px] font-semibold text-[var(--sight-ok)] tabular-nums">
            261.6 Hz
          </span>
        </div>
        <div className="grid grid-cols-2 gap-x-3 gap-y-2 border-t border-border/70 pt-2.5">
          {notes.map((n) => (
            <div key={n.note} className="flex items-center gap-2">
              <span
                className={`font-mono text-[12.5px] font-bold ${
                  n.ok ? "text-[var(--sight-ok)]" : "text-[var(--sight-warning)]"
                }`}
              >
                {n.note}
              </span>
              <span className="truncate text-[12.5px] text-muted-foreground">
                {vi ? n.viName : n.enName}
              </span>
            </div>
          ))}
        </div>
      </div>
    )
  }

  void BadgeCheck
  void Gauge

  return null
}
