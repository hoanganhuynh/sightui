import type { ComponentDoc } from "./components.ts"

export const SCENE_COMPONENTS: ComponentDoc[] = [
  {
    slug: "scene-3d",
    title: "3D Stage",
    mode: "scene",
    domains: ["Security & Perimeter", "Manufacturing QC", "Robotics & Drones", "Automotive & Glasses"],
    summary: "The base for every 3D view: camera, drag to turn, labels pinned to points in space, and a render loop that rests when nobody is looking.",
    whenToUse: [
      "Building your own 3D view with three.js and keeping the same feel as the others.",
      "Pinning real HTML labels, cards or buttons to moving 3D points.",
    ],
    whenNotToUse: [
      "When a ready-made scene fits: body, heat, site or drive view.",
      "Do not put many 3D scenes on one page: browsers limit how many can run at once. Use still pictures in lists.",
    ],
    props: [
      { name: "label", type: "string", description: "What the scene shows, for screen readers." },
      { name: "view", type: "SceneView", description: "Where the camera stands: target, distance, azimuth, elevation, fov, and fit, the stage shape the distance was picked for." },
      { name: "setup", type: "(stage: SceneStage) => SceneModel", description: "Builds the scene once and returns frame and dispose. Keep it stable between renders." },
      { name: "turn", type: "number", default: "180", description: "How far people can turn each way, in degrees. 180 is all the way round." },
      { name: "sway", type: "number", default: "5", description: "Slow idle movement in degrees. 0 keeps the camera still." },
      { name: "hint", type: "string", default: "\"Drag to turn\"", description: "Short hint at the bottom. It fades once someone turns the scene. Pass an empty string to hide it." },
      { name: "fallback", type: "ReactNode", description: "Shown when the device cannot draw 3D." },
      { name: "children", type: "ReactNode", description: "Anything to lay over the scene: panels, buttons or your own ScenePin." },
      { name: "className", type: "string", description: "Extra CSS class on the outer element." },
    ],
    usage: `"use client"
import * as THREE from "three"
import { Scene3D, ScenePin, type SceneStage } from "@/components/ui/scene-3d"

const VIEW = { target: [0, 0.5, 0] as [number, number, number], distance: 5, azimuth: 30, elevation: 20 }

function setup({ scene }: SceneStage) {
  const box = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshNormalMaterial())
  box.position.y = 0.5
  scene.add(box)
  return { frame: (time: number) => { box.rotation.y = time * 0.3 } }
}

export default function Example() {
  return (
    <Scene3D label="One package" view={VIEW} setup={setup} className="aspect-video">
      <ScenePin at={[0, 1, 0]} offset={[60, -40]} align="left">Package A12</ScenePin>
    </Scene3D>
  )
}`,
    accessibility: [
      "The canvas has a text label that lists what is shown, and it can be turned with the arrow keys.",
      "With reduced motion on, the scene stands still and only redraws when something changes.",
    ],
    notes: [
      "Everything added to the scene is freed for you when the component goes away.",
    ],
  },
  {
    slug: "body-map-3d",
    title: "3D Body Map",
    mode: "scene",
    domains: ["Food, Plants & Healthcare", "Automotive & Glasses"],
    summary: "A real 3D person that takes the pose your camera sees. Working muscles light up and joints can carry a short note.",
    whenToUse: [
      "Coaching a squat, a stretch or a racket swing from a phone camera.",
      "Showing which muscles an exercise uses, and how hard each side works.",
      "Replaying a movement by feeding new poses as the video plays.",
    ],
    whenNotToUse: [
      "As a medical diagnosis. Muscle load from one camera is an estimate.",
      "Do not put many 3D scenes on one page: browsers limit how many can run at once. Use still pictures in lists.",
    ],
    props: [
      { name: "loads", type: "MuscleLoad[]", default: "[]", description: "Muscles to light, each with a load from 0 to 1. Add side for one side, isPinned to show a card." },
      { name: "pose", type: "BodyPoseName | BodyPose", default: "\"stand\"", description: "A named pose, or joint angles in degrees. poseFromKeypoints turns model output into angles." },
      { name: "joints", type: "BodyJointNote[]", default: "[]", description: "Short notes on joints, such as an angle or a correction." },
      { name: "facing", type: "\"front\" | \"back\" | \"left\" | \"right\" | \"three-quarter\"", default: "\"three-quarter\"", description: "Side turned to the viewer." },
      { name: "focus", type: "\"full\" | \"upper\" | \"lower\"", default: "\"full\"", description: "Whole body, or a closer view of one half." },
      { name: "accent", type: "[low: string, high: string]", default: "[\"#FFB36B\", \"#FF4A1C\"]", description: "Colours for light and heavy load." },
      { name: "names", type: "Partial<Record<MuscleId, string>>", description: "Your own muscle names, for example in another language." },
      { name: "label", type: "string", default: "\"3D body\"", description: "What the scene shows, for screen readers." },
      { name: "hint", type: "string", default: "\"Drag to turn\"", description: "Short hint at the bottom. It fades once someone turns the scene. Pass an empty string to hide it." },
      { name: "meshUrl", type: "string", default: "\"/sightui/body-mesh.json\"", description: "Where the body file is served from." },
      { name: "children", type: "ReactNode", description: "Anything to lay over the scene: panels, buttons or your own ScenePin." },
      { name: "className", type: "string", description: "Extra CSS class on the outer element." },
    ],
    usage: `"use client"
import { BodyMap3D } from "@/components/ui/body-map-3d"

const LOADS = [
  { muscle: "quads" as const, load: 0.72, isPinned: true },
  { muscle: "glutes" as const, load: 0.55 },
]
const NOTES = [{ joint: "kneeLeft" as const, text: "Knee 112°" }]

export default function Example() {
  return <BodyMap3D pose="squat" loads={LOADS} joints={NOTES} className="aspect-[4/5]" />
}`,
    accessibility: [
      "The canvas has a text label that lists what is shown, and it can be turned with the arrow keys.",
      "With reduced motion on, the scene stands still and only redraws when something changes.",
    ],
    notes: [
      "The body comes from the MakeHuman base mesh, released under CC0. The file is about 190 KB when compressed.",
    ],
  },
  {
    slug: "heat-field-3d",
    title: "3D Heat Field",
    mode: "scene",
    domains: ["Retail & Warehouse", "Security & Perimeter", "Food, Plants & Healthcare"],
    summary: "Where things happen most, raised into glowing hills with contour lines on a pitch, a court or a floor plan.",
    whenToUse: [
      "Player movement and ball touches on a pitch or court.",
      "Where shoppers stop, or where a crowd gathers.",
      "Moving between two time ranges: the hills melt from one to the other.",
    ],
    whenNotToUse: [
      "When people need exact numbers. Put a table next to it.",
      "Do not put many 3D scenes on one page: browsers limit how many can run at once. Use still pictures in lists.",
    ],
    props: [
      { name: "spots", type: "HeatSpot[]", description: "Places with a position from 0 to 1, a value from 0 to 1 and an optional radius." },
      { name: "surface", type: "\"football\" | \"basketball\" | \"tennis\" | \"pickleball\" | \"badminton\" | \"floor\"", default: "\"football\"", description: "Ground with real markings, or a plain floor." },
      { name: "aspect", type: "number", default: "1.6", description: "Width divided by depth of the plain floor." },
      { name: "pins", type: "HeatPin[]", default: "[]", description: "Lights on stems that mark single events, with an optional title and detail." },
      { name: "palette", type: "\"ice\" | \"fire\" | [low, middle, high]", default: "\"ice\"", description: "Ready-made colours, or three of your own." },
      { name: "legend", type: "[low: string, high: string]", description: "Words for both ends of the scale." },
      { name: "label", type: "string", default: "\"3D heat map\"", description: "What the scene shows, for screen readers." },
      { name: "hint", type: "string", default: "\"Drag to turn\"", description: "Short hint at the bottom. It fades once someone turns the scene. Pass an empty string to hide it." },
      { name: "view", type: "Partial<SceneView>", description: "Overrides the camera: target, distance, azimuth, elevation, fov, fit. The camera glides to a new view." },
      { name: "children", type: "ReactNode", description: "Anything to lay over the scene: panels, buttons or your own ScenePin." },
      { name: "className", type: "string", description: "Extra CSS class on the outer element." },
    ],
    usage: `"use client"
import { HeatField3D, type HeatSpot } from "@/components/ui/heat-field-3d"

const SPOTS: HeatSpot[] = [
  { at: [0.38, 0.35], value: 0.95, radius: 0.1 },
  { at: [0.72, 0.36], value: 0.8, radius: 0.07 },
]

export default function Example() {
  return <HeatField3D surface="football" spots={SPOTS} legend={["Less", "More"]} className="aspect-video" />
}`,
    accessibility: [
      "The canvas has a text label that lists what is shown, and it can be turned with the arrow keys.",
      "With reduced motion on, the scene stands still and only redraws when something changes.",
    ],
  },
  {
    slug: "site-map-3d",
    title: "3D Site Map",
    mode: "scene",
    domains: ["Traffic & Parking", "Security & Perimeter", "Construction & PPE", "Retail & Warehouse"],
    summary: "The whole site as a dark 3D model: what each camera covers, what it has lost, and incidents as columns of light that grow with severity.",
    whenToUse: [
      "Control rooms that need to see place and severity at a glance.",
      "Planning camera positions: blind spots show up at once.",
      "Following a robot or a vehicle between racks or streets.",
    ],
    whenNotToUse: [
      "As a survey-grade map. Blocks are simple shapes, not measured buildings.",
      "With more than eight cameras in one scene; show the ones that matter.",
    ],
    props: [
      { name: "plan", type: "SitePlan", description: "Blocks, roads, painted lines (marks) and parked cars, people or boxes (things), in metres. A block with lift floats, for upper floors. cityPlan and rackPlan make one for you. Leave it out for a sample city." },
      { name: "cameras", type: "SiteCamera[]", default: "[]", description: "Position, heading, field of view, range and status of up to eight cameras." },
      { name: "incidents", type: "SiteIncident[]", default: "[]", description: "Events with a severity from 0 to 1. Taller light means more serious." },
      { name: "movers", type: "SiteMover[]", default: "[]", description: "Things on the move, with the path so far. The newest position comes last. Add a kind to show the real vehicle." },
      { name: "selectedId", type: "string | null", default: "null", description: "Incident that is picked now." },
      { name: "onSelect", type: "(id: string) => void", description: "Turns incident labels into buttons." },
      { name: "view", type: "Partial<SceneView>", description: "Overrides the camera: target, distance, azimuth, elevation, fov, fit. The camera glides to a new view." },
      { name: "label", type: "string", default: "\"3D site map\"", description: "What the scene shows, for screen readers." },
      { name: "hint", type: "string", default: "\"Drag to turn\"", description: "Short hint at the bottom. It fades once someone turns the scene. Pass an empty string to hide it." },
      { name: "children", type: "ReactNode", description: "Anything to lay over the scene: panels, buttons or your own ScenePin." },
      { name: "className", type: "string", description: "Extra CSS class on the outer element." },
    ],
    usage: `"use client"
import { SiteMap3D, type SiteCamera, type SiteIncident } from "@/components/ui/site-map-3d"

const CAMERAS: SiteCamera[] = [
  { id: "north", at: [0, 0], height: 46, heading: 62, spread: 74, range: 62 },
  { id: "south", at: [0, 0], height: 46, heading: 172, spread: 74, range: 62, status: "offline" },
]
const INCIDENTS: SiteIncident[] = [{ id: "i1", at: [36, 36], severity: 1, title: "Truck blocking lane", detail: "2 min" }]

export default function Example() {
  return <SiteMap3D cameras={CAMERAS} incidents={INCIDENTS} className="aspect-video" />
}`,
    accessibility: [
      "The canvas has a text label that lists what is shown, and it can be turned with the arrow keys.",
      "With reduced motion on, the scene stands still and only redraws when something changes.",
      "With onSelect, every incident is a real button with a pressed state.",
    ],
  },
  {
    slug: "drive-view-3d",
    title: "3D Drive View",
    mode: "scene",
    domains: ["Automotive & Glasses", "Traffic & Parking", "Robotics & Drones"],
    summary: "Your car from behind with everything its cameras see: cars, trucks, bikes and people as clean 3D figures, plus lanes, route and risk areas.",
    whenToUse: [
      "Car screens that explain why the car warns or slows down.",
      "Replaying a near miss from dashcam data.",
      "Blind spots, cut-ins, narrow gaps and parking.",
    ],
    whenNotToUse: [
      "As a certified driver assistance display.",
      "Head-up displays while driving; use Glance Cue for one short message.",
    ],
    props: [
      { name: "objects", type: "DriveObject[]", default: "[]", description: "Road users with kind, metres to the right and ahead, heading and tone. They glide to new positions." },
      { name: "zones", type: "DriveZone[]", default: "[]", description: "Marked areas on the road, such as a blind spot or a pothole." },
      { name: "lanes", type: "{ count: number; own: number }", default: "{ count: 2, own: 0 }", description: "How many lanes, and which one is yours, counted from the left." },
      { name: "bend", type: "number", default: "0", description: "Curve of the road. Positive turns right; 0.004 is a gentle bend." },
      { name: "route", type: "{ right: number; ahead: number; tone?: SceneTone } | null", default: "null", description: "Planned path as a ribbon of light." },
      { name: "speed", type: "number", default: "0", description: "Speed in km/h. Moves the road under the car." },
      { name: "isScanning", type: "boolean", default: "true", description: "Rings that show the cameras are looking all round." },
      { name: "view", type: "Partial<SceneView>", description: "Overrides the camera: target, distance, azimuth, elevation, fov, fit. The camera glides to a new view." },
      { name: "label", type: "string", default: "\"3D driving view\"", description: "What the scene shows, for screen readers." },
      { name: "hint", type: "string", default: "\"Drag to turn\"", description: "Short hint at the bottom. It fades once someone turns the scene. Pass an empty string to hide it." },
      { name: "children", type: "ReactNode", description: "Anything to lay over the scene: panels, buttons or your own ScenePin." },
      { name: "className", type: "string", description: "Extra CSS class on the outer element." },
    ],
    usage: `"use client"
import { DriveView3D, type DriveObject } from "@/components/ui/drive-view-3d"

const OBJECTS: DriveObject[] = [
  { id: "lead", kind: "car", at: [0, 24], tone: "critical", title: "Braking", detail: "24 m", isBraking: true },
  { id: "bike", kind: "motorbike", at: [-3.4, 9], tone: "warn", title: "Motorbike" },
]
const LANES = { count: 3, own: 1 }

export default function Example() {
  return <DriveView3D objects={OBJECTS} lanes={LANES} speed={48} className="aspect-video" />
}`,
    accessibility: [
      "The canvas has a text label that lists what is shown, and it can be turned with the arrow keys.",
      "With reduced motion on, the scene stands still and only redraws when something changes.",
    ],
    notes: [
      "This is a display, not a certified safety system.",
    ],
  },
]
