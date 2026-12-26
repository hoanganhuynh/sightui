/* eslint-disable @next/next/no-img-element */
"use client"

import type { ReactNode } from "react"
import { Hand, ScanSearch } from "lucide-react"
import { EyeIcon as Eye } from "@/registry/sightui/icons"
import { SCENE_DETECTIONS } from "@/content/scene-detections"
import { HOT_SPOTS } from "@/demos/ar-heat"
import { LEG } from "@/demos/ar-pose"
import { PhotoStage } from "@/demos/photo-stage"
import { useTr, type Tr } from "@/demos/tr"
import { cn } from "@/lib/utils"
import { ArCallout } from "@/registry/sightui/ui/ar-callout"
import { ArCuboid } from "@/registry/sightui/ui/ar-cuboid"
import { ArHeat } from "@/registry/sightui/ui/ar-heat"
import { ArLoupe } from "@/registry/sightui/ui/ar-loupe"
import { ArMarker } from "@/registry/sightui/ui/ar-marker"
import { ArMeasure } from "@/registry/sightui/ui/ar-measure"
import { ArPath } from "@/registry/sightui/ui/ar-path"
import { ArPose } from "@/registry/sightui/ui/ar-pose"
import { DirectionDial } from "@/registry/sightui/ui/direction-dial"
import { InsightCard } from "@/registry/sightui/ui/insight-card"
import { MiniMap } from "@/registry/sightui/ui/mini-map"
import { PersonCard } from "@/registry/sightui/ui/person-card"
import { PhaseSteps } from "@/registry/sightui/ui/phase-steps"
import { StatStrip } from "@/registry/sightui/ui/stat-strip"
import { StepChecklist } from "@/registry/sightui/ui/step-checklist"

const SCENES = ["scene-3d", "body-map-3d", "heat-field-3d", "site-map-3d", "drive-view-3d"]

/** Still pictures of the 3D scenes: a page full of live WebGL would be slow and browsers limit how many can run. */
function Still({ slug }: { slug: string }) {
  return (
    <img
      src={`/demo/previews/${slug}.webp`}
      alt=""
      width={960}
      height={540}
      loading="lazy"
      className="h-48 w-full rounded-xl object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
    />
  )
}

function Photo({ src, children, detections }: { src: string; children: ReactNode; detections?: Parameters<typeof PhotoStage>[0]["detections"] }) {
  return (
    <PhotoStage src={`/demo/${src}.webp`} alt="" detections={detections} className="h-48">
      {children}
    </PhotoStage>
  )
}

/** Panel on a dotted desk. `zoom` keeps the text crisp, unlike a transform. */
function Desk({ children, zoom = 0.78, className }: { children: ReactNode; zoom?: number; className?: string }) {
  return (
    <div className="grid h-48 w-full place-items-center overflow-hidden rounded-xl bg-secondary/50 bg-[radial-gradient(color-mix(in_oklab,var(--foreground)_14%,transparent)_1px,transparent_1px)] [background-size:14px_14px]">
      <div className={cn("w-[92%]", className)} style={{ zoom }}>
        {children}
      </div>
    </div>
  )
}

function overlay(slug: string, t: Tr): ReactNode {
  switch (slug) {
    case "ar-layer":
      return (
        <Photo src="repair-appliance">
          <ArMarker at={[0.5, 0.6]} tone="info" scale={0.8} />
          <ArCallout at={[0.5, 0.6]} title={t("Water valve", "Van nước")} detail={t("Turn left", "Vặn trái")} />
        </Photo>
      )
    case "ar-callout":
      return (
        <Photo src="insurance-damage">
          <ArCallout at={[0.28, 0.5]} tone="warn" title={t("Dent, 14 cm", "Vết móp, 14 cm")} detail={t("Paint is not broken", "Chưa tróc sơn")} />
        </Photo>
      )
    case "ar-marker":
      return (
        <Photo src="glasses-street">
          <ArMarker at={[0.34, 0.6]} kind="ground" tone="info" />
          <ArMarker at={[0.68, 0.7]} kind="pin" tone="ok" />
        </Photo>
      )
    case "ar-path":
      return (
        <Photo src="glasses-street">
          <ArPath points={[[0.5, 0.98], [0.5, 0.74], [0.49, 0.5], [0.47, 0.32], [0.46, 0.2]]} />
        </Photo>
      )
    case "ar-measure":
      return (
        <Photo src="insurance-damage">
          <ArMeasure from={[0.14, 0.51]} to={[0.5, 0.515]} label="18 cm" />
        </Photo>
      )
    case "ar-cuboid":
      return (
        <Photo src="hero-intersection" detections={SCENE_DETECTIONS.intersection}>
          <ArCuboid at="truck-1" vanish={[0.5, 0]} depth={0.2} />
          <ArCuboid at="car-1" vanish={[0.5, 0]} depth={0.2} tone="neutral" />
        </Photo>
      )
    case "ar-loupe":
      return (
        <Photo src="drone-solar">
          <ArLoupe at={[0.47, 0.66]} size={104} tone="critical" label={t("Broken glass", "Kính vỡ")} />
        </Photo>
      )
    case "ar-pose":
      return (
        <Photo src="physio-knee" detections={LEG}>
          <ArPose at="me" angles={[{ joint: "right_knee", from: "right_hip", to: "right_ankle", target: [80, 110] }]} />
        </Photo>
      )
    case "ar-heat":
      return (
        <Photo src="parking-ev">
          <ArHeat points={HOT_SPOTS} legend={["28°", "78°"]} />
        </Photo>
      )
    default:
      return null
  }
}

function panel(slug: string, t: Tr): ReactNode {
  switch (slug) {
    case "phase-steps":
      return (
        <Desk zoom={0.62}>
          <PhaseSteps
            current="find"
            steps={[
              { id: "scan", title: t("Reading", "Đang đọc"), icon: <Eye className="size-4" /> },
              { id: "find", title: t("Found 3 jars", "Thấy 3 hũ"), detail: t("One is sugar-free", "Một hũ không đường"), icon: <ScanSearch className="size-4" /> },
              { id: "act", title: t("Pick left", "Lấy bên trái"), icon: <Hand className="size-4" /> },
            ]}
          />
        </Desk>
      )
    case "stat-strip":
      return (
        <Desk zoom={0.8}>
          <StatStrip
            items={[
              { id: "reps", label: t("Reps", "Số lần"), value: 8, progress: 0.66 },
              { id: "form", label: t("Form", "Tư thế"), value: "91%", tone: "ok", progress: 0.91 },
            ]}
          />
        </Desk>
      )
    case "insight-card":
      return (
        <Desk zoom={0.8} className="w-[84%]">
          <InsightCard title={t("With AI", "Có AI")} badge={t("Now", "Vừa xong")}>
            {t("Push your left knee out over your little toe.", "Đẩy gối trái ra ngoài, hướng về ngón chân út.")}
          </InsightCard>
        </Desk>
      )
    case "step-checklist":
      return (
        <Desk zoom={0.76} className="w-[84%]">
          <StepChecklist
            title={t("Fix the leak", "Sửa chỗ rò nước")}
            steps={[
              { id: "1", label: t("Unplug the heater", "Rút điện máy"), state: "done" },
              { id: "2", label: t("Loosen the brass nut", "Nới đai ốc đồng"), state: "current" },
              { id: "3", label: t("Replace the seal", "Thay gioăng"), state: "todo" },
            ]}
            labels={{ todo: t("To do", "Chưa làm"), current: t("Now", "Đang làm"), done: t("Done", "Xong") }}
          />
        </Desk>
      )
    case "mini-map":
      return (
        <Desk zoom={0.8} className="w-[78%]">
          <MiniMap
            label={t("Warehouse floor", "Mặt bằng kho")}
            zones={[
              { id: "a", box: [0.16, 0.12, 0.46, 0.18], label: t("Rack A", "Kệ A") },
              { id: "c", box: [0.16, 0.66, 0.46, 0.18], label: t("Rack B", "Kệ B") },
            ]}
            path={[[0.08, 0.88], [0.08, 0.48], [0.42, 0.48]]}
            route={[[0.42, 0.48], [0.78, 0.48], [0.78, 0.2]]}
            markers={[{ id: "r7", at: [0.42, 0.48], kind: "robot", heading: 90, label: "R-07", tone: "active" }]}
          />
        </Desk>
      )
    case "person-card":
      return (
        <Desk zoom={0.9} className="w-[80%]">
          <PersonCard name={t("Anthony Huynh", "Huỳnh Hoàng Ẩn")} role={t("Site engineer", "Kỹ sư công trường")} photo="/demo/faces/huynh-hoang-an.png" variant="row" verified labels={{ verified: t("On shift", "Đang trong ca") }} />
        </Desk>
      )
    case "direction-dial":
      return (
        <Desk zoom={0.74} className="w-[80%]">
          <DirectionDial
            targets={[{ id: "bike", label: t("Motorbike", "Xe máy"), bearing: -50, distance: 0.45, tone: "warn" }]}
            labels={{ left: t("Left", "Trái"), ahead: t("Ahead", "Phía trước"), right: t("Right", "Phải") }}
          />
        </Desk>
      )
    default:
      return null
  }
}

/** Card picture of the 3D, overlay and panel components. Returns null for anything else. */
export function NewComponentPreview({ slug }: { slug: string }) {
  const t = useTr()
  const body = SCENES.includes(slug) ? <Still slug={slug} /> : (overlay(slug, t) ?? panel(slug, t))
  if (!body) return null
  // The card itself is a link with a text name, so its picture stays out of the reading order.
  return (
    <div aria-hidden="true" inert className="overflow-hidden rounded-xl">
      {body}
    </div>
  )
}

export const NEW_PREVIEW_SLUGS = new Set([
  ...SCENES,
  "ar-layer", "ar-callout", "ar-marker", "ar-path", "ar-measure", "ar-cuboid", "ar-loupe", "ar-pose", "ar-heat",
  "phase-steps", "stat-strip", "insight-card", "step-checklist", "mini-map", "person-card", "direction-dial",
])
