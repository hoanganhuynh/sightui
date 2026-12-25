import type { CameraEvent, Detection, DetectionFrame } from "@/registry/sightui/lib/sightui"
import type { CaptureHint, CaptureState } from "@/registry/sightui/ui/capture-guide"
import type { MachineMode } from "@/registry/sightui/ui/machine-status"
import type { Cue } from "@/registry/sightui/ui/glance-cue"
import { HERO_FRAMES } from "@/content/hero-tracks"
import { PRIVACY_FRAMES } from "@/content/privacy-tracks"
import { SCENE_DETECTIONS } from "@/content/scene-detections"

export type CameraKind = "cctv" | "phone" | "robot" | "drone" | "vehicle" | "glasses"
export type Sector = "fixed" | "phone" | "mobility"

export const CAMERA_LABELS: Record<CameraKind, string> = {
  cctv: "CCTV",
  phone: "Phone",
  robot: "Robot",
  drone: "Drone",
  vehicle: "Vehicle",
  glasses: "Smart glasses",
}

export const SECTOR_LABELS: Record<Sector, string> = {
  fixed: "Fixed cameras & CCTV",
  phone: "Phone cameras",
  mobility: "Vehicles, robots & wearables",
}

export type Insight = {
  level: "info" | "warning" | "critical" | "ok"
  title: string
  detail: string
}

export type UseCaseScene =
  | { type: "overlay"; detections: Detection[]; insights: Insight[] }
  | {
      type: "capture"
      state: CaptureState
      hint: CaptureHint
      progress: number
      shape?: "rect" | "square" | "circle"
      checklist: { label: string; done: boolean }[]
    }
  | {
      type: "answer"
      detections: Detection[]
      question: string
      answer: string
      certainty: "sure" | "unsure"
      evidence: { time: number; cameraId?: string }[]
    }
  | {
      type: "machine"
      detections: Detection[]
      name: string
      mode: MachineMode
      doing: string
      next: string
      battery: number
      latencyMs: number
      request?: { id: string; title: string; detail: string }
    }
  | { type: "glance"; detections: Detection[]; cue: Cue; reason: string }
  | { type: "privacy"; detections: Detection[] }
  | { type: "events"; detections: Detection[]; events: CameraEvent[]; typeLabels: Record<string, string>; cameraNames: Record<string, string> }

export type UseCase = {
  slug: string
  title: string
  tagline: string
  sector: Sector
  camera: CameraKind
  industry: string
  device: string
  image: string
  imageAlt: string
  video?: { mp4: string; webm?: string }
  frames?: DetectionFrame[]
  aspect: "video" | "photo"
  problem: string
  withoutAi: string
  withAi: string
  workflow: { title: string; detail: string }[]
  outcomes: string[]
  value: string
  components: string[]
  backend: string
  scene: UseCaseScene
}

const heroFrame = (HERO_FRAMES[24]?.detections ?? []).filter((d) => d.confidence >= 0.5)
const heroVideoFrames: DetectionFrame[] = HERO_FRAMES.map((frame) => ({
  time: frame.time,
  detections: frame.detections.filter((d) => d.confidence >= 0.5),
}))

const ev = (
  id: string,
  cameraId: string,
  type: string,
  severity: CameraEvent["severity"],
  status: CameraEvent["status"],
  startedAt: string,
  snapshotUrl?: string
): CameraEvent => ({ id, cameraId, type, severity, status, startedAt, snapshotUrl, detections: [] })

export const useCases: UseCase[] = [
  /* ───────────────────────── Fixed cameras & CCTV ───────────────────────── */
  {
    slug: "smart-traffic-signals",
    title: "Smart traffic signals",
    tagline: "Time traffic lights to real vehicle density and protect pedestrians at the crossing.",
    sector: "fixed",
    camera: "cctv",
    industry: "Traffic & Parking",
    device: "Existing junction cameras + edge AI box at the signal cabinet",
    image: "/demo/hero-intersection.webp",
    imageAlt: "Overhead CCTV view of a city intersection with a car, a box truck, and two pedestrians",
    video: { mp4: "/demo/hero-traffic.mp4", webm: "/demo/hero-traffic.webm" },
    frames: heroVideoFrames,
    aspect: "video",
    problem:
      "Fixed light cycles waste green time on empty roads while queues build elsewhere, and operators only learn about near-misses from complaints.",
    withoutAi: "Operators watch dozens of junctions and the lights run on a fixed timer.",
    withAi: "“South crosswalk occupied — extend pedestrian phase 6 s” while queue lengths re-time each approach.",
    workflow: [
      { title: "Capture", detail: "Junction cameras stream to an edge box at the signal cabinet." },
      { title: "Detect", detail: "Model counts vehicles per approach and tracks pedestrians on crossings." },
      { title: "Decide", detail: "SightUI shows queue length per approach and the proposed phase change." },
      { title: "Act", detail: "Controller applies the change; operators see why it happened." },
    ],
    outcomes: [
      "Queue length per approach, not a wall of boxes",
      "Pedestrian conflicts surface as one card with the evidence frame",
      "Every signal change is explained in plain words",
    ],
    value: "Fewer idle red lights, safer crossings, and a clear audit trail for every timing change.",
    components: ["detection-overlay", "class-filter", "event-list", "camera-grid"],
    backend: "Python · YOLO + ByteTrack on edge box, results over WebSocket",
    scene: {
      type: "overlay",
      detections: heroFrame,
      insights: [
        { level: "warning", title: "South crosswalk occupied", detail: "Extend pedestrian phase by 6 s" },
        { level: "info", title: "Westbound: 1 truck, 1 car", detail: "Queue short — give green to northbound" },
        { level: "ok", title: "No red-light violations this cycle", detail: "Evidence clips kept for 24 h" },
      ],
    },
  },
  {
    slug: "natural-language-security",
    title: "Security that understands context",
    tagline: "Tell a courier from a trespasser, and search hours of footage by typing a sentence.",
    sector: "fixed",
    camera: "cctv",
    industry: "Security & Perimeter",
    device: "Gate and perimeter cameras + vision-language search service",
    image: "/demo/cam-gate.webp",
    imageAlt: "Logistics yard exit gate with a white box truck passing a raised barrier",
    aspect: "video",
    problem:
      "Motion alarms fire for dogs and falling leaves, so guards ignore them. When something does happen, finding it means scrubbing hours of video.",
    withoutAi: "Motion alerts every few minutes, and hours of scrubbing to find one event.",
    withAi: "Type “white truck leaving after 2 pm” and jump straight to the clip.",
    workflow: [
      { title: "Capture", detail: "Gate cameras record continuously." },
      { title: "Detect", detail: "Vision-language model labels who and what passes, with context." },
      { title: "Decide", detail: "SightUI shows the answer with honest certainty and evidence chips." },
      { title: "Act", detail: "One click seeks the player to the exact moment." },
    ],
    outcomes: [
      "Plain-language search instead of timeline scrubbing",
      "Uncertain answers say “Not sure” instead of guessing",
      "Couriers and residents don't trigger the same alert as climbers",
    ],
    value: "Guards trust alerts again, and investigations take minutes instead of hours.",
    components: ["vision-answer", "camera-tile", "detection-overlay", "event-list"],
    backend: "Python · VLM search API returning VisionAnswerData JSON",
    scene: {
      type: "answer",
      detections: SCENE_DETECTIONS.gate,
      question: "Find the white box truck leaving the yard after 2 pm",
      answer: "The white box truck passed the north exit barrier at 14:23:08. The driver showed a badge at the booth; no one else left on foot.",
      certainty: "sure",
      evidence: [{ time: 51788, cameraId: "gate-north" }],
    },
  },
  {
    slug: "senior-care-virtual-nurse",
    title: "Virtual nurse for seniors",
    tagline: "Notice early warning signs — not just falls — while keeping video private.",
    sector: "fixed",
    camera: "cctv",
    industry: "Food, Plants & Healthcare",
    device: "Edge AI cameras that keep only skeletons and states, never raw video",
    image: "/demo/cam-nursing.webp",
    imageAlt: "Senior living corridor camera with resident room doors",
    aspect: "video",
    problem:
      "Alarms usually fire after something bad has happened. Families and staff need earlier signs: slower walking, missed medicine, too long in the bathroom.",
    withoutAi: "Night staff see an empty corridor and miss that a resident left their room.",
    withAi: "“Room 104 door open 6 min — resident not back” pinned at the top, with a voice check-in first.",
    workflow: [
      { title: "Capture", detail: "Edge cameras keep pose and state only, on the device." },
      { title: "Detect", detail: "Model learns each resident's routine and spots changes." },
      { title: "Decide", detail: "SightUI raises a calm event; a voice check-in runs first." },
      { title: "Act", detail: "No reply in 15 s: call family, share a summary, contact care." },
    ],
    outcomes: [
      "Rooms needing a check are pinned with the corridor name",
      "Early signs (slower gait, missed medicine) logged before they become falls",
      "Only skeletons and states leave the device",
    ],
    value: "Earlier help for residents, calmer nights for staff, and privacy for families.",
    components: ["event-list", "camera-tile", "camera-grid", "privacy-mask"],
    backend: "Edge device · ONNX pose model posting CameraEvent JSON",
    scene: {
      type: "events",
      detections: SCENE_DETECTIONS.nursing,
      events: [
        ev("ev-104", "wing-b", "out-of-room", "warning", "new", "2026-12-24T19:10:05Z", "/demo/cam-nursing.webp"),
        ev("ev-med", "room-112", "medicine", "info", "new", "2026-12-24T13:02:00Z", "/demo/cam-nursing.webp"),
        ev("ev-gait", "wing-a", "gait", "info", "confirmed", "2026-12-24T09:40:00Z", "/demo/cam-nursing.webp"),
      ],
      typeLabels: {
        "out-of-room": "Out of room 6 min",
        medicine: "Medicine not taken",
        gait: "Walking slower",
      },
      cameraNames: { "wing-b": "Wing B corridor", "room-112": "Room 112", "wing-a": "Wing A corridor" },
    },
  },
  {
    slug: "construction-safety-progress",
    title: "Construction safety & progress",
    tagline: "Understand dangerous situations, not just hardhats, and compare the site to the BIM model.",
    sector: "fixed",
    camera: "cctv",
    industry: "Construction & PPE",
    device: "Wide-angle site cameras + BIM 3D model",
    image: "/demo/construction-traffic.webp",
    imageAlt: "Construction site gate with a white pickup, a yellow utility truck, a worker in a hardhat, cones and pallets",
    aspect: "video",
    problem:
      "Supervisors can't watch every zone, and progress reports rely on manual walk-throughs. Real danger is contextual: a worker behind a reversing truck, welding near fuel, someone in a crane's blind spot.",
    withoutAi: "A guard sees a yard with trucks and people, and must judge risk alone.",
    withAi: "“Worker-3 is 4 m behind the utility truck — warn driver” plus PPE status per person.",
    workflow: [
      { title: "Capture", detail: "Wide cameras cover gates, lifts and work zones." },
      { title: "Detect", detail: "Model finds people, PPE, vehicles, hot work and hazards." },
      { title: "Decide", detail: "SightUI combines them into one contextual warning." },
      { title: "Act", detail: "Siren and speaker trigger in that zone; daily BIM progress report." },
    ],
    outcomes: [
      "Contextual warnings name the person, vehicle and zone",
      "PPE checked per person, not per frame",
      "Daily “Zone B slab, level 5: 2 days behind” progress note",
    ],
    value: "Fewer serious accidents and transparent progress for owners, without 24/7 site staff.",
    components: ["detection-overlay", "class-filter", "event-list", "camera-tile"],
    backend: "Golang · ONNX worker streaming DetectionFrame over SSE",
    scene: {
      type: "overlay",
      detections: SCENE_DETECTIONS.construction,
      insights: [
        { level: "critical", title: "Worker-3 is 4 m behind the utility truck", detail: "Sound zone speaker, warn driver" },
        { level: "ok", title: "Worker-3: hardhat and vest confirmed", detail: "PPE compliant" },
        { level: "info", title: "Daily BIM check", detail: "Zone B slab L5 — 2 days behind plan" },
      ],
    },
  },
  {
    slug: "retail-store-operations",
    title: "Retail store operations",
    tagline: "Open lanes before queues form, restock shelves early, and catch checkout mistakes.",
    sector: "fixed",
    camera: "cctv",
    industry: "Retail & Warehouse",
    device: "Ceiling cameras over checkout and aisles",
    image: "/demo/cam-retail.webp",
    imageAlt: "Overhead supermarket camera showing shoppers queuing at a checkout lane",
    aspect: "video",
    problem:
      "Managers learn about queues and empty shelves from complaints. They need live counts, dwell areas, and a prompt to act.",
    withoutAi: "Managers see a busy store and react after customers complain.",
    withAi: "“Lane 2 queue: 4 people — open lane 3” with one tap to act.",
    workflow: [
      { title: "Capture", detail: "Ceiling cameras over checkout and aisles." },
      { title: "Detect", detail: "People counted per zone; shelf gaps detected." },
      { title: "Decide", detail: "SightUI compares against staffing and restock rules." },
      { title: "Act", detail: "Staff get a watch or headset ping with the exact lane or shelf." },
    ],
    outcomes: [
      "One number per lane instead of raw boxes",
      "Restock prompts before the shelf is empty",
      "People are counted, never identified",
    ],
    value: "Shorter waits, fuller shelves, and less shrink at checkout.",
    components: ["detection-overlay", "camera-grid", "event-list", "privacy-mask"],
    backend: "Rust · axum service publishing per-zone counts",
    scene: {
      type: "overlay",
      detections: SCENE_DETECTIONS.retail,
      insights: [
        { level: "warning", title: "Lane 2 queue: 4 people", detail: "Above threshold of 3 — open lane 3" },
        { level: "info", title: "Snacks aisle shelf 40% empty", detail: "Restock before the evening rush" },
        { level: "ok", title: "Basket count matches scanned items", detail: "No checkout mismatch" },
      ],
    },
  },
  {
    slug: "fnb-loss-control",
    title: "F&B loss control & service speed",
    tagline: "Match every drink made against the POS, and nudge staff when tables wait.",
    sector: "fixed",
    camera: "cctv",
    industry: "Retail & Warehouse",
    device: "Existing CCTV + one on-site AI box",
    image: "/demo/fnb-bar.webp",
    imageAlt: "Overhead camera above a café bar counter with drinks being prepared",
    aspect: "video",
    problem:
      "Ingredients go missing between the bar and the till, queues build silently, and managers can't be everywhere.",
    withoutAi: "Owner rewatches footage hoping to spot why stock doesn't match sales.",
    withAi: "“10 drinks made, 8 receipts — clip flagged” sent to the manager automatically.",
    workflow: [
      { title: "Capture", detail: "Bar and floor cameras feed an on-site AI box." },
      { title: "Detect", detail: "Each drink recognised by size and topping; tables tracked." },
      { title: "Decide", detail: "SightUI matches drinks to POS receipts in real time." },
      { title: "Act", detail: "Mismatches flagged with a clip; staff nudged on their watch." },
    ],
    outcomes: [
      "Drinks without receipts flagged with the exact clip",
      "Queue over 5 or table uncleared for 3 min: staff nudge",
      "End-of-day question: “When did customers wait longest?”",
    ],
    value: "Less ingredient loss, less pressure on store managers, faster table turns.",
    components: ["detection-overlay", "event-list", "vision-answer", "camera-grid"],
    backend: "Golang · AI box joining detections with POS webhooks",
    scene: {
      type: "overlay",
      detections: SCENE_DETECTIONS.fnb,
      insights: [
        { level: "critical", title: "10 drinks made, 8 receipts (14:00–14:15)", detail: "Clip flagged to manager" },
        { level: "warning", title: "Table 6 uncleared for 4 min", detail: "Nudge sent to floor staff watch" },
        { level: "info", title: "Queue peaked at 7 people at 12:20", detail: "Bottleneck: milk steaming station" },
      ],
    },
  },
  {
    slug: "factory-quality-control",
    title: "Factory line quality control",
    tagline: "Catch the defective unit before it leaves the line.",
    sector: "fixed",
    camera: "cctv",
    industry: "Manufacturing QC",
    device: "Overhead line camera + industrial PC",
    image: "/demo/factory-qc.webp",
    imageAlt: "Overhead conveyor of white bottles with blue caps, one bottle missing its cap",
    aspect: "video",
    problem: "Operators can't inspect every unit at line speed. They need the defect highlighted early enough to reject it.",
    withoutAi: "Operator watches identical bottles fly past.",
    withAi: "The one missing cap is boxed and the reject is counted.",
    workflow: [
      { title: "Capture", detail: "Overhead camera above the conveyor." },
      { title: "Detect", detail: "Model checks every unit for the defect." },
      { title: "Decide", detail: "SightUI marks the defective unit and counts rejects." },
      { title: "Act", detail: "Operator confirms the reject or flags a false alarm." },
    ],
    outcomes: [
      "Defective unit highlighted among identical items",
      "False alarms flagged to retrain the model",
      "Line status visible at a glance",
    ],
    value: "Fewer defects shipped and a feedback loop that keeps the model honest.",
    components: ["detection-overlay", "event-list", "camera-tile"],
    backend: "Golang · industrial PC running ONNX at line speed",
    scene: {
      type: "overlay",
      detections: [],
      insights: [
        { level: "critical", title: "Missing cap detected", detail: "Reject unit at station 3" },
        { level: "ok", title: "Line running", detail: "Caps verified on all other units" },
        { level: "info", title: "Confidence threshold 0.80", detail: "Adjust in class filter" },
      ],
    },
  },
  {
    slug: "ev-parking-fire-watch",
    title: "Parking garage & EV charging fire watch",
    tagline: "Spot overheating batteries minutes before smoke reaches the ceiling detector.",
    sector: "fixed",
    camera: "cctv",
    industry: "Security & Perimeter",
    device: "Standard + low-cost thermal cameras in garages and charging bays",
    image: "/demo/parking-ev.webp",
    imageAlt: "Apartment basement parking with electric scooters and a car at charging points",
    aspect: "video",
    problem:
      "By the time smoke reaches a ceiling detector, a battery fire is already large. Garages need an earlier signal and a pinpoint location.",
    withoutAi: "Nobody watches the garage at 3 am until the smoke alarm sounds.",
    withAi: "“Charger 12: battery at 78 °C and rising — power cut, guard notified.”",
    workflow: [
      { title: "Capture", detail: "Thermal + standard cameras over each charging bay." },
      { title: "Detect", detail: "Model watches heat trends and sparks per battery pack." },
      { title: "Decide", detail: "SightUI raises a critical event with the exact bay." },
      { title: "Act", detail: "Cut that charger, unlock the nearest exit, alert guards and management." },
    ],
    outcomes: [
      "Heat rise caught early with the exact bay number",
      "Automatic actions shown so guards know what already happened",
      "Entry/exit snapshots settle scrape disputes",
    ],
    value: "Lower risk of devastating garage fires and less 24/7 monitoring staff.",
    components: ["event-list", "camera-grid", "camera-tile", "detection-overlay"],
    backend: "Rust · thermal stream analyser posting CameraEvent JSON",
    scene: {
      type: "events",
      detections: [],
      events: [
        ev("ev-heat", "bay-12", "heat", "critical", "new", "2026-12-24T20:03:10Z", "/demo/parking-ev.webp"),
        ev("ev-cut", "bay-12", "power-cut", "warning", "confirmed", "2026-12-24T20:03:12Z", "/demo/parking-ev.webp"),
        ev("ev-scrape", "ramp-b2", "scrape", "info", "new", "2026-12-24T18:41:00Z", "/demo/parking-ev.webp"),
      ],
      typeLabels: {
        heat: "Battery 78 °C, rising",
        "power-cut": "Charger cut off",
        scrape: "Possible scrape",
      },
      cameraNames: { "bay-12": "Charging bay 12", "ramp-b2": "Ramp B2" },
    },
  },
  {
    slug: "ecommerce-packing-check",
    title: "E-commerce packing check",
    tagline: "Verify every item in the box without scanning each barcode.",
    sector: "fixed",
    camera: "cctv",
    industry: "Retail & Warehouse",
    device: "Camera above each packing station",
    image: "/demo/packing-station.webp",
    imageAlt: "Top-down camera over a packing table with an open box and products",
    aspect: "video",
    problem:
      "Wrong sizes and missing gifts cause returns and disputes, and scanning every item slows packers on sale days.",
    withoutAi: "Packer scans each barcode and still misses the free gift.",
    withAi: "Light turns red: “Missing 1 gift, size M expected” before the box is taped.",
    workflow: [
      { title: "Capture", detail: "Camera above the packing table." },
      { title: "Detect", detail: "Model recognises and counts each item." },
      { title: "Decide", detail: "SightUI compares with the order lines in real time." },
      { title: "Act", detail: "Red light on mismatch; a 15 s packing clip is saved per order." },
    ],
    outcomes: [
      "Mismatches caught before taping",
      "Type an order ID to get its packing clip",
      "No handheld scanner needed",
    ],
    value: "Faster packing on sale days, fewer wrong shipments, and disputes settled with evidence.",
    components: ["detection-overlay", "capture-guide", "vision-answer", "event-list"],
    backend: "Golang · OMS webhook + on-station detector",
    scene: {
      type: "capture",
      state: "aligning",
      hint: "center",
      progress: 0.7,
      checklist: [
        { label: "T-shirt, size M, black", done: true },
        { label: "Phone case, clear", done: true },
        { label: "Free gift: tote bag", done: false },
      ],
    },
  },
  {
    slug: "kitchen-hygiene-waste",
    title: "Kitchen hygiene & food waste",
    tagline: "Gentle hygiene reminders at the prep table and real data on what diners leave.",
    sector: "fixed",
    camera: "cctv",
    industry: "Food, Plants & Healthcare",
    device: "Cameras over prep tables and the tray-return area",
    image: "/demo/kitchen-prep.webp",
    imageAlt: "Overhead camera above a commercial kitchen prep table with cutting boards",
    aspect: "video",
    problem: "Hygiene slips happen in seconds, and kitchens guess portion sizes without knowing what gets thrown away.",
    withoutAi: "Chef finds out about a hygiene slip during an inspection.",
    withAi: "“Raw-meat board used for salad — swap to green board” said quietly on the kitchen speaker.",
    workflow: [
      { title: "Capture", detail: "Cameras above prep tables and tray return." },
      { title: "Detect", detail: "Gloves, board colours and leftover food recognised." },
      { title: "Decide", detail: "SightUI turns slips into short reminders and waste into a daily note." },
      { title: "Act", detail: "Speaker reminder now; menu adjustment next week." },
    ],
    outcomes: [
      "Glove and board mix-ups caught as they happen",
      "Leftovers estimated per dish, per day",
      "“Braised fish 35% left on Tuesday lunch” style notes for the chef",
    ],
    value: "Consistent hygiene across every branch and less food thrown away.",
    components: ["detection-overlay", "event-list", "vision-answer"],
    backend: "Python · edge detector + daily summary job",
    scene: {
      type: "overlay",
      detections: [],
      insights: [
        { level: "warning", title: "Raw-meat board used for vegetables", detail: "Reminder played on kitchen speaker" },
        { level: "ok", title: "Gloves on at cooked-food station", detail: "All staff compliant" },
        { level: "info", title: "Braised fish: 35% left at Tuesday lunch", detail: "Suggest smaller portion" },
      ],
    },
  },
  {
    slug: "pet-health-watch",
    title: "Pet health watch",
    tagline: "Notice the subtle changes pets hide until they're seriously ill.",
    sector: "fixed",
    camera: "cctv",
    industry: "Food, Plants & Healthcare",
    device: "Home camera or one camera per pet-hotel room",
    image: "/demo/pet-cat.webp",
    imageAlt: "Home camera view of a cat near a litter box and food bowl",
    aspect: "video",
    problem: "Cats and dogs hide illness. Owners and pet hotels need early signs, not just cute clips.",
    withoutAi: "Owner checks the app at lunch and sees a cat sleeping.",
    withAi: "“4 litter-box visits in 2 h with little output — possible urinary blockage, see vet.”",
    workflow: [
      { title: "Capture", detail: "Camera covers bowl, bed and litter area." },
      { title: "Detect", detail: "Model learns each pet's normal routine." },
      { title: "Decide", detail: "SightUI flags changes: straining, scratching, limping, skipped meals." },
      { title: "Act", detail: "Owner gets a short clip summary to show the vet." },
    ],
    outcomes: [
      "Routine changes flagged with a clip summary",
      "Pet hotels share daily wellbeing notes with owners",
      "Best moments of the day collected automatically",
    ],
    value: "Earlier vet visits and trust from owners who treat pets like family.",
    components: ["event-list", "camera-tile", "vision-answer"],
    backend: "Mobile app · on-device classifier + cloud summary",
    scene: {
      type: "events",
      detections: [],
      events: [
        ev("ev-litter", "home-cam", "litter", "warning", "new", "2026-12-24T15:20:00Z", "/demo/pet-cat.webp"),
        ev("ev-meal", "home-cam", "meal", "info", "new", "2026-12-24T12:05:00Z", "/demo/pet-cat.webp"),
      ],
      typeLabels: { litter: "Litter box ×4, little output", meal: "Lunch skipped" },
      cameraNames: { "home-cam": "Living room" },
    },
  },
  {
    slug: "vocational-training-coach",
    title: "Hands-on training assistant",
    tagline: "Check every student's hand technique, step by step, in real time.",
    sector: "fixed",
    camera: "cctv",
    industry: "Field Repair & Inspection",
    device: "High-angle camera over each practice bench (or a phone on a stand)",
    image: "/demo/training-bench.webp",
    imageAlt: "Top-down camera over a training bench where a student assembles an electronics kit",
    aspect: "video",
    problem: "One instructor can't watch 20–30 students. Mistakes in order or grip go unnoticed until the end.",
    withoutAi: "Instructor walks between benches and catches some mistakes.",
    withAi: "“Step 3 before step 2 — disinfect first” appears on the student's screen immediately.",
    workflow: [
      { title: "Capture", detail: "Camera above each bench." },
      { title: "Detect", detail: "Hands, tools and step order tracked." },
      { title: "Decide", detail: "SightUI compares against the reference procedure." },
      { title: "Act", detail: "Instant correction now; skills score at the end of class." },
    ],
    outcomes: [
      "Wrong step order flagged immediately",
      "Tool angle and grip checked per student",
      "Per-student skill summary at the end of the session",
    ],
    value: "Bigger classes with consistent standards and less one-to-one supervision.",
    components: ["capture-guide", "event-list", "detection-overlay"],
    backend: "Python · hand-pose model + procedure checker",
    scene: {
      type: "capture",
      state: "aligning",
      hint: "center",
      progress: 0.5,
      checklist: [
        { label: "Step 1 · Wear ESD strap", done: true },
        { label: "Step 2 · Solder resistor R4", done: false },
        { label: "Step 3 · Inspect joints under light", done: false },
      ],
    },
  },
  {
    slug: "sports-ai-referee",
    title: "AI line judge & highlights",
    tagline: "Call in/out on community courts and send every player a highlight reel.",
    sector: "fixed",
    camera: "cctv",
    industry: "Retail & Warehouse",
    device: "2–4 wide cameras on the court + player app",
    image: "/demo/sports-court.webp",
    imageAlt: "Wide camera view of a pickleball court with players mid-rally",
    aspect: "video",
    problem: "Community courts argue over line calls, and players spend hours cutting their own videos.",
    withoutAi: "Players argue about the line and record matches on a phone.",
    withAi: "“OUT by 2 cm” replay on the court screen, and a 60 s highlight reel after the match.",
    workflow: [
      { title: "Capture", detail: "Fixed cameras cover the whole court." },
      { title: "Detect", detail: "Ball trajectory and bounce point tracked." },
      { title: "Decide", detail: "SightUI shows in/out with the bounce replay." },
      { title: "Act", detail: "Highlights auto-cut and sent to each player." },
    ],
    outcomes: [
      "Line calls with a replay everyone can see",
      "Auto highlights with the scoreboard",
      "Extra paid service for court owners",
    ],
    value: "More revenue per court hour and a pro-level experience for players.",
    components: ["detection-overlay", "glance-cue", "event-list"],
    backend: "Rust · ball tracker on edge GPU",
    scene: {
      type: "overlay",
      detections: [],
      insights: [
        { level: "critical", title: "OUT by 2 cm — baseline", detail: "Replay shown on court screen" },
        { level: "info", title: "Rally of 18 shots", detail: "Added to highlight reel" },
        { level: "ok", title: "Score 9–7", detail: "Synced to player app" },
      ],
    },
  },
  {
    slug: "street-privacy-monitoring",
    title: "Privacy-first street monitoring",
    tagline: "Review public spaces with faces and plates masked by default.",
    sector: "fixed",
    camera: "cctv",
    industry: "Security & Perimeter",
    device: "Street cameras + server-side redaction for storage",
    image: "/demo/privacy-street.webp",
    imageAlt: "Street camera with a pedestrian on the sidewalk and a parked sedan",
    video: { mp4: "/demo/privacy-street.mp4", webm: "/demo/privacy-street.webm" },
    frames: PRIVACY_FRAMES,
    aspect: "video",
    problem: "City teams need footage for safety reviews but must not expose identities to every operator.",
    withoutAi: "Every operator sees every face and plate.",
    withAi: "Faces and plates masked by default; unmasking is a deliberate, logged action.",
    workflow: [
      { title: "Capture", detail: "Street camera with redaction on the server for storage." },
      { title: "Detect", detail: "Face and plate detectors run on every frame." },
      { title: "Decide", detail: "SightUI masks them, holding the mask through detector flicker." },
      { title: "Act", detail: "Unmasking requires a reason and is logged." },
    ],
    outcomes: [
      "Faces and plates masked by default",
      "Mask holds for 1 s when the detector misses a frame",
      "Clear reminder that UI masking is not storage redaction",
    ],
    value: "Useful safety footage without exposing residents' identities.",
    components: ["privacy-mask", "detection-overlay", "camera-tile"],
    backend: "Server-side redaction + SightUI masking in the browser",
    scene: { type: "privacy", detections: SCENE_DETECTIONS.privacy },
  },

  /* ───────────────────────── Phone cameras ───────────────────────── */
  {
    slug: "appliance-repair-coach",
    title: "Appliance repair coach",
    tagline: "Point the phone at the machine; AI names the part and guides each step.",
    sector: "phone",
    camera: "phone",
    industry: "Field Repair & Inspection",
    device: "Any phone camera + live visual AI",
    image: "/demo/repair-appliance.webp",
    imageAlt: "Phone view inside an opened espresso machine showing a brass solenoid valve",
    aspect: "photo",
    problem:
      "Home visits for simple fixes are expensive, and users don't know which part is which. The phone should frame the part, name it, and show the next action.",
    withoutAi: "User sends blurry photos to support and waits for a technician.",
    withAi: "“Turn the brass valve on the left a quarter turn… good, now check the seal.”",
    workflow: [
      { title: "Capture", detail: "User points the phone at the open panel." },
      { title: "Detect", detail: "Model identifies the machine model and the part." },
      { title: "Decide", detail: "SightUI coaches framing until the part is sharp." },
      { title: "Act", detail: "Step-by-step checklist, power-off first." },
    ],
    outcomes: [
      "Framing hints stop blurry photos",
      "Part named with a confidence level",
      "Safety steps in order, power-off first",
    ],
    value: "Brands cut home-visit costs; customers fix simple issues the same day.",
    components: ["capture-guide", "vision-answer", "detection-overlay"],
    backend: "Mobile app · on-device model, cloud VLM fallback",
    scene: {
      type: "capture",
      state: "ready",
      hint: "hold-still",
      progress: 1,
      checklist: [
        { label: "Unplug the machine and wait 10 minutes", done: true },
        { label: "Turn the left brass nut a quarter turn", done: true },
        { label: "Check the rubber seal for tears", done: false },
      ],
    },
  },
  {
    slug: "physio-rehab-coach",
    title: "Home physiotherapy coach",
    tagline: "Measure joint angles live and send weekly progress to the doctor.",
    sector: "phone",
    camera: "phone",
    industry: "Food, Plants & Healthcare",
    device: "Phone on a table + pose estimation",
    image: "/demo/physio-knee.webp",
    imageAlt: "Phone camera view of a person doing a seated knee extension exercise at home",
    aspect: "video",
    problem: "Patients do exercises wrong at home, and doctors only see progress at the next appointment.",
    withoutAi: "Patient follows a paper sheet and hopes the form is right.",
    withAi: "“Knee reached 72° — aim for 90°. Keep your back straight.”",
    workflow: [
      { title: "Capture", detail: "Phone placed on a table facing the patient." },
      { title: "Detect", detail: "Pose model measures joint angles in real time." },
      { title: "Decide", detail: "SightUI compares with the prescribed range." },
      { title: "Act", detail: "Instant correction; weekly chart to the doctor." },
    ],
    outcomes: [
      "Live joint angle with the target range",
      "Form corrections as they happen",
      "Weekly progress chart shared with the clinician",
    ],
    value: "Fewer follow-up visits and better adherence at home.",
    components: ["capture-guide", "glance-cue", "event-list"],
    backend: "Mobile app · MediaPipe / Core ML pose",
    scene: {
      type: "capture",
      state: "aligning",
      hint: "move-back",
      progress: 0.72,
      checklist: [
        { label: "Rep 1 · knee 68°", done: true },
        { label: "Rep 2 · knee 72° (target 90°)", done: true },
        { label: "Rep 3 · keep back straight", done: false },
      ],
    },
  },
  {
    slug: "orchard-crop-doctor",
    title: "Orchard crop doctor & yield forecast",
    tagline: "Spot disease earlier, spray only where needed, and count fruit before harvest.",
    sector: "phone",
    camera: "phone",
    industry: "Food, Plants & Healthcare",
    device: "Solar-powered field cameras + the farmer's phone",
    image: "/demo/plant-leaf.webp",
    imageAlt: "Phone close-up of a tomato leaf with brown ring-shaped spots",
    aspect: "photo",
    problem:
      "Disease spreads before it's visible, whole fields get sprayed, and yield is guessed when negotiating with traders.",
    withoutAi: "Farmer sends a photo to a group chat and waits for opinions.",
    withAi: "Likely cause in seconds, honest “Not sure — take one more photo”, and spray only zone C.",
    workflow: [
      { title: "Capture", detail: "Farmer sweeps the phone over leaves; field cameras watch 24/7." },
      { title: "Detect", detail: "Model reads tiny colour changes and pest density." },
      { title: "Decide", detail: "SightUI shows the likely cause with certainty." },
      { title: "Act", detail: "Targeted spraying; fruit count forecast before harvest." },
    ],
    outcomes: [
      "Uncertain results flagged, not hidden",
      "Spray zones instead of whole-field spraying",
      "Fruit count and size forecast a month before harvest",
    ],
    value: "Earlier disease control, less chemical use, and better price negotiation.",
    components: ["capture-guide", "vision-answer", "detection-overlay"],
    backend: "Python · FastAPI classifier + VLM explanation",
    scene: {
      type: "answer",
      detections: [],
      question: "What is causing these brown spots?",
      answer: "Ring-shaped brown spots with yellow edges look like early blight. Take one more photo of the underside of the leaf to confirm.",
      certainty: "unsure",
      evidence: [{ time: 3, cameraId: "leaf-photo" }],
    },
  },
  {
    slug: "insurance-60s-claim",
    title: "Car insurance claim in 60 seconds",
    tagline: "Film the damage, verify it's live, measure it, and show a payout on screen.",
    sector: "phone",
    camera: "phone",
    industry: "Field Repair & Inspection",
    device: "Driver's phone + dashcam footage",
    image: "/demo/insurance-damage.webp",
    imageAlt: "Phone photo of a dented and scratched rear bumper on a silver hatchback",
    aspect: "video",
    problem: "Drivers wait hours for an assessor after a minor scrape, and insurers fight photo fraud.",
    withoutAi: "Driver waits at the roadside for an assessor.",
    withAi: "Live-capture check passes, dent measured, payout shown — accept or book a garage.",
    workflow: [
      { title: "Capture", detail: "Driver films a slow circle around the damage." },
      { title: "Detect", detail: "Liveness check, then damage size and part." },
      { title: "Decide", detail: "SightUI shows each required angle and the estimate." },
      { title: "Act", detail: "Accept payout or book a garage in one tap." },
    ],
    outcomes: [
      "Checklist completes only with usable, live shots",
      "Damage boxed and measured for the adjuster",
      "Plate masked before photos leave the phone UI",
    ],
    value: "Lower assessment cost, less fraud, and a much faster experience for drivers.",
    components: ["capture-guide", "detection-overlay", "privacy-mask"],
    backend: "Mobile app · on-device liveness, Go claims API",
    scene: {
      type: "capture",
      state: "aligning",
      hint: "move-closer",
      progress: 0.6,
      checklist: [
        { label: "Live capture verified (not a gallery photo)", done: true },
        { label: "Rear bumper close-up", done: false },
        { label: "Wide shot with surroundings", done: false },
      ],
    },
  },
  {
    slug: "clinic-treatment-tracking",
    title: "Spa & dental treatment tracking",
    tagline: "Capture the same angle and light every visit, and show measured improvement.",
    sector: "phone",
    camera: "phone",
    industry: "Food, Plants & Healthcare",
    device: "Clinic tablet camera + standard light",
    image: "/demo/clinic-skin.webp",
    imageAlt: "Tablet camera close-up of a cheek under standard clinic lighting",
    aspect: "photo",
    problem: "Consultations rely on gut feeling, and before/after photos are taken at different angles and light.",
    withoutAi: "Before/after photos taken in different light, so progress is a matter of opinion.",
    withAi: "Guide matches last visit's angle; “pigmentation area −18% since visit 1” shown as a chart.",
    workflow: [
      { title: "Capture", detail: "Tablet guides the exact same angle and distance." },
      { title: "Detect", detail: "Model measures pores, pigmentation or bite alignment." },
      { title: "Decide", detail: "SightUI compares with the previous visit." },
      { title: "Act", detail: "Client receives a progress chart." },
    ],
    outcomes: [
      "Same framing every visit",
      "Measured change, not opinion",
      "Shareable progress chart for the client",
    ],
    value: "More trust in treatment plans and higher rebooking.",
    components: ["capture-guide", "vision-answer"],
    backend: "Tablet app · on-device measurement, no identity matching",
    scene: {
      type: "capture",
      state: "aligning",
      hint: "center",
      progress: 0.8,
      shape: "circle",
      checklist: [
        { label: "Match visit 1 angle", done: true },
        { label: "Standard light detected", done: true },
        { label: "Hold still for 2 s", done: false },
      ],
    },
  },
  {
    slug: "hotel-room-inspection",
    title: "Hotel & rental room inspection",
    tagline: "A 30-second video checks the minibar, finds left items, and approves the deposit.",
    sector: "phone",
    camera: "phone",
    industry: "Retail & Warehouse",
    device: "Housekeeping or guest phone at check-out",
    image: "/demo/hotel-room.webp",
    imageAlt: "Phone view of a hotel room with a bed, side table, and minibar",
    aspect: "video",
    problem: "Hosts manage many rooms remotely and can't verify cleaning, minibar use, or damage quickly.",
    withoutAi: "Host drives over to inspect, or trusts the cleaner's word.",
    withAi: "“Minibar: 2 waters used · charger left under bed · new scratch on desk.”",
    workflow: [
      { title: "Capture", detail: "Staff or guest pans the room for 30 seconds." },
      { title: "Detect", detail: "Model compares with the reference room state." },
      { title: "Decide", detail: "SightUI lists differences with photo evidence." },
      { title: "Act", detail: "Approve the deposit or create a repair task." },
    ],
    outcomes: [
      "Minibar and left items listed automatically",
      "Cleaning standard checked against the reference",
      "New damage flagged with a photo",
    ],
    value: "Remote control over many rooms and faster turnovers between guests.",
    components: ["capture-guide", "vision-answer", "event-list"],
    backend: "Mobile app · VLM diff against reference photos",
    scene: {
      type: "answer",
      detections: [],
      question: "What changed since the reference photos?",
      answer: "Two bottled waters used from the minibar, a phone charger left under the bed, and a new scratch on the desk corner.",
      certainty: "sure",
      evidence: [{ time: 12, cameraId: "checkout-video" }],
    },
  },

  /* ───────────────────── Vehicles, robots & wearables ───────────────────── */
  {
    slug: "fleet-driver-safety",
    title: "Fleet safety assistant",
    tagline: "Road-facing cues for drivers and safety scoring for fleet managers.",
    sector: "mobility",
    camera: "vehicle",
    industry: "Automotive & Glasses",
    device: "Two-way dashcam (road + cabin) + driver's phone",
    image: "/demo/car-dashcam.webp",
    imageAlt: "Dashcam view of a city street with a cyclist in the right bike lane",
    aspect: "video",
    problem:
      "Drivers can't read dashboards while turning, and fleet managers only hear about risky driving after an accident.",
    withoutAi: "Driver sees a busy street and checks mirrors.",
    withAi: "One cue — “Cyclist right” — exactly when turning, then it clears.",
    workflow: [
      { title: "Capture", detail: "Road and cabin cameras." },
      { title: "Detect", detail: "Cyclists, gaps, blind spots and attention tracked." },
      { title: "Decide", detail: "SightUI shows only the most urgent cue." },
      { title: "Act", detail: "Monthly safety score per driver for insurance talks." },
    ],
    outcomes: [
      "One cue at a time, five words or fewer",
      "Direction shown by arrow and text, not colour alone",
      "Safety score built from gaps, blind spots and attention",
    ],
    value: "Fewer incidents and data to negotiate fleet insurance.",
    components: ["glance-cue", "detection-overlay", "event-list"],
    backend: "Vehicle ECU · C++ / Rust perception, webview HUD",
    scene: {
      type: "glance",
      detections: SCENE_DETECTIONS.dashcam,
      cue: { id: "bs-1", text: "Cyclist right", level: "urgent", direction: "right" },
      reason: "Cyclist 3 m right · closing while turning",
    },
  },
  {
    slug: "glasses-sign-translation",
    title: "Smart glasses translation",
    tagline: "Translate the sign or menu you're looking at — only what matters.",
    sector: "mobility",
    camera: "glasses",
    industry: "Automotive & Glasses",
    device: "Smart glasses + companion phone app",
    image: "/demo/glasses-street.webp",
    imageAlt: "First-person smart glasses view of a European street with a No Entry sign",
    aspect: "video",
    problem: "Travellers don't want subtitles everywhere. They need the one sign that changes what they should do.",
    withoutAi: "Traveller sees a sign they can’t read.",
    withAi: "“No entry ahead” appears briefly where they’re looking.",
    workflow: [
      { title: "Capture", detail: "Glasses camera follows the wearer's view." },
      { title: "Detect", detail: "OCR and sign classifier read the sign." },
      { title: "Decide", detail: "SightUI turns it into a short instruction." },
      { title: "Act", detail: "Cue appears briefly, then clears." },
    ],
    outcomes: [
      "Short, actionable translation instead of raw OCR",
      "Cue disappears automatically",
      "No face recognition of passers-by",
    ],
    value: "Confident travel without staring at a phone.",
    components: ["glance-cue", "vision-answer"],
    backend: "Companion app · on-device OCR",
    scene: {
      type: "glance",
      detections: SCENE_DETECTIONS.glasses,
      cue: { id: "sign-1", text: "No entry ahead", level: "info", direction: "ahead" },
      reason: "Sign read with high confidence · one-way street",
    },
  },
  {
    slug: "warehouse-robot-supervision",
    title: "Warehouse robot supervision",
    tagline: "Let robots ask permission when the aisle is blocked.",
    sector: "mobility",
    camera: "robot",
    industry: "Robotics & Drones",
    device: "Robot forward camera + remote operator console",
    image: "/demo/warehouse-robot.webp",
    imageAlt: "Forward camera of a warehouse robot facing an aisle partly blocked by a pallet",
    aspect: "video",
    problem: "Robots stop when something unusual blocks the aisle. Operators need to see why and decide in one tap.",
    withoutAi: "Operator sees a stopped robot and a camera feed, with no idea why.",
    withAi: "Robot says what blocks it, proposes a detour, and asks for approval.",
    workflow: [
      { title: "Capture", detail: "Robot's forward camera and lidar." },
      { title: "Detect", detail: "Planner flags a pallet and a person in the path." },
      { title: "Decide", detail: "SightUI shows the proposed detour and asks for approval." },
      { title: "Act", detail: "Operator approves, denies, or stops." },
    ],
    outcomes: [
      "Robot intent in plain words",
      "Approval requests expire instead of executing late",
      "Stop always one tap away (not a certified E-stop)",
    ],
    value: "One operator supervises a whole fleet with confidence.",
    components: ["machine-status", "detection-overlay", "camera-tile"],
    backend: "Rust · ROS 2 bridge over WebSocket",
    scene: {
      type: "machine",
      detections: [],
      name: "AMR-07",
      mode: "awaiting",
      doing: "Stopped 6 m before a pallet in aisle 14",
      next: "Detour through aisle 15, then resume pick route",
      battery: 76,
      latencyMs: 42,
      request: { id: "detour-14", title: "Approve detour via aisle 15", detail: "Pallet blocks 60% of aisle · worker 18 m ahead" },
    },
  },
  {
    slug: "drone-solar-inspection",
    title: "Drone solar farm inspection",
    tagline: "Find cracked panels from the air and dispatch a crew.",
    sector: "mobility",
    camera: "drone",
    industry: "Robotics & Drones",
    device: "Inspection drone + ground station",
    image: "/demo/drone-solar.webp",
    imageAlt: "Top-down drone view of solar panel rows with one cracked panel",
    aspect: "video",
    problem: "Inspecting thousands of panels on foot takes days. The team needs the few panels that actually need work.",
    withoutAi: "Thousands of panel photos to review one by one.",
    withAi: "Only cracked panels are flagged, each with row and position.",
    workflow: [
      { title: "Capture", detail: "Drone flies a grid at fixed altitude." },
      { title: "Detect", detail: "Defect model flags cracked or soiled panels." },
      { title: "Decide", detail: "SightUI shows each defect with row and position." },
      { title: "Act", detail: "Crew gets a work order with the evidence photo." },
    ],
    outcomes: [
      "Only defective panels highlighted",
      "Each defect tied to a row and position",
      "Drone status and link quality visible in flight",
    ],
    value: "Inspections in hours instead of days.",
    components: ["detection-overlay", "machine-status", "event-list"],
    backend: "Python · defect model on GPU, results via REST",
    scene: {
      type: "overlay",
      detections: [],
      insights: [
        { level: "critical", title: "Cracked panel · row 7, position 12", detail: "Create work order" },
        { level: "info", title: "Drone D-2 at 35 m", detail: "Battery 64% · link good" },
        { level: "ok", title: "Rows 1–6 inspected", detail: "No defects" },
      ],
    },
  },
]

export function getUseCase(slug: string): UseCase | undefined {
  return useCases.find((u) => u.slug === slug)
}
