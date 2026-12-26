import { SCENE_COMPONENTS } from "./components-3d.ts"
import { OVERLAY_COMPONENTS } from "./components-overlay.ts"
import { PANEL_COMPONENTS } from "./components-panel.ts"

export type Mode = "shared" | "watch" | "aim" | "supervise" | "glance" | "scene" | "overlay" | "panel"

export type PropDoc = {
  name: string
  type: string
  default?: string
  description: string
}

export type ComponentDoc = {
  slug: string
  title: string
  mode: Mode
  domains: string[]
  summary: string
  whenToUse: string[]
  whenNotToUse: string[]
  props: PropDoc[]
  usage: string
  accessibility: string[]
  notes?: string[]
}

export const components: ComponentDoc[] = [
  {
    slug: "detection-overlay",
    title: "Detection Overlay",
    mode: "shared",
    domains: [
      "Traffic & Parking",
      "Construction & PPE",
      "Manufacturing QC",
      "Retail & Warehouse",
      "Robotics & Drones",
    ],
    summary:
      "Frame-accurate SVG bounding boxes aligned over live or recorded video and images under contain, cover, or fill.",
    whenToUse: [
      "Rendering real-time YOLO, RT-DETR, or Supervision detections over a video or image stream.",
      "Supporting responsive containers or object-fit contain/cover without box drift.",
      "Letting operators pick a tracked object by keyboard or click.",
      "Busy scenes: labels step aside for each other and for anything beside the overlay marked data-keep-out; alerts keep their place first.",
    ],
    whenNotToUse: [
      "When you only need a static thumbnail without interactive boxes or live stream sync.",
      "When rendering analytics charts or heatmaps outside the video frame.",
    ],
    props: [
      {
        name: "media",
        type: "RefObject<HTMLVideoElement | HTMLImageElement | null>",
        description: "Ref to the underlying video or image element whose intrinsic size anchors coordinates.",
      },
      {
        name: "detections",
        type: "Detection[]",
        description: "Normalized [0–1] detection items to render on the current frame.",
      },
      {
        name: "fit",
        type: '"contain" | "cover" | "fill"',
        default: '"contain"',
        description: "Matches the CSS object-fit mode applied to the media element.",
      },
      {
        name: "frameStyle",
        type: '"box" | "corners"',
        default: '"box"',
        description: "Draw full bounding rectangles or corner brackets.",
      },
      {
        name: "strokeWidth",
        type: "number",
        default: "1.5",
        description: "Stroke width in CSS pixels for box outlines.",
      },
      {
        name: "showLabel",
        type: "boolean",
        default: "true",
        description: "Display the class name in the label pill.",
      },
      {
        name: "showIcon",
        type: "boolean",
        default: "true",
        description: "Display a semantic vector object glyph inside the label pill.",
      },
      {
        name: "showConfidence",
        type: "boolean",
        default: "true",
        description: "Display the confidence score alongside the label.",
      },
      {
        name: "lowConfidence",
        type: "number",
        default: "0.5",
        description: "Detections below this threshold switch to a dashed warning stroke.",
      },
      {
        name: "selectedId",
        type: "string | null",
        default: "null",
        description: "ID of the currently selected tracked object.",
      },
      {
        name: "onSelect",
        type: "(detection: Detection) => void",
        description: "Called when a tracked detection (with an id) is activated via click, Enter, or Space.",
      },
      {
        name: "labels",
        type: "Record<string, string>",
        description: "Optional display-label overrides keyed by raw model class name.",
      },
      {
        name: "className",
        type: "string",
        description: "Additional CSS classes applied to the SVG root.",
      },
    ],
    usage: `import { useRef } from "react"
import { DetectionOverlay } from "@/components/ui/detection-overlay"
import { useVideoDetections } from "@/hooks/use-video-detections"

export function IntersectionFeed() {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const detections = useVideoDetections(videoRef, { mode: "recorded", frames })
  return (
    <div className="relative aspect-video bg-black">
      <video ref={videoRef} src="/traffic.mp4" className="h-full w-full object-contain" muted />
      <DetectionOverlay media={videoRef} detections={detections} fit="contain" />
    </div>
  )
}`,
    accessibility: [
      "Only detections with a stable id receive keyboard focus so focus never jumps between arbitrary objects.",
      "Selected boxes switch to corner brackets and high-contrast solid label backgrounds instead of relying on color alone.",
      "No motion transition is added to box coordinates so boxes stay locked to moving objects.",
    ],
  },
  {
    slug: "privacy-mask",
    title: "Privacy Mask",
    mode: "shared",
    domains: [
      "Traffic & Parking",
      "Security & Perimeter",
      "Field Repair & Inspection",
      "Retail & Warehouse",
    ],
    summary:
      "UI-level solid or blur redaction over faces and license plates with hold-over persistence when a detector flickers.",
    whenToUse: [
      "Redacting detected faces and license plates by default in review or demo interfaces.",
      "Preventing brief frame flickers from exposing a face when a detector drops tracking for a few frames.",
    ],
    whenNotToUse: [
      "As a security boundary: UI masking runs in the browser after the unredacted video has already been downloaded.",
      "For facial identification or personal watchlists.",
    ],
    notes: [
      "UI masking is NOT security: the original unmasked video still reaches the browser. Production systems requiring compliance must redact media on the server before streaming.",
      "Privacy Mask can only cover what your model detects (plus holdMs persistence). If your detector misses a face or plate entirely, it remains visible.",
    ],
    props: [
      {
        name: "media",
        type: "RefObject<HTMLVideoElement | HTMLImageElement | null>",
        description: "Ref to the underlying video or image element.",
      },
      {
        name: "detections",
        type: "Detection[]",
        description: "Current frame detections; labels matching `labels` are masked.",
      },
      {
        name: "fit",
        type: '"contain" | "cover" | "fill"',
        default: '"contain"',
        description: "Matches the CSS object-fit mode of the media element.",
      },
      {
        name: "labels",
        type: "string[]",
        default: '["face", "plate"]',
        description: "Detection labels covered by the mask.",
      },
      {
        name: "mode",
        type: '"solid" | "blur"',
        default: '"solid"',
        description: "Opaque solid block (recommended default) or backdrop blur with automatic solid fallback.",
      },
      {
        name: "padding",
        type: "number",
        default: "0.1",
        description: "Fractional expansion applied to each side of the box.",
      },
      {
        name: "holdMs",
        type: "number",
        default: "1000",
        description: "Milliseconds to retain a mask after a detection disappears.",
      },
      {
        name: "className",
        type: "string",
        description: "Additional CSS classes applied to the mask container.",
      },
    ],
    usage: `<div className="relative aspect-video bg-black">
  <video ref={videoRef} src="/street.mp4" className="h-full w-full object-contain" muted />
  <PrivacyMask media={videoRef} detections={detections} mode="solid" holdMs={1000} />
</div>`,
    accessibility: [
      "Container is marked aria-hidden since masks redact visual regions rather than exposing interactive controls.",
      "Automatically falls back from blur to opaque solid when CSS backdrop-filter is unsupported.",
    ],
  },
  {
    slug: "class-filter",
    title: "Class Filter",
    mode: "shared",
    domains: [
      "Traffic & Parking",
      "Retail & Warehouse",
      "Construction & PPE",
      "Manufacturing QC",
    ],
    summary:
      "Toggle detected classes and confidence threshold using a deny-list so newly appearing labels remain visible.",
    whenToUse: [
      "Letting operators hide noisy classes and raise the confidence cutoff in real time.",
      "Working with open-vocabulary or multi-class models where new labels appear mid-stream.",
    ],
    whenNotToUse: [
      "When an operator must pick a single exclusive category (use a radio group instead).",
      "For post-hoc analytics filtering inside reporting dashboards.",
    ],
    props: [
      {
        name: "classes",
        type: "{ label: string; count: number }[]",
        description: "Detected classes and counts, typically derived with `labelCounts()`.",
      },
      {
        name: "value",
        type: "DetectionFilter",
        description: "Current `{ hidden, minConfidence }` filter state.",
      },
      {
        name: "onChange",
        type: "(filter: DetectionFilter) => void",
        description: "Called whenever a class is toggled or the confidence slider changes.",
      },
      {
        name: "labels",
        type: "ClassFilterLabels",
        description: "Override heading, Select all button, empty-selection message, slider label, and class names.",
      },
      {
        name: "className",
        type: "string",
        description: "Additional CSS classes applied to the card wrapper.",
      },
    ],
    usage: `const [filter, setFilter] = useState<DetectionFilter>({ hidden: [], minConfidence: 0.5 })
const visible = filterDetections(detections, filter)
return <ClassFilter classes={labelCounts(detections)} value={filter} onChange={setFilter} />`,
    accessibility: [
      "Uses native HTML checkboxes and range inputs with associated labels and Arrow-key 0.05 stepping.",
      "Displays an explicit empty-state message and one-click Select all recovery when all classes are hidden.",
    ],
  },
  {
    slug: "adapters",
    title: "Adapters",
    mode: "shared",
    domains: [
      "Traffic & Parking",
      "Manufacturing QC",
      "Security & Perimeter",
      "Robotics & Drones",
    ],
    summary:
      "Pure TypeScript converters turning Ultralytics YOLO and Roboflow Supervision JSON outputs into normalized SightUI detections.",
    whenToUse: [
      "Ingesting `result.summary()` JSON from Ultralytics YOLO (axis-aligned or rotated OBB).",
      "Ingesting `sv.JSONSink` frame rows from Roboflow Supervision.",
    ],
    whenNotToUse: [
      "Running model inference in the browser (SightUI consumes JSON outputs from your model).",
    ],
    props: [
      {
        name: "rows",
        type: "unknown",
        description: "Raw JSON array exported by YOLO `result.summary()` or Supervision `JSONSink`.",
      },
      {
        name: "opts",
        type: "Size | { normalized: true } | SupervisionOptions",
        description: "Source pixel dimensions `{ width, height }` (or `{ normalized: true }` for YOLO) plus `{ fps, frameKey, classNames, defaultConfidence }` for Supervision.",
      },
    ],
    usage: `import { fromUltralytics, fromSupervision } from "@/lib/sightui-adapters"

const detections = fromUltralytics(yoloRows, { width: 1920, height: 1080 })
const frames = fromSupervision(svRows, { width: 1920, height: 1080, fps: 25 })`,
    accessibility: [
      "Throws `DetectionFormatError` with exact field path and actionable fix when pixels vs 0–1 coordinates are mixed up.",
    ],
  },
  {
    slug: "vision-answer",
    title: "Vision Answer",
    mode: "shared",
    domains: [
      "Security & Perimeter",
      "Field Repair & Inspection",
      "Food, Plants & Healthcare",
      "Automotive & Glasses",
    ],
    summary:
      "Ask a vision-language model about camera footage, display explicit uncertainty, and jump straight to supporting frames.",
    whenToUse: [
      "Letting users ask natural-language questions over recorded clips or live scenes.",
      "Surfacing timestamped frame evidence chips that seek a video player when clicked.",
    ],
    whenNotToUse: [
      "Open-ended general text chat unrelated to camera footage or visual evidence.",
    ],
    props: [
      {
        name: "state",
        type: '"idle" | "looking" | "answered" | "error"',
        description: "Current request lifecycle state.",
      },
      {
        name: "data",
        type: "VisionAnswerData",
        description: "Question, answer text, certainty (`sure` | `unsure`), and evidence frames.",
      },
      {
        name: "onAsk",
        type: "(question: string) => void",
        description: "Called with trimmed non-empty question when submitted.",
      },
      {
        name: "onEvidence",
        type: "(evidence: Evidence) => void",
        description: "Called when the user clicks a timestamped evidence chip.",
      },
      {
        name: "onRetry",
        type: "() => void",
        description: "Optional retry handler displayed in the error banner.",
      },
      {
        name: "suggestions",
        type: "string[]",
        description: "Quick prompt chips tailored to the domain.",
      },
      {
        name: "errorMessage",
        type: "string",
        description: "Custom message shown when `state` is `error`.",
      },
      {
        name: "labels",
        type: "VisionAnswerLabels",
        description: "Override placeholder, buttons, uncertainty badge, and empty-evidence copy.",
      },
      {
        name: "className",
        type: "string",
        description: "Additional CSS classes applied to the card wrapper.",
      },
    ],
    usage: `<VisionAnswer
  state="answered"
  data={{
    question: "When did the white truck leave the lot?",
    answer: "The white truck exited the north gate at 1:23.",
    certainty: "sure",
    evidence: [{ time: 83, cameraId: "lot-north" }],
  }}
  onAsk={handleAsk}
  onEvidence={(ev) => seekTo(ev.time)}
/>`,
    accessibility: [
      "Announces loading state once via a single polite live region without locking or clearing the user's input on error.",
      "Renders answers strictly as plain text nodes so model output cannot inject HTML.",
    ],
  },
  {
    slug: "camera-tile",
    title: "Camera Tile",
    mode: "watch",
    domains: [
      "Security & Perimeter",
      "Traffic & Parking",
      "Retail & Warehouse",
      "Construction & PPE",
    ],
    summary:
      "Single camera stream frame showing stream name, semantic status badge, IANA-timezone clock, and offline retry.",
    whenToUse: [
      "Displaying live, recording, connecting, delayed, or offline camera feeds.",
      "Showing accurate wall-clock timestamps across camera sites in different time zones.",
    ],
    whenNotToUse: [
      "Static media cards that do not carry live stream health or latency.",
    ],
    props: [
      {
        name: "name",
        type: "string",
        description: "Camera label shown in the top-left badge.",
      },
      {
        name: "status",
        type: '"loading" | "live" | "recording" | "delayed" | "offline"',
        description: "Current stream health state rendered with icon dot and text.",
      },
      {
        name: "children",
        type: "ReactNode",
        description: "Video element, canvas, or overlay composition inside the 16:9 frame.",
      },
      {
        name: "timestamp",
        type: "string",
        description: "ISO 8601 timestamp formatted in `timeZone`.",
      },
      {
        name: "timeZone",
        type: "string",
        default: '"UTC"',
        description: "IANA time zone string such as `Asia/Ho_Chi_Minh`.",
      },
      {
        name: "latencyMs",
        type: "number",
        description: "Delay in milliseconds displayed when `status` is `delayed`.",
      },
      {
        name: "onRetry",
        type: "() => void",
        description: "Displays a Retry button over dimmed media when `status` is `offline`.",
      },
      {
        name: "labels",
        type: "CameraTileLabels",
        description: "Custom text overrides for all five statuses and Retry button.",
      },
      {
        name: "className",
        type: "string",
        description: "Additional CSS classes applied to the tile root.",
      },
    ],
    usage: `<CameraTile name="Gate North" status="delayed" latencyMs={4000} timestamp="2026-12-24T01:00:00Z" timeZone="Asia/Ho_Chi_Minh">
  <video src="/gate.mp4" className="h-full w-full object-cover" muted />
</CameraTile>`,
    accessibility: [
      "Every stream status pairs a colored dot with explicit text and tabular numerals.",
      "Offline retry button meets 44px touch targets on mobile viewports.",
    ],
  },
  {
    slug: "camera-grid",
    title: "Camera Grid",
    mode: "watch",
    domains: [
      "Security & Perimeter",
      "Traffic & Parking",
      "Retail & Warehouse",
      "Construction & PPE",
    ],
    summary:
      "Paginated 1, 4, or 9-camera monitoring wall with per-cell error isolation and keyboard expand/collapse.",
    whenToUse: [
      "Monitoring 4 to dozens of camera tiles cleanly without rendering all streams simultaneously.",
      "Isolating a crashing video decoder in one cell so neighboring feeds stay visible.",
    ],
    whenNotToUse: [
      "A single standalone camera view (use Camera Tile directly).",
    ],
    props: [
      {
        name: "cameras",
        type: "{ id: string; label: string; content: ReactNode }[]",
        description: "Ordered list of camera cells to paginate across the grid.",
      },
      {
        name: "layout",
        type: "1 | 4 | 9",
        description: "Number of slots per page.",
      },
      {
        name: "labels",
        type: "CameraGridLabels",
        description: "Custom empty slot, pagination, expand, collapse, and error fallback labels.",
      },
      {
        name: "className",
        type: "string",
        description: "Additional CSS classes applied to the grid container.",
      },
    ],
    usage: `<CameraGrid
  layout={4}
  cameras={streams.map((s) => ({
    id: s.id,
    label: s.name,
    content: <CameraTile name={s.name} status={s.status} />,
  }))}
/>`,
    accessibility: [
      "Pressing Enter on Expand isolates a single feed; pressing Escape returns to the grid and restores focus to that cell's Expand button.",
      "Each cell sits inside an isolated ErrorBoundary so one stream error never blanks the rest of the wall.",
    ],
  },
  {
    slug: "event-list",
    title: "Event List",
    mode: "watch",
    domains: [
      "Security & Perimeter",
      "Traffic & Parking",
      "Retail & Warehouse",
      "Food, Plants & Healthcare",
    ],
    summary:
      "Real-time chronological alert feed that freezes scroll position while operators inspect older events.",
    whenToUse: [
      "Showing incoming safety, fall, intrusion, or traffic events alongside live camera feeds.",
      "Preventing live events from jumping the list while an operator is scrolled down.",
    ],
    whenNotToUse: [
      "Multi-column analytical report tables or CSV export dashboards.",
    ],
    props: [
      {
        name: "events",
        type: "CameraEvent[]",
        description: "Array of events sorted newest-first automatically.",
      },
      {
        name: "loading",
        type: "boolean",
        default: "false",
        description: "Displays fixed-height skeleton placeholders while loading.",
      },
      {
        name: "cameraNames",
        type: "Record<string, string>",
        description: "Human-readable camera names keyed by `cameraId`.",
      },
      {
        name: "typeLabels",
        type: "Record<string, string>",
        description: "Human-readable event type labels keyed by `type`.",
      },
      {
        name: "timeZone",
        type: "string",
        default: '"UTC"',
        description: "IANA time zone for event timestamps.",
      },
      {
        name: "selectedId",
        type: "string | null",
        default: "null",
        description: "Currently selected event ID.",
      },
      {
        name: "onSelect",
        type: "(event: CameraEvent) => void",
        description: "Called on click or Enter/Space selection.",
      },
      {
        name: "emptyMessage",
        type: "string",
        default: '"No events yet"',
        description: "Shown when there are no events to display.",
      },
      {
        name: "labels",
        type: "EventListLabels",
        description: "Custom severity, new-events pill, and missing-snapshot labels.",
      },
      {
        name: "className",
        type: "string",
        description: "Additional CSS classes applied to the container.",
      },
    ],
    usage: `<EventList
  events={events}
  cameraNames={{ "cam-1": "Nursing Wing B" }}
  typeLabels={{ fall: "Possible fall detected" }}
  onSelect={setSelectedEvent}
/>`,
    accessibility: [
      "Implements roving-tabindex listbox navigation with ArrowUp, ArrowDown, and Enter.",
      "Floating new-events banner avoids shifting visible rows when scrolled down.",
    ],
  },
  {
    slug: "capture-guide",
    title: "Capture Guide",
    mode: "aim",
    domains: [
      "Field Repair & Inspection",
      "Food, Plants & Healthcare",
      "Retail & Warehouse",
      "Manufacturing QC",
    ],
    summary:
      "Handheld camera reticle with permission recovery, progress ring/bar, and debounced alignment coaching.",
    whenToUse: [
      "Guiding phone users to frame a damaged part, meal, plant leaf, or inspection surface.",
      "Handling camera permission prompts, denials, and missing-hardware states cleanly.",
    ],
    whenNotToUse: [
      "Fixed overhead CCTV streams where the user does not aim the camera.",
    ],
    props: [
      {
        name: "state",
        type: '"requesting" | "denied" | "unavailable" | "aligning" | "ready"',
        description: "Current camera permission or alignment stage.",
      },
      {
        name: "hint",
        type: '"move-closer" | "move-back" | "center" | "hold-still" | "more-light"',
        description: "Live alignment guidance shown during `aligning`.",
      },
      {
        name: "shape",
        type: '"rect" | "square" | "circle"',
        default: '"rect"',
        description: "Guide reticle geometry.",
      },
      {
        name: "progress",
        type: "number",
        description: "Capture readiness fraction from 0 to 1.",
      },
      {
        name: "onRetry",
        type: "() => void",
        description: "Retry callback rendered when permission is denied.",
      },
      {
        name: "labels",
        type: "CaptureGuideLabels",
        description: "Custom copy for permission, ready, retry, and hint messages.",
      },
      {
        name: "children",
        type: "ReactNode",
        description: "Camera preview `<video>` stream beneath the reticle.",
      },
      {
        name: "className",
        type: "string",
        description: "Additional CSS classes applied to the container.",
      },
    ],
    usage: `<CaptureGuide state="aligning" hint="move-closer" shape="rect" progress={0.6}>
  <video ref={videoRef} autoPlay playsInline muted className="h-full w-full object-cover" />
</CaptureGuide>`,
    accessibility: [
      "Debounces rapid alignment hint updates before announcing to screen readers so speech is not spammed.",
      "Ready state always pairs color change with explicit 'Got it' text.",
    ],
  },
  {
    slug: "machine-status",
    title: "Machine Status",
    mode: "supervise",
    domains: [
      "Robotics & Drones",
      "Retail & Warehouse",
      "Construction & PPE",
      "Automotive & Glasses",
    ],
    summary:
      "Supervisory console card showing what an autonomous robot, drone, or vehicle is doing, next step, approval gates, and stop.",
    whenToUse: [
      "Showing human supervisors what a delivery robot, inspection drone, or autonomous machine is about to do.",
      "Gating ambiguous situations behind timed Approve/Deny prompts.",
    ],
    whenNotToUse: [
      "Targeting, aiming, or weapon control interfaces for combat robots.",
      "As a certified hardware safety or industrial emergency-stop replacement.",
    ],
    notes: [
      "Not a safety device: the UI Stop button sends an application command and does NOT replace certified physical E-stop hardware or safety-rated control systems.",
    ],
    props: [
      {
        name: "name",
        type: "string",
        description: "Machine or robot identifier.",
      },
      {
        name: "mode",
        type: '"auto" | "awaiting" | "manual" | "stopped" | "lost"',
        description: "Current supervisory autonomy state.",
      },
      {
        name: "doing",
        type: "string",
        description: "Plain-language summary of what the machine is doing right now.",
      },
      {
        name: "next",
        type: "string",
        description: "Upcoming planned action displayed after 'Next:'.",
      },
      {
        name: "reason",
        type: "string",
        description: "Reason shown when `mode` is `stopped`.",
      },
      {
        name: "request",
        type: "MachineRequest",
        description: "Pending `{ id, title, detail, expiresAt }` approval prompt.",
      },
      {
        name: "onApprove",
        type: "(id: string) => void",
        description: "Called with `request.id` when the operator clicks Approve.",
      },
      {
        name: "onDeny",
        type: "(id: string) => void",
        description: "Called with `request.id` when the operator clicks Deny.",
      },
      {
        name: "onStop",
        type: "() => void",
        description: "Immediately triggers stop without confirmation.",
      },
      {
        name: "lastSeen",
        type: "string",
        description: "ISO 8601 timestamp displayed when connection is lost.",
      },
      {
        name: "battery",
        type: "number",
        description: "Battery percentage displayed with tabular numerals.",
      },
      {
        name: "latencyMs",
        type: "number",
        description: "Telemetry link latency in milliseconds.",
      },
      {
        name: "labels",
        type: "MachineStatusLabels",
        description: "Custom copy for modes, actions, and lost-connection stop warning.",
      },
      {
        name: "className",
        type: "string",
        description: "Additional CSS classes applied to the card wrapper.",
      },
    ],
    usage: `<MachineStatus
  name="Warehouse-Bot-04"
  mode="awaiting"
  doing="Paused at aisle 3 intersection"
  next="Deliver tote to packing bay"
  request={{ id: "req-12", title: "Confirm clear path", detail: "Person detected near pallet rack" }}
  onApprove={handleApprove}
  onDeny={handleDeny}
  onStop={handleStop}
/>`,
    accessibility: [
      "Expired requests disable Approve/Deny and surface an explicit Expired badge.",
      "When connection is lost, Approve is disabled while Stop remains clickable with 'Stop (may not reach the machine)'.",
    ],
  },
  {
    slug: "glance-cue",
    title: "Glance Cue",
    mode: "glance",
    domains: [
      "Automotive & Glasses",
      "Field Repair & Inspection",
      "Robotics & Drones",
    ],
    summary:
      "Single glanceable HUD cue (>=32px, <=5 words, priority-ordered, auto-dismissing) for vehicle and smart-glasses webviews.",
    whenToUse: [
      "Surfacing one critical directional prompt (blind spot, sign translation, hands-free step) while eyes are busy.",
      "Prototyping webview or HUD interfaces for vehicles and smart glasses.",
    ],
    whenNotToUse: [
      "Dense logs, forms, or multi-item lists (use Event List instead).",
      "As a certified automotive ADAS warning or safety system.",
    ],
    notes: [
      "Not a safety device: Glance Cue is a web/webview UI indicator and does NOT replace certified automotive ADAS hardware or safety instrumentation.",
      "Designed for web, webview, and browser prototypes; native CarPlay, Android Auto, and headset SDKs are out of scope for v1.",
    ],
    props: [
      {
        name: "cues",
        type: "Cue[]",
        description: "Active cue candidates; only the highest-priority non-dismissed cue renders.",
      },
      {
        name: "infoMs",
        type: "number",
        default: "4000",
        description: "Milliseconds before `info` cues auto-dismiss.",
      },
      {
        name: "cautionMs",
        type: "number",
        default: "6000",
        description: "Milliseconds before `caution` cues auto-dismiss.",
      },
      {
        name: "labels",
        type: "GlanceCueLabels",
        description: "Custom screen-reader direction and level labels.",
      },
      {
        name: "className",
        type: "string",
        description: "Additional CSS classes applied to the HUD pill.",
      },
    ],
    usage: `<GlanceCue
  cues={[{ id: "bs-1", text: "Cyclist right", level: "urgent", direction: "right" }]}
/>`,
    accessibility: [
      "Uses `role='alert'` for urgent hazards and `role='status'` for info/caution.",
      "Always pairs directional arrows with screen-reader text and warns in dev when cues exceed five words.",
    ],
  },
  ...SCENE_COMPONENTS,
  ...OVERLAY_COMPONENTS,
  ...PANEL_COMPONENTS,
]

export function getComponentBySlug(slug: string): ComponentDoc | undefined {
  return components.find((c) => c.slug === slug)
}
