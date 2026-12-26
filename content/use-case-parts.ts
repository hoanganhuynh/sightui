import { SCENE_VIEWS_3D, type SceneView3D } from "@/content/scene-3d"

const VIEW_3D: Record<SceneView3D["kind"], string> = {
  body: "body-map-3d",
  heat: "heat-field-3d",
  site: "site-map-3d",
  drive: "drive-view-3d",
}

/** Which marks each screen draws on the camera picture. */
const ON_PICTURE: Record<string, readonly string[]> = {
  "ar-path": ["auto-crash-reconstruction", "predictive-cutin-blindspot", "time-gated-traffic-signs", "pothole-flood-depth"],
  "ar-marker": [
    "child-pet-cabin-check", "gesture-gaze-cabin-control", "sentry-smart-guard", "valet-garage-guard", "rideshare-lost-item-scan",
  ],
  "ar-cuboid": [
    "smart-traffic-signals", "fleet-driver-safety", "natural-language-security", "interior-ar-floorplan", "declutter-space-planner",
    "ar-tour-guide", "predictive-cutin-blindspot",
  ],
  "ar-loupe": [
    "basement-pillar-memory", "rental-exterior-360-diff", "glasses-sign-translation", "paper-ledger-ocr", "luxury-auth-check",
  ],
  "ar-heat": ["ev-parking-fire-watch", "drone-solar-inspection"],
  "ar-pose": [
    "physio-rehab-coach", "home-gym-coach", "presentation-speech-coach", "senior-care-virtual-nurse", "sports-ai-referee",
    "racket-swing-analyzer",
  ],
  "ar-measure": ["skin-nail-health-tracker", "orchard-crop-doctor", "insurance-60s-claim", "apartment-defect-inspection"],
  "ar-callout": [
    "night-fog-vision-boost", "cabin-drowsy-medical-alert", "cabin-comfort-auto-tune", "novice-driver-trip-coach",
    "crowd-curb-parking-map", "roadtrip-vlog-highlight", "ubi-driving-behavior-score", "rideshare-driver-sos",
    "parking-360-narrow-alley", "ai-photo-director", "grocery-health-ar", "fridge-recipe-waste", "kids-living-encyclopedia",
  ],
  "mini-map": ["warehouse-robot-supervision"],
  "person-card": ["warehouse-robot-supervision"],
}

/** Every component a use-case screen is built from: its own list first, then the shared parts around the camera picture. */
export function withScreenParts(slug: string, own: readonly string[]): string[] {
  const view = SCENE_VIEWS_3D[slug]
  const marks = Object.entries(ON_PICTURE).flatMap(([part, slugs]) => (slugs.includes(slug) ? [part] : []))
  return [...new Set([...own, ...(view ? [VIEW_3D[view.kind]] : []), ...marks, "phase-steps", "stat-strip"])]
}
