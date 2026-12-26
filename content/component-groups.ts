import type { Mode } from "@/content/components"

/** Order and names of the component groups, used by the index, the sidebar, the cards and the detail page. */
export const COMPONENT_GROUPS: { mode: Mode; label: string; short: string }[] = [
  { mode: "scene", label: "3D scenes", short: "3D scenes" },
  { mode: "overlay", label: "Labels and marks on the picture", short: "On the picture" },
  { mode: "panel", label: "Panels and cards", short: "Panels" },
  { mode: "shared", label: "Shared primitives", short: "Shared" },
  { mode: "watch", label: "Watch: CCTV and monitoring", short: "Watch" },
  { mode: "aim", label: "Aim: handheld phone", short: "Aim" },
  { mode: "supervise", label: "Supervise: robots and drones", short: "Supervise" },
  { mode: "glance", label: "Glance: vehicles and glasses", short: "Glance" },
]

export const MODE_LABELS = Object.fromEntries(COMPONENT_GROUPS.map((g) => [g.mode, g.short])) as Record<Mode, string>
