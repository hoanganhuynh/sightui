import {
  BellRing,
  Bot,
  Car,
  Cctv,
  Code2,
  Cpu,
  Crosshair,
  Drone,
  Factory,
  Glasses,
  Grid2x2,
  HardHat,
  HeartPulse,
  Layers,
  MessageSquare,
  Navigation,
  Package,
  Scan,
  ScanEye,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Store,
  Terminal,
  Video,
  type LucideProps,
} from "lucide-react"

export function ComponentDomainIcon({
  slug,
  className = "size-4 shrink-0",
}: {
  slug: string
  className?: string
}) {
  const props: LucideProps = { "aria-hidden": true, className, strokeWidth: 1.75 }
  switch (slug) {
    case "detection-overlay":
      return <Scan {...props} />
    case "privacy-mask":
      return <ShieldCheck {...props} />
    case "class-filter":
      return <SlidersHorizontal {...props} />
    case "adapters":
      return <Code2 {...props} />
    case "vision-answer":
      return <MessageSquare {...props} />
    case "camera-tile":
      return <Video {...props} />
    case "camera-grid":
      return <Grid2x2 {...props} />
    case "event-list":
      return <BellRing {...props} />
    case "capture-guide":
      return <Crosshair {...props} />
    case "machine-status":
      return <Bot {...props} />
    case "glance-cue":
      return <Navigation {...props} />
    default:
      return <ScanEye {...props} />
  }
}

export function ContextIcon({
  contextKey,
  className = "size-3.5 shrink-0",
}: {
  contextKey: string
  className?: string
}) {
  const props: LucideProps = { "aria-hidden": true, className, strokeWidth: 1.75 }
  switch (contextKey) {
    case "watch-cctv":
    case "watch":
      return <Cctv {...props} />
    case "aim-phone":
    case "aim":
      return <Smartphone {...props} />
    case "supervise-robot":
    case "supervise":
      return <Bot {...props} />
    case "glance-car":
    case "glance":
      return <Car {...props} />
    case "glance-glasses":
      return <Glasses {...props} />
    default:
      return <ScanEye {...props} />
  }
}

export function IndustryIcon({
  domain,
  className = "size-3.5 shrink-0",
}: {
  domain: string
  className?: string
}) {
  const props: LucideProps = { "aria-hidden": true, className, strokeWidth: 1.75 }
  if (domain.includes("Security")) return <ShieldCheck {...props} />
  if (domain.includes("Traffic")) return <Car {...props} />
  if (domain.includes("Construction")) return <HardHat {...props} />
  if (domain.includes("Retail")) return <Store {...props} />
  if (domain.includes("Manufacturing")) return <Factory {...props} />
  if (domain.includes("Repair")) return <Crosshair {...props} />
  if (domain.includes("Healthcare") || domain.includes("Food")) return <HeartPulse {...props} />
  if (domain.includes("Robotics")) return <Bot {...props} />
  if (domain.includes("Automotive") || domain.includes("Glasses")) return <Glasses {...props} />
  return <Layers {...props} />
}

export function PlatformIcon({
  platform,
  className = "size-3.5 shrink-0",
}: {
  platform: string
  className?: string
}) {
  const props: LucideProps = { "aria-hidden": true, className, strokeWidth: 1.75 }
  switch (platform) {
    case "react":
      return <Layers {...props} />
    case "mobile":
      return <Smartphone {...props} />
    case "go":
      return <Terminal {...props} />
    case "rust":
      return <Cpu {...props} />
    case "python":
    default:
      return <Sparkles {...props} />
  }
}

export function CameraKindIcon({
  kind,
  className = "size-3.5 shrink-0",
}: {
  kind: string
  className?: string
}) {
  const props: LucideProps = { "aria-hidden": true, className, strokeWidth: 1.75 }
  switch (kind) {
    case "cctv":
      return <Cctv {...props} />
    case "phone":
      return <Smartphone {...props} />
    case "robot":
      return <Bot {...props} />
    case "drone":
      return <Drone {...props} />
    case "vehicle":
      return <Car {...props} />
    case "glasses":
      return <Glasses {...props} />
    default:
      return <ScanEye {...props} />
  }
}

export { Package, ScanEye }
