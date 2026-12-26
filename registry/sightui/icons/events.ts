import { createSightIcon } from "./create-icon"
import {
  snapshotArt,
  clipArt,
  liveArt,
  recordingArt,
  playbackArt,
  timelineArt,
  eventArt,
  alertArt,
  falseAlarmArt,
  acknowledgeArt,
} from "./data/events"

export const SnapshotIcon = /* @__PURE__ */ createSightIcon(snapshotArt)
export const ClipIcon = /* @__PURE__ */ createSightIcon(clipArt)
export const LiveIcon = /* @__PURE__ */ createSightIcon(liveArt)
export const RecordingIcon = /* @__PURE__ */ createSightIcon(recordingArt)
export const PlaybackIcon = /* @__PURE__ */ createSightIcon(playbackArt)
export const TimelineIcon = /* @__PURE__ */ createSightIcon(timelineArt)
export const EventIcon = /* @__PURE__ */ createSightIcon(eventArt)
export const AlertIcon = /* @__PURE__ */ createSightIcon(alertArt)
export const FalseAlarmIcon = /* @__PURE__ */ createSightIcon(falseAlarmArt)
export const AcknowledgeIcon = /* @__PURE__ */ createSightIcon(acknowledgeArt)
