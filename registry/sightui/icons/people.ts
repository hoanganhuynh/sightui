import { createSightIcon } from "./create-icon"
import {
  personArt,
  workerArt,
  helmetArt,
  safetyVestArt,
  pedestrianArt,
  fallArt,
  intruderArt,
  fireArt,
  smokeArt,
} from "./data/people"

export const PersonIcon = /* @__PURE__ */ createSightIcon(personArt)
export const WorkerIcon = /* @__PURE__ */ createSightIcon(workerArt)
export const HelmetIcon = /* @__PURE__ */ createSightIcon(helmetArt)
export const SafetyVestIcon = /* @__PURE__ */ createSightIcon(safetyVestArt)
export const PedestrianIcon = /* @__PURE__ */ createSightIcon(pedestrianArt)
export const FallIcon = /* @__PURE__ */ createSightIcon(fallArt)
export const IntruderIcon = /* @__PURE__ */ createSightIcon(intruderArt)
export const FireIcon = /* @__PURE__ */ createSightIcon(fireArt)
export const SmokeIcon = /* @__PURE__ */ createSightIcon(smokeArt)
