import type { BodyPose, BodyPoseName } from "@/registry/sightui/lib/body-pose"
import type { BodyJointNote, MuscleLoad } from "@/registry/sightui/ui/body-map-3d"
import type { DriveObject, DriveView3DProps, DriveZone } from "@/registry/sightui/ui/drive-view-3d"
import type { HeatField3DProps, HeatPin, HeatSpot } from "@/registry/sightui/ui/heat-field-3d"
import type { SiteCamera, SiteIncident, SiteMover, SitePlan } from "@/registry/sightui/ui/site-map-3d"

export type Phase = 1 | 2 | 3
export type Words = [en: string, vi: string]

/** Swaps the text fields of a component's data for a pair of languages. */
type Bilingual<T, K extends keyof T> = Omit<T, K> & { [P in K]?: Words }
/** Appears from a phase on, and may change in later ones, so the 3D view follows what the camera knows. */
export type Timed<T> = T & { from?: Phase; p2?: Partial<T>; p3?: Partial<T> }

export type SceneView3D = { title: Words } & (
  | {
      kind: "body"
      poses: [BodyPoseName | BodyPose, BodyPoseName | BodyPose, BodyPoseName | BodyPose]
      facing?: "front" | "back" | "left" | "right" | "three-quarter"
      focus?: "full" | "upper" | "lower"
      loads?: Timed<MuscleLoad>[]
      joints?: Timed<Bilingual<BodyJointNote, "text">>[]
    }
  | {
      kind: "heat"
      surface: NonNullable<HeatField3DProps["surface"]>
      aspect?: number
      palette?: "ice" | "fire"
      legend: [low: Words, high: Words]
      spots: Timed<HeatSpot>[]
      pins?: Timed<Bilingual<HeatPin, "title" | "detail">>[]
    }
  | {
      kind: "site"
      plan: SitePlan
      cameras?: SiteCamera[]
      incidents?: Timed<Bilingual<SiteIncident, "title" | "detail">>[]
      movers?: Timed<Bilingual<SiteMover, "label">>[]
    }
  | {
      kind: "drive"
      lanes: NonNullable<DriveView3DProps["lanes"]>
      speed: number
      bend?: number
      isScanning?: boolean
      objects: Timed<Bilingual<DriveObject, "title" | "detail">>[]
      zones?: Timed<DriveZone>[]
      route?: Timed<NonNullable<DriveView3DProps["route"]>>
    }
)

const WALKING: BodyPose = {
  spine: 3, hipLeft: 26, kneeLeft: 8, ankleLeft: 6, hipRight: -14, kneeRight: 24, ankleRight: 14,
  shoulderLeft: -16, shoulderRight: 20, elbowLeft: 18, elbowRight: 26, armOutLeft: 8, armOutRight: 8, hipOutLeft: 4, hipOutRight: 4,
}
const HANDS_TOGETHER: BodyPose = {
  spine: 2, shoulderLeft: 26, shoulderRight: 26, elbowLeft: 98, elbowRight: 98, armOutLeft: 7, armOutRight: 7, hipOutLeft: 5, hipOutRight: 5,
}

type Block = SitePlan["blocks"][number]
type Mark = NonNullable<SitePlan["marks"]>[number]
type Thing = NonNullable<SitePlan["things"]>[number]
const car = (x: number, z: number, turn = 0): Thing => ({ at: [x, z], kind: "car", turn })
const pillar = (x: number, z: number): Block => ({ at: [x, z], size: [0.9, 3.6, 0.9], look: "low" })
const rack = (x: number, z: number): Block => ({ at: [x, z], size: [17, 5.4, 2.5], look: "rack" })
/** Bay lines: `count` bays side by side, starting at `x`. */
const bays = (x: number, count: number, near: number, far: number, wide = 2.8): Mark[] =>
  Array.from({ length: count + 1 }, (_, i): Mark => ({ from: [x + i * wide, near], to: [x + i * wide, far], width: 0.12 }))
/** The white bars of a crossing. `across` is the way people walk. */
const crossing = (x: number, z: number, across: "x" | "z", wide = 13): Mark[] =>
  Array.from({ length: Math.round(wide / 1.3) }, (_, i): Mark => {
    const step = (i + 0.5) * 1.3 - wide / 2
    return across === "x"
      ? { from: [x + step, z - 1.5], to: [x + step, z + 1.5], width: 0.62 }
      : { from: [x - 1.5, z + step], to: [x + 1.5, z + step], width: 0.62 }
  })

const JUNCTION: SitePlan = {
  half: [40, 29],
  roads: [{ from: [-40, 0], to: [40, 0], width: 15 }, { from: [0, -29], to: [0, 29], width: 15 }],
  marks: [...crossing(0, 10.4, "x"), ...crossing(0, -10.4, "x"), ...crossing(10.4, 0, "z"), ...crossing(-10.4, 0, "z")],
  blocks: [
    { at: [-26, -19], size: [22, 15, 15] }, { at: [24, -20], size: [20, 21, 14] }, { at: [25, 19], size: [22, 5, 14] },
    { at: [-29, 19], size: [14, 4, 14] }, { at: [-15.5, 20], size: [8, 7, 13] },
  ],
  things: [
    { at: [1.2, 10], kind: "person", turn: 90 }, { at: [3, 10.9], kind: "person", turn: 90 },
    car(3.9, 16.4), { at: [3.9, 23], kind: "van" }, car(-3.9, -15.6, 180), car(-3.9, -22, 180), { at: [-19, 4], kind: "motorbike", turn: 90, hasRider: true },
  ],
}

const AISLES: SitePlan = {
  half: [24, 17],
  blocks: [-12, -7.6, 7.6, 12].flatMap((z) => [-11, 11].map((x) => rack(x, z))),
  marks: [-4.6, 4.6].map((z): Mark => ({ from: [-22, z], to: [22, z], width: 0.14 })),
  things: [{ at: [15, 2], kind: "person", turn: 270 }, { at: [0, -1.6], kind: "box" }, { at: [0.75, -1.5], kind: "box", turn: 8 }, { at: [0.3, -2.3], kind: "box" }],
}

const COLUMN_ROWS = [-3, 3.5, 10, 16]
const BUILDING_SITE: SitePlan = {
  half: [32, 23],
  blocks: [
    { at: [0, 6], size: [38, 0.6, 22], look: "low" },
    ...[-17, -8.5, 0, 8.5, 17].flatMap((x) => COLUMN_ROWS.map((z): Block => ({ at: [x, z], size: [0.8, 4.2, 0.8], look: "low" }))),
    { at: [6, 6], size: [26, 0.5, 21], look: "low", lift: 4.2 },
    ...[0, 8.5, 17].flatMap((x) => [-3, 3.5].map((z): Block => ({ at: [x, z], size: [0.7, 3, 0.7], look: "low", lift: 4.7 }))),
    { at: [-20, -13], size: [1.7, 22, 1.7], look: "low" }, { at: [-8, -13], size: [31, 0.9, 1], look: "low", lift: 20 },
    { at: [-3, -13], size: [0.22, 11, 0.22], look: "low", lift: 9 }, { at: [-3, -13], size: [5, 0.35, 0.7], look: "low", lift: 8.7 },
    { at: [18, -15], size: [7, 2.8, 3.4], look: "low" }, { at: [26, -14], size: [7, 2.8, 3.4], look: "low" },
  ],
  things: [
    { at: [-13, 1], kind: "person", turn: 90 }, { at: [-3, -11.4], kind: "person", turn: 40 }, { at: [-11, 0.6], kind: "box" }, { at: [-11.1, 1.5], kind: "box" },
    { at: [7, -15], kind: "truck", turn: 90 },
  ],
}

const EV_GARAGE: SitePlan = {
  half: [22, 15],
  marks: [...bays(-19.6, 14, -6.4, -11.6), ...bays(-19.6, 6, 6.6, 11.8), ...[-6, -4.4, -2.8, -1.2, 0.4, 2, 3.6].map((z): Mark => ({ from: [13.6, z], to: [16.4, z], width: 0.1 }))],
  blocks: [
    ...[-8.4, 2.8, 14].map((x) => pillar(x, -5)), ...[-8.4, 2.8].map((x) => pillar(x, 5.4)),
    ...[-5.2, -2, 1.2].map((z): Block => ({ at: [17.3, z], size: [0.5, 1.6, 0.9], look: "low" })), { at: [18.4, -1.2], size: [0.4, 3.2, 11], look: "low" },
  ],
  things: [
    ...[-18.2, -15.4, -9.8, -7, 1.4, 4.2, 9.8, 12.6].map((x, i) => car(x, -9, i % 3 === 1 ? 180 : 0)), { at: [-1.4, -9], kind: "van" },
    ...[-18.2, -12.6, -9.8].map((x) => car(x, 9.2)),
    ...[-5.2, -3.6, -0.4, 1.2, 2.8].map((z): Thing => ({ at: [15, z], kind: "motorbike", turn: 90 })),
  ],
}

const GARAGE_BAY = (i: number) => -23.8 + i * 2.8
const PILLAR_GARAGE: SitePlan = {
  half: [27, 19],
  marks: [...bays(-25.2, 18, 10.2, 15.6), ...bays(-25.2, 18, -10.2, -15.6)],
  blocks: [-19.6, -8.4, 2.8, 14].flatMap((x) => [-7.6, 7.6].map((z) => pillar(x, z))),
  things: [
    ...[0, 1, 3, 4, 6, 8, 11, 12, 14, 17].map((i) => car(GARAGE_BAY(i), 12.9, i % 4 === 1 ? 180 : 0)),
    ...[0, 2, 3, 5, 7, 8, 10, 13, 15, 16].map((i) => car(GARAGE_BAY(i), -12.9, i % 3 === 0 ? 180 : 0)),
    { at: [GARAGE_BAY(9), 12.9], kind: "car", tone: "info" },
  ],
}

const CURB: SitePlan = {
  half: [32, 20],
  roads: [{ from: [-32, 0], to: [32, 0], width: 13 }],
  marks: [
    ...bays(-26, 9, 4.1, 6.4, 5.8), { from: [-26, 4.1], to: [26.2, 4.1], width: 0.12 },
    ...crossing(27.5, 0, "z", 11.7),
  ],
  blocks: [
    { at: [-20, -14.5], size: [20, 11, 8] }, { at: [4, -14.5], size: [20, 15, 8] }, { at: [24, -14.5], size: [12, 9, 8] },
    { at: [-14, 15], size: [30, 3.4, 6], look: "low" }, { at: [17, 15], size: [24, 4.2, 6], look: "low" },
  ],
  things: [car(-23.1, 5.2, 90), car(-17.3, 5.2, 90), { at: [-11.5, 5.2], kind: "van", turn: 90 }, car(5.9, 5.2, 90), car(11.7, 5.2, 90), car(23.3, 5.2, 90), car(14, -2.4, 270)],
}

const YARD_GATE: SitePlan = {
  half: [32, 21],
  roads: [{ from: [-32, 4], to: [32, 4], width: 11 }],
  marks: [{ from: [12.4, -1.2], to: [12.4, 9.2], width: 0.5 }, ...bays(2, 6, -7.6, -2.6)],
  blocks: [
    { at: [-18, -13], size: [25, 8, 12] }, { at: [11, -14], size: [18, 5, 9] },
    { at: [15, 12.2], size: [3.2, 2.8, 3], look: "low" }, { at: [16.4, 9.8], size: [0.7, 1.2, 0.7], look: "low" }, { at: [16.4, 4.4], size: [0.24, 0.24, 10], look: "low", lift: 1.05 },
    { at: [-20, 15.5], size: [20, 2.2, 4], look: "low" },
  ],
  things: [car(3.4, -5), car(6.2, -5), car(14.6, -5, 180), { at: [13.2, 11], kind: "person", turn: 0 }],
}

/** The scenes where a 3D view tells you more than the camera picture alone. */
export const SCENE_VIEWS_3D: Record<string, SceneView3D> = {
  "physio-rehab-coach": {
    kind: "body", title: ["Which muscle is working", "Cơ nào đang làm việc"], poses: ["seated", "legRaise", "legRaise"], facing: "left",
    loads: [{ muscle: "quads", side: "left", load: 0.2, p2: { load: 0.82, isPinned: true } }, { muscle: "abs", load: 0.12, p2: { load: 0.3 } }],
    joints: [{ joint: "kneeLeft", text: ["166°, goal reached", "166°, đạt mục tiêu"], tone: "ok", from: 3 }],
  },
  "home-gym-coach": {
    kind: "body", title: ["Which muscles are working", "Cơ nào đang làm việc"], poses: ["squat", "squat", "squat"], facing: "three-quarter",
    loads: [
      { muscle: "quads", load: 0.35, p2: { load: 0.8, isPinned: true } }, { muscle: "glutes", load: 0.25, p2: { load: 0.64, isPinned: true } },
      { muscle: "hamstrings", load: 0.15, p2: { load: 0.42 } }, { muscle: "forearms", load: 0.2, p2: { load: 0.35 } },
    ],
    joints: [{ joint: "kneeRight", text: ["Push this knee out", "Mở gối này ra"], tone: "warn", from: 3 }],
  },
  "racket-swing-analyzer": {
    kind: "body", title: ["Where the swing gets its power", "Lực vung vợt đến từ đâu"], poses: ["swing", "swing", "swing"], facing: "three-quarter",
    loads: [
      { muscle: "obliques", load: 0.25, p2: { load: 0.66, isPinned: true } }, { muscle: "shoulders", side: "right", load: 0.3, p2: { load: 0.76, isPinned: true } },
      { muscle: "forearms", side: "right", load: 0.2, p2: { load: 0.55 } }, { muscle: "quads", load: 0.2, p2: { load: 0.4 } },
    ],
    joints: [{ joint: "elbowRight", text: ["Meet the ball 14 cm earlier", "Đón bóng sớm hơn 14 cm"], tone: "warn", from: 3 }],
  },
  "presentation-speech-coach": {
    kind: "body", title: ["Your posture on stage", "Dáng đứng khi thuyết trình"], poses: ["stand", HANDS_TOGETHER, HANDS_TOGETHER], facing: "three-quarter", focus: "upper",
    joints: [
      { joint: "back", text: ["Standing straight", "Lưng thẳng, tốt"], tone: "ok" },
      { joint: "elbowRight", text: ["Hands keep clasping", "Tay hay đan vào nhau"], tone: "warn", from: 2 },
    ],
  },
  "senior-care-virtual-nurse": {
    kind: "body", title: ["The walk, without the face", "Chỉ thấy dáng đi, không thấy mặt"], poses: ["stand", WALKING, WALKING], facing: "three-quarter",
    joints: [
      { joint: "back", text: ["Balance is steady", "Giữ thăng bằng tốt"], tone: "ok", from: 2 },
      { joint: "kneeLeft", text: ["Walking slower than usual", "Đi chậm hơn mọi khi"], tone: "warn", from: 3 },
    ],
  },
  "sports-ai-referee": {
    kind: "heat", title: ["Where the rally was played", "Bóng rơi nhiều ở đâu"], surface: "pickleball", palette: "ice", legend: [["Few shots", "Ít bóng"], ["Many", "Nhiều"]],
    spots: [
      { at: [0.2, 0.32], value: 0.55, radius: 0.08 }, { at: [0.3, 0.68], value: 0.7, radius: 0.09, p2: { value: 0.95 } }, { at: [0.7, 0.4], value: 0.62, radius: 0.08, from: 2 },
      { at: [0.8, 0.7], value: 0.66, radius: 0.08, from: 2 }, { at: [0.42, 0.45], value: 0.4, radius: 0.06, from: 2 },
    ],
    pins: [
      { id: "rally", at: [0.3, 0.68], title: ["18 shots", "18 lần chạm"], detail: ["In this rally", "Trong pha này"], from: 2 },
      { id: "out", at: [0.995, 0.34], title: ["Out by 2.4 cm", "Ra ngoài 2,4 cm"], detail: ["Past the baseline", "Qua vạch cuối sân"], tone: "critical", from: 3 },
    ],
  },
  "retail-store-operations": {
    kind: "heat", title: ["Where shoppers are standing", "Khách đang đứng ở đâu"], surface: "floor", aspect: 1.7, palette: "fire", legend: [["Quiet", "Vắng"], ["Busy", "Đông"]],
    spots: [
      { at: [0.56, 0.72], value: 0.6, radius: 0.08, p2: { value: 1 } }, { at: [0.68, 0.72], value: 0.5, radius: 0.07, p2: { value: 0.86 } },
      { at: [0.56, 0.84], value: 0.4, radius: 0.05, p2: { value: 0.6 } }, { at: [0.31, 0.7], value: 0.35, radius: 0.06 }, { at: [0.9, 0.4], value: 0.08, radius: 0.08 },
    ],
    pins: [
      { id: "till", at: [0.56, 0.72], title: ["4 people waiting", "4 khách đang chờ"], detail: ["Checkout 2", "Quầy số 2"], tone: "warn", from: 2 },
      { id: "free", at: [0.9, 0.4], title: ["Open checkout 3", "Nên mở quầy số 3"], tone: "ok", from: 3 },
    ],
  },
  "drone-solar-inspection": {
    kind: "heat", title: ["Where the damage is", "Chỗ hư nằm ở đâu"], surface: "floor", aspect: 1.9, palette: "fire", legend: [["Looks fine", "Còn tốt"], ["Damaged", "Hư hỏng"]],
    spots: [
      { at: [0.2, 0.3], value: 0.1, radius: 0.09 }, { at: [0.36, 0.74], value: 0.14, radius: 0.08 }, { at: [0.82, 0.3], value: 0.1, radius: 0.08 },
      { at: [0.62, 0.55], value: 0.3, radius: 0.05, p2: { value: 0.7 }, p3: { value: 1, radius: 0.065 } },
    ],
    pins: [{ id: "crack", at: [0.62, 0.55], title: ["Cracked panel", "Tấm pin bị nứt"], detail: ["Row 7, position 12", "Hàng 7, vị trí 12"], tone: "critical", from: 2 }],
  },
  "smart-traffic-signals": {
    kind: "site", title: ["The junction from above", "Giao lộ nhìn từ trên cao"], plan: JUNCTION,
    cameras: [{ id: "c1", at: [-10, 14.5], height: 9, heading: 62, spread: 58, range: 26 }],
    movers: [{ id: "truck", kind: "truck", path: [[36, -3.8], [20, -3.8], [8, -3.8]], label: ["Truck", "Xe tải"] }, { id: "car", kind: "car", path: [[-36, 3.8], [-10, 3.8], [-3, 3.8]], label: ["Car", "Xe con"] }],
    incidents: [
      { id: "walk", at: [2.1, 10.4], severity: 0.45, tone: "warn", title: ["2 people crossing", "2 người đang sang đường"], from: 2, p3: { tone: "ok", detail: ["6 more seconds to cross", "Thêm 6 giây để đi bộ"] } },
    ],
  },
  "warehouse-robot-supervision": {
    kind: "site", title: ["The robot's way through", "Đường đi của robot"], plan: AISLES,
    cameras: [{ id: "bot", at: [-8, 0], height: 2.4, heading: 90, spread: 62, range: 17 }],
    movers: [{ id: "amr", path: [[-22, 0], [-14, 0], [-8, 0]], label: ["AMR-07", "AMR-07"], p3: { path: [[-22, 0], [-8, 0], [-3, 2.6], [4, 2.6], [8, 0], [14, 0]], tone: "ok" } }],
    incidents: [
      { id: "pallet", at: [0, -1.6], severity: 0.5, tone: "warn", title: ["Pallet in the way", "Pallet chắn lối"], detail: ["1.8 m ahead", "Cách 1,8 m"], from: 2 },
      { id: "staff", at: [15, 2], severity: 0.2, tone: "ok", title: ["Anthony, on shift", "Ẩn, đang trong ca"], detail: ["4.2 m away", "Cách 4,2 m"], from: 2 },
    ],
  },
  "construction-safety-progress": {
    kind: "site", title: ["The site from above", "Công trường nhìn từ trên cao"], plan: BUILDING_SITE,
    cameras: [{ id: "mast", at: [-26, 15], height: 11, heading: 48, spread: 50, range: 26 }],
    incidents: [
      { id: "sparks", at: [-12, 1], severity: 0.95, title: ["Sparks near fuel drums", "Tia lửa gần thùng dễ cháy"], detail: ["Only 1.8 m apart", "Chỉ cách 1,8 m"], from: 2 },
      { id: "hook", at: [-3, -11.4], severity: 0.5, tone: "warn", title: ["Someone under the hook", "Có người dưới móc cẩu"], from: 3 },
    ],
  },
  "ev-parking-fire-watch": {
    kind: "site", title: ["The garage from above", "Hầm xe nhìn từ trên cao"], plan: EV_GARAGE,
    cameras: [{ id: "t1", at: [3, 11.5], height: 4, heading: 52, spread: 50, range: 18 }],
    incidents: [
      { id: "car", at: [-9.8, -9], severity: 0.12, tone: "ok", title: ["Cars, 34 °C", "Ô tô, 34 °C"] },
      {
        id: "scooter", at: [15, 1.2], severity: 0.45, tone: "warn", title: ["Scooter, 62 °C", "Xe điện, 62 °C"], from: 2,
        p3: { severity: 1, tone: "critical", title: ["Battery fire, 78 °C", "Cháy pin, 78 °C"], detail: ["Power is off", "Đã ngắt điện"] },
      },
    ],
  },
  "crowd-curb-parking-map": {
    kind: "site", title: ["The street from above", "Con phố nhìn từ trên cao"], plan: CURB,
    movers: [{ id: "you", kind: "car", path: [[-31, 1.6], [-20, 1.6], [-12, 1.6]], label: ["You", "Bạn"], p2: { path: [[-31, 1.6], [-14, 1.6], [-6, 1.6]] }, p3: { path: [[-31, 1.6], [-10, 1.6], [-2, 1.6]] } }],
    incidents: [
      { id: "taken", at: [-17.3, 5.2], severity: 0.15, tone: "neutral", title: ["Taken", "Đã có xe"] },
      { id: "free", at: [0.1, 5.2], severity: 0.6, tone: "ok", title: ["Free space, 5.8 m", "Chỗ trống, 5,8 m"], detail: ["Parking allowed", "Được phép đỗ"], from: 3 },
    ],
  },
  "basement-pillar-memory": {
    kind: "site", title: ["Where you left the car", "Xe của bạn ở đâu"], plan: PILLAR_GARAGE,
    incidents: [
      { id: "pillar", at: [2.8, 7.6], severity: 0.35, tone: "warn", title: ["Pillar E14", "Cột E14"], detail: ["B2, yellow zone", "Hầm B2, khu vàng"], p3: { tone: "ok" }, from: 2 },
      { id: "car", at: [1.4, 12.9], severity: 0.55, tone: "info", title: ["Your car", "Xe của bạn"] },
    ],
    movers: [{ id: "back", path: [[-25, 0], [-4, 0], [0.4, 1], [0.4, 9.6]], label: ["Way back", "Đường quay lại"], tone: "ok", from: 3 }],
  },
  "natural-language-security": {
    kind: "site", title: ["The route the truck took", "Đường xe tải đã đi"], plan: YARD_GATE,
    cameras: [{ id: "gate", at: [19.5, 11.6], height: 5.5, heading: 286, spread: 46, range: 24 }],
    movers: [{ id: "truck", kind: "truck", path: [[-31, 6.6], [-18, 6.6]], label: ["White truck", "Xe tải trắng"], p2: { path: [[-31, 6.6], [-10, 6.6], [4, 6.6]] }, p3: { path: [[-31, 6.6], [4, 6.6], [25, 6.6]], tone: "ok" } }],
    incidents: [{ id: "exit", at: [16.4, 9.8], severity: 0.5, tone: "ok", title: ["Left at 14:23", "Ra cổng lúc 14:23"], detail: ["Badge shown", "Đã trình thẻ"], from: 3 }],
  },
  "predictive-cutin-blindspot": {
    kind: "drive", title: ["The road around you", "Đường quanh xe bạn"], lanes: { count: 2, own: 1 }, speed: 32, isScanning: true,
    objects: [
      { id: "silver", kind: "car", at: [3.1, 11] }, { id: "dark", kind: "car", at: [3.1, 17.5], p2: { tone: "warn", title: ["Door opening", "Cửa xe đang mở"], detail: ["1.5 s ahead", "Trước 1,5 giây"] } },
      { id: "far", kind: "van", at: [3.1, 25] }, { id: "oncoming", kind: "car", at: [-3.5, 34], heading: 180 },
    ],
    zones: [{ id: "door", at: [1.7, 17.5], size: [1.4, 4], tone: "warn", from: 2 }],
    route: { right: -1, ahead: 25, tone: "ok", from: 3 },
  },
  "time-gated-traffic-signs": {
    kind: "drive", title: ["Which way you may go", "Bạn được đi hướng nào"], lanes: { count: 3, own: 1 }, speed: 28,
    objects: [
      ...[12, 15.5, 19, 22.5].map((ahead, i): Timed<Bilingual<DriveObject, "title" | "detail">> => ({ id: `cone${i}`, kind: "cone", at: [2.3, ahead], tone: i === 0 ? "warn" : undefined, title: i === 0 ? ["Work cones", "Cọc tiêu"] : undefined })),
      { id: "a", kind: "car", at: [-7, 40], heading: 180 }, { id: "b", kind: "car", at: [0, 44] },
    ],
    zones: [{ id: "left", at: [-3.5, 15], size: [3.1, 16], tone: "critical", from: 2 }],
    route: { right: 0, ahead: 28, tone: "ok", from: 3 },
  },
  "pothole-flood-depth": {
    kind: "drive", title: ["What is under the water", "Dưới mặt nước có gì"], lanes: { count: 2, own: 0 }, speed: 14, isScanning: true,
    objects: [{ id: "suv", kind: "car", at: [3.5, 22], p2: { tone: "warn", title: ["Water, about 28 cm", "Nước sâu khoảng 28 cm"], detail: ["Your limit is 20 cm", "Xe bạn chịu được 20 cm"] } }],
    zones: [{ id: "water", at: [2.4, 17], size: [6, 18], tone: "info" }, { id: "hole", at: [0.9, 11.5], size: [1.3, 1.7], tone: "critical", from: 2 }],
    route: { right: -1.3, ahead: 24, tone: "ok", from: 3 },
  },
  "parking-360-narrow-alley": {
    kind: "drive", title: ["The gap on each side", "Khoảng hở hai bên"], lanes: { count: 1, own: 0 }, speed: 3, isScanning: true,
    objects: [
      { id: "wall", kind: "box", at: [-1.75, 5.5], tone: "warn", title: ["14 cm", "14 cm"], detail: ["Left wall", "Tường bên trái"] },
      { id: "pillar", kind: "box", at: [1.7, 9], from: 2, tone: "critical", title: ["10 cm", "10 cm"], detail: ["Right pillar", "Cột bên phải"] },
      { id: "bike1", kind: "motorbike", at: [-1.6, 17] }, { id: "bike2", kind: "motorbike", at: [-1.6, 20] },
    ],
    route: { right: -0.15, ahead: 22, tone: "ok", from: 3 },
  },
  "night-fog-vision-boost": {
    kind: "drive", title: ["What the headlights miss", "Thứ đèn pha không thấy"], lanes: { count: 2, own: 1 }, speed: 58, isScanning: true,
    objects: [
      { id: "glare", kind: "car", at: [-3.5, 42], heading: 180, title: ["Bright lights", "Đèn chói"], p2: { title: undefined, at: [-3.5, 30] } },
      { id: "bike", kind: "bicycle", at: [2.4, 20], from: 2, tone: "warn", title: ["Cyclist", "Người đi xe đạp"], detail: ["No light", "Không có đèn"] },
    ],
    zones: [{ id: "room", at: [2.2, 20], size: [1.8, 6], tone: "warn", from: 3 }],
    route: { right: -0.5, ahead: 26, tone: "ok", from: 3 },
  },
  "sentry-smart-guard": {
    kind: "drive", title: ["Around your parked car", "Quanh chiếc xe đang đỗ"], lanes: { count: 3, own: 1 }, speed: 0, isScanning: true,
    objects: [
      { id: "passer", kind: "person", at: [-6.5, 7], heading: 90, title: ["Walking past", "Người đi ngang"], detail: ["Ignored", "Bỏ qua"], p2: { at: [-4, 11], title: undefined, detail: undefined } },
      { id: "close", kind: "person", at: [-1.9, 0.4], heading: 90, from: 2, tone: "warn", title: ["Very close", "Đứng sát xe"], p3: { tone: "critical", at: [-1.45, -0.1], title: ["Touching the handle", "Chạm tay nắm cửa"], detail: ["Clip saved", "Đã lưu clip"] } },
      { id: "next", kind: "car", at: [3.5, 0.5] },
    ],
    zones: [{ id: "side", at: [-1.7, 0], size: [1.5, 5], tone: "warn", from: 2, p3: { tone: "critical" } }],
  },
  "auto-crash-reconstruction": {
    kind: "drive", title: ["What happened, step by step", "Diễn biến từng bước"], lanes: { count: 3, own: 1 }, speed: 30,
    objects: [
      { id: "sedan", kind: "car", at: [15, 21], heading: -90, p2: { at: [6, 17], tone: "warn", title: ["White sedan", "Sedan trắng"], detail: ["Crossing from the right", "Cắt ngang từ bên phải"] }, p3: { at: [0.5, 12], tone: "critical", detail: ["In your lane, 3.0 s", "Vào làn bạn, giây 3,0"] } },
      { id: "far", kind: "car", at: [-3.5, 46], heading: 180 },
    ],
    zones: [{ id: "hit", at: [0, 12], size: [3.2, 5], tone: "critical", from: 3 }],
    route: { right: 0, ahead: 17, tone: "neutral" },
  },
  "ubi-driving-behavior-score": {
    kind: "drive", title: ["Why you had to brake", "Vì sao bạn phải phanh"], lanes: { count: 3, own: 1 }, speed: 82,
    objects: [
      { id: "suv", kind: "car", at: [0, 24], p2: { at: [0, 27] } },
      { id: "blue", kind: "car", at: [-3.5, 17], p2: { at: [-1.5, 13], heading: 12, tone: "warn", title: ["Cut in front of you", "Xe xanh tạt đầu"], detail: ["From the left", "Từ bên trái"] }, p3: { at: [0, 17], heading: 0, tone: "ok", title: ["You made room", "Bạn đã nhường chỗ"], detail: ["No points lost", "Không bị trừ điểm"] } },
      { id: "far", kind: "van", at: [3.5, 36] },
    ],
  },
  "fleet-driver-safety": {
    kind: "drive", title: ["The road around you", "Đường quanh xe bạn"], lanes: { count: 2, own: 1 }, speed: 24, isScanning: true,
    objects: [
      { id: "bike", kind: "bicycle", at: [3.1, 13], p2: { at: [3, 9], tone: "warn", title: ["Cyclist", "Người đi xe đạp"], detail: ["3 m on your right", "Bên phải, cách 3 m"] }, p3: { at: [2.8, 6.5] } },
      { id: "parked", kind: "car", at: [-7, 30], heading: 180 }, { id: "ahead", kind: "car", at: [0, 40] },
    ],
    zones: [{ id: "turn", at: [2.8, 7], size: [2.2, 8], tone: "critical", from: 3 }],
  },
}

export const has3DView = (slug: string): boolean => slug in SCENE_VIEWS_3D
