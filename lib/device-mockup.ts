import type { UseCase } from "@/content/use-cases"

/** The screen a person actually reads this UI on. `null`: no screen in between, such as smart glasses. */
export type DeviceMockup = "phone" | "car" | "imac"

/** Vehicle footage that is reviewed at a desk afterwards, not by the driver on the road. */
const DESK_REVIEW_SLUGS = new Set([
  "auto-crash-reconstruction",
  "rental-exterior-360-diff",
  "ubi-driving-behavior-score",
])

export function getDeviceMockup(
  useCase: Pick<UseCase, "slug" | "sector" | "camera">
): DeviceMockup | null {
  if (useCase.sector === "phone") return "phone"
  if (useCase.camera === "glasses") return null
  if (useCase.camera === "vehicle" && !DESK_REVIEW_SLUGS.has(useCase.slug)) return "car"
  return "imac"
}
