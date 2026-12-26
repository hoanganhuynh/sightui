import { createSightIcon } from "./create-icon"
import {
  noSignalArt,
  weakSignalArt,
  lowLightArt,
  nightVisionArt,
  glareArt,
  outOfFocusArt,
  occludedArt,
  streamArt,
  frameRateArt,
  latencyArt,
} from "./data/signal"

export const NoSignalIcon = /* @__PURE__ */ createSightIcon(noSignalArt)
export const WeakSignalIcon = /* @__PURE__ */ createSightIcon(weakSignalArt)
export const LowLightIcon = /* @__PURE__ */ createSightIcon(lowLightArt)
export const NightVisionIcon = /* @__PURE__ */ createSightIcon(nightVisionArt)
export const GlareIcon = /* @__PURE__ */ createSightIcon(glareArt)
export const OutOfFocusIcon = /* @__PURE__ */ createSightIcon(outOfFocusArt)
export const OccludedIcon = /* @__PURE__ */ createSightIcon(occludedArt)
export const StreamIcon = /* @__PURE__ */ createSightIcon(streamArt)
export const FrameRateIcon = /* @__PURE__ */ createSightIcon(frameRateArt)
export const LatencyIcon = /* @__PURE__ */ createSightIcon(latencyArt)
