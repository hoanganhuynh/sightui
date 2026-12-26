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
import * as scene3d from "@/demos/scene-3d"
import * as bodyMap3d from "@/demos/body-map-3d"
import * as heatField3d from "@/demos/heat-field-3d"
import * as siteMap3d from "@/demos/site-map-3d"
import * as driveView3d from "@/demos/drive-view-3d"
import * as arLayer from "@/demos/ar-layer"
import * as arCallout from "@/demos/ar-callout"
import * as arMarker from "@/demos/ar-marker"
import * as arPath from "@/demos/ar-path"
import * as arMeasure from "@/demos/ar-measure"
import * as arCuboid from "@/demos/ar-cuboid"
import * as arLoupe from "@/demos/ar-loupe"
import * as arPose from "@/demos/ar-pose"
import * as arHeat from "@/demos/ar-heat"
import * as phaseSteps from "@/demos/phase-steps"
import * as statStrip from "@/demos/stat-strip"
import * as insightCard from "@/demos/insight-card"
import * as stepChecklist from "@/demos/step-checklist"
import * as miniMap from "@/demos/mini-map"
import * as personCard from "@/demos/person-card"
import * as directionDial from "@/demos/direction-dial"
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
  "scene-3d": scene3d,
  "body-map-3d": bodyMap3d,
  "heat-field-3d": heatField3d,
  "site-map-3d": siteMap3d,
  "drive-view-3d": driveView3d,
  "ar-layer": arLayer,
  "ar-callout": arCallout,
  "ar-marker": arMarker,
  "ar-path": arPath,
  "ar-measure": arMeasure,
  "ar-cuboid": arCuboid,
  "ar-loupe": arLoupe,
  "ar-pose": arPose,
  "ar-heat": arHeat,
  "phase-steps": phaseSteps,
  "stat-strip": statStrip,
  "insight-card": insightCard,
  "step-checklist": stepChecklist,
  "mini-map": miniMap,
  "person-card": personCard,
  "direction-dial": directionDial,
}
