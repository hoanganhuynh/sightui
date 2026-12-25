"use client"

import { useEffect, useId, useState, type RefObject } from "react"
import { fitRect, type Detection, type Size } from "@/registry/sightui/lib/sightui"
import type { VisionModeId } from "@/lib/use-case-taxonomy"
import { cn } from "@/lib/utils"

type FitOption = "contain" | "cover" | "fill"

function readSourceSize(el: HTMLVideoElement | HTMLImageElement | null): Size {
  if (!el) return { width: 0, height: 0 }
  if ("videoWidth" in el && el.videoWidth > 0) {
    return { width: el.videoWidth, height: el.videoHeight }
  }
  if ("naturalWidth" in el && el.naturalWidth > 0) {
    return { width: el.naturalWidth, height: el.naturalHeight }
  }
  return { width: el.clientWidth, height: el.clientHeight }
}

type NormBox = [number, number, number, number]

function primaryRegion(detections: Detection[], fallback: NormBox): NormBox {
  if (detections.length === 0) return fallback
  // Pick the most prominent high-confidence focal region
  let best = detections[0]
  let bestScore = best.confidence * (0.4 + best.box[2] * best.box[3])
  for (let i = 1; i < detections.length; i++) {
    const d = detections[i]
    const s = d.confidence * (0.4 + d.box[2] * d.box[3])
    if (s > bestScore) {
      best = d
      bestScore = s
    }
  }
  return best.box
}

/**
 * Pure-geometry SVG renderer (zero <text> elements so DetectionOverlay labels never collide)
 * driving 6 context-adaptive Camera AI visual primitives with real-time motion.
 */
function VisionGeometry({
  mode,
  box,
  secondaryBox,
  uid,
}: {
  mode: VisionModeId
  box: NormBox
  secondaryBox?: NormBox
  uid: string
}) {
  // Work in a 1000×1000 normalized coordinate system mapped to the fitted media viewport
  const x = box[0] * 1000
  const y = box[1] * 1000
  const w = Math.max(120, box[2] * 1000)
  const h = Math.max(120, box[3] * 1000)
  const cx = x + w / 2
  const cy = y + h / 2

  const sx = secondaryBox ? secondaryBox[0] * 1000 : cx + w * 0.28
  const sy = secondaryBox ? secondaryBox[1] * 1000 : cy - h * 0.22
  const sw = secondaryBox ? Math.max(90, secondaryBox[2] * 1000) : w * 0.45
  const sh = secondaryBox ? Math.max(90, secondaryBox[3] * 1000) : h * 0.45
  const scx = sx + sw / 2
  const scy = sy + sh / 2

  if (mode === "laser-contour") {
    // Organic 8-point segmentation contour hugging inside the target box + sweeping optical laser beam
    const pts = [
      [cx - w * 0.42, cy - h * 0.16],
      [cx - w * 0.22, cy - h * 0.42],
      [cx + w * 0.18, cy - h * 0.44],
      [cx + w * 0.44, cy - h * 0.18],
      [cx + w * 0.40, cy + h * 0.24],
      [cx + w * 0.14, cy + h * 0.43],
      [cx - w * 0.24, cy + h * 0.39],
      [cx - w * 0.45, cy + h * 0.14],
    ]
      .map(([px, py]) => `${px.toFixed(1)},${py.toFixed(1)}`)
      .join(" ")

    return (
      <g>
        <defs>
          <linearGradient id={`laser-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0" />
            <stop offset="75%" stopColor="#38BDF8" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.85" />
          </linearGradient>
        </defs>

        {/* Sweeping laser scan band across inspection area */}
        <g className="sight-vision-laser">
          <rect
            x={Math.max(20, x - 60)}
            y={Math.max(20, y - 40)}
            width={Math.min(960, w + 120)}
            height={68}
            fill={`url(#laser-${uid})`}
          />
          <line
            x1={Math.max(20, x - 60)}
            y1={Math.max(20, y - 40) + 68}
            x2={Math.min(980, x + w + 60)}
            y2={Math.max(20, y - 40) + 68}
            stroke="#38BDF8"
            strokeWidth="2.4"
          />
        </g>

        {/* Organic segmentation contour polygon */}
        <polygon
          points={pts}
          fill="rgba(56, 189, 248, 0.10)"
          stroke="#38BDF8"
          strokeWidth="2.2"
          strokeLinejoin="round"
          strokeDasharray="10 6"
          className="sight-vision-dash"
        />

        {/* Micro-surface inspection target rings */}
        <circle
          cx={scx}
          cy={scy}
          r={Math.min(sw, sh) * 0.28}
          fill="none"
          stroke="#38BDF8"
          strokeWidth="1.6"
          className="sight-vision-pulse"
        />
        <circle cx={scx} cy={scy} r="4.5" fill="#38BDF8" />
        <line
          x1={scx - 16}
          y1={scy}
          x2={scx + 16}
          y2={scy}
          stroke="#38BDF8"
          strokeWidth="1.4"
          strokeOpacity="0.75"
        />
        <line
          x1={scx}
          y1={scy - 16}
          x2={scx}
          y2={scy + 16}
          stroke="#38BDF8"
          strokeWidth="1.4"
          strokeOpacity="0.75"
        />
      </g>
    )
  }

  if (mode === "mesh-3d") {
    // Perspective 3D wireframe surface mesh warped over the object/room + dimension measurement arrows
    const rows = 5
    const cols = 6
    const topInset = w * 0.12
    const meshLines: string[] = []

    for (let r = 0; r <= rows; r++) {
      const t = r / rows
      const rowY = y + h * (0.12 + t * 0.78)
      const inset = topInset * (1 - t)
      const leftX = x + inset
      const rightX = x + w - inset
      const arch = Math.sin(t * Math.PI) * (h * 0.06)
      meshLines.push(
        `M ${leftX.toFixed(1)} ${rowY.toFixed(1)} Q ${cx.toFixed(1)} ${(rowY - arch).toFixed(1)} ${rightX.toFixed(1)} ${rowY.toFixed(1)}`
      )
    }

    for (let c = 0; c <= cols; c++) {
      const u = c / cols
      const topX = x + topInset + (w - topInset * 2) * u
      const botX = x + w * u
      const topY = y + h * 0.12
      const botY = y + h * 0.9
      meshLines.push(`M ${topX.toFixed(1)} ${topY.toFixed(1)} L ${botX.toFixed(1)} ${botY.toFixed(1)}`)
    }

    const rulerY = Math.min(965, y + h + 24)

    return (
      <g className="sight-vision-mesh">
        <defs>
          <radialGradient id={`meshglow-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#A78BFA" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#A78BFA" stopOpacity="0" />
          </radialGradient>
        </defs>

        <ellipse cx={cx} cy={cy} rx={w * 0.48} ry={h * 0.42} fill={`url(#meshglow-${uid})`} />

        {meshLines.map((d, idx) => (
          <path
            key={idx}
            d={d}
            fill="none"
            stroke="#C4B5FD"
            strokeWidth="1.5"
            strokeOpacity="0.72"
          />
        ))}

        {/* Volumetric contour rings */}
        <ellipse
          cx={cx}
          cy={cy}
          rx={w * 0.34}
          ry={h * 0.22}
          fill="none"
          stroke="#A78BFA"
          strokeWidth="1.8"
          strokeDasharray="8 5"
          className="sight-vision-dash"
        />

        {/* Architectural laser dimension line */}
        <line x1={x} y1={rulerY} x2={x + w} y2={rulerY} stroke="#E9D5FF" strokeWidth="1.8" />
        <line x1={x} y1={rulerY - 8} x2={x} y2={rulerY + 8} stroke="#E9D5FF" strokeWidth="2" />
        <line x1={x + w} y1={rulerY - 8} x2={x + w} y2={rulerY + 8} stroke="#E9D5FF" strokeWidth="2" />
      </g>
    )
  }

  if (mode === "pose-trajectory") {
    // Articulated biomechanical skeleton + joint-angle protractor arc + smooth swing/motion trajectory ribbon
    const p1: [number, number] = [cx - w * 0.16, y + h * 0.18]
    const joint: [number, number] = [cx + w * 0.04, cy + h * 0.04]
    const p3: [number, number] = [cx + w * 0.32, y + h * 0.76]
    const p4: [number, number] = [scx, scy]

    return (
      <g>
        <defs>
          <linearGradient id={`arc-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#34D399" stopOpacity="0.1" />
            <stop offset="60%" stopColor="#34D399" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#6EE7B7" stopOpacity="1" />
          </linearGradient>
        </defs>

        {/* Curved motion trajectory ribbon */}
        <path
          d={`M ${(x - w * 0.08).toFixed(1)} ${(cy + h * 0.28).toFixed(1)} Q ${(cx - w * 0.06).toFixed(1)} ${(y - h * 0.14).toFixed(1)} ${(x + w * 1.04).toFixed(1)} ${(cy - h * 0.12).toFixed(1)}`}
          fill="none"
          stroke={`url(#arc-${uid})`}
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray="14 8"
          className="sight-vision-dash"
        />

        {/* Bone segments */}
        <line x1={p1[0]} y1={p1[1]} x2={joint[0]} y2={joint[1]} stroke="#34D399" strokeWidth="2.8" strokeLinecap="round" />
        <line x1={joint[0]} y1={joint[1]} x2={p3[0]} y2={p3[1]} stroke="#34D399" strokeWidth="2.8" strokeLinecap="round" />
        <line x1={joint[0]} y1={joint[1]} x2={p4[0]} y2={p4[1]} stroke="#6EE7B7" strokeWidth="2" strokeDasharray="5 4" />

        {/* Joint-angle protractor wedge */}
        <circle
          cx={joint[0]}
          cy={joint[1]}
          r={Math.min(w, h) * 0.16}
          fill="rgba(52, 211, 153, 0.14)"
          stroke="#6EE7B7"
          strokeWidth="1.8"
          strokeDasharray="6 4"
        />

        {/* Articulated joint landmarks */}
        {[p1, joint, p3, p4].map(([jx, jy], idx) => (
          <g key={idx}>
            <circle cx={jx} cy={jy} r="10" fill="rgba(52, 211, 153, 0.22)" className="sight-vision-pulse" />
            <circle cx={jx} cy={jy} r="5" fill="#ECFDF5" stroke="#10B981" strokeWidth="2" />
          </g>
        ))}
      </g>
    )
  }

  if (mode === "zone-thermal") {
    // Perspective floor zone polygon + thermal/dwell concentric radar rings + directional flow vector spline
    const poly = [
      [Math.max(30, x - w * 0.08), Math.min(960, y + h * 0.96)],
      [Math.max(60, x + w * 0.08), Math.max(80, y + h * 0.26)],
      [Math.min(940, x + w * 0.92), Math.max(80, y + h * 0.26)],
      [Math.min(970, x + w * 1.08), Math.min(960, y + h * 0.96)],
    ]
      .map(([px, py]) => `${px.toFixed(1)},${py.toFixed(1)}`)
      .join(" ")

    return (
      <g>
        <defs>
          <radialGradient id={`heat-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#EF4444" stopOpacity="0.34" />
            <stop offset="55%" stopColor="#FBBF24" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#FBBF24" stopOpacity="0" />
          </radialGradient>
        </defs>

        <polygon
          points={poly}
          fill="rgba(251, 191, 36, 0.08)"
          stroke="#FBBF24"
          strokeWidth="2"
          strokeDasharray="10 6"
          className="sight-vision-dash"
        />

        {/* Hotspot / dwell radar glow */}
        <circle cx={scx} cy={scy} r={Math.min(w, h) * 0.36} fill={`url(#heat-${uid})`} />
        <circle
          cx={scx}
          cy={scy}
          r={Math.min(w, h) * 0.22}
          fill="none"
          stroke="#FBBF24"
          strokeWidth="1.8"
          className="sight-vision-pulse"
        />

        {/* Flow vector spline */}
        <path
          d={`M ${(x + w * 0.14).toFixed(1)} ${(y + h * 0.84).toFixed(1)} C ${(cx - w * 0.12).toFixed(1)} ${(cy + h * 0.1).toFixed(1)}, ${(cx + w * 0.14).toFixed(1)} ${(cy - h * 0.08).toFixed(1)}, ${scx.toFixed(1)} ${scy.toFixed(1)}`}
          fill="none"
          stroke="#FDE68A"
          strokeWidth="2.6"
          strokeDasharray="8 6"
          className="sight-vision-dash"
        />
      </g>
    )
  }

  if (mode === "ar-spatial") {
    // Glowing spatial AR halo ring + curved 3D action pointer arrow + tethered spatial callout line
    const r = Math.max(36, Math.min(w, h) * 0.26)
    return (
      <g>
        {/* Outer rotating/pulsing AR target lock ring */}
        <circle
          cx={cx}
          cy={cy}
          r={r * 1.28}
          fill="none"
          stroke="#60A5FA"
          strokeWidth="1.8"
          strokeDasharray="12 8"
          className="sight-vision-dash"
        />
        <circle
          cx={cx}
          cy={cy}
          r={r * 0.86}
          fill="rgba(96, 165, 250, 0.12)"
          stroke="#93C5FD"
          strokeWidth="2.2"
          className="sight-vision-pulse"
        />

        {/* 3D AR action vector arc + arrowhead */}
        <path
          d={`M ${(cx - r * 1.55).toFixed(1)} ${(cy - r * 0.5).toFixed(1)} Q ${(cx - r * 0.65).toFixed(1)} ${(cy - r * 1.45).toFixed(1)} ${(cx - r * 0.1).toFixed(1)} ${(cy - r * 0.92).toFixed(1)}`}
          fill="none"
          stroke="#38BDF8"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <polygon
          points={`${(cx - r * 0.05).toFixed(1)},${(cy - r * 0.86).toFixed(1)} ${(cx - r * 0.34).toFixed(1)},${(cy - r * 0.95).toFixed(1)} ${(cx - r * 0.14).toFixed(1)},${(cy - r * 1.18).toFixed(1)}`}
          fill="#38BDF8"
        />

        {/* Tethered callout pin line to secondary feature */}
        <circle cx={cx} cy={cy} r="5" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="2" />
        <polyline
          points={`${cx.toFixed(1)},${cy.toFixed(1)} ${(cx + r * 0.95).toFixed(1)},${(cy - r * 0.95).toFixed(1)} ${(Math.min(940, cx + r * 1.65)).toFixed(1)},${(cy - r * 0.95).toFixed(1)}`}
          fill="none"
          stroke="#93C5FD"
          strokeWidth="1.8"
        />
        <circle cx={Math.min(940, cx + r * 1.65)} cy={cy - r * 0.95} r="4" fill="#60A5FA" />
      </g>
    )
  }

  // lidar-corridor: Forward driving / robot clearance trapezoid + animated distance chevrons
  const apexY = Math.max(260, Math.min(540, cy))
  const leftNear = 170
  const rightNear = 830
  const leftFar = Math.max(280, cx - 120)
  const rightFar = Math.min(720, cx + 120)

  return (
    <g>
      <defs>
        <linearGradient id={`lane-${uid}`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#2DD4BF" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#2DD4BF" stopOpacity="0.02" />
        </linearGradient>
      </defs>

      <polygon
        points={`${leftNear},960 ${leftFar},${apexY} ${rightFar},${apexY} ${rightNear},960`}
        fill={`url(#lane-${uid})`}
      />
      <line x1={leftNear} y1={960} x2={leftFar} y2={apexY} stroke="#2DD4BF" strokeWidth="2.4" strokeOpacity="0.85" />
      <line x1={rightNear} y1={960} x2={rightFar} y2={apexY} stroke="#2DD4BF" strokeWidth="2.4" strokeOpacity="0.85" />

      {/* Distance horizon rungs */}
      {[0.28, 0.56, 0.82].map((t, idx) => {
        const ry = apexY + (960 - apexY) * t
        const lx = leftFar + (leftNear - leftFar) * t
        const rx = rightFar + (rightNear - rightFar) * t
        return (
          <line
            key={idx}
            x1={lx}
            y1={ry}
            x2={rx}
            y2={ry}
            stroke="#5EEAD4"
            strokeWidth="1.4"
            strokeDasharray="8 6"
            strokeOpacity="0.65"
          />
        )
      })}

      {/* Forward-flowing guidance chevrons */}
      {[0.38, 0.62, 0.84].map((t, idx) => {
        const cyRow = apexY + (940 - apexY) * t
        const half = 28 + t * 44
        const mid = (leftFar + rightFar) / 2 + (500 - (leftFar + rightFar) / 2) * t
        return (
          <polyline
            key={idx}
            points={`${mid - half},${cyRow + 18} ${mid},${cyRow - 12} ${mid + half},${cyRow + 18}`}
            fill="none"
            stroke="#99F6E4"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="sight-vision-chevron"
            style={{ animationDelay: `${idx * 180}ms` }}
          />
        )
      })}
    </g>
  )
}

/**
 * Full live media-synchronized Adaptive Vision Overlay for UseCaseSceneView and HeroSection.
 */
export function AdaptiveVisionOverlay({
  media,
  mode,
  detections,
  fit = "contain",
  className,
}: {
  media: RefObject<HTMLVideoElement | HTMLImageElement | null>
  mode: VisionModeId
  detections: Detection[]
  fit?: FitOption
  className?: string
}) {
  const uid = useId().replace(/:/g, "")
  const [container, setContainer] = useState<Size>({ width: 0, height: 0 })
  const [source, setSource] = useState<Size>({ width: 0, height: 0 })

  useEffect(() => {
    const el = media.current
    if (!el) return
    const sync = () => {
      setContainer({ width: el.clientWidth, height: el.clientHeight })
      setSource(readSourceSize(el))
    }
    sync()
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(sync) : null
    ro?.observe(el)
    el.addEventListener("loadedmetadata", sync)
    el.addEventListener("loadeddata", sync)
    el.addEventListener("load", sync)
    return () => {
      ro?.disconnect()
      el.removeEventListener("loadedmetadata", sync)
      el.removeEventListener("loadeddata", sync)
      el.removeEventListener("load", sync)
    }
  }, [media])

  const fallbackRect = { x: 0, y: 0, width: container.width, height: container.height }
  const rect =
    container.width > 0 && container.height > 0 && source.width > 0 && source.height > 0
      ? (fitRect(source, container, fit) ?? fallbackRect)
      : fallbackRect

  const box = primaryRegion(detections, [0.22, 0.2, 0.56, 0.58])
  const secondary = detections.length > 1 ? detections[1]?.box : undefined

  return (
    <div
      aria-hidden="true"
      data-adaptive-vision={mode}
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      {rect.width > 0 && rect.height > 0 && (
        <svg
          aria-hidden="true"
          viewBox="0 0 1000 1000"
          preserveAspectRatio="none"
          style={{
            position: "absolute",
            left: rect.x,
            top: rect.y,
            width: rect.width,
            height: rect.height,
          }}
        >
          <VisionGeometry mode={mode} box={box} secondaryBox={secondary} uid={uid} />
        </svg>
      )}
    </div>
  )
}

/**
 * Lightweight, card-thumbnail Adaptive Vision motion preview so every UseCaseCard
 * visually expresses its scenario-specific AI vision layer (mesh, laser, pose, thermal, AR, corridor).
 */
export function AdaptiveVisionThumbPreview({
  mode,
  className,
}: {
  mode: VisionModeId
  className?: string
}) {
  const uid = useId().replace(/:/g, "")
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1000 1000"
      preserveAspectRatio="none"
      className={cn(
        "pointer-events-none absolute inset-0 h-full w-full opacity-75 transition-opacity duration-300 group-hover:opacity-100",
        className
      )}
    >
      <VisionGeometry
        mode={mode}
        box={[0.22, 0.22, 0.56, 0.56]}
        secondaryBox={[0.42, 0.34, 0.24, 0.26]}
        uid={`thumb-${uid}`}
      />
    </svg>
  )
}
