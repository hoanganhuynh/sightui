import type { ComponentDoc } from "./components.ts"

export const PANEL_COMPONENTS: ComponentDoc[] = [
  {
    slug: "phase-steps",
    title: "Phase Steps",
    mode: "panel",
    domains: ["Food, Plants & Healthcare", "Field Repair & Inspection", "Automotive & Glasses", "Security & Perimeter"],
    summary: "Shows where the camera is in its job: looking, found it, do this. As a full bar or a small pill.",
    whenToUse: [
      "Any flow with two to five clear stages.",
    ],
    whenNotToUse: [
      "Long checklists; use Step Checklist.",
    ],
    props: [
      { name: "steps", type: "PhaseStepItem[]", description: "Stages with a title and optional kicker, detail, icon and tone." },
      { name: "current", type: "string", description: "Id of the stage running now." },
      { name: "onSelect", type: "(id: string) => void", description: "Lets people jump to a stage." },
      { name: "variant", type: "\"bar\" | \"pill\"", default: "\"bar\"", description: "All stages in a row, or only the current one." },
      { name: "label", type: "string", default: "\"Progress\"", description: "Name of the list for screen readers." },
      { name: "className", type: "string", description: "Extra CSS class on the outer element." },
    ],
    usage: `import { PhaseSteps } from "@/components/ui/phase-steps"

const STEPS = [
  { id: "scan", title: "Reading the label" },
  { id: "find", title: "Found 3 jars" },
  { id: "act", title: "Pick the left one", tone: "ok" as const },
]

export default function Example() {
  return <PhaseSteps steps={STEPS} current="find" />
}`,
    accessibility: [
      "The running stage is marked with aria-current.",
      "Stages are buttons only when onSelect is set.",
    ],
  },
  {
    slug: "stat-strip",
    title: "Stat Strip",
    mode: "panel",
    domains: ["Traffic & Parking", "Food, Plants & Healthcare", "Retail & Warehouse", "Manufacturing QC"],
    summary: "A row of large, easy numbers under a camera view, each with an optional tick scale. Wraps to two columns on phones.",
    whenToUse: [
      "Two to five numbers people read while watching.",
    ],
    whenNotToUse: [
      "Trends over time; use a chart.",
    ],
    props: [
      { name: "items", type: "StatItem[]", description: "Label and value, with optional detail, icon, tone and progress from 0 to 1." },
      { name: "label", type: "string", default: "\"Live numbers\"", description: "Name of the group for screen readers." },
      { name: "className", type: "string", description: "Extra CSS class on the outer element." },
    ],
    usage: `import { StatStrip } from "@/components/ui/stat-strip"

const ITEMS = [
  { id: "reps", label: "Reps", value: 8, detail: "of 12" },
  { id: "form", label: "Form", value: "91%", tone: "ok" as const, progress: 0.91 },
]

export default function Example() {
  return <StatStrip items={ITEMS} label="Workout" />
}`,
    accessibility: [
      "Built as a description list, so each number is read with its label.",
      "Numbers use even-width digits and do not jump.",
    ],
  },
  {
    slug: "insight-card",
    title: "Insight Card",
    mode: "panel",
    domains: ["Food, Plants & Healthcare", "Automotive & Glasses", "Retail & Warehouse", "Field Repair & Inspection"],
    summary: "One helpful thing the AI noticed, in a glass card with a soft glow running round its edge.",
    whenToUse: [
      "The single most useful sentence on the screen.",
      "Showing that the AI is still thinking.",
    ],
    whenNotToUse: [
      "Alarms; the glow is friendly, not urgent.",
      "More than one per screen.",
    ],
    props: [
      { name: "title", type: "string", description: "Short heading." },
      { name: "children", type: "ReactNode", description: "The insight itself." },
      { name: "status", type: "\"ready\" | \"thinking\"", default: "\"ready\"", description: "Thinking hides the text and shows a calm wait." },
      { name: "icon", type: "ReactNode", description: "Replaces the sparkle." },
      { name: "badge", type: "string", description: "Small tag next to the title." },
      { name: "actions", type: "ReactNode", description: "Buttons at the bottom." },
      { name: "labels", type: "{ thinking?: string }", description: "Words for the waiting state." },
      { name: "className", type: "string", description: "Extra CSS class on the outer element." },
    ],
    usage: `import { InsightCard } from "@/components/ui/insight-card"

export default function Example() {
  return (
    <InsightCard title="With AI" badge="Just now">
      Your left knee drifts inwards. Push it out over your little toe.
    </InsightCard>
  )
}`,
    accessibility: [
      "New text is announced politely, and the waiting state is marked busy.",
      "The glow stands still with reduced motion.",
    ],
  },
  {
    slug: "step-checklist",
    title: "Step Checklist",
    mode: "panel",
    domains: ["Field Repair & Inspection", "Food, Plants & Healthcare", "Manufacturing QC"],
    summary: "Steps that tick themselves off as the camera sees them done, with the current one clearly in front.",
    whenToUse: [
      "Repairs, cooking, packing and safety checks.",
    ],
    whenNotToUse: [
      "Two or three stages of one flow; use Phase Steps.",
    ],
    props: [
      { name: "title", type: "string", description: "Name of the job." },
      { name: "steps", type: "ChecklistStep[]", description: "Steps with a state: todo, current, done or problem." },
      { name: "onToggle", type: "(id: string) => void", description: "Lets people tick steps by hand." },
      { name: "labels", type: "Partial<Record<StepState, string>>", description: "Words for the four states." },
      { name: "className", type: "string", description: "Extra CSS class on the outer element." },
    ],
    usage: `import { StepChecklist } from "@/components/ui/step-checklist"

const STEPS = [
  { id: "1", label: "Unplug the machine", state: "done" as const },
  { id: "2", label: "Loosen the brass nut", detail: "A quarter turn", state: "current" as const },
  { id: "3", label: "Replace the seal", state: "todo" as const },
]

export default function Example() {
  return <StepChecklist title="Fix the leak" steps={STEPS} />
}`,
    accessibility: [
      "Every state is said in words, not only by colour.",
      "With onToggle, each step is a real checkbox.",
    ],
  },
  {
    slug: "mini-map",
    title: "Mini Map",
    mode: "panel",
    domains: ["Robotics & Drones", "Retail & Warehouse", "Traffic & Parking"],
    summary: "A small floor plan with zones, the path so far, the way ahead and markers that show where things look.",
    whenToUse: [
      "Beside a robot, drone or walking view.",
    ],
    whenNotToUse: [
      "When severity and height matter; use 3D Site Map.",
    ],
    props: [
      { name: "label", type: "string", description: "Name of the place, for screen readers." },
      { name: "zones", type: "MapZone[]", default: "[]", description: "Rectangles with an optional label and tone." },
      { name: "path", type: "[x, y][]", default: "[]", description: "Where it has been." },
      { name: "route", type: "[x, y][]", default: "[]", description: "Where it is going, drawn dashed." },
      { name: "markers", type: "MapMarker[]", default: "[]", description: "Robots, people, vehicles or pins, with an optional heading." },
      { name: "aspect", type: "number", default: "1.6", description: "Width divided by height of the place." },
      { name: "className", type: "string", description: "Extra CSS class on the outer element." },
    ],
    usage: `import { MiniMap } from "@/components/ui/mini-map"

export default function Example() {
  return (
    <MiniMap
      label="Warehouse floor"
      zones={[{ id: "a", box: [0.08, 0.1, 0.5, 0.18], label: "Rack A" }]}
      path={[[0.1, 0.9], [0.1, 0.4], [0.6, 0.4]]}
      markers={[{ id: "r7", at: [0.6, 0.4], kind: "robot", heading: 90, label: "R-07" }]}
    />
  )
}`,
    accessibility: [
      "The map has a text description of its zones and markers.",
    ],
  },
  {
    slug: "person-card",
    title: "Person Card",
    mode: "panel",
    domains: ["Construction & PPE", "Retail & Warehouse", "Security & Perimeter"],
    summary: "Shows a staff member your own system has confirmed: photo, name, role, shift and a verified mark.",
    whenToUse: [
      "On-shift staff at a gate, a site or a counter.",
    ],
    whenNotToUse: [
      "Naming customers, visitors or passers-by.",
      "Watchlists of any kind.",
    ],
    props: [
      { name: "name", type: "string", description: "Name from your staff system." },
      { name: "role", type: "string", description: "Job or position." },
      { name: "photo", type: "string", description: "Picture address. Initials are shown without one." },
      { name: "verified", type: "boolean", default: "false", description: "Your system has confirmed this person." },
      { name: "facts", type: "PersonFact[]", default: "[]", description: "Short facts such as staff ID and shift." },
      { name: "action", type: "ReactNode", description: "A button or link." },
      { name: "variant", type: "\"portrait\" | \"row\"", default: "\"portrait\"", description: "Tall card or compact row." },
      { name: "labels", type: "{ verified?: string; unverified?: string }", description: "Words for both states." },
      { name: "className", type: "string", description: "Extra CSS class on the outer element." },
    ],
    usage: `import { PersonCard } from "@/components/ui/person-card"

export default function Example() {
  return <PersonCard name="Anthony Huynh" role="Site engineer" verified facts={[{ id: "shift", label: "Shift", value: "07:00 to 15:00" }]} />
}`,
    accessibility: [
      "The verified state is written out, not only drawn.",
      "Initials replace a photo that fails to load.",
    ],
    notes: [
      "SightUI never recognises faces. It only shows what your backend already confirmed.",
    ],
  },
  {
    slug: "direction-dial",
    title: "Direction Dial",
    mode: "panel",
    domains: ["Automotive & Glasses", "Robotics & Drones", "Security & Perimeter"],
    summary: "A half-circle dial that tells which way to look and how near it is.",
    whenToUse: [
      "Things outside the picture: a horn, a bike behind, a caller to the left.",
    ],
    whenNotToUse: [
      "Exact positions; use Mini Map or 3D Drive View.",
    ],
    props: [
      { name: "targets", type: "DialTarget[]", description: "Things to point at: label, bearing in degrees, distance from 0 to 1." },
      { name: "label", type: "string", default: "\"Around you\"", description: "Name of the dial for screen readers." },
      { name: "span", type: "number", default: "180", description: "Total angle shown, in degrees." },
      { name: "labels", type: "{ left?: string; ahead?: string; right?: string; none?: string }", description: "Words on the dial." },
      { name: "className", type: "string", description: "Extra CSS class on the outer element." },
    ],
    usage: `import { DirectionDial } from "@/components/ui/direction-dial"

export default function Example() {
  return <DirectionDial targets={[{ id: "bike", label: "Motorbike", bearing: -52, distance: 0.4, tone: "warn" }]} />
}`,
    accessibility: [
      "Directions are also listed as text, such as left or ahead.",
    ],
  },
]
