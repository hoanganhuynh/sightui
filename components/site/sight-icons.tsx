import type { ComponentType, SVGProps } from "react"
import {
  AcknowledgeIcon,
  BoundingCuboidIcon,
  BuildingIcon,
  BulletCameraIcon,
  CameraIcon,
  CameraWallIcon,
  CarIcon,
  CartIcon,
  ClassLabelIcon,
  CodeIcon,
  ConfidenceIcon,
  DetectionFrameIcon,
  DroneIcon,
  EdgeDeviceIcon,
  EventIcon,
  FaceBlurIcon,
  FactoryIcon,
  FieldOfViewIcon,
  FilterIcon,
  FocusIcon,
  HeatMapIcon,
  HelmetIcon,
  LaneIcon,
  LayersIcon,
  MapPinIcon,
  MeasureIcon,
  MuscleIcon,
  PhoneCameraIcon,
  PillIcon,
  PitchIcon,
  PoseSkeletonIcon,
  PrivacyShieldIcon,
  ReticleIcon,
  RobotArmIcon,
  RobotIcon,
  Rotate3dIcon,
  SearchIcon,
  SmartGlassesIcon,
  StreamIcon,
  TimelineIcon,
  VisionAiIcon,
  VisualQuestionIcon,
  WorkerIcon,
} from "@/registry/sightui/icons"

/** Any SVG icon component: SightUI's own set, or lucide where the set has no match. */
export type SiteIcon = ComponentType<SVGProps<SVGSVGElement>>

const COMPONENT_ICON: Record<string, SiteIcon> = {
  "detection-overlay": DetectionFrameIcon,
  "privacy-mask": FaceBlurIcon,
  "class-filter": FilterIcon,
  adapters: CodeIcon,
  "vision-answer": VisualQuestionIcon,
  "camera-tile": CameraIcon,
  "camera-grid": CameraWallIcon,
  "event-list": EventIcon,
  "capture-guide": FocusIcon,
  "machine-status": RobotIcon,
  "glance-cue": SmartGlassesIcon,
  "scene-3d": Rotate3dIcon,
  "body-map-3d": MuscleIcon,
  "heat-field-3d": PitchIcon,
  "site-map-3d": BuildingIcon,
  "drive-view-3d": CarIcon,
  "ar-layer": LayersIcon,
  "ar-callout": ClassLabelIcon,
  "ar-marker": ReticleIcon,
  "ar-path": LaneIcon,
  "ar-measure": MeasureIcon,
  "ar-cuboid": BoundingCuboidIcon,
  "ar-loupe": SearchIcon,
  "ar-pose": PoseSkeletonIcon,
  "ar-heat": HeatMapIcon,
  "phase-steps": TimelineIcon,
  "stat-strip": ConfidenceIcon,
  "insight-card": VisionAiIcon,
  "step-checklist": AcknowledgeIcon,
  "mini-map": MapPinIcon,
  "person-card": WorkerIcon,
  "direction-dial": FieldOfViewIcon,
}

const CONTEXT_ICON: Record<string, SiteIcon> = {
  "watch-cctv": BulletCameraIcon,
  watch: BulletCameraIcon,
  "aim-phone": PhoneCameraIcon,
  aim: PhoneCameraIcon,
  "supervise-robot": RobotIcon,
  supervise: RobotIcon,
  "glance-car": CarIcon,
  glance: CarIcon,
  "glance-glasses": SmartGlassesIcon,
}

/** Matched in order against the English name of the industry. */
const INDUSTRY_ICON: readonly (readonly [word: string, icon: SiteIcon])[] = [
  ["Security", PrivacyShieldIcon],
  ["Traffic", CarIcon],
  ["Construction", HelmetIcon],
  ["Retail", CartIcon],
  ["Manufacturing", FactoryIcon],
  ["Repair", RobotArmIcon],
  ["Healthcare", PillIcon],
  ["Food", PillIcon],
  ["Robotics", RobotIcon],
  ["Automotive", SmartGlassesIcon],
  ["Glasses", SmartGlassesIcon],
]

const PLATFORM_ICON: Record<string, SiteIcon> = {
  react: LayersIcon,
  mobile: PhoneCameraIcon,
  go: StreamIcon,
  rust: EdgeDeviceIcon,
  python: CodeIcon,
}

const CAMERA_ICON: Record<string, SiteIcon> = {
  cctv: BulletCameraIcon,
  phone: PhoneCameraIcon,
  robot: RobotIcon,
  drone: DroneIcon,
  vehicle: CarIcon,
  glasses: SmartGlassesIcon,
}

const SMALL = "size-3.5 shrink-0"

export function ComponentDomainIcon({ slug, className = "size-4 shrink-0" }: { slug: string; className?: string }) {
  const Icon = COMPONENT_ICON[slug] ?? VisionAiIcon
  return <Icon aria-hidden="true" className={className} />
}

export function ContextIcon({ contextKey, className = SMALL }: { contextKey: string; className?: string }) {
  const Icon = CONTEXT_ICON[contextKey] ?? VisionAiIcon
  return <Icon aria-hidden="true" className={className} />
}

export function IndustryIcon({ domain, className = SMALL }: { domain: string; className?: string }) {
  const Icon = INDUSTRY_ICON.find(([word]) => domain.includes(word))?.[1] ?? LayersIcon
  return <Icon aria-hidden="true" className={className} />
}

export function PlatformIcon({ platform, className = SMALL }: { platform: string; className?: string }) {
  const Icon = PLATFORM_ICON[platform] ?? CodeIcon
  return <Icon aria-hidden="true" className={className} />
}

export function CameraKindIcon({ kind, className = SMALL }: { kind: string; className?: string }) {
  const Icon = CAMERA_ICON[kind] ?? VisionAiIcon
  return <Icon aria-hidden="true" className={className} />
}
