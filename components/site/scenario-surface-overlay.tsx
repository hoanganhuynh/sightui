"use client"

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react"
import { motion } from "motion/react"
import {
  humanizeDetectionLabel,
  humanizeDetectionNote,
} from "@/lib/humanize-detection"
import { useLang, type Lang } from "@/lib/i18n"
import { cn } from "@/lib/utils"
import { arrangeLabels, textWidth } from "@/registry/sightui/lib/label-layout"
import {
  boxToView,
  fitRect,
  type Detection,
  type Fit,
  type Rect,
  type Size,
} from "@/registry/sightui/lib/sightui"

export type OverlayAudience = "user" | "agent"

export type SurfaceVisualMode =
  | "facial-contour"
  | "pose-stick"
  | "sports-hawk-eye"
  | "object-highlight"
  | "grocery-ar"
  | "surface-scan"
  | "defect-trace"
  | "pcb-solder"
  | "guitar-chord"
  | "hand-kinematics"
  | "thermal-isotherm"
  | "macro-grain"
  | "volume-mesh"
  | "spatial-3d-map"
  | "ar-pin"
  | "surgical-hud"

const SCENARIO_SURFACE_MODE: Record<string, SurfaceVisualMode> = {
  // Anatomical facial profile contour, InsightFace-style friendly 3D cheekbone/jawline mesh & 3D pose visor
  "clinic-treatment-tracking": "facial-contour",

  // True pixel-aligned connected anatomical stick-skeletons (dạng que) + live joint goniometer / force vector
  "physio-rehab-coach": "pose-stick",
  "home-gym-coach": "pose-stick",
  "presentation-speech-coach": "pose-stick",
  "senior-care-virtual-nurse": "pose-stick",

  // Hawk-Eye parabolic ball flight arc + comet trail + player stick-skeletons + court baseline laser
  "sports-ai-referee": "sports-hawk-eye",
  "racket-swing-analyzer": "sports-hawk-eye",

  // Perspective 3D object highlight (tilted desk paper, charger cord, minibar bottles & consumed slots)
  "hotel-room-inspection": "object-highlight",
  "resale-pricing-listing": "object-highlight",

  // Multi-item AR health/ingredient/freshness capsules + surgical HUD readouts on every jar/shelf item
  "grocery-health-ar": "grocery-ar",
  "fridge-recipe-waste": "grocery-ar",

  // Active laser surface scan beam highlighting micro-lesions, skin ROI + mm ruler, and car dent valuation
  "skin-nail-health-tracker": "surface-scan",
  "orchard-crop-doctor": "surface-scan",
  "insurance-60s-claim": "surface-scan",

  // Jagged wall crack fracture trace + organic hatched moisture/blister stain segmentation
  "apartment-defect-inspection": "defect-trace",

  // Precision PCB through-hole soldering alignment (Diode D1 lead -> Pad R4 + 45° iron tip)
  "vocational-training-coach": "pcb-solder",

  // Anatomical downward fretting fingers + live musical note badges (C3 · E3 · G3 · C4)
  "music-instrument-tutor": "guitar-chord",

  // Multi-band FLIR thermal isotherm heat contours
  "ev-parking-fire-watch": "thermal-isotherm",
  "drone-solar-inspection": "thermal-isotherm",

  // 20x Macro optical loupe revealing embossed brand typography & saddle-stitch cadence
  "luxury-auth-check": "macro-grain",

  // Modern friendly 3D triangulated point-cloud mesh, laser ribbon & pulsing hollow keypoint anchors
  "meal-3d-calorie-scan": "volume-mesh",

  // Natix-inspired 3D Spatial Camera Mapping: perspective 3D ground grid, radar wave & 3D bounding prisms
  "smart-traffic-signals": "spatial-3d-map",
  "fleet-driver-safety": "spatial-3d-map",
  "natural-language-security": "spatial-3d-map",
  "interior-ar-floorplan": "spatial-3d-map",
  "declutter-space-planner": "spatial-3d-map",
  "ar-tour-guide": "spatial-3d-map",

  // Clean single-focus AR curved rotation arrow strictly for mechanical wrench repair
  "appliance-repair-coach": "ar-pin",

  // Surgical libraries.dev-inspired dual-stroke reticles, 45° elbow leaders, icons & satellite micro-probes
  "kids-living-encyclopedia": "surgical-hud",
  "ai-mirror-stylist": "surgical-hud",
  "lego-boardgame-ar": "surgical-hud",
  "field-voice-site-report": "surgical-hud",
  "fnb-loss-control": "surgical-hud",
  "kitchen-hygiene-waste": "surgical-hud",
  "pet-health-watch": "surgical-hud",
}

export function getScenarioSurfaceMode(slug: string): SurfaceVisualMode | null {
  return SCENARIO_SURFACE_MODE[slug] ?? null
}

const ANOMALY_RE =
  /\b(missing|missed|unscanned|low stock|uncapped|no cap|defect|fault|crack|cracked|dent|scratch|leak|blight|damp|blister|seal|stain|alert|avoid|high sugar|18g sugar|680mg|peanut|allergen|hotspot|fire|thermal|fall|cook in 24h|use today|forgotten|OUT )\b/i

const CRITICAL_RE =
  /\b(peanut|allergen|18g sugar|fire|hotspot|fall|crack|OUT |✕)\b/i

const TRACE_EASE = [0.22, 1, 0.36, 1] as const
const NODE_SPRING = { type: "spring" as const, stiffness: 400, damping: 24 }
const TAG_SPRING = { type: "spring" as const, stiffness: 440, damping: 30, delay: 0.12 }

// Precomputed normalized Voronoi-like organic pebble-leather grain polygons in [-1..1] lens space
const GRAIN_CELLS: [number, number][][] = [
  [[-0.72, -0.45], [-0.42, -0.62], [-0.24, -0.36], [-0.48, -0.18], [-0.76, -0.22]],
  [[-0.42, -0.62], [-0.05, -0.74], [0.12, -0.46], [-0.24, -0.36]],
  [[0.12, -0.46], [-0.05, -0.74], [0.34, -0.68], [0.46, -0.38], [0.22, -0.26]],
  [[0.46, -0.38], [0.72, -0.44], [0.78, -0.12], [0.5, -0.06], [0.22, -0.26]],
  [[-0.76, -0.22], [-0.48, -0.18], [-0.36, 0.1], [-0.66, 0.18], [-0.84, -0.02]],
  [[-0.48, -0.18], [-0.24, -0.36], [0.12, -0.46], [0.22, -0.26], [0.06, 0.04], [-0.36, 0.1]],
  [[0.22, -0.26], [0.5, -0.06], [0.38, 0.24], [0.06, 0.04]],
  [[0.5, -0.06], [0.78, -0.12], [0.82, 0.22], [0.56, 0.36], [0.38, 0.24]],
  [[-0.66, 0.18], [-0.36, 0.1], [-0.18, 0.38], [-0.46, 0.56], [-0.74, 0.42]],
  [[-0.36, 0.1], [0.06, 0.04], [0.16, 0.36], [-0.18, 0.38]],
  [[0.06, 0.04], [0.38, 0.24], [0.32, 0.56], [0.02, 0.62], [0.16, 0.36]],
  [[0.38, 0.24], [0.56, 0.36], [0.64, 0.62], [0.32, 0.56]],
  [[-0.46, 0.56], [-0.18, 0.38], [0.16, 0.36], [0.02, 0.62], [-0.24, 0.76]],
  [[-0.18, -0.14], [0.04, -0.22], [0.14, -0.04], [-0.04, 0.12], [-0.22, 0.02]],
]

type HudGlyphKind =
  | "brand"
  | "bug"
  | "leaf"
  | "doc"
  | "cable"
  | "drink"
  | "food"
  | "shirt"
  | "phone"
  | "sport"
  | "car"
  | "hazard"
  | "medical"
  | "music"
  | "game"
  | "tool"
  | "ruler"
  | "person"
  | "reticle"

function inferHudGlyph(label: string): HudGlyphKind {
  const s = label.toLowerCase()
  if (/(brand|sohn|stamp|emboss|hallmark|logo|auth|chính hãng|thương hiệu)/.test(s)) return "brand"
  if (/(ladybug|insect|bug|beetle|bọ)/.test(s)) return "bug"
  if (/(paper|note|slip|receipt|doc|sheet|giấy|menu)/.test(s)) return "doc"
  if (/(charger|cable|cord|wire|plug|sạc)/.test(s)) return "cable"
  if (/(scale|mm\b|ruler|baseline|line watch)/.test(s)) return "ruler"
  if (/(leaf|plant|tomato|hibiscus|canopy|spinach|scallion|herb|lá|cây)/.test(s)) return "leaf"
  if (/(water|drink|minibar|chilled|bottle|cup|coffee|latte|pitcher|sauce|jar\b)/.test(s)) return "drink"
  if (/(egg|bowl|noodle|brisket|broth|bean|food|meal|rice|cutting|board|knife)/.test(s)) return "food"
  if (/(shirt|coat|overshirt|trouser|sneaker|shoe|outfit|collar|glove|pillow|linen)/.test(s)) return "shirt"
  if (/(phone|tablet|camera|mirrorless|lens|tripod)/.test(s)) return "phone"
  if (/(dumbbell|barbell|squat|ball|paddle|racket|swing|gym)/.test(s)) return "sport"
  if (/(bumper|dent|plate|taillight|car\b|ev\b|wheel)/.test(s)) return "car"
  if (/(peanut|allergen|fire|hotspot|thermal|crack|damp|blister|blight|missing|alert)/.test(s)) return "hazard"
  if (/(skin|pigment|pore|mole|nail|profile|e-line|mesh|cheek)/.test(s)) return "medical"
  if (/(guitar|fret|chord|piano|music|violin)/.test(s)) return "music"
  if (/(chess|pawn|knight|brick|lego|board)/.test(s)) return "game"
  if (/(nut\b|valve|coil|outlet|solder|pcb|wrench|pipe)/.test(s)) return "tool"
  if (/(person|player|worker|lifter|speaker|posture|knee|ankle|hip|arm|hand|mouth|cat|pet)/.test(s)) return "person"
  return "reticle"
}

function renderHudGlyph(kind: HudGlyphKind, color: string) {
  const p = {
    fill: "none",
    stroke: color,
    strokeWidth: 2.2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  }
  switch (kind) {
    case "brand":
      return (
        <>
          <path {...p} d="M6 4.5h12l3 4.5-9 11-9-11 3-4.5Z" />
          <path {...p} d="M3.5 9h17M9 4.5 12 9l3-4.5" />
        </>
      )
    case "bug":
      return (
        <>
          <ellipse {...p} cx="12" cy="13" rx="5.5" ry="6.5" />
          <path {...p} d="M12 6.5v13M8.5 5 10 7M15.5 5 14 7M4.5 11h2M17.5 11h2M4.5 15.5h2.2M17.3 15.5h2.2" />
          <circle cx="9.8" cy="11.5" r="1.1" fill={color} />
          <circle cx="14.2" cy="11.5" r="1.1" fill={color} />
          <circle cx="10" cy="15.5" r="1" fill={color} />
          <circle cx="14" cy="15.5" r="1" fill={color} />
        </>
      )
    case "leaf":
      return <path {...p} d="M5 19c7 0 14-4.5 14-14-9.5 0-14 7-14 14Zm0 0 7.5-7.5" />
    case "doc":
      return (
        <>
          <path {...p} d="M6 3.5h8.5L18.5 7.5v13H6v-17Z" />
          <path {...p} d="M14 3.5v4h4.5M9 12h6M9 15.5h4.5" />
        </>
      )
    case "cable":
      return (
        <>
          <path {...p} d="M8 3.5v4M12 3.5v4M6.5 7.5h7v3.5a3.5 3.5 0 0 1-7 0V7.5Z" />
          <path {...p} d="M10 14.5v2.5c0 2 2 3 4 3s4-1 4-3v-4" />
        </>
      )
    case "ruler":
      return (
        <>
          <rect {...p} x="3" y="7.5" width="18" height="9" rx="1.5" />
          <path {...p} d="M7 7.5v4M11 7.5v2.8M15 7.5v4M18 7.5v2.8" />
        </>
      )
    case "drink":
      return (
        <>
          <path {...p} d="M8 7.5h8l-.8 12.5H8.8L8 7.5Z" />
          <path {...p} d="M9.8 3.5h4.4V7.5" />
        </>
      )
    case "food":
      return (
        <>
          <ellipse {...p} cx="12" cy="13" rx="6.5" ry="7.5" />
          <circle {...p} cx="12" cy="14" r="2.6" />
        </>
      )
    case "shirt":
      return <path {...p} d="M8.5 4h7l4.5 3.5-2.4 3.4-2.6-1.4V20h-6V9.5L6.4 10.9 4 7.5 8.5 4Z" />
    case "phone":
      return (
        <>
          <rect {...p} x="6.5" y="3" width="11" height="18" rx="2.2" />
          <line {...p} x1="10.5" y1="17.8" x2="13.5" y2="17.8" />
        </>
      )
    case "sport":
      return (
        <>
          <path {...p} d="M4.5 9v6M7.5 7v10M16.5 7v10M19.5 9v6M7.5 12h9" />
        </>
      )
    case "car":
      return (
        <>
          <path {...p} d="M4.5 14 6.5 8.5h11L19.5 14v4h-15v-4Z" />
          <circle {...p} cx="7.5" cy="18" r="1.7" />
          <circle {...p} cx="16.5" cy="18" r="1.7" />
        </>
      )
    case "hazard":
      return (
        <>
          <path {...p} d="M12 3.5 21 19.5H3L12 3.5Z" />
          <line {...p} x1="12" y1="10" x2="12" y2="14" />
          <circle cx="12" cy="17" r="1.2" fill={color} />
        </>
      )
    case "medical":
      return <path {...p} d="M9.5 4h5v5.5H20v5h-5.5V20h-5v-5.5H4v-5h5.5V4Z" />
    case "music":
      return (
        <>
          <path {...p} d="M9 18V6l10-2v12" />
          <circle {...p} cx="6.5" cy="18" r="2.4" />
          <circle {...p} cx="16.5" cy="16" r="2.4" />
        </>
      )
    case "game":
      return <rect {...p} x="4.5" y="4.5" width="15" height="15" rx="2.5" />
    case "tool":
      return (
        <path
          {...p}
          d="M14.7 6.3a4.5 4.5 0 0 0-5.8 5.8L4 17l3 3 4.9-4.9a4.5 4.5 0 0 0 5.8-5.8l-2.6 2.6-2-2 2.6-2.6Z"
        />
      )
    case "person":
      return (
        <>
          <circle {...p} cx="12" cy="6.5" r="3" />
          <path {...p} d="M6 20c0-3.5 2.7-6 6-6s6 2.5 6 6" />
        </>
      )
    default:
      return (
        <>
          <circle {...p} cx="12" cy="12" r="6" />
          <path {...p} d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3" />
        </>
      )
  }
}

function pointsToPathD(pts: [number, number][]): string {
  return pts
    .map(([px, py], i) => `${i === 0 ? "M" : "L"} ${px.toFixed(1)} ${py.toFixed(1)}`)
    .join(" ")
}

function reticleCornersPath(r: Rect, arm = 7.5): string {
  const a = Math.max(4.5, Math.min(arm, r.width * 0.3, r.height * 0.3))
  const x1 = r.x
  const y1 = r.y
  const x2 = r.x + r.width
  const y2 = r.y + r.height
  return [
    `M ${x1.toFixed(1)} ${(y1 + a).toFixed(1)} V ${y1.toFixed(1)} H ${(x1 + a).toFixed(1)}`,
    `M ${(x2 - a).toFixed(1)} ${y1.toFixed(1)} H ${x2.toFixed(1)} V ${(y1 + a).toFixed(1)}`,
    `M ${x2.toFixed(1)} ${(y2 - a).toFixed(1)} V ${y2.toFixed(1)} H ${(x2 - a).toFixed(1)}`,
    `M ${(x1 + a).toFixed(1)} ${y2.toFixed(1)} H ${x1.toFixed(1)} V ${(y2 - a).toFixed(1)}`,
  ].join(" ")
}

function organicBlobPath(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  radii: number[]
): string {
  const n = radii.length
  const pts: [number, number][] = radii.map((rad, i) => {
    const ang = (i / n) * Math.PI * 2
    return [cx + Math.cos(ang) * rx * rad, cy + Math.sin(ang) * ry * rad]
  })
  let d = ""
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n]
    const p1 = pts[i]
    const p2 = pts[(i + 1) % n]
    const mx1 = (p0[0] + p1[0]) / 2
    const my1 = (p0[1] + p1[1]) / 2
    const mx2 = (p1[0] + p2[0]) / 2
    const my2 = (p1[1] + p2[1]) / 2
    if (i === 0) d += `M ${mx1.toFixed(1)} ${my1.toFixed(1)} `
    d += `Q ${p1[0].toFixed(1)} ${p1[1].toFixed(1)} ${mx2.toFixed(1)} ${my2.toFixed(1)} `
  }
  return `${d}Z`
}

function readMediaIntrinsicSize(
  el: HTMLVideoElement | HTMLImageElement | null
): Size {
  if (!el) return { width: 0, height: 0 }
  if ("videoWidth" in el && el.videoWidth > 0) {
    return { width: el.videoWidth, height: el.videoHeight }
  }
  return {
    width: "naturalWidth" in el ? el.naturalWidth : 0,
    height: "naturalHeight" in el ? el.naturalHeight : 0,
  }
}

function computeInteriorAngleDeg(
  a: [number, number],
  vertex: [number, number],
  b: [number, number]
): number {
  const v1x = a[0] - vertex[0]
  const v1y = a[1] - vertex[1]
  const v2x = b[0] - vertex[0]
  const v2y = b[1] - vertex[1]
  const m1 = Math.hypot(v1x, v1y)
  const m2 = Math.hypot(v2x, v2y)
  if (m1 < 1e-3 || m2 < 1e-3) return 150
  const cos = Math.max(-1, Math.min(1, (v1x * v2x + v1y * v2y) / (m1 * m2)))
  return Math.round((Math.acos(cos) * 180) / Math.PI)
}

function angleArcPath(
  a: [number, number],
  vertex: [number, number],
  b: [number, number],
  radius = 22
): string {
  const ang1 = Math.atan2(a[1] - vertex[1], a[0] - vertex[0])
  const ang2 = Math.atan2(b[1] - vertex[1], b[0] - vertex[0])
  let diff = ang2 - ang1
  while (diff <= -Math.PI) diff += Math.PI * 2
  while (diff > Math.PI) diff -= Math.PI * 2
  const sweep = diff >= 0 ? 1 : 0
  const sx = vertex[0] + Math.cos(ang1) * radius
  const sy = vertex[1] + Math.sin(ang1) * radius
  const ex = vertex[0] + Math.cos(ang2) * radius
  const ey = vertex[1] + Math.sin(ang2) * radius
  return `M ${sx.toFixed(1)} ${sy.toFixed(1)} A ${radius.toFixed(1)} ${radius.toFixed(1)} 0 0 ${sweep} ${ex.toFixed(1)} ${ey.toFixed(1)}`
}

/**
 * Obsidian pill callout WITH semantic vector icon inside every tag.
 * In `audience="agent"` mode, automatically exposes normalized bbox telemetry.
 */
/** Below this width there is room for a label's name only. */
const NARROW_VIEW = 480

/** Alerts keep their label when there is no room for every one. */
const tonePriority = (accent: string) => (accent === "#F87171" ? 3 : accent === "#FBBF24" ? 2 : 0)

function CalloutTag({
  x,
  y,
  viewWidth,
  text,
  accent,
  glyphLabel,
  subtext,
  audience = "user",
  normBox,
}: {
  x: number
  y: number
  viewWidth: number
  text: string
  accent: string
  glyphLabel?: string
  subtext?: string
  audience?: OverlayAudience
  normBox?: [number, number, number, number]
}) {
  const glyph = inferHudGlyph(glyphLabel ?? text)
  const resolvedSub =
    audience === "agent" && normBox
      ? `X${normBox[0].toFixed(2)} Y${normBox[1].toFixed(2)} W${normBox[2].toFixed(2)} H${normBox[3].toFixed(2)}${subtext ? ` · ${subtext}` : ""}`
      : viewWidth < NARROW_VIEW
        ? undefined
        : subtext
  const pillW = Math.max(64, textWidth(text, 12, 600) + 34, resolvedSub ? textWidth(resolvedSub, 11) + 34 : 0)
  const pillH = resolvedSub ? 38 : 24
  const px = Math.max(6, Math.min(x, Math.max(6, viewWidth - pillW - 6)))
  const py = Math.max(6, y)
  return (
    <g data-badge="" data-priority={tonePriority(accent)}>
      <motion.g
        initial={{ y: 3 }}
        animate={{ y: 0 }}
        transition={TAG_SPRING}
        className="pointer-events-none"
      >
        <rect
          x={px}
          y={py}
          width={pillW}
          height={pillH}
          rx={resolvedSub ? 8 : 12}
          fill="#09090B"
          fillOpacity={0.93}
          stroke={accent}
          strokeOpacity={0.82}
          strokeWidth={1.05}
        />
        <g transform={`translate(${(px + 7).toFixed(1)} ${(py + 6).toFixed(1)}) scale(0.52)`}>
          {renderHudGlyph(glyph, accent)}
        </g>
        <text
          x={px + 22.5}
          y={py + 16}
          fill="#F4F4F5"
          fontSize={12}
          fontWeight={600}
          fontFamily="var(--font-sans), Inter, ui-sans-serif, system-ui, sans-serif"
          style={{ fontVariantNumeric: "tabular-nums" }}
        >
          {text}
        </text>
        {resolvedSub && (
          <text
            x={px + 22.5}
            y={py + 30.5}
            fill={accent}
            fontSize={11}
            fontWeight={500}
            fontFamily={
              audience === "agent"
                ? "var(--font-mono), ui-monospace, SFMono-Regular, Menlo, monospace"
                : "var(--font-sans), Inter, ui-sans-serif, system-ui, sans-serif"
            }
            style={{
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {resolvedSub}
          </text>
        )}
      </motion.g>
    </g>
  )
}

/**
 * Dual-Audience Callout with 45° elbow leader line:
 * - `audience="user"` (default): Friendly, natural localized human label & plain-language sub-note (zero X/Y/Z coordinates!).
 * - `audience="agent"`: Surgical cybernetic HUD (`LABEL-0.96` + `X.xxx Y.xxx W.xxx H.xxx · C.96`).
 */
function SurgicalHudCallout({
  anchorX,
  anchorY,
  normBox,
  viewWidth,
  viewHeight,
  label,
  confidence,
  accent,
  subMetric,
  userTitle,
  userNote,
  audience = "user",
  lang = "en",
  filledMark = true,
}: {
  anchorX: number
  anchorY: number
  normBox: [number, number, number, number]
  viewWidth: number
  viewHeight: number
  label: string
  confidence: number
  accent: string
  subMetric?: string
  userTitle?: string
  userNote?: string
  audience?: OverlayAudience
  lang?: Lang
  filledMark?: boolean
}) {
  const glyph = inferHudGlyph(label)

  if (audience === "user") {
    const friendlyTitle = userTitle ?? humanizeDetectionLabel(label, lang)
    const friendlySub = viewWidth < NARROW_VIEW ? undefined : (userNote ?? humanizeDetectionNote(label, lang))
    const pillW = Math.max(82, textWidth(friendlyTitle, 12, 600) + 34, friendlySub ? textWidth(friendlySub, 11) + 34 : 0)
    const pillH = friendlySub ? 38 : 24
    const flipLeft = anchorX + 18 + pillW > viewWidth - 8
    const flipDown = anchorY < 48

    const dx = flipLeft ? -9 : 9
    const dy = flipDown ? 9 : -9
    const tick = flipLeft ? -6 : 6
    const elbowX = anchorX + dx
    const elbowY = anchorY + dy
    const endX = elbowX + tick
    const leaderD = `M ${anchorX.toFixed(1)} ${anchorY.toFixed(1)} L ${elbowX.toFixed(1)} ${elbowY.toFixed(1)} H ${endX.toFixed(1)}`

    const rawBoxX = flipLeft ? endX - pillW - 2 : endX + 2
    const boxX = Math.max(6, Math.min(rawBoxX, Math.max(6, viewWidth - pillW - 6)))
    const rawBoxY = flipDown ? elbowY - 4 : elbowY - pillH * 0.55
    const boxY = Math.max(6, Math.min(rawBoxY, Math.max(6, viewHeight - pillH - 6)))

    return (
      <g className="pointer-events-none">
        <g data-lead="">
          <path d={leaderD} fill="none" stroke="rgba(7,7,7,0.88)" strokeWidth={2.6} strokeLinejoin="round" />
          <motion.path
            d={leaderD}
            fill="none"
            stroke={accent}
            strokeWidth={1.3}
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.28, ease: TRACE_EASE }}
          />
        </g>
        <g data-badge="" data-priority={tonePriority(accent)}>
          <motion.g initial={{ y: 2 }} animate={{ y: 0 }} transition={TAG_SPRING}>
            <rect
              x={boxX}
              y={boxY}
              width={pillW}
              height={pillH}
              rx={friendlySub ? 8 : 12}
              fill="#09090B"
              fillOpacity={0.93}
              stroke={accent}
              strokeOpacity={0.82}
              strokeWidth={1.1}
            />
            <g transform={`translate(${(boxX + 7).toFixed(1)} ${(boxY + 6).toFixed(1)}) scale(0.52)`}>
              {renderHudGlyph(glyph, accent)}
            </g>
            <text
              x={boxX + 22.5}
              y={boxY + 16}
              fill="#F4F4F5"
              fontSize={12}
              fontWeight={600}
              fontFamily="var(--font-sans), Inter, ui-sans-serif, system-ui, sans-serif"
              style={{ fontVariantNumeric: "tabular-nums" }}
            >
              {friendlyTitle}
            </text>
            {friendlySub && (
              <text
                x={boxX + 22.5}
                y={boxY + 30.5}
                fill={accent}
                fontSize={11}
                fontWeight={500}
                fontFamily="var(--font-sans), Inter, ui-sans-serif, system-ui, sans-serif"
              >
                {friendlySub}
              </text>
            )}
          </motion.g>
        </g>
      </g>
    )
  }

  const headerText = `${label.toUpperCase()}-${confidence.toFixed(2)}`
  const coordStr = `X${normBox[0].toFixed(3).replace(/^0/, "")} Y${normBox[1].toFixed(3).replace(/^0/, "")} W${normBox[2].toFixed(2).replace(/^0/, "")} H${normBox[3].toFixed(2).replace(/^0/, "")}`
  const subText = subMetric ? `${coordStr} · ${subMetric}` : `${coordStr} · C.${Math.round(confidence * 100)}`

  const headW = Math.max(84, headerText.length * 6.8 + 32)
  const subW = Math.max(headW, subText.length * 6.3 + 16)
  const flipLeft = anchorX + 18 + subW > viewWidth - 8
  const flipDown = anchorY < 46

  const dx = flipLeft ? -9 : 9
  const dy = flipDown ? 9 : -9
  const tick = flipLeft ? -6 : 6
  const elbowX = anchorX + dx
  const elbowY = anchorY + dy
  const endX = elbowX + tick
  const leaderD = `M ${anchorX.toFixed(1)} ${anchorY.toFixed(1)} L ${elbowX.toFixed(1)} ${elbowY.toFixed(1)} H ${endX.toFixed(1)}`

  const rawBoxX = flipLeft ? endX - headW - 2 : endX + 2
  const boxX = Math.max(6, Math.min(rawBoxX, Math.max(6, viewWidth - subW - 6)))
  const rawBoxY = flipDown ? elbowY - 4 : elbowY - 16
  const boxY = Math.max(6, Math.min(rawBoxY, Math.max(6, viewHeight - 38)))

  return (
    <g className="pointer-events-none">
      <g data-lead="">
        <path d={leaderD} fill="none" stroke="rgba(7,7,7,0.9)" strokeWidth={2.6} strokeLinejoin="round" />
        <motion.path
          d={leaderD}
          fill="none"
          stroke="#F2F2F2"
          strokeWidth={1.1}
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.28, ease: TRACE_EASE }}
        />
      </g>

      <g data-badge="" data-priority={tonePriority(accent)}>
        <motion.g initial={{ y: 2 }} animate={{ y: 0 }} transition={TAG_SPRING}>
          <rect data-badge-box="" x={boxX} y={boxY} width={subW} height={35} fill="none" />
          <rect
            x={boxX}
            y={boxY}
            width={headW}
            height={18}
            rx={2}
            fill="#F4F4F5"
            stroke="#09090B"
            strokeWidth={0.8}
          />
          <rect
            x={boxX + 4.5}
            y={boxY + 6}
            width={6}
            height={6}
            fill={filledMark ? accent : "none"}
            stroke="#09090B"
            strokeWidth={1}
          />
          <g transform={`translate(${(boxX + 12.5).toFixed(1)} ${(boxY + 3).toFixed(1)}) scale(0.5)`}>
            {renderHudGlyph(glyph, "#09090B")}
          </g>
          <text
            x={boxX + 26.5}
            y={boxY + 13}
            fill="#09090B"
            fontSize={11}
            fontWeight={700}
            fontFamily="var(--font-mono), ui-monospace, SFMono-Regular, Menlo, monospace"
            style={{ fontVariantNumeric: "tabular-nums" }}
          >
            {headerText}
          </text>

          <rect
            x={boxX}
            y={boxY + 19}
            width={subW}
            height={16}
            rx={2}
            fill="#09090B"
            fillOpacity={0.9}
          />
          <text
            x={boxX + 5.5}
            y={boxY + 30.5}
            fill="#E4E4E7"
            fontSize={11}
            fontWeight={500}
            fontFamily="var(--font-mono), ui-monospace, SFMono-Regular, Menlo, monospace"
            style={{ fontVariantNumeric: "tabular-nums" }}
          >
            {subText}
          </text>
        </motion.g>
      </g>
    </g>
  )
}

/**
 * 2 autonomous Chebyshev micro-square probes (`⊡` and `□`) from libraries.dev/mood-recognition.
 */
function SatelliteProbes({ r, accent }: { r: Rect; accent: string }) {
  const s1x = r.x - 10
  const s1y = r.y + r.height * 0.68
  const s2x = r.x + r.width + 5
  const s2y = r.y + r.height + 5
  return (
    <g className="pointer-events-none" opacity={0.85}>
      <motion.g
        initial={{ scale: 0.4 }}
        animate={{ scale: 1 }}
        transition={{ ...NODE_SPRING, delay: 0.14 }}
      >
        <rect x={s1x - 0.6} y={s1y - 0.6} width={7.2} height={7.2} fill="none" stroke="rgba(7,7,7,0.9)" strokeWidth={2} />
        <rect x={s1x} y={s1y} width={6} height={6} fill="none" stroke="#F2F2F2" strokeWidth={0.9} />
        <rect x={s1x + 2.2} y={s1y + 2.2} width={1.6} height={1.6} fill={accent} />
      </motion.g>
      <motion.g
        initial={{ scale: 0.4 }}
        animate={{ scale: 1 }}
        transition={{ ...NODE_SPRING, delay: 0.22 }}
      >
        <rect x={s2x - 0.6} y={s2y - 0.6} width={8.2} height={8.2} fill="none" stroke="rgba(7,7,7,0.9)" strokeWidth={2} />
        <rect x={s2x} y={s2y} width={7} height={7} fill="none" stroke={accent} strokeWidth={0.95} />
      </motion.g>
    </g>
  )
}

function StickSkeletonSegment({
  p1,
  p2,
  color,
  width = 2.8,
  delay = 0,
}: {
  p1: [number, number]
  p2: [number, number]
  color: string
  width?: number
  delay?: number
}) {
  return (
    <g>
      <line
        x1={p1[0]}
        y1={p1[1]}
        x2={p2[0]}
        y2={p2[1]}
        stroke="rgba(7,7,7,0.82)"
        strokeWidth={width + 2.2}
        strokeLinecap="round"
      />
      <motion.line
        x1={p1[0]}
        y1={p1[1]}
        x2={p2[0]}
        y2={p2[1]}
        stroke={color}
        strokeWidth={width}
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.34, delay, ease: TRACE_EASE }}
      />
    </g>
  )
}

function StickJointNode({
  pt,
  color,
  r = 3.8,
  delay = 0.06,
}: {
  pt: [number, number]
  color: string
  r?: number
  delay?: number
}) {
  return (
    <motion.circle
      cx={pt[0]}
      cy={pt[1]}
      r={r}
      fill="#09090B"
      stroke={color}
      strokeWidth={2}
      initial={{ scale: 0.3 }}
      animate={{ scale: 1 }}
      transition={{ ...NODE_SPRING, delay }}
    />
  )
}

export function ScenarioSurfaceOverlay({
  slug,
  media,
  mode,
  detections,
  fit = "contain",
  audience = "user",
  className,
}: {
  slug?: string
  media: React.RefObject<HTMLVideoElement | HTMLImageElement | null>
  mode: SurfaceVisualMode
  detections: Detection[]
  fit?: Fit
  audience?: OverlayAudience
  className?: string
}) {
  const lang = useLang()
  const vi = lang === "vi"
  const uid = useId().replace(/:/g, "")
  const svgRef = useRef<SVGSVGElement | null>(null)
  const [sizes, setSizes] = useState<{ view: Size; media: Size }>({
    view: { width: 0, height: 0 },
    media: { width: 0, height: 0 },
  })

  useEffect(() => {
    const svg = svgRef.current
    const el = media.current
    const measure = () => {
      const nextView = svg
        ? {
            width: svg.clientWidth || svg.getBoundingClientRect().width,
            height: svg.clientHeight || svg.getBoundingClientRect().height,
          }
        : { width: 0, height: 0 }
      const nextMedia = readMediaIntrinsicSize(media.current)
      setSizes((prev) => {
        if (
          prev.view.width === nextView.width &&
          prev.view.height === nextView.height &&
          prev.media.width === nextMedia.width &&
          prev.media.height === nextMedia.height
        ) {
          return prev
        }
        return { view: nextView, media: nextMedia }
      })
    }
    measure()
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null
    if (ro && svg) ro.observe(svg)
    if (ro && el) ro.observe(el)
    if (el) {
      el.addEventListener("loadedmetadata", measure)
      el.addEventListener("loadeddata", measure)
      el.addEventListener("resize", measure)
      el.addEventListener("load", measure)
    }
    return () => {
      ro?.disconnect()
      if (el) {
        el.removeEventListener("loadedmetadata", measure)
        el.removeEventListener("loadeddata", measure)
        el.removeEventListener("resize", measure)
        el.removeEventListener("load", measure)
      }
    }
  }, [media])

  useLayoutEffect(() => arrangeLabels(svgRef.current, sizes.view))

  const frame = fitRect(sizes.media, sizes.view, fit)

  const normToPx = (nx: number, ny: number): [number, number] => {
    if (!frame) return [0, 0]
    return [frame.x + nx * frame.width, frame.y + ny * frame.height]
  }

  return (
    <svg
      ref={svgRef}
      aria-label="Scenario vision overlay"
      data-surface-mode={mode}
      viewBox={
        sizes.view.width > 0 && sizes.view.height > 0
          ? `0 0 ${sizes.view.width} ${sizes.view.height}`
          : undefined
      }
      className={cn(
        "pointer-events-none absolute inset-0 h-full w-full select-none overflow-hidden",
        className
      )}
    >
      <defs>
        <linearGradient id={`macro-sweep-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0" />
          <stop offset="65%" stopColor="#38BDF8" stopOpacity="0.20" />
          <stop offset="100%" stopColor="#34D399" stopOpacity="0.90" />
        </linearGradient>
        <linearGradient id={`meal-3d-beam-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#A3E635" stopOpacity="0" />
          <stop offset="46%" stopColor="#A3E635" stopOpacity="0.22" />
          <stop offset="52%" stopColor="#ECFCCB" stopOpacity="0.68" />
          <stop offset="100%" stopColor="#A3E635" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`ball-arc-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.18" />
          <stop offset="55%" stopColor="#4ADE80" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#FACC15" stopOpacity="1" />
        </linearGradient>
        <radialGradient id={`loupe-tint-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.04" />
          <stop offset="78%" stopColor="#34D399" stopOpacity="0.13" />
          <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.26" />
        </radialGradient>
        <pattern
          id={`damp-hatch-${uid}`}
          width="9"
          height="9"
          patternTransform="rotate(38)"
          patternUnits="userSpaceOnUse"
        >
          <rect width="9" height="9" fill="rgba(251,191,36,0.14)" />
          <line x1="0" y1="0" x2="0" y2="9" stroke="#FBBF24" strokeOpacity="0.48" strokeWidth="1.6" />
        </pattern>
      </defs>

      {/* =====================================================================
          MODE A: SCENE-AWARE PIXEL-ALIGNED CONNECTED STICK SKELETON ("pose-stick")
          ===================================================================== */}
      {frame &&
        mode === "pose-stick" &&
        (() => {
          // A1. PHYSIO REHAB COACH: Seated leg extension stick-skeleton (chair hip -> femur -> knee -> shin -> ankle -> foot + chair arm)
          if (slug === "physio-rehab-coach") {
            const ankleDet = detections.find((d) => /ankle/i.test(d.label)) ?? detections[1] ?? detections[0]
            const kneeDet = detections.find((d) => /knee/i.test(d.label)) ?? detections[0]

            // Lift ratio 0 (foot on rug y=0.82) .. 1 (full extension y=0.27)
            const lift = Math.max(0, Math.min(1, (0.82 - ankleDet.box[1]) / (0.82 - 0.27)))

            const shoulder = normToPx(0.96, 0.21)
            const hip = normToPx(0.88, 0.49)
            const activeKnee = normToPx(0.62 - lift * 0.08, 0.42 - lift * 0.06)
            const activeAnkle = normToPx(
              ankleDet.box[0] + ankleDet.box[2] * 0.62,
              ankleDet.box[1] + ankleDet.box[3] * 0.48
            )
            const activeToe = normToPx(
              Math.max(0.04, ankleDet.box[0] + ankleDet.box[2] * 0.12),
              Math.max(0.16, ankleDet.box[1] + ankleDet.box[3] * (0.62 - lift * 0.55))
            )

            // Supporting right leg planted on floor
            const supKnee = normToPx(0.66, 0.44)
            const supAnkle = normToPx(0.60, 0.82)
            const supToe = normToPx(0.36, 0.84)

            // Seated forearm resting on black chair armrest
            const elbow = normToPx(0.97, 0.30)
            const wrist = normToPx(0.91, 0.34)
            const hand = normToPx(0.87, 0.39)

            const liveDeg = computeInteriorAngleDeg(hip, activeKnee, activeAnkle)
            const arcD = angleArcPath(hip, activeKnee, activeAnkle, 24)

            return detections.map((d, idx) => {
              const itemKey = d.id ?? `${d.label}-${idx}`
              if (idx === 0) {
                return (
                  <g key={itemKey} data-detection="" data-label={d.label}>
                    {/* Secondary planted support leg */}
                    <StickSkeletonSegment p1={hip} p2={supKnee} color="#38BDF8" width={2} />
                    <StickSkeletonSegment p1={supKnee} p2={supAnkle} color="#38BDF8" width={2} delay={0.05} />
                    <StickSkeletonSegment p1={supAnkle} p2={supToe} color="#38BDF8" width={2} delay={0.08} />
                    <StickJointNode pt={supKnee} color="#38BDF8" r={3} />
                    <StickJointNode pt={supAnkle} color="#38BDF8" r={2.8} />

                    {/* Primary active rehab leg stick-skeleton */}
                    <StickSkeletonSegment p1={shoulder} p2={hip} color="#34D399" width={2.8} />
                    <StickSkeletonSegment p1={hip} p2={activeKnee} color="#4ADE80" width={3.4} delay={0.04} />
                    <StickSkeletonSegment p1={activeKnee} p2={activeAnkle} color="#4ADE80" width={3.4} delay={0.08} />
                    <StickSkeletonSegment p1={activeAnkle} p2={activeToe} color="#34D399" width={2.8} delay={0.12} />

                    {/* Live geometric knee goniometer arc inside hip-knee-ankle vertex */}
                    <path d={arcD} fill="none" stroke="#FACC15" strokeWidth={2.4} strokeDasharray="3 2" />

                    <StickJointNode pt={hip} color="#34D399" r={4.2} />
                    <StickJointNode pt={activeKnee} color="#FACC15" r={5.2} />
                    <StickJointNode pt={activeAnkle} color="#4ADE80" r={4.2} />
                    <StickJointNode pt={activeToe} color="#38BDF8" r={3.2} />

                    <SurgicalHudCallout
                      anchorX={activeKnee[0]}
                      anchorY={activeKnee[1]}
                      normBox={kneeDet.box}
                      viewWidth={sizes.view.width}
                      viewHeight={sizes.view.height}
                      label={`KNEE ROM ${liveDeg}°`}
                      confidence={kneeDet.confidence}
                      accent={liveDeg >= 155 ? "#4ADE80" : "#FACC15"}
                      subMetric={liveDeg >= 155 ? "TARGET 165° LOCKED" : "EXTENDING · 42°/S"}
                      userTitle={vi ? `Góc duỗi khớp gối · ${liveDeg}°` : `Knee extension · ${liveDeg}°`}
                      userNote={
                        liveDeg >= 155
                          ? vi
                            ? "Đã đạt mục tiêu duỗi 165° · Giữ 2 giây"
                            : "Target 165° reached · Hold 2s"
                          : vi
                            ? "Đang nâng duỗi êm · Tốc độ 42°/giây"
                            : "Smooth extension · 42°/s"
                      }
                      audience={audience}
                      lang={lang}
                    />
                  </g>
                )
              }
              if (idx === 1) {
                return (
                  <g key={itemKey} data-detection="" data-label={d.label}>
                    <CalloutTag
                      x={Math.max(8, activeAnkle[0] - 28)}
                      y={Math.min(sizes.view.height - 42, activeAnkle[1] + 12)}
                      viewWidth={sizes.view.width}
                      text={
                        vi
                          ? `Nâng cổ chân · +${Math.round(lift * 38 + 4)} cm`
                          : `Ankle lift · +${Math.round(lift * 38 + 4)} cm`
                      }
                      accent="#38BDF8"
                      glyphLabel="ankle"
                      audience={audience}
                      normBox={d.box}
                    />
                  </g>
                )
              }
              return (
                <g key={itemKey} data-detection="" data-label={d.label}>
                  <StickSkeletonSegment p1={elbow} p2={wrist} color="#A78BFA" width={2.3} />
                  <StickSkeletonSegment p1={wrist} p2={hand} color="#A78BFA" width={2.1} delay={0.05} />
                  <StickJointNode pt={wrist} color="#A78BFA" r={3.2} />
                  <StickJointNode pt={hand} color="#A78BFA" r={2.8} />
                </g>
              )
            })
          }

          // A2. HOME GYM COACH: 3/4 Goblet Squat Stick-Skeleton holding Hex Dumbbell + Force/Velocity Vector
          if (slug === "home-gym-coach") {
            const lifter = detections[0]
            const kneeBox = detections[1] ?? detections[0]
            // The knee moves forward before the torso descends. The standing
            // shoulders are above the frame, so let the viewport clip those bones.
            const s = Math.max(0, Math.min(1, (0.36 - kneeBox.box[0]) / (0.36 - 0.16)))
            const depth = s * s
            const mix = (a: [number, number], b: [number, number]): [number, number] =>
              normToPx(a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * depth)

            const head = mix([0.59, -0.24], [0.54, 0.055])
            const neck = mix([0.62, -0.15], [0.59, 0.16])
            const rShoulder = mix([0.73, -0.12], [0.71, 0.2])
            const rElbow = mix([0.78, 0.01], [0.65, 0.38])
            const handsDb = mix([0.44, -0.13], [0.38, 0.21])
            const lElbow = mix([0.51, -0.02], [0.4, 0.34])
            const dbCenter = mix([0.43, 0.09], [0.37, 0.40])

            const hip = mix([0.68, 0.21], [0.84, 0.48])
            const rKnee = mix([0.73, 0.49], [0.61, 0.52])
            const lKnee = mix([0.53, 0.47], [0.29, 0.49])
            const rAnkle = normToPx(0.75, 0.74)
            const rToe = normToPx(0.62, 0.80)
            const lAnkle = normToPx(0.48, 0.69)
            const lToe = normToPx(0.33, 0.74)

            const squatDeg = Math.round(168 - s * 80) // 168° standing -> 88° parallel squat
            const velMs = (0.72 - s * 0.16).toFixed(2)
            const forceN = Math.round(240 + s * 68)
            const kneeArc = angleArcPath(hip, rKnee, rAnkle, 20)

            return detections.map((d, idx) => {
              const itemKey = d.id ?? `${d.label}-${idx}`
              if (idx === 0) {
                return (
                  <g key={itemKey} data-detection="" data-label={d.label}>
                    {/* Far leg & far supporting arm */}
                    <StickSkeletonSegment p1={hip} p2={lKnee} color="#38BDF8" width={2.4} />
                    <StickSkeletonSegment p1={lKnee} p2={lAnkle} color="#38BDF8" width={2.4} delay={0.04} />
                    <StickSkeletonSegment p1={lAnkle} p2={lToe} color="#38BDF8" width={2.2} delay={0.07} />
                    <StickSkeletonSegment p1={neck} p2={lElbow} color="#38BDF8" width={2.2} />
                    <StickSkeletonSegment p1={lElbow} p2={handsDb} color="#38BDF8" width={2.4} delay={0.05} />

                    {/* Inclined torso spine + near leg */}
                    <StickSkeletonSegment p1={head} p2={neck} color="#4ADE80" width={2.6} />
                    <StickSkeletonSegment p1={neck} p2={hip} color="#4ADE80" width={3.2} delay={0.03} />
                    <StickSkeletonSegment p1={hip} p2={rKnee} color="#4ADE80" width={3.2} delay={0.06} />
                    <StickSkeletonSegment p1={rKnee} p2={rAnkle} color="#4ADE80" width={3.2} delay={0.09} />
                    <StickSkeletonSegment p1={rAnkle} p2={rToe} color="#34D399" width={2.6} delay={0.12} />

                    {/* Foreground arm gripping the 16kg hex goblet dumbbell! */}
                    <StickSkeletonSegment p1={neck} p2={rShoulder} color="#4ADE80" width={2.8} />
                    <StickSkeletonSegment p1={rShoulder} p2={rElbow} color="#FACC15" width={3} delay={0.04} />
                    <StickSkeletonSegment p1={rElbow} p2={handsDb} color="#FACC15" width={3} delay={0.08} />

                    {/* Hex Dumbbell Outline + Upward Force / Velocity Vector Arrow */}
                    <rect
                      x={dbCenter[0] - 18}
                      y={dbCenter[1] - 13}
                      width={36}
                      height={26}
                      rx={5}
                      fill="rgba(250,204,21,0.16)"
                      stroke="#FACC15"
                      strokeWidth={1.7}
                    />
                    <line
                      x1={dbCenter[0]}
                      y1={dbCenter[1] + 10}
                      x2={dbCenter[0]}
                      y2={dbCenter[1] - 32}
                      stroke="#34D399"
                      strokeWidth={2.4}
                      strokeLinecap="round"
                    />
                    <polygon
                      points={`${dbCenter[0]},${dbCenter[1] - 38} ${dbCenter[0] - 5},${dbCenter[1] - 29} ${dbCenter[0] + 5},${dbCenter[1] - 29}`}
                      fill="#34D399"
                    />

                    {/* Knee goniometer arc */}
                    <path d={kneeArc} fill="none" stroke="#FACC15" strokeWidth={2.2} strokeDasharray="3 2" />

                    {[head, neck, rShoulder, rElbow, handsDb, hip, rKnee, lKnee, rAnkle, lAnkle].map((pt, jIdx) => (
                      <StickJointNode
                        key={jIdx}
                        pt={pt}
                        color={jIdx === 4 || jIdx === 3 ? "#FACC15" : "#4ADE80"}
                        r={jIdx === 0 || jIdx === 5 || jIdx === 6 ? 4.4 : 3.4}
                      />
                    ))}

                    <SurgicalHudCallout
                      anchorX={dbCenter[0]}
                      anchorY={dbCenter[1] + 16}
                      normBox={lifter.box}
                      viewWidth={sizes.view.width}
                      viewHeight={sizes.view.height}
                      label="FORM 91 · REP 8/12"
                      confidence={lifter.confidence}
                      accent="#4ADE80"
                      subMetric={`${velMs} M/S · ${forceN}N · 16KG`}
                      userTitle={vi ? "Điểm tư thế 91/100 · Lần 8/12" : "Form 91/100 · Rep 8/12"}
                      userNote={vi ? `Tốc độ ${velMs} m/s · Lực đẩy ${forceN} N · Tạ 16kg` : `${velMs} m/s · ${forceN} N force · 16kg`}
                      audience={audience}
                      lang={lang}
                    />
                  </g>
                )
              }
              if (idx === 1) {
                return (
                  <g key={itemKey} data-detection="" data-label={d.label}>
                    <CalloutTag
                      x={Math.max(8, lKnee[0] - 8)}
                      y={rKnee[1] - 32}
                      viewWidth={sizes.view.width}
                      text={vi ? `Độ sâu gối · ${squatDeg}°` : `Knee depth · ${squatDeg}°`}
                      subtext={vi ? "Công suất 245W · Cân hai chân 98%" : "245W peak · 98% symmetry"}
                      accent="#FACC15"
                      glyphLabel="squat"
                      audience={audience}
                      normBox={d.box}
                    />
                  </g>
                )
              }
              const floorR = boxToView(d.box, frame)
              return (
                <g key={itemKey} data-detection="" data-label={d.label}>
                  <path
                    d={reticleCornersPath(floorR, 6)}
                    fill="none"
                    stroke="#60A5FA"
                    strokeOpacity={0.65}
                    strokeWidth={1.4}
                  />
                </g>
              )
            })
          }

          // A3. PRESENTATION SPEECH COACH: Upper-body speaker stick-skeleton + gaze & hand gesture
          if (slug === "presentation-speech-coach") {
            const mouthR = boxToView(detections[0].box, frame)
            const torsoR = detections[1] ? boxToView(detections[1].box, frame) : mouthR
            const handR = detections[3] ? boxToView(detections[3].box, frame) : torsoR

            const chin: [number, number] = [mouthR.x + mouthR.width * 0.5, mouthR.y + mouthR.height * 0.72]
            const neck: [number, number] = [torsoR.x + torsoR.width * 0.5, torsoR.y + torsoR.height * 0.16]
            const shL: [number, number] = [torsoR.x + torsoR.width * 0.2, torsoR.y + torsoR.height * 0.28]
            const shR: [number, number] = [torsoR.x + torsoR.width * 0.82, torsoR.y + torsoR.height * 0.28]
            const elL: [number, number] = [torsoR.x + torsoR.width * 0.16, torsoR.y + torsoR.height * 0.92]
            const elR: [number, number] = [torsoR.x + torsoR.width * 0.88, torsoR.y + torsoR.height * 0.88]
            const handPt: [number, number] = [handR.x + handR.width * 0.6, handR.y + handR.height * 0.5]

            return detections.map((d, idx) => {
              const itemKey = d.id ?? `${d.label}-${idx}`
              const r = boxToView(d.box, frame)
              if (idx === 0) {
                return (
                  <g key={itemKey} data-detection="" data-label={d.label}>
                    <ellipse
                      cx={chin[0]}
                      cy={chin[1] - 4}
                      rx={Math.max(14, r.width * 0.32)}
                      ry={Math.max(8, r.height * 0.34)}
                      fill="rgba(56,189,248,0.14)"
                      stroke="#38BDF8"
                      strokeWidth={1.6}
                    />
                    <CalloutTag
                      x={chin[0] - 54}
                      y={Math.max(8, chin[1] + 10)}
                      viewWidth={sizes.view.width}
                      text={vi ? "Nhịp nói rõ chữ · 138 từ/phút" : "Clear pace · 138 WPM"}
                      accent="#38BDF8"
                      glyphLabel="mouth"
                      audience={audience}
                      normBox={d.box}
                    />
                  </g>
                )
              }
              if (idx === 1) {
                return (
                  <g key={itemKey} data-detection="" data-label={d.label}>
                    <StickSkeletonSegment p1={chin} p2={neck} color="#4ADE80" width={2.4} />
                    <StickSkeletonSegment p1={shL} p2={shR} color="#4ADE80" width={2.8} />
                    <StickSkeletonSegment p1={shL} p2={elL} color="#4ADE80" width={2.4} delay={0.04} />
                    <StickSkeletonSegment p1={shR} p2={elR} color="#4ADE80" width={2.4} delay={0.04} />
                    <StickSkeletonSegment p1={elR} p2={handPt} color="#FACC15" width={2.5} delay={0.08} />
                    {[neck, shL, shR, elL, elR].map((pt, j) => (
                      <StickJointNode key={j} pt={pt} color="#4ADE80" r={3.4} />
                    ))}
                  </g>
                )
              }
              if (idx === 2) {
                return (
                  <g key={itemKey} data-detection="" data-label={d.label}>
                    <path d={reticleCornersPath(r, 7)} fill="none" stroke="#94A3B8" strokeOpacity={0.55} strokeWidth={1.4} />
                  </g>
                )
              }
              return (
                <g key={itemKey} data-detection="" data-label={d.label}>
                  <StickJointNode pt={handPt} color="#FACC15" r={4.5} />
                  <CalloutTag
                    x={handPt[0] - 64}
                    y={Math.min(sizes.view.height - 34, handPt[1] + 10)}
                    viewWidth={sizes.view.width}
                    text={vi ? "Cử chỉ mở bàn tay tự nhiên" : "Open-palm gesture · Natural"}
                    accent="#FACC15"
                    glyphLabel="hand"
                    audience={audience}
                    normBox={d.box}
                  />
                </g>
              )
            })
          }

          // A4. SENIOR CARE VIRTUAL NURSE: Doorway threshold highlight (when empty!) vs Resident stick-skeleton
          const hasResidentNow = detections.some((item) =>
            /(person|resident|elder|fall|gait)/i.test(item.label)
          )
          return detections.map((d, index) => {
            const r = boxToView(d.box, frame)
            const itemKey = d.id ?? `${d.label}-${index}`
            const cx = r.x + r.width / 2
            const isPerson = /(person|resident|elder|fall|gait)/i.test(d.label)

            if (!isPerson) {
              // Empty or active open doorway ("Room 104 · open") — highlight doorway frame & floor threshold, NEVER a human skeleton!
              const doorAccent = hasResidentNow ? "#38BDF8" : "#FBBF24"
              const floorArcD = `M ${r.x.toFixed(1)} ${(r.y + r.height).toFixed(1)} Q ${(r.x + r.width * 1.35).toFixed(1)} ${(r.y + r.height + 10).toFixed(1)} ${(r.x + r.width).toFixed(1)} ${(r.y + r.height - 8).toFixed(1)}`
              return (
                <g key={itemKey} data-detection="" data-label={d.label}>
                  <rect
                    x={r.x}
                    y={r.y}
                    width={r.width}
                    height={r.height}
                    rx={4}
                    fill={hasResidentNow ? "rgba(56,189,248,0.10)" : "rgba(251,191,36,0.13)"}
                    stroke={doorAccent}
                    strokeWidth={1.6}
                    strokeDasharray="6 4"
                  />
                  <path d={reticleCornersPath(r, 8)} fill="none" stroke={doorAccent} strokeWidth={2} />
                  <path d={floorArcD} fill="none" stroke={doorAccent} strokeWidth={1.6} />
                  <CalloutTag
                    x={r.x}
                    y={Math.max(36, r.y - 36)}
                    viewWidth={sizes.view.width}
                    text={
                      audience === "agent"
                        ? d.label
                        : vi
                          ? "Cửa phòng 104 đang mở"
                          : "Room 104 · Door open"
                    }
                    subtext={
                      audience === "user"
                        ? hasResidentNow
                          ? vi
                            ? "Cư dân vừa bước ra hành lang"
                            : "Resident stepped into hallway"
                          : vi
                            ? "Chưa có người bước ra cửa"
                            : "Doorway clear · No person yet"
                        : undefined
                    }
                    accent={doorAccent}
                    audience={audience}
                    normBox={d.box}
                  />
                </g>
              )
            }

            const accent = ANOMALY_RE.test(d.label) ? "#FBBF24" : "#34D399"
            const head: [number, number] = [cx, r.y + r.height * 0.13]
            const neck: [number, number] = [cx, r.y + r.height * 0.23]
            const shL: [number, number] = [cx - r.width * 0.22, neck[1] + 3]
            const shR: [number, number] = [cx + r.width * 0.22, neck[1] + 3]
            const elL: [number, number] = [cx - r.width * 0.3, r.y + r.height * 0.4]
            const elR: [number, number] = [cx + r.width * 0.3, r.y + r.height * 0.4]
            const pelvis: [number, number] = [cx, r.y + r.height * 0.54]
            const hipL: [number, number] = [cx - r.width * 0.14, pelvis[1]]
            const hipR: [number, number] = [cx + r.width * 0.14, pelvis[1]]
            const knL: [number, number] = [cx - r.width * 0.16, r.y + r.height * 0.75]
            const knR: [number, number] = [cx + r.width * 0.16, r.y + r.height * 0.75]
            const akL: [number, number] = [cx - r.width * 0.16, r.y + r.height * 0.94]
            const akR: [number, number] = [cx + r.width * 0.16, r.y + r.height * 0.94]
            return (
              <g key={itemKey} data-detection="" data-label={d.label}>
                <StickSkeletonSegment p1={head} p2={neck} color={accent} width={2.3} />
                <StickSkeletonSegment p1={neck} p2={pelvis} color={accent} width={2.5} />
                <StickSkeletonSegment p1={shL} p2={shR} color={accent} width={2.3} />
                <StickSkeletonSegment p1={shL} p2={elL} color={accent} width={2.1} />
                <StickSkeletonSegment p1={shR} p2={elR} color={accent} width={2.1} />
                <StickSkeletonSegment p1={hipL} p2={hipR} color={accent} width={2.2} />
                <StickSkeletonSegment p1={hipL} p2={knL} color={accent} width={2.2} />
                <StickSkeletonSegment p1={hipR} p2={knR} color={accent} width={2.2} />
                <StickSkeletonSegment p1={knL} p2={akL} color={accent} width={2.1} />
                <StickSkeletonSegment p1={knR} p2={akR} color={accent} width={2.1} />
                {[head, neck, shL, shR, elL, elR, hipL, hipR, knL, knR, akL, akR].map((pt, j) => (
                  <StickJointNode key={j} pt={pt} color={j === 0 ? "#38BDF8" : accent} r={j === 0 ? 4.5 : 3} />
                ))}
                <CalloutTag
                  x={cx - 48}
                  y={Math.max(8, r.y - 26)}
                  viewWidth={sizes.view.width}
                  text={
                    audience === "agent"
                      ? `${d.label} ${Math.round(d.confidence * 100)}%`
                      : vi
                        ? "Cư dân · Dáng đi ổn định (Ẩn danh)"
                        : "Resident · Steady gait (Anonymized)"
                  }
                  accent={accent}
                  glyphLabel="person"
                  audience={audience}
                  normBox={d.box}
                />
              </g>
            )
          })
        })()}

      {/* =====================================================================
          MODE B: HAWK-EYE BALL TRAJECTORY & PLAYER STICK SKELETON ("sports-hawk-eye")
          ===================================================================== */}
      {frame &&
        mode === "sports-hawk-eye" &&
        (() => {
          // B1. RACKET SWING ANALYZER: Connected foreground player stick-skeleton + glowing paddle swing arc
          if (slug === "racket-swing-analyzer") {
            const pDet = detections[0]
            const padDet = detections[1] ?? detections[0]
            const pr = boxToView(pDet.box, frame)
            const padr = boxToView(padDet.box, frame)

            const shoulder: [number, number] = [pr.x + pr.width * 0.62, pr.y + pr.height * 0.12]
            const hip: [number, number] = [pr.x + pr.width * 0.66, pr.y + pr.height * 0.36]
            const kneeF: [number, number] = [pr.x + pr.width * 0.48, pr.y + pr.height * 0.60]
            const ankleF: [number, number] = [pr.x + pr.width * 0.56, pr.y + pr.height * 0.88]
            const kneeB: [number, number] = [pr.x + pr.width * 0.38, pr.y + pr.height * 0.56]
            const ankleB: [number, number] = [pr.x + pr.width * 0.42, pr.y + pr.height * 0.77]

            const paddleTip: [number, number] = [padr.x + padr.width * 0.35, padr.y + padr.height * 0.48]
            const wrist: [number, number] = [padr.x + padr.width * 0.78, padr.y + padr.height * 0.38]
            const elbow: [number, number] = [(shoulder[0] + wrist[0]) / 2 + 12, (shoulder[1] + wrist[1]) / 2 - 6]

            const swingArcD = `M ${(pr.x + pr.width * 0.42).toFixed(1)} ${(pr.y + pr.height * 0.52).toFixed(1)} Q ${(paddleTip[0] - 28).toFixed(1)} ${(paddleTip[1] + 22).toFixed(1)} ${paddleTip[0].toFixed(1)} ${paddleTip[1].toFixed(1)}`

            return detections.map((d, idx) => {
              const itemKey = d.id ?? `${d.label}-${idx}`
              if (idx === 0) {
                return (
                  <g key={itemKey} data-detection="" data-label={d.label}>
                    <StickSkeletonSegment p1={hip} p2={kneeB} color="#38BDF8" width={2.2} />
                    <StickSkeletonSegment p1={kneeB} p2={ankleB} color="#38BDF8" width={2.2} />
                    <StickSkeletonSegment p1={shoulder} p2={hip} color="#4ADE80" width={3} />
                    <StickSkeletonSegment p1={hip} p2={kneeF} color="#4ADE80" width={3} />
                    <StickSkeletonSegment p1={kneeF} p2={ankleF} color="#4ADE80" width={2.8} />
                    <StickSkeletonSegment p1={shoulder} p2={elbow} color="#FACC15" width={2.8} />
                    <StickSkeletonSegment p1={elbow} p2={wrist} color="#FACC15" width={2.8} />
                    {[shoulder, elbow, wrist, hip, kneeF, ankleF].map((pt, j) => (
                      <StickJointNode key={j} pt={pt} color={j <= 2 ? "#FACC15" : "#4ADE80"} r={3.8} />
                    ))}
                    <CalloutTag
                      x={Math.max(8, kneeF[0] - 110)}
                      y={kneeF[1] - 10}
                      viewWidth={sizes.view.width}
                      text={vi ? "Gối trùng 142° · Xoay hông 72%" : "Knee bend 142° · Hip rotation 72%"}
                      accent="#4ADE80"
                      glyphLabel="player"
                      audience={audience}
                      normBox={d.box}
                    />
                  </g>
                )
              }
              return (
                <g key={itemKey} data-detection="" data-label={d.label}>
                  {/* Glowing Hawk-Eye swing trajectory ribbon */}
                  <path d={swingArcD} fill="none" stroke="#38BDF8" strokeOpacity={0.3} strokeWidth={11} strokeLinecap="round" />
                  <motion.path
                    d={swingArcD}
                    fill="none"
                    stroke={`url(#ball-arc-${uid})`}
                    strokeWidth={3.2}
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.48, ease: TRACE_EASE }}
                  />
                  <StickSkeletonSegment p1={wrist} p2={paddleTip} color="#38BDF8" width={3.2} />
                  <circle cx={paddleTip[0]} cy={paddleTip[1]} r={9} fill="rgba(250,204,21,0.22)" stroke="#FACC15" strokeWidth={1.8} />
                  <SurgicalHudCallout
                    anchorX={paddleTip[0]}
                    anchorY={paddleTip[1]}
                    normBox={d.box}
                    viewWidth={sizes.view.width}
                    viewHeight={sizes.view.height}
                    label="SWING 74 KM/H"
                    confidence={d.confidence}
                    accent="#FACC15"
                    subMetric="FACE 104° · +12° KNEE CUE"
                    userTitle={vi ? "Vung vợt 74 km/h · Góc mặt 104°" : "Swing 74 km/h · Face 104°"}
                    userNote={vi ? "Gợi ý: Hạ thấp gối thêm 12°" : "Tip: Bend knees 12° deeper"}
                    audience={audience}
                    lang={lang}
                  />
                </g>
              )
            })
          }

          // B2. SPORTS AI REFEREE: Player stick-skeletons + Hawk-Eye parabolic ball flight arc + laser baseline
          const p1Det = detections.find((d) => /player 1/i.test(d.label)) ?? detections[0]
          const p1R = boxToView(p1Det.box, frame)
          const launchOrigin: [number, number] = [p1R.x + p1R.width * 0.92, p1R.y + p1R.height * 0.46]
          const bounceSpot = normToPx(0.76, 0.77)

          return detections.map((d, index) => {
            const r = boxToView(d.box, frame)
            const itemKey = d.id ?? `${d.label}-${index}`
            const lower = d.label.toLowerCase()
            const cx = r.x + r.width / 2

            // Court baseline -> Crisp glowing Hawk-Eye laser boundary line (NO green box!)
            if (/baseline|line/.test(lower)) {
              const lineY = r.y + r.height * 0.78
              return (
                <g key={itemKey} data-detection="" data-label={d.label}>
                  <line
                    x1={r.x + 8}
                    y1={lineY}
                    x2={r.x + r.width - 8}
                    y2={lineY}
                    stroke="#38BDF8"
                    strokeOpacity={0.28}
                    strokeWidth={6}
                    strokeLinecap="round"
                  />
                  <line
                    x1={r.x + 8}
                    y1={lineY}
                    x2={r.x + r.width - 8}
                    y2={lineY}
                    stroke="#7DD3FC"
                    strokeWidth={1.8}
                    strokeDasharray="8 4"
                  />
                  <CalloutTag
                    x={r.x + 14}
                    y={lineY - 28}
                    viewWidth={sizes.view.width}
                    text={vi ? "Vạch biên Hawk-Eye · Sai số ±0.5 cm" : "Hawk-Eye baseline · ±0.5 cm"}
                    accent="#38BDF8"
                    glyphLabel="baseline"
                    audience={audience}
                    normBox={d.box}
                  />
                </g>
              )
            }

            // Pickleball -> Glowing parabolic 3D trajectory arc + comet nodes + bounce OUT spot!
            if (/ball/.test(lower)) {
              const bx = r.x + r.width / 2
              const by = r.y + r.height / 2
              const isOut = /out/i.test(d.label) || d.box[0] > 0.68
              const ctrlX = (launchOrigin[0] + bx) / 2
              const ctrlY = Math.min(launchOrigin[1], by) - Math.max(28, Math.abs(bx - launchOrigin[0]) * 0.34)
              const pastArc = `M ${launchOrigin[0].toFixed(1)} ${launchOrigin[1].toFixed(1)} Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${bx.toFixed(1)} ${by.toFixed(1)}`
              const projCtrlX = (bx + bounceSpot[0]) / 2 + 14
              const projCtrlY = Math.min(by, bounceSpot[1]) - 32
              const futureArc = `M ${bx.toFixed(1)} ${by.toFixed(1)} Q ${projCtrlX.toFixed(1)} ${projCtrlY.toFixed(1)} ${bounceSpot[0].toFixed(1)} ${bounceSpot[1].toFixed(1)}`

              // Sample 5 comet trail dots along the quadratic Bezier behind the live ball
              const cometTs = [0.35, 0.52, 0.68, 0.82, 0.92]
              const cometPts: [number, number][] = cometTs.map((t) => {
                const mt = 1 - t
                return [
                  mt * mt * launchOrigin[0] + 2 * mt * t * ctrlX + t * t * bx,
                  mt * mt * launchOrigin[1] + 2 * mt * t * ctrlY + t * t * by,
                ]
              })

              return (
                <g key={itemKey} data-detection="" data-label={d.label}>
                  {/* Glowing parabolic trajectory from paddle to live ball */}
                  <path d={pastArc} fill="none" stroke="#FACC15" strokeOpacity={0.26} strokeWidth={8} strokeLinecap="round" />
                  <path d={pastArc} fill="none" stroke={`url(#ball-arc-${uid})`} strokeWidth={2.8} strokeLinecap="round" />
                  {/* Projected bounce trajectory to baseline OUT mark */}
                  <path d={futureArc} fill="none" stroke={isOut ? "#F87171" : "#FACC15"} strokeOpacity={0.78} strokeWidth={1.7} strokeDasharray="4 4" />

                  {cometPts.map(([px, py], cIdx) => (
                    <circle
                      key={cIdx}
                      cx={px}
                      cy={py}
                      r={1.6 + cIdx * 0.55}
                      fill="#FEF08A"
                      opacity={0.35 + cIdx * 0.14}
                    />
                  ))}

                  {/* Bounce impact ellipse on court */}
                  <ellipse
                    cx={bounceSpot[0]}
                    cy={bounceSpot[1]}
                    rx={13}
                    ry={6}
                    fill="rgba(239,68,68,0.22)"
                    stroke="#F87171"
                    strokeWidth={1.6}
                  />
                  <circle cx={bounceSpot[0]} cy={bounceSpot[1]} r={2.4} fill="#FCA5A5" />

                  {/* Live ball core */}
                  <circle cx={bx} cy={by} r={9} fill="rgba(250,204,21,0.25)" stroke="#FACC15" strokeWidth={1.8} />
                  <circle cx={bx} cy={by} r={4} fill="#FEF08A" />

                  <SurgicalHudCallout
                    anchorX={bx}
                    anchorY={by}
                    normBox={d.box}
                    viewWidth={sizes.view.width}
                    viewHeight={sizes.view.height}
                    label={isOut ? "BALL · OUT +2.4CM" : "BALL · 68 KM/H"}
                    confidence={d.confidence}
                    accent={isOut ? "#F87171" : "#FACC15"}
                    subMetric="APEX 1.84M · SPIN 1420 RPM"
                    userTitle={
                      isOut
                        ? vi
                          ? "Bóng ra ngoài biên (+2.4 cm)"
                          : "Ball OUT (+2.4 cm)"
                        : vi
                          ? "Tốc độ bóng 68 km/h"
                          : "Ball speed 68 km/h"
                    }
                    userNote={vi ? "Cao 1.84 m · Xoáy 1.420 vòng/phút" : "Apex 1.84 m · Spin 1,420 rpm"}
                    audience={audience}
                    lang={lang}
                  />
                </g>
              )
            }

            // Players -> Articulated athletic stick-skeleton + paddle stick + court stance ring
            const isLeftPlayer = index === 0 || cx < sizes.view.width * 0.5
            const accent = isLeftPlayer ? "#34D399" : "#38BDF8"
            const head: [number, number] = [cx, r.y + r.height * 0.11]
            const neck: [number, number] = [cx, r.y + r.height * 0.21]
            const shL: [number, number] = [cx - r.width * 0.23, neck[1] + 2]
            const shR: [number, number] = [cx + r.width * 0.23, neck[1] + 2]
            const elL: [number, number] = [cx - r.width * 0.34, r.y + r.height * 0.38]
            const elR: [number, number] = [cx + r.width * 0.36, r.y + r.height * 0.37]
            const padHand: [number, number] = isLeftPlayer
              ? [cx + r.width * 0.48, r.y + r.height * 0.46]
              : [cx - r.width * 0.38, r.y + r.height * 0.44]
            const hipL: [number, number] = [cx - r.width * 0.15, r.y + r.height * 0.53]
            const hipR: [number, number] = [cx + r.width * 0.15, r.y + r.height * 0.53]
            const knL: [number, number] = [cx - r.width * 0.18, r.y + r.height * 0.74]
            const knR: [number, number] = [cx + r.width * 0.18, r.y + r.height * 0.74]
            const akL: [number, number] = [cx - r.width * 0.19, r.y + r.height * 0.93]
            const akR: [number, number] = [cx + r.width * 0.19, r.y + r.height * 0.93]

            return (
              <g key={itemKey} data-detection="" data-label={d.label}>
                {/* Court footwork stance ring */}
                <ellipse
                  cx={cx}
                  cy={r.y + r.height * 0.95}
                  rx={Math.max(18, r.width * 0.42)}
                  ry={7}
                  fill="rgba(52,211,153,0.10)"
                  stroke={accent}
                  strokeOpacity={0.7}
                  strokeWidth={1.3}
                />
                <StickSkeletonSegment p1={head} p2={neck} color={accent} width={2.2} />
                <StickSkeletonSegment p1={shL} p2={shR} color={accent} width={2.4} />
                <StickSkeletonSegment p1={neck} p2={[(hipL[0] + hipR[0]) / 2, hipL[1]]} color={accent} width={2.5} />
                <StickSkeletonSegment p1={shL} p2={elL} color={accent} width={2.1} />
                <StickSkeletonSegment p1={shR} p2={elR} color={accent} width={2.1} />
                <StickSkeletonSegment p1={isLeftPlayer ? elR : elL} p2={padHand} color="#FACC15" width={2.5} />
                <StickSkeletonSegment p1={hipL} p2={hipR} color={accent} width={2.2} />
                <StickSkeletonSegment p1={hipL} p2={knL} color={accent} width={2.2} />
                <StickSkeletonSegment p1={hipR} p2={knR} color={accent} width={2.2} />
                <StickSkeletonSegment p1={knL} p2={akL} color={accent} width={2.1} />
                <StickSkeletonSegment p1={knR} p2={akR} color={accent} width={2.1} />
                {[head, neck, shL, shR, elL, elR, padHand, hipL, hipR, knL, knR, akL, akR].map((pt, j) => (
                  <StickJointNode key={j} pt={pt} color={j === 6 ? "#FACC15" : accent} r={j === 0 ? 4.2 : 2.8} />
                ))}
                <CalloutTag
                  x={cx - 42}
                  y={Math.max(8, r.y - 24)}
                  viewWidth={sizes.view.width}
                  text={
                    audience === "agent"
                      ? `${d.label} · pose ${Math.round(d.confidence * 100)}%`
                      : vi
                        ? isLeftPlayer
                          ? "VĐV #1 · Đang bám khung xương"
                          : "VĐV #2 · Đang bám khung xương"
                        : isLeftPlayer
                          ? "Player 1 · Pose locked"
                          : "Player 2 · Pose locked"
                  }
                  accent={accent}
                  glyphLabel="player"
                  audience={audience}
                  normBox={d.box}
                />
              </g>
            )
          })
        })()}

      {/* =====================================================================
          PER-ITEM DOMAIN MODES (facial-contour, object-highlight, grocery-ar,
          surface-scan, defect-trace, hand-kinematics, thermal, macro, volume, ar-pin, surgical-hud)
          ===================================================================== */}
      {frame &&
        mode !== "pose-stick" &&
        mode !== "sports-hawk-eye" &&
        detections.map((d, index) => {
          const r = boxToView(d.box, frame)
          if (!Number.isFinite(r.x) || !Number.isFinite(r.y) || r.width <= 0 || r.height <= 0) {
            return null
          }
          const lower = d.label.toLowerCase()
          const isWarn = ANOMALY_RE.test(d.label)
          const isCrit = CRITICAL_RE.test(d.label)
          const cx = r.x + r.width / 2
          const cy = r.y + r.height / 2
          const friendlyName = humanizeDetectionLabel(d.label, lang)
          const badgeText =
            audience === "agent"
              ? `${d.label} ${Math.round(d.confidence * 100)}%`
              : friendlyName
          const itemKey = d.id ?? `${d.label}-${index}`

          // 1. ANATOMICAL FACIAL PROFILE CONTOUR & 3D CHEEK TOPOLOGY MESH
          if (mode === "facial-contour") {
            if (/(profile|nose|anchor|bridge)/.test(lower)) {
              const foreheadX = r.x + r.width * 0.72
              const foreheadY = r.y + r.height * 0.04
              const nasionX = r.x + r.width * 0.64
              const nasionY = r.y + r.height * 0.28
              const tipX = r.x + r.width * 0.16
              const tipY = r.y + r.height * 0.76
              const subnasaleX = r.x + r.width * 0.56
              const subnasaleY = r.y + r.height * 0.96
              const chinEstX = r.x + r.width * 0.52
              const chinEstY = r.y + r.height * 1.92

              const nasalCurve = [
                `M ${foreheadX.toFixed(1)} ${foreheadY.toFixed(1)}`,
                `Q ${(r.x + r.width * 0.7).toFixed(1)} ${(r.y + r.height * 0.16).toFixed(1)} ${nasionX.toFixed(1)} ${nasionY.toFixed(1)}`,
                `C ${(r.x + r.width * 0.44).toFixed(1)} ${(r.y + r.height * 0.48).toFixed(1)}, ${(r.x + r.width * 0.08).toFixed(1)} ${(r.y + r.height * 0.66).toFixed(1)}, ${tipX.toFixed(1)} ${tipY.toFixed(1)}`,
                `Q ${(r.x + r.width * 0.24).toFixed(1)} ${(r.y + r.height * 0.94).toFixed(1)} ${subnasaleX.toFixed(1)} ${subnasaleY.toFixed(1)}`,
              ].join(" ")

              return (
                <g key={itemKey} data-detection="" data-label={d.label}>
                  <motion.path
                    d={nasalCurve}
                    fill="none"
                    stroke="#38BDF8"
                    strokeOpacity={0.28}
                    strokeWidth={5.5}
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.55, ease: TRACE_EASE }}
                  />
                  <motion.path
                    d={nasalCurve}
                    fill="none"
                    stroke="#7DD3FC"
                    strokeWidth={2.1}
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.55, ease: TRACE_EASE }}
                  />
                  <line
                    x1={tipX}
                    y1={tipY}
                    x2={chinEstX}
                    y2={chinEstY}
                    stroke="#34D399"
                    strokeOpacity={0.78}
                    strokeWidth={1.3}
                    strokeDasharray="4 4"
                  />
                  <StickJointNode pt={[nasionX, nasionY]} color="#7DD3FC" r={3} />
                  <StickJointNode pt={[tipX, tipY]} color="#34D399" r={3.4} delay={0.16} />
                  <StickJointNode pt={[subnasaleX, subnasaleY]} color="#7DD3FC" r={2.6} delay={0.24} />
                  <CalloutTag
                    x={Math.max(8, tipX - 10)}
                    y={Math.max(10, foreheadY - 24)}
                    viewWidth={sizes.view.width}
                    text={vi ? "Đường nét nghiêng & E-line · Khớp 0.2°" : "Facial profile & E-line · Δ0.2°"}
                    accent="#38BDF8"
                    audience={audience}
                    normBox={d.box}
                  />
                </g>
              )
            }

            if (/(pigment|pore|spot|melanin)/.test(lower)) {
              const rx = Math.max(18, r.width * 0.48)
              const ry = Math.max(16, r.height * 0.46)
              const zonePath = organicBlobPath(cx, cy, rx, ry, [0.95, 1.06, 0.88, 0.96, 0.84, 1.04, 0.9, 0.98])
              const stipples: [number, number][] = [
                [-0.35, -0.25], [0.1, -0.35], [0.38, -0.1],
                [-0.22, 0.15], [0.15, 0.08], [0.32, 0.28], [-0.05, 0.35],
              ]
              return (
                <g key={itemKey} data-detection="" data-label={d.label}>
                  <path d={zonePath} fill="rgba(251,191,36,0.15)" stroke="#FBBF24" strokeWidth={1.7} strokeDasharray="4 3" />
                  {stipples.map(([sx, sy], sIdx) => (
                    <circle key={sIdx} cx={cx + sx * rx} cy={cy + sy * ry} r={1.4} fill="#FDE68A" opacity={0.9} />
                  ))}
                  <CalloutTag
                    x={cx - 20}
                    y={Math.max(36, cy - ry - 28)}
                    viewWidth={sizes.view.width}
                    text={badgeText}
                    accent="#FBBF24"
                  />
                </g>
              )
            }

            const lipTopY = r.y + r.height * 0.26
            const lipMidX = r.x + r.width * 0.11
            const lipMidY = r.y + r.height * 0.36
            const lipBotY = r.y + r.height * 0.47
            const chinX = r.x + r.width * 0.06
            const chinY = r.y + r.height * 0.78
            const jawEndX = r.x + r.width * 0.82
            const jawEndY = r.y + r.height * 0.94
            const lowerSilhouette = [
              `M ${(r.x + r.width * 0.08).toFixed(1)} ${(r.y + r.height * 0.14).toFixed(1)}`,
              `Q ${(r.x - r.width * 0.02).toFixed(1)} ${lipTopY.toFixed(1)} ${lipMidX.toFixed(1)} ${lipMidY.toFixed(1)}`,
              `Q ${(r.x - r.width * 0.01).toFixed(1)} ${lipBotY.toFixed(1)} ${(r.x + r.width * 0.11).toFixed(1)} ${(r.y + r.height * 0.6).toFixed(1)}`,
              `Q ${(r.x + r.width * 0.01).toFixed(1)} ${(r.y + r.height * 0.72).toFixed(1)} ${chinX.toFixed(1)} ${chinY.toFixed(1)}`,
              `Q ${(r.x + r.width * 0.28).toFixed(1)} ${(r.y + r.height * 0.98).toFixed(1)} ${jawEndX.toFixed(1)} ${jawEndY.toFixed(1)}`,
            ].join(" ")
            const zygoArc = `M ${(r.x + r.width * 0.22).toFixed(1)} ${(r.y + r.height * 0.16).toFixed(1)} Q ${(r.x + r.width * 0.56).toFixed(1)} ${(r.y + r.height * 0.26).toFixed(1)} ${(r.x + r.width * 0.88).toFixed(1)} ${(r.y + r.height * 0.12).toFixed(1)}`
            const midCheekArc = `M ${(r.x + r.width * 0.2).toFixed(1)} ${(r.y + r.height * 0.44).toFixed(1)} Q ${(r.x + r.width * 0.55).toFixed(1)} ${(r.y + r.height * 0.52).toFixed(1)} ${(r.x + r.width * 0.88).toFixed(1)} ${(r.y + r.height * 0.4).toFixed(1)}`
            const lowJawArc = `M ${(r.x + r.width * 0.16).toFixed(1)} ${(r.y + r.height * 0.7).toFixed(1)} Q ${(r.x + r.width * 0.52).toFixed(1)} ${(r.y + r.height * 0.8).toFixed(1)} ${(r.x + r.width * 0.84).toFixed(1)} ${(r.y + r.height * 0.68).toFixed(1)}`
            const poseVisorTop = `M ${(r.x + r.width * 0.12).toFixed(1)} ${(r.y - 4).toFixed(1)} Q ${(r.x + r.width * 0.52).toFixed(1)} ${(r.y - 18).toFixed(1)} ${(r.x + r.width * 0.92).toFixed(1)} ${(r.y - 2).toFixed(1)}`

            // InsightFace-inspired gossamer 3D UV geodesic cheek & jawline vertices
            const meshCols = [0.22, 0.39, 0.56, 0.73, 0.88]
            const meshRows = [0.16, 0.34, 0.52, 0.72]
            const uvPts: [number, number][][] = meshRows.map((ryFrac, ri) =>
              meshCols.map((rxFrac, ci) => {
                const bulge = Math.sin((ci / (meshCols.length - 1)) * Math.PI) * 0.065
                return [
                  r.x + r.width * (rxFrac - ri * 0.012),
                  r.y + r.height * (ryFrac + bulge),
                ]
              })
            )

            return (
              <g key={itemKey} data-detection="" data-label={d.label}>
                {/* Curved 3D head-pose visor arc */}
                <path d={poseVisorTop} fill="none" stroke="#38BDF8" strokeOpacity={0.78} strokeWidth={1.8} strokeLinecap="round" />

                {/* Gossamer 3D UV quad + diagonal Delaunay facial mesh */}
                {uvPts.map((rowPts, ri) =>
                  rowPts.map(([px, py], ci) => (
                    <g key={`uv-${ri}-${ci}`}>
                      {ci + 1 < rowPts.length && (
                        <line
                          x1={px}
                          y1={py}
                          x2={rowPts[ci + 1][0]}
                          y2={rowPts[ci + 1][1]}
                          stroke="#7DD3FC"
                          strokeOpacity={0.42}
                          strokeWidth={0.9}
                        />
                      )}
                      {ri + 1 < uvPts.length && (
                        <line
                          x1={px}
                          y1={py}
                          x2={uvPts[ri + 1][ci][0]}
                          y2={uvPts[ri + 1][ci][1]}
                          stroke="#38BDF8"
                          strokeOpacity={0.36}
                          strokeWidth={0.9}
                        />
                      )}
                      {ci + 1 < rowPts.length && ri + 1 < uvPts.length && (
                        <line
                          x1={px}
                          y1={py}
                          x2={uvPts[ri + 1][ci + 1][0]}
                          y2={uvPts[ri + 1][ci + 1][1]}
                          stroke="#34D399"
                          strokeOpacity={0.26}
                          strokeWidth={0.75}
                        />
                      )}
                      <circle cx={px} cy={py} r={1.65} fill="#E0F2FE" fillOpacity={0.9} />
                    </g>
                  ))
                )}

                <motion.path d={lowerSilhouette} fill="none" stroke="#38BDF8" strokeOpacity={0.24} strokeWidth={4.5} strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.55, ease: TRACE_EASE }} />
                <motion.path d={lowerSilhouette} fill="none" stroke="#BAE6FD" strokeWidth={1.85} strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.55, ease: TRACE_EASE }} />
                <path d={zygoArc} fill="none" stroke="#38BDF8" strokeOpacity={0.55} strokeWidth={1.1} />
                <path d={midCheekArc} fill="none" stroke="#34D399" strokeOpacity={0.48} strokeWidth={1.05} />
                <path d={lowJawArc} fill="none" stroke="#38BDF8" strokeOpacity={0.42} strokeWidth={1} />
                <StickJointNode pt={[chinX, chinY]} color="#34D399" r={3} />
                <CalloutTag
                  x={chinX + 12}
                  y={Math.min(sizes.view.height - 34, jawEndY + 4)}
                  viewWidth={sizes.view.width}
                  text={vi ? "Lưới cấu trúc mặt 3D · 106 điểm mốc" : "3D facial topology mesh · 106 landmarks"}
                  accent="#38BDF8"
                  audience={audience}
                  normBox={d.box}
                />
              </g>
            )
          }

          // 2. PERSPECTIVE 3D OBJECT HIGHLIGHT (Hotel minibar, desk paper, dangling charger, resale camera)
          if (mode === "object-highlight") {
            // 2A. Flat paper/note/document lying in 3D perspective on a desk or nightstand ("tờ giấy trên bàn")
            if (/(paper|note|slip|receipt|doc|giấy)/.test(lower)) {
              const p1: [number, number] = [r.x, r.y + r.height * 0.42]
              const p2: [number, number] = [r.x + r.width * 0.44, r.y]
              const p3: [number, number] = [r.x + r.width, r.y + r.height * 0.58]
              const p4: [number, number] = [r.x + r.width * 0.54, r.y + r.height]
              const quadD = `${pointsToPathD([p1, p2, p3, p4])} Z`
              const accent = isWarn ? "#FBBF24" : "#38BDF8"
              return (
                <g key={itemKey} data-detection="" data-label={d.label}>
                  <path
                    d={quadD}
                    fill={isWarn ? "rgba(251,191,36,0.28)" : "rgba(56,189,248,0.26)"}
                    stroke="rgba(7,7,7,0.85)"
                    strokeWidth={3.2}
                    strokeLinejoin="round"
                  />
                  <motion.path
                    d={quadD}
                    fill="none"
                    stroke={accent}
                    strokeWidth={1.9}
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.45, ease: TRACE_EASE }}
                  />
                  {[p1, p2, p3, p4].map(([qx, qy], qIdx) => (
                    <circle key={qIdx} cx={qx} cy={qy} r={2.4} fill="#FFFFFF" stroke={accent} strokeWidth={1.2} />
                  ))}
                  <SurgicalHudCallout
                    anchorX={p2[0]}
                    anchorY={p2[1]}
                    normBox={d.box}
                    viewWidth={sizes.view.width}
                    viewHeight={sizes.view.height}
                    label={d.label}
                    confidence={d.confidence}
                    accent={accent}
                    subMetric={isWarn ? "LEFT BY GUEST · NOTIFY" : "SURFACE HIGHLIGHT"}
                    audience={audience}
                    lang={lang}
                  />
                </g>
              )
            }

            // 2B. Forgotten dangling white charger cord on bedside table
            if (/(charger|cable|cord)/.test(lower)) {
              const cordD = [
                `M ${(r.x + r.width * 0.44).toFixed(1)} ${r.y.toFixed(1)}`,
                `C ${(r.x + r.width * 0.72).toFixed(1)} ${(r.y + r.height * 0.35).toFixed(1)}, ${(r.x + r.width * 0.92).toFixed(1)} ${(r.y + r.height * 0.88).toFixed(1)}, ${(r.x + r.width * 0.46).toFixed(1)} ${(r.y + r.height * 0.94).toFixed(1)}`,
                `Q ${(r.x + r.width * 0.12).toFixed(1)} ${(r.y + r.height * 0.88).toFixed(1)} ${(r.x + r.width * 0.08).toFixed(1)} ${(r.y + r.height * 0.56).toFixed(1)}`,
              ].join(" ")
              return (
                <g key={itemKey} data-detection="" data-label={d.label}>
                  <path d={cordD} fill="none" stroke="rgba(251,191,36,0.32)" strokeWidth={12} strokeLinecap="round" />
                  <motion.path
                    d={cordD}
                    fill="none"
                    stroke="#FBBF24"
                    strokeWidth={2.6}
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.52, ease: TRACE_EASE }}
                  />
                  <StickJointNode pt={[r.x + r.width * 0.44, r.y]} color="#FBBF24" r={4.2} />
                  <SurgicalHudCallout
                    anchorX={r.x + r.width * 0.46}
                    anchorY={r.y + r.height * 0.92}
                    normBox={d.box}
                    viewWidth={sizes.view.width}
                    viewHeight={sizes.view.height}
                    label="FORGOTTEN CHARGER"
                    confidence={d.confidence}
                    accent="#FBBF24"
                    subMetric="ALERT GUEST · BEDSIDE"
                    userTitle={vi ? "Dây sạc khách để quên" : "Forgotten phone charger"}
                    userNote={vi ? "Tủ đầu giường · Nhắc khách nhận lại" : "Bedside table · Notify guest"}
                    audience={audience}
                    lang={lang}
                  />
                </g>
              )
            }

            // 2C. Minibar bottles & missing consumed drink slots (+185k₫)
            if (/(water|chilled|minibar|drinks)/.test(lower)) {
              const isMissing = /missing|used|\+/.test(lower)
              const accent = isMissing ? "#FBBF24" : "#34D399"
              const pipCount = /4\/4/.test(lower) ? 4 : /2\/6/.test(lower) ? 2 : 4
              return (
                <g key={itemKey} data-detection="" data-label={d.label}>
                  <rect
                    x={r.x}
                    y={r.y}
                    width={r.width}
                    height={r.height}
                    rx={10}
                    fill={isMissing ? "rgba(251,191,36,0.17)" : "rgba(52,211,153,0.18)"}
                    stroke={accent}
                    strokeWidth={1.8}
                    strokeDasharray={isMissing ? "6 4" : undefined}
                  />
                  {Array.from({ length: pipCount }, (_, pIdx) => {
                    const px = r.x + ((pIdx + 0.5) / pipCount) * r.width
                    return (
                      <circle
                        key={pIdx}
                        cx={px}
                        cy={cy}
                        r={isMissing ? 5 : 4}
                        fill={isMissing ? "rgba(251,191,36,0.22)" : "#34D399"}
                        stroke={isMissing ? "#FBBF24" : "#09090B"}
                        strokeWidth={1.3}
                        strokeDasharray={isMissing ? "2 2" : undefined}
                      />
                    )
                  })}
                  <CalloutTag
                    x={r.x}
                    y={isMissing ? Math.min(sizes.view.height - 40, r.y + r.height + 4) : Math.max(8, r.y - 36)}
                    viewWidth={sizes.view.width}
                    text={audience === "user" ? friendlyName : d.label}
                    subtext={
                      isMissing
                        ? vi
                          ? "2× Heineken · 1× Coca · 1× Red Bull"
                          : "2× Heineken · 1× Coke · 1× Red Bull"
                        : vi
                          ? "Đã kiểm đủ số lượng"
                          : "Count verified"
                    }
                    accent={accent}
                    audience={audience}
                    normBox={d.box}
                  />
                </g>
              )
            }

            // 2D. General highlighted object (pillow, mirrorless camera, lens)
            const accent = isWarn ? "#FBBF24" : "#34D399"
            return (
              <g key={itemKey} data-detection="" data-label={d.label}>
                <rect
                  x={r.x}
                  y={r.y}
                  width={r.width}
                  height={r.height}
                  rx={12}
                  fill={isWarn ? "rgba(251,191,36,0.16)" : "rgba(52,211,153,0.13)"}
                  stroke={accent}
                  strokeOpacity={0.75}
                  strokeWidth={1.5}
                />
                <path d={reticleCornersPath(r, 8)} fill="none" stroke="#FFFFFF" strokeWidth={1.8} />
                {audience === "agent" && <SatelliteProbes r={r} accent={accent} />}
                <CalloutTag
                  x={r.x}
                  y={Math.max(8, r.y - 25)}
                  viewWidth={sizes.view.width}
                  text={badgeText}
                  accent={accent}
                  audience={audience}
                  normBox={d.box}
                />
              </g>
            )
          }

          // 3. GROCERY SHELF & FRIDGE AR INGREDIENT / FRESHNESS OVERLAY ("grocery-ar")
          if (mode === "grocery-ar") {
            const accent = isCrit ? "#F87171" : isWarn ? "#FBBF24" : "#34D399"
            const fillTint = isCrit
              ? "rgba(239,68,68,0.20)"
              : isWarn
                ? "rgba(251,191,36,0.17)"
                : "rgba(52,211,153,0.15)"

            const subDetail =
              slug === "grocery-health-ar"
                ? isCrit
                  ? "CORN SYRUP · 18G SUGAR · PEANUT"
                  : isWarn
                    ? "SODIUM 680MG · CREAM · STARCH"
                    : /beans/i.test(lower)
                      ? "ORGANIC BEANS 88% · FIBER 7G"
                      : "TOMATO 84% · OLIVE OIL · 2G SUGAR"
                : /spinach/i.test(lower)
                  ? "WILTING IN 24H · PRIORITY #1"
                  : /egg/i.test(lower)
                    ? "12 BROWN EGGS · 72G PROTEIN"
                    : "CRISP STEMS · 5 DAYS FRESH"

            const groceryTagY =
              slug === "grocery-health-ar"
                ? index === 0
                  ? Math.max(6, r.y - 37)
                  : index === 1
                    ? Math.max(44, r.y + r.height - 36)
                    : Math.min(sizes.view.height - 40, r.y + r.height + 5)
                : r.y > 42
                  ? r.y - 37
                  : r.y + 4

            return (
              <g key={itemKey} data-detection="" data-label={d.label}>
                <rect
                  x={r.x}
                  y={r.y}
                  width={r.width}
                  height={r.height}
                  rx={10}
                  fill={fillTint}
                  stroke={accent}
                  strokeWidth={isCrit ? 2.1 : 1.6}
                  strokeDasharray={isCrit ? "5 3" : undefined}
                />
                <path d={reticleCornersPath(r, 8)} fill="none" stroke={accent} strokeWidth={2} />
                <CalloutTag
                  x={r.x + 2}
                  y={groceryTagY}
                  viewWidth={sizes.view.width}
                  text={audience === "user" ? friendlyName : d.label}
                  subtext={
                    audience === "user" && vi
                      ? slug === "grocery-health-ar"
                        ? isCrit
                          ? "Si-rô ngô · 18g đường · Có vết đậu phộng"
                          : isWarn
                            ? "Muối cao 680mg · Kem béo"
                            : /beans/i.test(lower)
                              ? "Đậu hữu cơ 88% · Giàu chất xơ 7g"
                              : "Cà chua tươi 84% · Dầu Olive · 2g đường"
                        : /spinach/i.test(lower)
                          ? "Sắp héo trong 24h · Ưu tiên nấu số 1"
                          : /egg/i.test(lower)
                            ? "12 trứng gà · Tổng 72g đạm"
                            : "Thân hành giòn · Tươi thêm 5 ngày"
                      : subDetail
                  }
                  accent={accent}
                  audience={audience}
                  normBox={d.box}
                />
              </g>
            )
          }

          // 4. ACTIVE LASER SURFACE SCANNER ("surface-scan": skin+ruler, crop blight, car bumper dent valuation)
          if (mode === "surface-scan") {
            // 4A. Millimeter Calibration Ruler Bar (NEVER draw an oval blob on a straight ruler!)
            if (/(scale|mm\b|ruler)/.test(lower)) {
              const barY = r.y + r.height * 0.24
              const x1 = r.x + 12
              const x2 = r.x + r.width - 12
              const ticks = 11
              return (
                <g key={itemKey} data-detection="" data-label={d.label}>
                  <line x1={x1} y1={barY} x2={x2} y2={barY} stroke="rgba(7,7,7,0.88)" strokeWidth={3.5} />
                  <line x1={x1} y1={barY} x2={x2} y2={barY} stroke="#38BDF8" strokeWidth={1.7} />
                  {Array.from({ length: ticks }, (_, tIdx) => {
                    const tx = x1 + (tIdx / (ticks - 1)) * (x2 - x1)
                    const th = tIdx % 5 === 0 ? 10 : 5.5
                    return (
                      <line
                        key={tIdx}
                        x1={tx}
                        y1={barY - th / 2}
                        x2={tx}
                        y2={barY + th / 2}
                        stroke="#7DD3FC"
                        strokeWidth={tIdx % 5 === 0 ? 1.8 : 1.1}
                      />
                    )
                  })}
                  <CalloutTag
                    x={cx - 68}
                    y={Math.max(8, barY - 28)}
                    viewWidth={sizes.view.width}
                    text={vi ? "Đã khớp thước đo chuẩn 10.0 mm" : "10.0 mm ruler scale calibrated"}
                    accent="#38BDF8"
                    glyphLabel="mm scale"
                    audience={audience}
                    normBox={d.box}
                  />
                </g>
              )
            }

            // 4B. Background reference (forearm baseline / intact taillight / live license plate)
            if (/(baseline|intact|\bok\b|plate)/.test(lower)) {
              const isPlate = /plate/.test(lower)
              const accent = isPlate ? "#38BDF8" : "#34D399"
              return (
                <g key={itemKey} data-detection="" data-label={d.label}>
                  {isPlate && (
                    <rect
                      x={r.x}
                      y={r.y}
                      width={r.width}
                      height={r.height}
                      rx={6}
                      fill="rgba(56,189,248,0.12)"
                      stroke="#38BDF8"
                      strokeWidth={1.5}
                    />
                  )}
                  <path d={reticleCornersPath(r, 9)} fill="none" stroke={accent} strokeWidth={1.8} />
                  <CalloutTag
                    x={r.x + 4}
                    y={Math.max(8, r.y - 25)}
                    viewWidth={sizes.view.width}
                    text={
                      audience === "user"
                        ? friendlyName
                        : isPlate
                          ? "LIVE PLATE VERIFIED · ANTI-SPOOF"
                          : slug === "insurance-60s-claim"
                            ? `${d.label} · 0₫`
                            : `${d.label} · locked`
                    }
                    accent={accent}
                    audience={audience}
                    normBox={d.box}
                  />
                </g>
              )
            }

            // 4C. Active Surface Anomaly Laser Scan Window (Skin ROI, Leaf Blight Lesions, Car Bumper Dent)
            const clipId = `surf-clip-${uid}-${index}`
            const accent = isWarn ? "#FBBF24" : "#38BDF8"
            const rx = Math.max(24, r.width * 0.46)
            const ry = Math.max(20, r.height * 0.44)
            const contour = organicBlobPath(cx, cy, rx, ry, [0.94, 1.06, 0.84, 0.98, 0.80, 1.04, 0.88, 0.96])

            // Micro surface sign hotspots highlighted inside the scanned area
            const microSigns: [number, number, number][] =
              slug === "orchard-crop-doctor"
                ? [
                    [-0.28, -0.34, 7], [-0.14, -0.22, 6], [0.34, -0.26, 7],
                    [-0.31, -0.04, 7.5], [-0.18, 0.1, 7], [0.28, 0.04, 7.5], [0.16, 0.36, 8],
                  ]
                : slug === "insurance-60s-claim"
                  ? [[-0.24, 0.02, 11], [0.02, -0.06, 14], [0.24, 0.06, 10]]
                  : [[0, 0, 9], [-0.22, -0.14, 4], [0.18, 0.12, 4]]

            return (
              <g key={itemKey} data-detection="" data-label={d.label}>
                <clipPath id={clipId}>
                  <rect x={r.x} y={r.y} width={r.width} height={r.height} rx={12} />
                </clipPath>

                {/* Scanned surface perimeter + sweeping laser bar */}
                <path d={reticleCornersPath(r, 10)} fill="none" stroke={accent} strokeWidth={2} />
                <g clipPath={`url(#${clipId})`}>
                  <path
                    d={contour}
                    fill={isWarn ? "rgba(251,191,36,0.16)" : "rgba(56,189,248,0.12)"}
                    stroke={accent}
                    strokeWidth={1.7}
                    strokeDasharray="5 3"
                  />
                  {microSigns.map(([mx, my, mr], mIdx) => (
                    <g key={mIdx}>
                      <circle
                        cx={cx + mx * r.width * 0.72}
                        cy={cy + my * r.height * 0.72}
                        r={mr}
                        fill={isWarn ? "rgba(239,68,68,0.28)" : "rgba(52,211,153,0.22)"}
                        stroke={isWarn ? "#F87171" : "#34D399"}
                        strokeWidth={1.5}
                      />
                      <circle cx={cx + mx * r.width * 0.72} cy={cy + my * r.height * 0.72} r={1.8} fill="#FFFFFF" />
                    </g>
                  ))}
                  {slug === "insurance-60s-claim" && (
                    <motion.path
                      d={`M ${(cx - rx * 0.65).toFixed(1)} ${(cy + 2).toFixed(1)} Q ${cx.toFixed(1)} ${(cy - 10).toFixed(1)} ${(cx + rx * 0.68).toFixed(1)} ${(cy + 4).toFixed(1)}`}
                      fill="none"
                      stroke="#F87171"
                      strokeWidth={2.4}
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.5, ease: TRACE_EASE }}
                    />
                  )}
                  <g className="sight-macro-sweep">
                    <rect x={r.x} y={r.y} width={r.width} height={26} fill={`url(#macro-sweep-${uid})`} />
                    <line x1={r.x} y1={r.y + 26} x2={r.x + r.width} y2={r.y + 26} stroke="#67E8F9" strokeWidth={1.6} />
                  </g>
                </g>

                <SurgicalHudCallout
                  anchorX={cx}
                  anchorY={Math.max(24, r.y + 6)}
                  normBox={d.box}
                  viewWidth={sizes.view.width}
                  viewHeight={sizes.view.height}
                  label={
                    slug === "insurance-60s-claim"
                      ? "DENT LV2 · 4.25M VND"
                      : slug === "orchard-crop-doctor"
                        ? "EARLY BLIGHT · 7 SPOTS"
                        : "DERM ROI · Ø 2.1MM"
                  }
                  confidence={d.confidence}
                  accent={isWarn ? "#FBBF24" : "#34D399"}
                  subMetric={
                    slug === "insurance-60s-claim"
                      ? "PANEL + PAINT · PAYOUT 3.75M"
                      : slug === "orchard-crop-doctor"
                        ? "18% LEAF AREA · MANCOZEB"
                        : "Δ +0.0MM VS MAR · SYM 96%"
                  }
                  userTitle={
                    slug === "insurance-60s-claim"
                      ? vi
                        ? "Móp cản mức 2/5 · Thiệt hại 4.25tr₫"
                        : "Level 2/5 dent · 4.25M₫ repair"
                      : slug === "orchard-crop-doctor"
                        ? vi
                          ? "Đốm vòng nấm sớm · 7 ổ bệnh"
                          : "Early Blight · 7 leaf spots"
                        : vi
                          ? "Vùng da theo dõi · Ø 2.1 mm"
                          : "Tracked skin spot · Ø 2.1 mm"
                  }
                  userNote={
                    slug === "insurance-60s-claim"
                      ? vi
                        ? "Gò + sơn 3 lớp · Duyệt chi trả 3.75tr₫"
                        : "Reshape + paint · Net payout 3.75M₫"
                      : slug === "orchard-crop-doctor"
                        ? vi
                          ? "Chiếm 18% mặt lá · Tỉa lá gốc & phun thuốc"
                          : "18% leaf area · Prune lower leaves"
                        : vi
                          ? "Không to thêm so với Tháng 3 · Bờ đều 96%"
                          : "Unchanged vs March · 96% smooth border"
                  }
                  audience={audience}
                  lang={lang}
                />
              </g>
            )
          }

          // 5. SURFACE DEFECT TRACE: Jagged Wall Crack Fracture + Hatched Damp/Blister Stain (NO random horizontal lines!)
          if (mode === "defect-trace") {
            if (/(crack|nứt|fracture|scratch|xước)/.test(lower)) {
              const pts: [number, number][] = [
                [r.x + r.width * 0.12, r.y + r.height * 0.08],
                [r.x + r.width * 0.26, r.y + r.height * 0.22],
                [r.x + r.width * 0.22, r.y + r.height * 0.36],
                [r.x + r.width * 0.44, r.y + r.height * 0.48],
                [r.x + r.width * 0.52, r.y + r.height * 0.63],
                [r.x + r.width * 0.71, r.y + r.height * 0.76],
                [r.x + r.width * 0.86, r.y + r.height * 0.92],
              ]
              const mainCrackD = pointsToPathD(pts)
              const fork1D = pointsToPathD([pts[2], [r.x + r.width * 0.08, r.y + r.height * 0.5]])
              const fork2D = pointsToPathD([pts[4], [r.x + r.width * 0.74, r.y + r.height * 0.56]])
              const tagY = Math.max(12, r.y - 24)

              return (
                <g key={itemKey} data-detection="" data-label={d.label}>
                  <motion.path d={mainCrackD} fill="none" stroke="#EF4444" strokeOpacity={0.28} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.52, ease: TRACE_EASE }} />
                  <motion.path d={mainCrackD} fill="none" stroke="#F87171" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.52, ease: TRACE_EASE }} />
                  <motion.path d={fork1D} fill="none" stroke="#F87171" strokeWidth={1.45} strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.28, delay: 0.22, ease: TRACE_EASE }} />
                  <motion.path d={fork2D} fill="none" stroke="#F87171" strokeWidth={1.45} strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.28, delay: 0.34, ease: TRACE_EASE }} />
                  <CalloutTag x={pts[0][0] - 12} y={tagY} viewWidth={sizes.view.width} text={badgeText} accent="#F87171" />
                </g>
              )
            }

            if (/(damp|blister|stain|moisture|seal|leak|thấm|ố|phồng)/.test(lower)) {
              const rx = Math.max(22, r.width * 0.52)
              const ry = Math.max(30, r.height * 0.44)
              const outerSpread = organicBlobPath(cx, cy, rx, ry, [0.95, 0.76, 1.04, 0.84, 0.92, 0.72, 1.06, 0.88, 0.78, 0.98])
              const coreBlister = organicBlobPath(cx - rx * 0.06, cy - ry * 0.05, rx * 0.58, ry * 0.54, [0.88, 1.05, 0.78, 0.96, 0.84, 1.02, 0.76, 0.94])
              const subBlister = organicBlobPath(cx + rx * 0.14, cy + ry * 0.32, rx * 0.3, ry * 0.22, [0.9, 1.08, 0.82, 0.95, 0.85, 1.0])
              const tagX = cx > sizes.view.width * 0.55 ? cx - rx - 156 : cx + rx + 8
              const tagY = Math.max(18, cy - 12)

              return (
                <g key={itemKey} data-detection="" data-label={d.label}>
                  <path d={outerSpread} fill={`url(#damp-hatch-${uid})`} stroke="#FBBF24" strokeWidth={2} strokeDasharray="6 4" />
                  <motion.path d={coreBlister} fill="rgba(249,115,22,0.24)" stroke="#FB923C" strokeWidth={1.7} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, delay: 0.08, ease: TRACE_EASE }} />
                  <motion.path d={subBlister} fill="rgba(251,191,36,0.26)" stroke="#FBBF24" strokeWidth={1.4} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.42, delay: 0.18, ease: TRACE_EASE }} />
                  <CalloutTag
                    x={tagX}
                    y={tagY}
                    viewWidth={sizes.view.width}
                    text={d.label === "window seal" ? "damp seal · blister 94%" : badgeText}
                    accent="#FBBF24"
                  />
                </g>
              )
            }

            return (
              <g key={itemKey} data-detection="" data-label={d.label}>
                <path d={reticleCornersPath(r, 8)} fill="none" stroke="#4ADE80" strokeOpacity={0.7} strokeWidth={1.6} />
                <CalloutTag x={r.x + 8} y={Math.max(8, r.y + 6)} viewWidth={sizes.view.width} text={badgeText} accent="#4ADE80" />
              </g>
            )
          }

          // 6A. PRECISION PCB THROUGH-HOLE SOLDERING ALIGNMENT ("pcb-solder" — What is soldered into where!)
          if (mode === "pcb-solder") {
            const padPt = normToPx(0.536, 0.494)
            const diodeBodyPt = normToPx(0.484, 0.592)
            const ironShaftPt = normToPx(0.835, 0.622)
            const pcbTraceRef = normToPx(0.595, 0.435)

            // PCB Board & Target Solder Pad R4
            if (/pcb|r4/i.test(lower) || index === 0) {
              const p1 = normToPx(0.535, 0.33)
              const p2 = normToPx(0.615, 0.465)
              const p3 = normToPx(0.505, 0.705)
              const p4 = normToPx(0.405, 0.53)
              const pcbQuadD = `${pointsToPathD([p1, p2, p3, p4])} Z`

              return (
                <g key={itemKey} data-detection="" data-label={d.label}>
                  {/* Tilted green PCB contour */}
                  <path
                    d={pcbQuadD}
                    fill="rgba(52,211,153,0.10)"
                    stroke="#34D399"
                    strokeOpacity={0.8}
                    strokeWidth={1.6}
                    strokeDasharray="6 3"
                  />
                  {/* Concentric precision alignment bullseye directly on Solder Pad R4 */}
                  <circle cx={padPt[0]} cy={padPt[1]} r={16} fill="rgba(52,211,153,0.16)" stroke="#4ADE80" strokeWidth={1.6} />
                  <circle cx={padPt[0]} cy={padPt[1]} r={8} fill="none" stroke="#FACC15" strokeWidth={1.4} strokeDasharray="3 2" />
                  <circle cx={padPt[0]} cy={padPt[1]} r={3} fill="#FFFFFF" stroke="#09090B" strokeWidth={1} />
                  <line x1={padPt[0] - 21} y1={padPt[1]} x2={padPt[0] + 21} y2={padPt[1]} stroke="#4ADE80" strokeOpacity={0.65} strokeWidth={1.1} />
                  <line x1={padPt[0]} y1={padPt[1] - 21} x2={padPt[0]} y2={padPt[1] + 21} stroke="#4ADE80" strokeOpacity={0.65} strokeWidth={1.1} />

                  <SurgicalHudCallout
                    anchorX={padPt[0]}
                    anchorY={padPt[1] - 12}
                    normBox={d.box}
                    viewWidth={sizes.view.width}
                    viewHeight={sizes.view.height}
                    label="PAD R4 · ALIGNED"
                    confidence={d.confidence}
                    accent="#4ADE80"
                    subMetric="DIODE D1 -> PCB R4 · Δ0.2MM"
                    userTitle={
                      vi
                        ? "Đúng tâm lỗ hàn R4 · Bo mạch PCB"
                        : "Pad R4 aligned · Green PCB"
                    }
                    userNote={
                      vi
                        ? "Đang hàn: Chân Đi-ốt D1 → Lỗ mạch R4"
                        : "Soldering: Diode D1 lead → Pad R4"
                    }
                    audience={audience}
                    lang={lang}
                  />
                </g>
              )
            }

            // Axial Component (Diode D1) held by left fingers & inserted into Pad R4
            if (/hand|hold/i.test(lower)) {
              const leadLineD = `M ${diodeBodyPt[0].toFixed(1)} ${diodeBodyPt[1].toFixed(1)} L ${padPt[0].toFixed(1)} ${padPt[1].toFixed(1)}`
              return (
                <g key={itemKey} data-detection="" data-label={d.label}>
                  {/* Glowing lead path showing component leg entering Pad R4 */}
                  <path d={leadLineD} fill="none" stroke="rgba(56,189,248,0.32)" strokeWidth={7} strokeLinecap="round" />
                  <motion.path
                    d={leadLineD}
                    fill="none"
                    stroke="#38BDF8"
                    strokeWidth={2.4}
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.4, ease: TRACE_EASE }}
                  />
                  {/* Tilted capsule highlighting the black axial diode body */}
                  <g transform={`translate(${diodeBodyPt[0].toFixed(1)} ${diodeBodyPt[1].toFixed(1)}) rotate(-48)`}>
                    <rect
                      x={-16}
                      y={-8}
                      width={32}
                      height={16}
                      rx={5}
                      fill="rgba(250,204,21,0.22)"
                      stroke="#FACC15"
                      strokeWidth={1.7}
                    />
                  </g>
                  <CalloutTag
                    x={Math.max(8, diodeBodyPt[0] - 185)}
                    y={Math.max(44, diodeBodyPt[1] - 12)}
                    viewWidth={sizes.view.width}
                    text={
                      audience === "agent"
                        ? d.label
                        : vi
                          ? "Linh kiện Đi-ốt D1 → Cắm lỗ R4"
                          : "Axial Diode D1 → Seated in R4"
                    }
                    subtext={
                      audience === "user"
                        ? vi
                          ? "Tay trái giữ cố định chân linh kiện"
                          : "Left fingers steady component lead"
                        : undefined
                    }
                    accent="#38BDF8"
                    glyphLabel="tool"
                    audience={audience}
                    normBox={d.box}
                  />
                </g>
              )
            }

            // Soldering Iron Barrel Axis & 45° Angle Protractor against PCB plane
            if (/solder|iron/i.test(lower)) {
              const angleArc = angleArcPath(pcbTraceRef, padPt, ironShaftPt, 28)
              return (
                <g key={itemKey} data-detection="" data-label={d.label}>
                  <line
                    x1={ironShaftPt[0]}
                    y1={ironShaftPt[1]}
                    x2={padPt[0]}
                    y2={padPt[1]}
                    stroke="rgba(250,204,21,0.28)"
                    strokeWidth={8}
                    strokeLinecap="round"
                  />
                  <line
                    x1={ironShaftPt[0]}
                    y1={ironShaftPt[1]}
                    x2={padPt[0]}
                    y2={padPt[1]}
                    stroke="#FACC15"
                    strokeWidth={2.2}
                    strokeDasharray="6 3"
                  />
                  <path d={angleArc} fill="none" stroke="#FACC15" strokeWidth={2.2} />
                  <StickJointNode pt={ironShaftPt} color="#FACC15" r={3.6} />
                  <CalloutTag
                    x={Math.min(sizes.view.width - 210, padPt[0] + 34)}
                    y={Math.max(46, padPt[1] - 46)}
                    viewWidth={sizes.view.width}
                    text={
                      audience === "agent"
                        ? d.label
                        : vi
                          ? "Mũi mỏ hàn 350°C · Nghiêng chuẩn 45°"
                          : "350°C Iron Tip · Optimal 45° angle"
                    }
                    subtext={
                      audience === "user"
                        ? vi
                          ? "Truyền nhiệt đều chân linh kiện & pad đồng"
                          : "Heats diode lead & copper pad evenly"
                        : undefined
                    }
                    accent="#FACC15"
                    glyphLabel="tool"
                    audience={audience}
                    normBox={d.box}
                  />
                </g>
              )
            }

            // Parts tray in top-right corner
            return (
              <g key={itemKey} data-detection="" data-label={d.label}>
                <path d={reticleCornersPath(r, 8)} fill="none" stroke="#94A3B8" strokeOpacity={0.7} strokeWidth={1.5} />
                <CalloutTag
                  x={r.x + 6}
                  y={Math.max(40, r.y + r.height - 26)}
                  viewWidth={sizes.view.width}
                  text={badgeText}
                  accent="#94A3B8"
                  glyphLabel="tool"
                  audience={audience}
                  normBox={d.box}
                />
              </g>
            )
          }

          // 6B. ANATOMICAL FRETTING FINGERS & LIVE MUSICAL NOTE BADGES ("guitar-chord")
          if (mode === "guitar-chord") {
            // Pixel-matched downward fretting fingers on frames-music (720x1280)
            const pinkyJoints: [number, number][] = [
              normToPx(0.055, 0.39),
              normToPx(0.095, 0.465),
              normToPx(0.142, 0.538),
            ]
            const ringJoints: [number, number][] = [
              normToPx(0.135, 0.348),
              normToPx(0.195, 0.455),
              normToPx(0.248, 0.568),
            ]
            const midJoints: [number, number][] = [
              normToPx(0.225, 0.335),
              normToPx(0.292, 0.455),
              normToPx(0.335, 0.574),
            ]
            const idxJoints: [number, number][] = [
              normToPx(0.325, 0.338),
              normToPx(0.395, 0.445),
              normToPx(0.426, 0.554),
            ]
            const openGNotePt = normToPx(0.56, 0.592)

            if (index === 0) {
              const stringYs: [number, number][] = [
                [0.502, 0.568],
                [0.534, 0.606],
                [0.566, 0.644],
                [0.598, 0.682],
                [0.630, 0.720],
              ]
              const noteBadges: { pt: [number, number]; note: string; color: string }[] = [
                { pt: ringJoints[2], note: "C3", color: "#FBBF24" },
                { pt: midJoints[2], note: "E3", color: "#4ADE80" },
                { pt: idxJoints[2], note: "C4", color: "#4ADE80" },
                { pt: openGNotePt, note: "G3", color: "#38BDF8" },
              ]

              return (
                <g key={itemKey} data-detection="" data-label={d.label}>
                  {/* Guitar fretboard string perspective rails */}
                  {stringYs.map(([yL, yR], sIdx) => {
                    const pL = normToPx(0.02, yL)
                    const pR = normToPx(0.88, yR)
                    return (
                      <line
                        key={sIdx}
                        x1={pL[0]}
                        y1={pL[1]}
                        x2={pR[0]}
                        y2={pR[1]}
                        stroke="#38BDF8"
                        strokeOpacity={0.28}
                        strokeWidth={1.1}
                        strokeDasharray="4 3"
                      />
                    )
                  })}

                  {/* 4 True downward anatomical finger tracks matching the fretting hand */}
                  {[
                    { pts: pinkyJoints, col: "#94A3B8" },
                    { pts: ringJoints, col: "#FBBF24" },
                    { pts: midJoints, col: "#4ADE80" },
                    { pts: idxJoints, col: "#4ADE80" },
                  ].map(({ pts, col }, fIdx) => (
                    <g key={fIdx}>
                      <StickSkeletonSegment p1={pts[0]} p2={pts[1]} color={col} width={2.5} delay={fIdx * 0.03} />
                      <StickSkeletonSegment p1={pts[1]} p2={pts[2]} color={col} width={2.5} delay={fIdx * 0.03 + 0.04} />
                      <StickJointNode pt={pts[0]} color={col} r={3.1} />
                      <StickJointNode pt={pts[1]} color={col} r={2.9} />
                    </g>
                  ))}

                  {/* Glowing Musical Note Pills directly on the string contact points */}
                  {noteBadges.map((nb) => (
                    <g key={nb.note}>
                      <circle
                        cx={nb.pt[0]}
                        cy={nb.pt[1]}
                        r={12.5}
                        fill="#09090B"
                        fillOpacity={0.94}
                        stroke={nb.color}
                        strokeWidth={1.8}
                      />
                      <text
                        x={nb.pt[0]}
                        y={nb.pt[1] + 3.8}
                        textAnchor="middle"
                        fill={nb.color}
                        fontSize={11}
                        fontWeight={700}
                        fontFamily="var(--font-mono), ui-monospace, monospace"
                      >
                        {nb.note}
                      </text>
                    </g>
                  ))}

                  <CalloutTag
                    x={12}
                    y={Math.max(12, ringJoints[0][1] - 58)}
                    viewWidth={sizes.view.width}
                    text={
                      audience === "agent"
                        ? "CHORD: C_MAJOR · NOTES: C3,E3,G3,C4"
                        : vi
                          ? "Hợp âm Đô trưởng (C) · Nốt: C3 – E3 – G3 – C4"
                          : "C Major Chord · Notes: C3 – E3 – G3 – C4"
                    }
                    subtext={
                      audience === "user"
                        ? vi
                          ? "Trỏ: Đô C4 · Giữa: Mi E3 · Áp út: Đô C3 · Dây buông: Sol G3"
                          : "Index: C4 · Middle: E3 · Ring: C3 · Open string: G3"
                        : undefined
                    }
                    accent="#4ADE80"
                    glyphLabel="music"
                    audience={audience}
                    normBox={d.box}
                  />
                </g>
              )
            }

            if (/ring/i.test(lower) || index === 1) {
              return (
                <g key={itemKey} data-detection="" data-label={d.label}>
                  <SurgicalHudCallout
                    anchorX={ringJoints[2][0]}
                    anchorY={ringJoints[2][1] + 13}
                    normBox={d.box}
                    viewWidth={sizes.view.width}
                    viewHeight={sizes.view.height}
                    label="RING FINGER · NOTE C3"
                    confidence={d.confidence}
                    accent="#FBBF24"
                    subMetric="CLEAR B3 STRING · ARCH +6°"
                    userTitle={
                      vi
                        ? "Ngón áp út (Nốt Đô C3) · Hơi chạm dây Si"
                        : "Ring finger (Note C3) · Touching B string"
                    }
                    userNote={
                      vi
                        ? "Cong nhẹ đốt ngón lên để dây Si vang trong"
                        : "Arch knuckle slightly so B string rings clear"
                    }
                    audience={audience}
                    lang={lang}
                  />
                </g>
              )
            }

            return (
              <g key={itemKey} data-detection="" data-label={d.label}>
                <path d={reticleCornersPath(r, 8)} fill="none" stroke="#38BDF8" strokeOpacity={0.55} strokeWidth={1.5} />
              </g>
            )
          }

          // 6C. ARTICULATED HAND KINEMATICS FALLBACK
          if (mode === "hand-kinematics") {
            const accent = isWarn ? "#FBBF24" : "#34D399"
            const isHand = /(hand|finger|wrist|grip|chord|thumb|solder)/i.test(lower) || index === 0
            if (!isHand) {
              return (
                <g key={itemKey} data-detection="" data-label={d.label}>
                  <path d={reticleCornersPath(r, 7)} fill="none" stroke="#38BDF8" strokeWidth={1.6} />
                  <CalloutTag x={r.x} y={Math.max(8, r.y - 24)} viewWidth={sizes.view.width} text={badgeText} accent="#38BDF8" />
                </g>
              )
            }
            const wrist: [number, number] = [cx, r.y + r.height * 0.86]
            const palm: [number, number] = [cx, r.y + r.height * 0.58]
            const fingers: [number, number][] = [
              [cx - r.width * 0.32, r.y + r.height * 0.34],
              [cx - r.width * 0.12, r.y + r.height * 0.18],
              [cx + r.width * 0.10, r.y + r.height * 0.16],
              [cx + r.width * 0.30, r.y + r.height * 0.28],
            ]
            return (
              <g key={itemKey} data-detection="" data-label={d.label}>
                <StickSkeletonSegment p1={wrist} p2={palm} color={accent} width={2.5} />
                {fingers.map((fp, fIdx) => (
                  <g key={fIdx}>
                    <StickSkeletonSegment p1={palm} p2={fp} color={fIdx === 2 && isWarn ? "#FBBF24" : "#38BDF8"} width={2} delay={fIdx * 0.03} />
                    <StickJointNode pt={fp} color={fIdx === 2 && isWarn ? "#FBBF24" : accent} r={2.8} />
                  </g>
                ))}
                <StickJointNode pt={wrist} color={accent} r={3.8} />
                <StickJointNode pt={palm} color="#38BDF8" r={3.4} />
                <CalloutTag x={cx - 52} y={Math.max(8, r.y - 24)} viewWidth={sizes.view.width} text={badgeText} accent={accent} />
              </g>
            )
          }

          // 7. MULTI-BAND FLIR THERMAL ISOTHERM PLUME (EV Garage Scooter Pre-Fire & Solar Hotspot)
          if (mode === "thermal-isotherm") {
            const hasSmokeNow = detections.some((item) =>
              /smoke|runaway|78/i.test(item.label)
            )
            const isNormalEvCar = slug === "ev-parking-fire-watch" && /\bev\b/i.test(lower)
            const isScooter = slug === "ev-parking-fire-watch" && /scooter/i.test(lower)
            const isCharger = slug === "ev-parking-fire-watch" && /charger/i.test(lower)

            // On narrow feeds reserve the one readable callout for the battery.
            if (slug === "ev-parking-fire-watch" && sizes.view.width < 500 && !isScooter) return null
            const heatSpike = detections.some((item) => /heat spike/i.test(item.label))

            // 7A. Normal parked EV Car in Bay A -> Cool 34°C green/cyan check (NEVER a fire hotspot!)
            if (isNormalEvCar) {
              return (
                <g key={itemKey} data-detection="" data-label={d.label}>
                  <path d={reticleCornersPath(r, 9)} fill="none" stroke="#34D399" strokeWidth={1.8} />
                  <CalloutTag
                    x={r.x}
                    y={Math.max(38, r.y - 28)}
                    viewWidth={sizes.view.width}
                    text={
                      audience === "agent"
                        ? `${d.label} · 34.0°C`
                        : vi
                          ? "Ô tô điện Khoang A · 34°C an toàn"
                          : "EV Car Bay A · 34°C normal"
                    }
                    accent="#34D399"
                    glyphLabel="car"
                    audience={audience}
                    normBox={d.box}
                  />
                </g>
              )
            }

            // 7B. Wall Charger #12 (Warm 44°C -> Auto-Cut when scooter overheats!)
            if (isCharger) {
              const cut = /cut/i.test(lower) || hasSmokeNow
              const chAccent = cut ? "#F87171" : "#38BDF8"
              return (
                <g key={itemKey} data-detection="" data-label={d.label}>
                  <rect
                    x={r.x}
                    y={r.y}
                    width={r.width}
                    height={r.height}
                    rx={5}
                    fill={cut ? "rgba(239,68,68,0.20)" : "rgba(56,189,248,0.12)"}
                    stroke={chAccent}
                    strokeWidth={1.7}
                  />
                  <CalloutTag
                    x={Math.max(12, r.x - 165)}
                    y={Math.max(38, r.y - 26)}
                    viewWidth={sizes.view.width}
                    text={
                      audience === "agent"
                        ? d.label
                        : cut
                          ? vi
                            ? "Trụ sạc #12 · ĐÃ TỰ NGẮT ĐIỆN (0.4s)"
                            : "Charger #12 · POWER AUTO-CUT (0.4s)"
                          : vi
                            ? "Trụ sạc #12 · 44°C đang theo dõi"
                            : "Charger #12 · 44°C monitored"
                    }
                    accent={chAccent}
                    glyphLabel="cable"
                    audience={audience}
                    normBox={d.box}
                  />
                </g>
              )
            }

            // 7C. E-Scooter #12 Deck Battery -> Early Pre-Fire Thermal Anomaly BEFORE visible smoke!
            if (isScooter) {
              if (!hasSmokeNow && !heatSpike) {
                return (
                  <g key={itemKey} data-detection="" data-label={d.label}>
                    <path d={reticleCornersPath(r, 9)} fill="none" stroke="#7CC7FF" strokeWidth={1.7} />
                    <CalloutTag x={r.x} y={r.y - 30} viewWidth={sizes.view.width}
                      text={vi ? "Khoang 12 · Quét nhiệt" : "Bay 12 · Thermal scan"}
                      accent="#7CC7FF" audience={audience} normBox={d.box} />
                  </g>
                )
              }
              const batCx = r.x + r.width * 0.54
              const batCy = r.y + r.height * 0.85
              const batRx = Math.max(24, r.width * 0.24)
              const batRy = Math.max(15, r.height * 0.14)
              const isoOuter = organicBlobPath(batCx, batCy, batRx * 1.45, batRy * 1.45, [1.0, 0.9, 1.06, 0.92, 0.98, 0.88, 1.04, 0.94])
              const isoMid = organicBlobPath(batCx, batCy, batRx, batRy, [0.95, 1.05, 0.9, 0.98, 0.92, 1.02])
              const isoCore = organicBlobPath(batCx, batCy, batRx * 0.52, batRy * 0.52, [1.0, 0.92, 1.05, 0.94, 0.98, 0.95])

              return (
                <g key={itemKey} data-detection="" data-label={d.label}>
                  <path d={reticleCornersPath(r, 9)} fill="none" stroke={hasSmokeNow ? "#F87171" : "#FBBF24"} strokeWidth={1.7} />
                  {/* Thermal isotherm bullseye localized right on the scooter's black battery pack */}
                  <path d={isoOuter} fill="rgba(250,204,21,0.16)" stroke="#FACC15" strokeWidth={1.5} strokeDasharray="5 3" />
                  <path d={isoMid} fill="rgba(249,115,22,0.32)" stroke="#F97316" strokeWidth={1.7} />
                  <path d={isoCore} fill="rgba(239,68,68,0.58)" stroke="#FEF08A" strokeWidth={1.8} />
                  <line x1={batCx - 6} y1={batCy} x2={batCx + 6} y2={batCy} stroke="#FFFFFF" strokeWidth={1.4} />
                  <line x1={batCx} y1={batCy - 6} x2={batCx} y2={batCy + 6} stroke="#FFFFFF" strokeWidth={1.4} />

                  <SurgicalHudCallout
                    anchorX={batCx}
                    anchorY={batCy - batRy}
                    normBox={d.box}
                    viewWidth={sizes.view.width}
                    viewHeight={sizes.view.height}
                    label={hasSmokeNow ? "SCOOTER BATTERY · 78°C FIRE" : "PRE-FIRE RISK · 62°C"}
                    confidence={d.confidence}
                    accent={hasSmokeNow ? "#F87171" : "#FBBF24"}
                    subMetric={hasSmokeNow ? "THERMAL RUNAWAY · BREAKER CUT" : "ΔT +4.8°C/MIN · EARLY IR ALERT"}
                    userTitle={
                      hasSmokeNow
                        ? vi
                          ? "Cháy pin Scooter #12 (78°C)"
                          : "Scooter #12 Battery Fire (78°C)"
                        : vi
                          ? "Cảnh báo sớm: Pin Scooter nóng ngầm 62°C"
                          : "Early IR Alert: Scooter battery 62°C"
                    }
                    userNote={
                      hasSmokeNow
                        ? vi
                          ? "Đã ngắt điện trụ #12 · Đã báo bảo vệ"
                          : "Charger #12 cut · Security notified"
                        : vi
                          ? "Tăng +4.8°C/phút trước khi bốc khói · Sắp cháy!"
                          : "Rising +4.8°C/min before visible smoke!"
                    }
                    audience={audience}
                    lang={lang}
                  />
                </g>
              )
            }

            // 7D. Non-anomalous solar panels
            if (!isWarn) {
              return (
                <g key={itemKey} data-detection="" data-label={d.label}>
                  <path d={reticleCornersPath(r, 7)} fill="none" stroke="#38BDF8" strokeWidth={1.5} />
                  <CalloutTag
                    x={cx - 42}
                    y={Math.max(10, r.y - 24)}
                    viewWidth={sizes.view.width}
                    text={badgeText}
                    accent="#38BDF8"
                    audience={audience}
                    normBox={d.box}
                  />
                </g>
              )
            }

            // 7E. Active smoke/thermal plume or cracked solar cell hotspot
            const rx = Math.max(28, r.width * 0.5)
            const ry = Math.max(24, r.height * 0.48)
            const isoOuter = organicBlobPath(cx, cy, rx, ry, [1.0, 0.88, 1.06, 0.9, 0.96, 0.84, 1.04, 0.92])
            const isoMid = organicBlobPath(cx, cy, rx * 0.66, ry * 0.64, [0.94, 1.04, 0.88, 0.98, 0.9, 1.02])
            const isoCore = organicBlobPath(cx, cy, rx * 0.34, ry * 0.32, [1.0, 0.9, 1.05, 0.92, 0.98, 0.94])
            const tagY = Math.max(38, cy - ry - 26)
            return (
              <g key={itemKey} data-detection="" data-label={d.label}>
                <path d={isoOuter} fill="rgba(250,204,21,0.14)" stroke="#FACC15" strokeWidth={1.6} strokeDasharray="5 3" />
                <motion.path d={isoMid} fill="rgba(249,115,22,0.24)" stroke="#F97316" strokeWidth={1.7} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.48, delay: 0.06, ease: TRACE_EASE }} />
                <motion.path d={isoCore} fill="rgba(239,68,68,0.42)" stroke="#FCA5A5" strokeWidth={1.8} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.42, delay: 0.14, ease: TRACE_EASE }} />
                <line x1={cx - 7} y1={cy} x2={cx + 7} y2={cy} stroke="#FFFFFF" strokeWidth={1.4} />
                <line x1={cx} y1={cy - 7} x2={cx} y2={cy + 7} stroke="#FFFFFF" strokeWidth={1.4} />
                <CalloutTag
                  x={cx - 52}
                  y={tagY}
                  viewWidth={sizes.view.width}
                  text={badgeText}
                  accent="#F87171"
                  glyphLabel="hazard"
                  audience={audience}
                  normBox={d.box}
                />
              </g>
            )
          }

          // 8. 20x MACRO PEBBLE-LEATHER GRAIN LOUPE, CNC HARDWARE & DEBOSSED BRAND OCR ("SOHN")
          if (mode === "macro-grain") {
            const accent = isWarn ? "#FBBF24" : "#34D399"
            const isBrandStamp =
              /(brand|sohn|stamp|emboss|logo|font)/i.test(lower) || d.id === "stamp-1"
            const isHardware =
              /(clasp|metal|lock|buckle)/i.test(lower) || d.id === "clasp-1"

            // 8A. Debossed Brand Wordmark OCR & Typography Kerning Forensics ("SOHN")
            if (isBrandStamp) {
              const spanW = Math.max(78, Math.min(168, r.width * 0.9))
              const spanH = Math.max(28, Math.min(54, r.height * 0.48))
              const halfW = spanW / 2
              const halfH = spanH / 2
              const glyphs = ["S", "O", "H", "N"]
              const cellW = (spanW - 15) / 4

              return (
                <g key={itemKey} data-detection="" data-label={d.label}>
                  {/* Perspective-aligned -26° typographic kerning frame tracking debossed S-O-H-N */}
                  <g transform={`translate(${cx.toFixed(1)} ${cy.toFixed(1)}) rotate(-26)`}>
                    {/* Outer optical glow & cap-height / baseline caliper rails */}
                    <rect
                      x={-halfW - 4}
                      y={-halfH - 4}
                      width={spanW + 8}
                      height={spanH + 20}
                      rx={7}
                      fill="rgba(250,204,21,0.08)"
                      stroke="#FACC15"
                      strokeOpacity={0.65}
                      strokeWidth={1.3}
                      strokeDasharray="5 3"
                    />
                    <line
                      x1={-halfW}
                      y1={-halfH}
                      x2={halfW}
                      y2={-halfH}
                      stroke="#34D399"
                      strokeWidth={1.6}
                    />
                    <line
                      x1={-halfW}
                      y1={halfH}
                      x2={halfW}
                      y2={halfH}
                      stroke="#34D399"
                      strokeWidth={1.6}
                    />

                    {/* Per-glyph OCR bounding cells for S · O · H · N + kerning ticks */}
                    {glyphs.map((ch, gIdx) => {
                      const gx = -halfW + gIdx * (cellW + 5)
                      return (
                        <g key={ch}>
                          <rect
                            x={gx}
                            y={-halfH + 2}
                            width={cellW}
                            height={spanH - 4}
                            rx={3}
                            fill="rgba(52,211,153,0.13)"
                            stroke="#FACC15"
                            strokeOpacity={0.85}
                            strokeWidth={1.2}
                          />
                          {gIdx > 0 && (
                            <line
                              x1={gx - 2.5}
                              y1={-halfH - 3}
                              x2={gx - 2.5}
                              y2={halfH + 3}
                              stroke="#67E8F9"
                              strokeWidth={1.1}
                              strokeDasharray="2 2"
                            />
                          )}
                        </g>
                      )
                    })}

                    {/* Sub-hallmark origin bar stamped directly below O-H */}
                    <rect
                      x={-spanW * 0.23}
                      y={halfH + 4}
                      width={spanW * 0.46}
                      height={7}
                      rx={2}
                      fill="rgba(56,189,248,0.18)"
                      stroke="#38BDF8"
                      strokeWidth={1.15}
                    />
                  </g>

                  <SurgicalHudCallout
                    anchorX={cx}
                    anchorY={Math.max(36, cy - spanH * 0.72)}
                    normBox={d.box}
                    viewWidth={sizes.view.width}
                    viewHeight={sizes.view.height}
                    label="BRAND: SOHN · OCR"
                    confidence={d.confidence}
                    accent="#FACC15"
                    subMetric="KERNING Δ0.03MM · DEBOSS AUTH"
                    userTitle={
                      vi
                        ? "Thương hiệu: SOHN · Chính hãng 98%"
                        : "Brand: SOHN · Authentic 98%"
                    }
                    userNote={
                      vi
                        ? "Khớp phông chữ S·O·H·N & độ sâu dập chìm"
                        : "S·O·H·N kerning & deboss depth matched"
                    }
                    audience={audience}
                    lang={lang}
                  />
                </g>
              )
            }

            // 8B. Precision CNC Palladium Turn-Lock Hardware Check
            if (isHardware) {
              const radius = Math.max(22, Math.min(44, Math.min(r.width, r.height) * 0.44))
              const pinX = Math.min(sizes.view.width - 148, Math.max(8, cx - 54))
              const pinY = Math.max(10, r.y - 26)
              return (
                <g key={itemKey} data-detection="" data-label={d.label}>
                  <path d={reticleCornersPath(r, 9)} fill="none" stroke="#38BDF8" strokeWidth={1.8} />
                  <circle cx={cx} cy={cy} r={radius} fill="rgba(56,189,248,0.08)" stroke="#38BDF8" strokeWidth={1.5} />
                  <circle cx={cx} cy={cy} r={radius * 0.42} fill="none" stroke={accent} strokeWidth={1.2} strokeDasharray="3 3" />
                  <StickJointNode pt={[cx, cy]} color={accent} r={2.8} />
                  <CalloutTag
                    x={pinX}
                    y={pinY}
                    viewWidth={sizes.view.width}
                    text={badgeText}
                    accent="#38BDF8"
                    audience={audience}
                    normBox={d.box}
                  />
                </g>
              )
            }

            // 8C. Primary Pebble-Leather Surface 20× Voronoi Grain Loupe & Saddle-Stitch Cadence
            const radius = Math.max(46, Math.min(96, Math.min(r.width, r.height) * 0.42))
            const clipId = `loupe-clip-${uid}-${index}`
            const seamPath = `M ${(r.x + r.width * 0.14).toFixed(1)} ${(r.y + r.height * 0.16).toFixed(1)} Q ${(r.x + r.width * 0.18).toFixed(1)} ${(r.y + r.height * 0.78).toFixed(1)} ${(r.x + r.width * 0.86).toFixed(1)} ${(r.y + r.height * 0.72).toFixed(1)}`
            const tagY = Math.max(10, cy - radius - 28)

            return (
              <g key={itemKey} data-detection="" data-label={d.label}>
                <clipPath id={clipId}>
                  <circle cx={cx} cy={cy} r={radius} />
                </clipPath>
                <path d={seamPath} fill="none" stroke={accent} strokeWidth={2} strokeDasharray="3 6" strokeLinecap="round" opacity={0.92} />
                <g clipPath={`url(#${clipId})`}>
                  <circle cx={cx} cy={cy} r={radius} fill={`url(#loupe-tint-${uid})`} />
                  {GRAIN_CELLS.map((poly, pIdx) => {
                    const pts = poly
                      .map(([nx, ny]) => `${(cx + nx * radius * 0.92).toFixed(1)},${(cy + ny * radius * 0.92).toFixed(1)}`)
                      .join(" ")
                    const mx = poly.reduce((s, p) => s + p[0], 0) / poly.length
                    const my = poly.reduce((s, p) => s + p[1], 0) / poly.length
                    return (
                      <motion.g key={pIdx} initial={{ scale: 0.84 }} animate={{ scale: 1 }} transition={{ ...NODE_SPRING, delay: pIdx * 0.02 }}>
                        <polygon
                          points={pts}
                          fill={pIdx % 3 === 0 ? "rgba(56,189,248,0.09)" : "rgba(52,211,153,0.06)"}
                          stroke={pIdx % 2 === 0 ? "#38BDF8" : accent}
                          strokeOpacity={0.72}
                          strokeWidth={1.15}
                          strokeLinejoin="round"
                        />
                        <circle cx={cx + mx * radius * 0.92} cy={cy + my * radius * 0.92} r={1.35} fill="#A7F3D0" opacity={0.85} />
                      </motion.g>
                    )
                  })}
                  <g className="sight-macro-sweep">
                    <rect x={cx - radius} y={cy - radius} width={radius * 2} height={28} fill={`url(#macro-sweep-${uid})`} />
                    <line x1={cx - radius} y1={cy - radius + 28} x2={cx + radius} y2={cy - radius + 28} stroke="#67E8F9" strokeWidth={1.6} />
                  </g>
                </g>
                <circle cx={cx} cy={cy} r={radius} fill="none" stroke={accent} strokeWidth={1.6} strokeOpacity={0.9} />
                <circle cx={cx} cy={cy} r={radius + 5} fill="none" stroke="#38BDF8" strokeWidth={0.9} strokeDasharray="2 7.5" strokeOpacity={0.75} />
                <CalloutTag
                  x={cx - 44}
                  y={tagY}
                  viewWidth={sizes.view.width}
                  text={badgeText}
                  accent={accent}
                  audience={audience}
                  normBox={d.box}
                />
              </g>
            )
          }

          // 9. MODERN FRIENDLY 3D POINT-CLOUD & TRIANGULATED LASER MESH (Meal 3D volume scan)
          if (mode === "volume-mesh") {
            const accent = isWarn ? "#FBBF24" : "#A3E635"
            const isPrimaryContainer = index === 0
            const pad = isPrimaryContainer ? 4 : 0
            const bx = Math.max(8, r.x - pad)
            const by = Math.max(12, r.y - pad)
            const bw = Math.min(sizes.view.width - bx - 8, r.width + pad * 2)
            const bh = Math.min(sizes.view.height - by - 12, r.height + pad * 2)
            const cr = Math.min(18, bw * 0.1, bh * 0.1)
            const leg = Math.min(28, bw * 0.16, bh * 0.18)

            // Rounded white corner reticle (inspired by friendly consumer 3D meal scanner)
            const roundedCorners = [
              `M ${bx} ${by + leg} V ${by + cr} Q ${bx} ${by} ${bx + cr} ${by} H ${bx + leg}`,
              `M ${bx + bw - leg} ${by} H ${bx + bw - cr} Q ${bx + bw} ${by} ${bx + bw} ${by + cr} V ${by + leg}`,
              `M ${bx + bw} ${by + bh - leg} V ${by + bh - cr} Q ${bx + bw} ${by + bh} ${bx + bw - cr} ${by + bh} H ${bx + bw - leg}`,
              `M ${bx + leg} ${by + bh} H ${bx + cr} Q ${bx} ${by + bh} ${bx} ${by + bh - cr} V ${by + bh - leg}`,
            ].join(" ")

            // 4x3 Delaunay-triangulated 3D mesh nodes inside primary scan zone
            const cols = [0.14, 0.38, 0.62, 0.86]
            const rows = [0.22, 0.5, 0.78]
            const pts: [number, number][][] = rows.map((ryf, ri) =>
              cols.map((rxf, ci) => [
                bx + bw * (rxf + (ri % 2 === 1 ? 0.03 : -0.02)),
                by + bh * (ryf - Math.sin((ci / 3) * Math.PI) * 0.05),
              ])
            )

            const tagY = isPrimaryContainer
              ? Math.max(10, by - 30)
              : index % 2 === 1
                ? Math.min(sizes.view.height - 34, by + bh + 4)
                : Math.max(38, cy - 34)

            return (
              <g key={itemKey} data-detection="" data-label={d.label}>
                {isPrimaryContainer ? (
                  <>
                    {/* Dot-matrix depth grid + triangulated 3D mesh */}
                    {pts.map((rowPts, ri) =>
                      rowPts.map(([px, py], ci) => (
                        <g key={`m3d-${ri}-${ci}`}>
                          {ci + 1 < rowPts.length && (
                            <line
                              x1={px}
                              y1={py}
                              x2={rowPts[ci + 1][0]}
                              y2={rowPts[ci + 1][1]}
                              stroke="#BEF264"
                              strokeOpacity={0.38}
                              strokeWidth={0.95}
                            />
                          )}
                          {ri + 1 < pts.length && (
                            <line
                              x1={px}
                              y1={py}
                              x2={pts[ri + 1][ci][0]}
                              y2={pts[ri + 1][ci][1]}
                              stroke="#BEF264"
                              strokeOpacity={0.34}
                              strokeWidth={0.95}
                            />
                          )}
                          {ci + 1 < rowPts.length && ri + 1 < pts.length && (
                            <line
                              x1={px}
                              y1={py}
                              x2={pts[ri + 1][ci + 1][0]}
                              y2={pts[ri + 1][ci + 1][1]}
                              stroke="#BEF264"
                              strokeOpacity={0.28}
                              strokeWidth={0.85}
                            />
                          )}
                          <circle cx={px} cy={py} r={1.4} fill="#D9F99D" fillOpacity={0.62} />
                        </g>
                      ))
                    )}

                    {/* Sweeping horizontal 3D laser ribbon */}
                    <g className="sight-3d-scan-beam">
                      <rect
                        x={bx + 4}
                        y={by + bh * 0.38}
                        width={Math.max(16, bw - 8)}
                        height={Math.max(22, bh * 0.24)}
                        fill={`url(#meal-3d-beam-${uid})`}
                      />
                      <line
                        x1={bx + 4}
                        y1={by + bh * 0.5}
                        x2={bx + bw - 4}
                        y2={by + bh * 0.5}
                        stroke="#ECFCCB"
                        strokeOpacity={0.86}
                        strokeWidth={1.35}
                      />
                    </g>

                    {/* Clean rounded white corner frame */}
                    <path
                      d={roundedCorners}
                      fill="none"
                      stroke="#FAFAFA"
                      strokeWidth={2.6}
                      strokeLinecap="round"
                    />
                  </>
                ) : (
                  <>
                    {/* Hollow dark-centered 3D keypoint anchor + concentric pulse ripple */}
                    <circle
                      cx={cx}
                      cy={cy}
                      r={10.5}
                      fill="none"
                      stroke={accent}
                      strokeOpacity={0.55}
                      strokeWidth={1.1}
                      className="sight-3d-node-ripple"
                    />
                    <circle
                      cx={cx}
                      cy={cy}
                      r={4.4}
                      fill={accent}
                      stroke="#09090B"
                      strokeWidth={1.8}
                    />
                  </>
                )}

                <CalloutTag
                  x={Math.max(8, cx - 54)}
                  y={tagY}
                  viewWidth={sizes.view.width}
                  text={badgeText}
                  accent={accent}
                  audience={audience}
                  normBox={d.box}
                />
              </g>
            )
          }

          // 9B. NATIX-INSPIRED 3D SPATIAL CAMERA MAPPING NETWORK (Perspective 3D ground grid & 3D prisms)
          if (mode === "spatial-3d-map") {
            const W = sizes.view.width
            const H = sizes.view.height
            const horizonY = H * 0.46
            const vanishX = W * 0.5
            const isHuman = /(person|pedestrian|cyclist|courier|visitor|worker)/.test(lower)
            const accent = isCrit
              ? "#EF4444"
              : isWarn
                ? "#FBBF24"
                : isHuman
                  ? "#34D399"
                  : "#38BDF8"

            // Perspective 3D extrusion offset toward camera vanishing center
            const dx3d = Math.max(-18, Math.min(18, (vanishX - cx) * 0.08))
            const dy3d = -Math.max(8, Math.min(16, r.height * 0.14))
            const baseY = r.y + r.height
            const topY = r.y
            const tagY =
              topY > 44
                ? Math.max(10, topY + dy3d - 32)
                : Math.min(H - 34, baseY + 8)

            return (
              <g key={itemKey} data-detection="" data-label={d.label}>
                {/* Render viewport-wide perspective 3D ground grid + radar wave once on index 0 */}
                {index === 0 && (
                  <g aria-hidden="true">
                    {[-0.9, -0.58, -0.3, -0.08, 0.08, 0.3, 0.58, 0.9].map((k, gi) => (
                      <line
                        key={`s3d-ray-${gi}`}
                        x1={vanishX + k * W * 0.12}
                        y1={horizonY}
                        x2={vanishX + k * W * 0.72}
                        y2={H}
                        stroke="#34D399"
                        strokeOpacity={0.2}
                        strokeWidth={1}
                      />
                    ))}
                    {[0.58, 0.7, 0.83, 0.94].map((yf, li) => (
                      <line
                        key={`s3d-lat-${li}`}
                        x1={W * 0.04}
                        y1={H * yf}
                        x2={W * 0.96}
                        y2={H * yf}
                        stroke="#38BDF8"
                        strokeOpacity={0.14 + li * 0.04}
                        strokeWidth={0.95}
                        strokeDasharray="5 5"
                      />
                    ))}
                    <path
                      d={`M ${(W * 0.16).toFixed(1)} ${(H * 0.96).toFixed(1)} Q ${vanishX.toFixed(1)} ${(H * 0.62).toFixed(1)} ${(W * 0.84).toFixed(1)} ${(H * 0.96).toFixed(1)}`}
                      fill="none"
                      stroke="#34D399"
                      strokeOpacity={0.65}
                      strokeWidth={1.8}
                      className="sight-3d-radar-wave"
                    />
                  </g>
                )}

                {isHuman ? (
                  <>
                    {/* 3D ground safety pad + cylindrical spatial column */}
                    <ellipse
                      cx={cx}
                      cy={baseY}
                      rx={Math.max(14, r.width * 0.62)}
                      ry={Math.max(5.5, r.width * 0.22)}
                      fill={accent}
                      fillOpacity={0.22}
                      stroke={accent}
                      strokeWidth={1.5}
                    />
                    <rect
                      x={r.x}
                      y={r.y}
                      width={r.width}
                      height={r.height}
                      rx={8}
                      fill={accent}
                      fillOpacity={0.07}
                      stroke={accent}
                      strokeOpacity={0.72}
                      strokeWidth={1.2}
                      strokeDasharray="4 3"
                    />
                  </>
                ) : (
                  <>
                    {/* 3D Isometric Extruded Bounding Prism (ground footprint + Z-pillars + top 3D face) */}
                    <polygon
                      points={`${r.x.toFixed(1)},${baseY.toFixed(1)} ${(r.x + r.width).toFixed(1)},${baseY.toFixed(1)} ${(r.x + r.width + dx3d).toFixed(1)},${(baseY + dy3d).toFixed(1)} ${(r.x + dx3d).toFixed(1)},${(baseY + dy3d).toFixed(1)}`}
                      fill={accent}
                      fillOpacity={0.18}
                      stroke={accent}
                      strokeWidth={1.4}
                    />
                    <polygon
                      points={`${r.x.toFixed(1)},${topY.toFixed(1)} ${(r.x + r.width).toFixed(1)},${topY.toFixed(1)} ${(r.x + r.width + dx3d).toFixed(1)},${(topY + dy3d).toFixed(1)} ${(r.x + dx3d).toFixed(1)},${(topY + dy3d).toFixed(1)}`}
                      fill={accent}
                      fillOpacity={0.07}
                      stroke={accent}
                      strokeOpacity={0.78}
                      strokeWidth={1.15}
                    />
                    <path
                      d={`M${r.x.toFixed(1)},${baseY.toFixed(1)} V${topY.toFixed(1)} M${(r.x + r.width).toFixed(1)},${baseY.toFixed(1)} V${topY.toFixed(1)} M${(r.x + r.width + dx3d).toFixed(1)},${(baseY + dy3d).toFixed(1)} V${(topY + dy3d).toFixed(1)} M${(r.x + dx3d).toFixed(1)},${(baseY + dy3d).toFixed(1)} V${(topY + dy3d).toFixed(1)}`}
                      stroke={accent}
                      strokeOpacity={0.68}
                      strokeWidth={1.15}
                    />
                  </>
                )}

                {/* Vertical 3D Z-elevation pin stem */}
                <line
                  x1={cx}
                  y1={tagY < topY ? topY + dy3d : baseY}
                  x2={cx}
                  y2={tagY < topY ? tagY + 24 : tagY}
                  stroke={accent}
                  strokeOpacity={0.85}
                  strokeWidth={1.25}
                />
                <circle cx={cx} cy={baseY} r={2.8} fill={accent} />

                <CalloutTag
                  x={Math.max(8, cx - 54)}
                  y={tagY}
                  viewWidth={W}
                  text={badgeText}
                  accent={accent}
                  audience={audience}
                  normBox={d.box}
                />
              </g>
            )
          }

          // 10. SINGLE-FOCUS AR CURVED ROTATION ARROW (Strictly for mechanical tool wrenching)
          if (mode === "ar-pin") {
            const focalIdx = (() => {
              const actionIdx = detections.findIndex((item) =>
                /(turn|twist|rotate|nut\b|valve)/i.test(item.label)
              )
              return actionIdx >= 0 ? actionIdx : 0
            })()

            if (index !== focalIdx) {
              return (
                <g key={itemKey} data-detection="" data-label={d.label}>
                  <circle cx={cx} cy={cy} r={2.8} fill="#60A5FA" fillOpacity={0.4} />
                </g>
              )
            }

            const haloR = Math.max(18, Math.min(30, Math.min(r.width, r.height) * 0.34))
            const tagY =
              cy > sizes.view.height * 0.38
                ? Math.max(14, cy - haloR - 48)
                : Math.min(sizes.view.height - 34, cy + haloR + 24)
            const stemEndY = tagY < cy ? tagY + 22 : tagY

            return (
              <g key={itemKey} data-detection="" data-label={d.label}>
                <motion.path
                  d={`M ${(cx - haloR * 0.85).toFixed(1)} ${(cy - haloR * 0.45).toFixed(1)} A ${haloR.toFixed(1)} ${haloR.toFixed(1)} 0 1 1 ${(cx + haloR * 0.85).toFixed(1)} ${(cy - haloR * 0.45).toFixed(1)}`}
                  fill="none"
                  stroke="#4ADE80"
                  strokeWidth={2.4}
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.52, ease: TRACE_EASE }}
                />
                <polygon
                  points={`${(cx + haloR * 0.85).toFixed(1)},${(cy - haloR * 0.45 - 5).toFixed(1)} ${(cx + haloR * 0.85 + 6).toFixed(1)},${(cy - haloR * 0.45 + 3).toFixed(1)} ${(cx + haloR * 0.85 - 3).toFixed(1)},${(cy - haloR * 0.45 + 4).toFixed(1)}`}
                  fill="#4ADE80"
                />
                <StickJointNode pt={[cx, cy]} color="#4ADE80" r={3.5} />
                <line
                  x1={cx}
                  y1={tagY < cy ? cy - haloR - 2 : cy + haloR + 2}
                  x2={cx}
                  y2={stemEndY}
                  stroke="#4ADE80"
                  strokeWidth={1.3}
                  strokeDasharray="3 2"
                />
                <CalloutTag
                  x={cx - 64}
                  y={tagY}
                  viewWidth={sizes.view.width}
                  text={badgeText}
                  accent="#4ADE80"
                />
              </g>
            )
          }

          // 11. SURGICAL LIBRARIES.DEV HUD RETICLE + 45° ELBOW LEADER + SEMANTIC ICON + SATELLITE PROBES
          const accent = isCrit ? "#EF4444" : isWarn ? "#EC8420" : index === 1 ? "#38BDF8" : "#34D399"
          const isBioSpot = /ladybug|insect|bug|cat\b|pet\b|brick/.test(lower)
          const cornersD = reticleCornersPath(r, 8)
          const anchorCornerX = cx > sizes.view.width * 0.58 ? r.x : r.x + r.width
          const anchorCornerY = index % 2 === 1 && r.y + r.height < sizes.view.height - 46 ? r.y + r.height : r.y

          return (
            <g key={itemKey} data-detection="" data-label={d.label}>
              {isBioSpot ? (
                <circle
                  cx={cx}
                  cy={cy}
                  r={Math.max(16, Math.max(r.width, r.height) * 0.56)}
                  fill="rgba(251,146,60,0.16)"
                  stroke={accent}
                  strokeWidth={1.8}
                />
              ) : (
                <rect
                  x={r.x}
                  y={r.y}
                  width={r.width}
                  height={r.height}
                  rx={6}
                  fill={accent}
                  fillOpacity={0.07}
                  stroke="none"
                />
              )}
              {/* Dual-stroke surgical reticle brackets */}
              <path d={cornersD} fill="none" stroke="rgba(7,7,7,0.9)" strokeWidth={3.2} strokeLinecap="square" />
              <path d={cornersD} fill="none" stroke="#F2F2F2" strokeWidth={1.35} strokeLinecap="square" />
              {audience === "agent" && <SatelliteProbes r={r} accent={accent} />}
              <SurgicalHudCallout
                anchorX={anchorCornerX}
                anchorY={anchorCornerY}
                normBox={d.box}
                viewWidth={sizes.view.width}
                viewHeight={sizes.view.height}
                label={d.label}
                confidence={d.confidence}
                accent={accent}
                audience={audience}
                lang={lang}
              />
            </g>
          )
        })}
    </svg>
  )
}

/**
 * Semantic identification overlay rendered alongside `<PrivacyMask>` so viewers see
 * WHICH sensitive entity was detected (Human Face vs Vehicle License Plate) before redaction.
 */
export function PrivacyIdentificationOverlay({
  media,
  detections,
  fit = "contain",
  padding = 0.1,
  audience = "user",
  className,
}: {
  media: React.RefObject<HTMLVideoElement | HTMLImageElement | null>
  detections: Detection[]
  fit?: Fit
  padding?: number
  audience?: OverlayAudience
  className?: string
}) {
  const lang = useLang()
  const vi = lang === "vi"
  const svgRef = useRef<SVGSVGElement | null>(null)
  const [sizes, setSizes] = useState<{ view: Size; media: Size }>({
    view: { width: 0, height: 0 },
    media: { width: 0, height: 0 },
  })

  useEffect(() => {
    const svg = svgRef.current
    const el = media.current
    const measure = () => {
      const nextView = svg
        ? {
            width: svg.clientWidth || svg.getBoundingClientRect().width,
            height: svg.clientHeight || svg.getBoundingClientRect().height,
          }
        : { width: 0, height: 0 }
      const nextMedia = readMediaIntrinsicSize(media.current)
      setSizes((prev) => {
        if (
          prev.view.width === nextView.width &&
          prev.view.height === nextView.height &&
          prev.media.width === nextMedia.width &&
          prev.media.height === nextMedia.height
        ) {
          return prev
        }
        return { view: nextView, media: nextMedia }
      })
    }
    measure()
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null
    if (ro && svg) ro.observe(svg)
    if (ro && el) ro.observe(el)
    if (el) {
      el.addEventListener("loadedmetadata", measure)
      el.addEventListener("loadeddata", measure)
      el.addEventListener("resize", measure)
      el.addEventListener("load", measure)
    }
    return () => {
      ro?.disconnect()
      if (el) {
        el.removeEventListener("loadedmetadata", measure)
        el.removeEventListener("loadeddata", measure)
        el.removeEventListener("resize", measure)
        el.removeEventListener("load", measure)
      }
    }
  }, [media])

  useLayoutEffect(() => arrangeLabels(svgRef.current, sizes.view))

  const frame = fitRect(sizes.media, sizes.view, fit)

  return (
    <svg
      ref={svgRef}
      aria-label="Privacy redaction identification overlay"
      viewBox={
        sizes.view.width > 0 && sizes.view.height > 0
          ? `0 0 ${sizes.view.width} ${sizes.view.height}`
          : undefined
      }
      className={cn(
        "pointer-events-none absolute inset-0 h-full w-full select-none overflow-hidden",
        className
      )}
    >
      {frame &&
        detections.map((d, idx) => {
          const base = boxToView(d.box, frame)
          if (base.width <= 0 || base.height <= 0) return null
          const padX = base.width * padding
          const padY = base.height * padding
          const r: Rect = {
            x: base.x - padX - 2,
            y: base.y - padY - 2,
            width: base.width + padX * 2 + 4,
            height: base.height + padY * 2 + 4,
          }
          const isFace = /face|person|head/i.test(d.label)
          const accent = isFace ? "#38BDF8" : "#FBBF24"
          const title =
            audience === "agent"
              ? `PII_${d.label.toUpperCase()} · MASKED (${Math.round(d.confidence * 100)}%)`
              : isFace
                ? vi
                  ? "Con người (Khuôn mặt) · Đã che bảo mật"
                  : "Human Face · Redacted for privacy"
                : vi
                  ? "Biển số xe ô tô · Đã che bảo mật"
                  : "Vehicle License Plate · Redacted"
          const sub =
            audience === "user"
              ? isFace
                ? vi
                  ? `Nhận diện ${Math.round(d.confidence * 100)}% → Tự động ẩn danh GDPR`
                  : `Detected ${Math.round(d.confidence * 100)}% → GDPR auto-mask`
                : vi
                  ? `Nhận diện ${Math.round(d.confidence * 100)}% → Đã khóa che biển số`
                  : `Detected ${Math.round(d.confidence * 100)}% → Plate masked`
              : undefined

          return (
            <g key={d.id ?? `${d.label}-${idx}`} data-detection="" data-label={d.label}>
              <rect
                x={r.x}
                y={r.y}
                width={r.width}
                height={r.height}
                rx={5}
                fill="none"
                stroke={accent}
                strokeOpacity={0.78}
                strokeWidth={1.5}
                strokeDasharray="5 3"
              />
              <path d={reticleCornersPath(r, 7)} fill="none" stroke={accent} strokeWidth={2} />
              <CalloutTag
                x={Math.max(8, r.x - 16)}
                y={r.y > 46 ? r.y - 38 : r.y + r.height + 6}
                viewWidth={sizes.view.width}
                text={title}
                subtext={sub}
                accent={accent}
                glyphLabel={isFace ? "person" : "car"}
                audience={audience}
                normBox={d.box}
              />
            </g>
          )
        })}
    </svg>
  )
}
