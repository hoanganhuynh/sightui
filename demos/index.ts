import * as detectionOverlay from "@/demos/detection-overlay"
import * as privacyMask from "@/demos/privacy-mask"
import * as classFilter from "@/demos/class-filter"
import * as cameraTile from "@/demos/camera-tile"
import * as cameraGrid from "@/demos/camera-grid"
import * as eventList from "@/demos/event-list"
import * as adapters from "@/demos/adapters"
import * as visionAnswer from "@/demos/vision-answer"
import * as captureGuide from "@/demos/capture-guide"
import * as machineStatus from "@/demos/machine-status"
import * as glanceCue from "@/demos/glance-cue"
import type { DemoModule } from "@/demos/types"

export const demos: Record<string, DemoModule> = {
  "detection-overlay": detectionOverlay,
  "privacy-mask": privacyMask,
  "class-filter": classFilter,
  "camera-tile": cameraTile,
  "camera-grid": cameraGrid,
  "event-list": eventList,
  adapters,
  "vision-answer": visionAnswer,
  "capture-guide": captureGuide,
  "machine-status": machineStatus,
  "glance-cue": glanceCue,
}
