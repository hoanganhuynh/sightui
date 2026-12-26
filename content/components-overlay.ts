import type { ComponentDoc } from "./components.ts"

export const OVERLAY_COMPONENTS: ComponentDoc[] = [
  {
    slug: "ar-layer",
    title: "AR Layer",
    mode: "overlay",
    domains: ["Field Repair & Inspection", "Automotive & Glasses", "Food, Plants & Healthcare", "Robotics & Drones"],
    summary: "The see-through layer that keeps labels, paths and marks glued to the picture, whatever its size or crop.",
    whenToUse: [
      "Any time you draw something on a photo, a video or a live camera.",
      "Drawing your own marks with ArSheet, ArStroke and useArLayer.",
    ],
    whenNotToUse: [
      "For plain boxes around objects; Detection Overlay already does that.",
    ],
    props: [
      { name: "media", type: "RefObject<HTMLVideoElement | HTMLImageElement | null>", description: "Ref to the picture or video underneath." },
      { name: "detections", type: "Detection[]", default: "[]", description: "Objects that marks can follow by id." },
      { name: "fit", type: "\"contain\" | \"cover\" | \"fill\"", default: "\"contain\"", description: "Same value as the object-fit of the picture." },
      { name: "children", type: "ReactNode", description: "The marks to draw." },
      { name: "className", type: "string", description: "Extra CSS class on the outer element." },
    ],
    usage: `"use client"
import { useRef } from "react"
import { ArLayer } from "@/components/ui/ar-layer"
import { ArCallout } from "@/components/ui/ar-callout"

export default function Example() {
  const image = useRef<HTMLImageElement | null>(null)
  return (
    <div className="relative aspect-video">
      <img ref={image} src="/photo.jpg" alt="Open machine" className="h-full w-full object-contain" />
      <ArLayer media={image}>
        <ArCallout at={[0.5, 0.45]} title="Water valve" detail="Turn left to open" />
      </ArLayer>
    </div>
  )
}`,
    accessibility: [
      "Marks are decorative for screen readers; labels are real text. Say the important part in your page text too.",
      "Movement stops when reduced motion is on.",
    ],
  },
  {
    slug: "ar-callout",
    title: "AR Callout",
    mode: "overlay",
    domains: ["Field Repair & Inspection", "Manufacturing QC", "Food, Plants & Healthcare", "Automotive & Glasses"],
    summary: "A small glass card tied to a point by a neat 45° line. It picks the side with room and never covers what it points to.",
    whenToUse: [
      "Naming a part, a fault or a price right where it is.",
      "One or two things worth saying on a frame.",
    ],
    whenNotToUse: [
      "More than three at once; the picture gets lost.",
      "Needs an ArLayer around it.",
    ],
    props: [
      { name: "at", type: "string | [x, y]", description: "A detection id to follow, or a fixed point from 0 to 1." },
      { name: "title", type: "string", description: "The main words. Keep them short." },
      { name: "detail", type: "string", description: "A second, quieter line." },
      { name: "icon", type: "ReactNode", description: "Small icon in front of the text." },
      { name: "tone", type: "\"neutral\" | \"info\" | \"ok\" | \"warn\" | \"critical\"", default: "\"info\"", description: "Colour of the mark. Use warn and critical only when someone should act." },
      { name: "side", type: "\"left\" | \"right\" | \"top\" | \"bottom\"", default: "\"right\"", description: "Preferred side. It moves over when there is no room." },
      { name: "gap", type: "number", default: "30", description: "Distance from the point in CSS pixels." },
      { name: "className", type: "string", description: "Extra CSS class on the outer element." },
    ],
    usage: `"use client"
import { useRef } from "react"
import { ArLayer } from "@/components/ui/ar-layer"
import { ArCallout } from "@/components/ui/ar-callout"

export default function Example() {
  const image = useRef<HTMLImageElement | null>(null)
  return (
    <div className="relative aspect-video">
      <img ref={image} src="/photo.jpg" alt="Open machine" className="h-full w-full object-contain" />
      <ArLayer media={image}>
        <ArCallout at={[0.62, 0.48]} tone="warn" title="Loose nut" detail="A quarter turn" />
      </ArLayer>
    </div>
  )
}`,
    accessibility: [
      "Marks are decorative for screen readers; labels are real text. Say the important part in your page text too.",
      "Movement stops when reduced motion is on.",
    ],
  },
  {
    slug: "ar-marker",
    title: "AR Marker",
    mode: "overlay",
    domains: ["Field Repair & Inspection", "Robotics & Drones", "Automotive & Glasses"],
    summary: "Marks one spot: a ring around a part, a disc lying on the ground, or a pin standing on it.",
    whenToUse: [
      "Showing exactly where to press, turn or stand.",
      "Following a tracked person or object without a box.",
    ],
    whenNotToUse: [
      "When the spot needs words; use AR Callout.",
      "Needs an ArLayer around it.",
    ],
    props: [
      { name: "at", type: "string | [x, y]", description: "A detection id to follow, or a fixed point from 0 to 1." },
      { name: "kind", type: "\"ring\" | \"ground\" | \"pin\"", default: "\"ring\"", description: "Shape of the mark." },
      { name: "tone", type: "\"neutral\" | \"info\" | \"ok\" | \"warn\" | \"critical\"", default: "\"info\"", description: "Colour of the mark. Use warn and critical only when someone should act." },
      { name: "scale", type: "number", default: "1", description: "Size compared with the default." },
      { name: "pulse", type: "boolean", default: "true", description: "Gentle pulse to catch the eye." },
    ],
    usage: `"use client"
import { useRef } from "react"
import { ArLayer } from "@/components/ui/ar-layer"
import { ArMarker } from "@/components/ui/ar-marker"

export default function Example() {
  const image = useRef<HTMLImageElement | null>(null)
  return (
    <div className="relative aspect-video">
      <img ref={image} src="/photo.jpg" alt="Open machine" className="h-full w-full object-contain" />
      <ArLayer media={image}>
        <ArMarker at={[0.42, 0.6]} kind="ring" tone="warn" />
      </ArLayer>
    </div>
  )
}`,
    accessibility: [
      "Marks are decorative for screen readers; labels are real text. Say the important part in your page text too.",
      "Movement stops when reduced motion is on.",
    ],
  },
  {
    slug: "ar-path",
    title: "AR Path",
    mode: "overlay",
    domains: ["Automotive & Glasses", "Robotics & Drones", "Retail & Warehouse"],
    summary: "A lane of light lying on the ground in perspective, or a thin trail showing where something has been.",
    whenToUse: [
      "Walking or driving directions on a live view.",
      "The path of a ball, a hand or a robot.",
    ],
    whenNotToUse: [
      "For routes across a whole building; use Mini Map or 3D Site Map.",
      "Needs an ArLayer around it.",
    ],
    props: [
      { name: "points", type: "[x, y][]", description: "Points from 0 to 1, nearest first." },
      { name: "variant", type: "\"lane\" | \"trail\"", default: "\"lane\"", description: "Wide lane on the ground, or thin trail." },
      { name: "width", type: "[near: number, far: number]", default: "[0.3, 0.05]", description: "Lane width at both ends, as a share of the picture." },
      { name: "progress", type: "number", default: "1", description: "How much of the path is drawn, 0 to 1." },
      { name: "chevrons", type: "boolean", default: "true", description: "Arrows running along the lane." },
      { name: "tone", type: "\"neutral\" | \"info\" | \"ok\" | \"warn\" | \"critical\"", default: "\"ok\"", description: "Colour of the mark. Use warn and critical only when someone should act." },
    ],
    usage: `"use client"
import { useRef } from "react"
import { ArLayer } from "@/components/ui/ar-layer"
import { ArPath } from "@/components/ui/ar-path"

export default function Example() {
  const image = useRef<HTMLImageElement | null>(null)
  return (
    <div className="relative aspect-video">
      <img ref={image} src="/photo.jpg" alt="Open machine" className="h-full w-full object-contain" />
      <ArLayer media={image}>
        <ArPath points={[[0.5, 0.98], [0.5, 0.7], [0.52, 0.45], [0.55, 0.3]]} tone="info" />
      </ArLayer>
    </div>
  )
}`,
    accessibility: [
      "Marks are decorative for screen readers; labels are real text. Say the important part in your page text too.",
      "Movement stops when reduced motion is on.",
    ],
  },
  {
    slug: "ar-measure",
    title: "AR Measure",
    mode: "overlay",
    domains: ["Field Repair & Inspection", "Construction & PPE", "Retail & Warehouse"],
    summary: "A measuring line between two points, with end ticks and the reading in the middle.",
    whenToUse: [
      "Length of a scratch, width of a gap, height of a shelf.",
    ],
    whenNotToUse: [
      "When your model cannot measure. Do not invent a number.",
      "Needs an ArLayer around it.",
    ],
    props: [
      { name: "from", type: "string | [x, y]", description: "First end." },
      { name: "to", type: "string | [x, y]", description: "Second end." },
      { name: "label", type: "string", description: "The reading, with its unit." },
      { name: "tone", type: "\"neutral\" | \"info\" | \"ok\" | \"warn\" | \"critical\"", default: "\"neutral\"", description: "Colour of the mark. Use warn and critical only when someone should act." },
      { name: "className", type: "string", description: "Extra CSS class on the outer element." },
    ],
    usage: `"use client"
import { useRef } from "react"
import { ArLayer } from "@/components/ui/ar-layer"
import { ArMeasure } from "@/components/ui/ar-measure"

export default function Example() {
  const image = useRef<HTMLImageElement | null>(null)
  return (
    <div className="relative aspect-video">
      <img ref={image} src="/photo.jpg" alt="Open machine" className="h-full w-full object-contain" />
      <ArLayer media={image}>
        <ArMeasure from={[0.3, 0.6]} to={[0.58, 0.62]} label="About 11 cm" />
      </ArLayer>
    </div>
  )
}`,
    accessibility: [
      "Marks are decorative for screen readers; labels are real text. Say the important part in your page text too.",
      "Movement stops when reduced motion is on.",
    ],
  },
  {
    slug: "ar-cuboid",
    title: "AR Cuboid",
    mode: "overlay",
    domains: ["Traffic & Parking", "Robotics & Drones", "Retail & Warehouse"],
    summary: "Turns a flat box into a see-through block that leans towards the vanishing point.",
    whenToUse: [
      "Vehicles, packages and pallets where depth matters.",
    ],
    whenNotToUse: [
      "People and faces; use a ground marker.",
      "Needs an ArLayer around it.",
    ],
    props: [
      { name: "at", type: "string | [x, y]", description: "A detection id to follow, or a fixed point from 0 to 1." },
      { name: "vanish", type: "[x, y]", default: "[0.5, 0.4]", description: "Vanishing point of the scene, 0 to 1." },
      { name: "depth", type: "number", default: "0.22", description: "How far the back face moves towards it." },
      { name: "tone", type: "\"neutral\" | \"info\" | \"ok\" | \"warn\" | \"critical\"", default: "\"info\"", description: "Colour of the mark. Use warn and critical only when someone should act." },
    ],
    usage: `"use client"
import { useRef } from "react"
import { ArLayer } from "@/components/ui/ar-layer"
import { ArCuboid } from "@/components/ui/ar-cuboid"

export default function Example() {
  const image = useRef<HTMLImageElement | null>(null)
  const detections = [{ id: "truck-1", label: "truck", confidence: 0.9, box: [0.6, 0.2, 0.2, 0.3] as [number, number, number, number] }]
  return (
    <div className="relative aspect-video">
      <img ref={image} src="/photo.jpg" alt="Open machine" className="h-full w-full object-contain" />
      <ArLayer media={image} detections={detections}>
        <ArCuboid at="truck-1" vanish={[0.5, 0.2]} />
      </ArLayer>
    </div>
  )
}`,
    accessibility: [
      "Marks are decorative for screen readers; labels are real text. Say the important part in your page text too.",
      "Movement stops when reduced motion is on.",
    ],
  },
  {
    slug: "ar-loupe",
    title: "AR Loupe",
    mode: "overlay",
    domains: ["Manufacturing QC", "Field Repair & Inspection", "Food, Plants & Healthcare"],
    summary: "Enlarges a small detail from the same picture into a round lens in the corner, tied to its source by a line.",
    whenToUse: [
      "Cracks, tiny print, seals and solder points.",
      "Letting people check the proof with their own eyes.",
    ],
    whenNotToUse: [
      "Low-resolution streams, where zooming only shows blur.",
      "Needs an ArLayer around it.",
    ],
    props: [
      { name: "at", type: "string | [x, y]", description: "A detection id to follow, or a fixed point from 0 to 1." },
      { name: "label", type: "string", description: "Words under the lens." },
      { name: "dock", type: "\"top-left\" | \"top-right\" | \"bottom-left\" | \"bottom-right\"", default: "\"top-right\"", description: "Corner where the lens sits." },
      { name: "size", type: "number", default: "128", description: "Lens width in CSS pixels." },
      { name: "padding", type: "number", default: "0.15", description: "Extra picture around the detail, as a share of its size." },
      { name: "tone", type: "\"neutral\" | \"info\" | \"ok\" | \"warn\" | \"critical\"", default: "\"info\"", description: "Colour of the mark. Use warn and critical only when someone should act." },
      { name: "className", type: "string", description: "Extra CSS class on the outer element." },
    ],
    usage: `"use client"
import { useRef } from "react"
import { ArLayer } from "@/components/ui/ar-layer"
import { ArLoupe } from "@/components/ui/ar-loupe"

export default function Example() {
  const image = useRef<HTMLImageElement | null>(null)
  return (
    <div className="relative aspect-video">
      <img ref={image} src="/photo.jpg" alt="Open machine" className="h-full w-full object-contain" />
      <ArLayer media={image}>
        <ArLoupe at={[0.44, 0.52]} label="Hairline crack" tone="critical" />
      </ArLayer>
    </div>
  )
}`,
    accessibility: [
      "Marks are decorative for screen readers; labels are real text. Say the important part in your page text too.",
      "Movement stops when reduced motion is on.",
    ],
  },
  {
    slug: "ar-pose",
    title: "AR Pose",
    mode: "overlay",
    domains: ["Food, Plants & Healthcare", "Automotive & Glasses"],
    summary: "Draws a person's joints as a light skeleton, with angle arcs that turn amber outside the good range.",
    whenToUse: [
      "Physiotherapy, gym form, sport technique and posture.",
      "Next to 3D Body Map: skeleton on the video, muscles on the model.",
    ],
    whenNotToUse: [
      "To identify people.",
      "Needs an ArLayer around it.",
    ],
    props: [
      { name: "at", type: "string", description: "Detection id with keypoints. Leave it out to draw everyone." },
      { name: "bones", type: "[from: string, to: string][]", default: "COCO skeleton", description: "Pairs of joint names to connect." },
      { name: "angles", type: "ArPoseAngle[]", default: "[]", description: "Joints to measure, with an optional good range and label." },
      { name: "minConfidence", type: "number", default: "0.4", description: "Joints below this are left out." },
      { name: "tone", type: "\"neutral\" | \"info\" | \"ok\" | \"warn\" | \"critical\"", default: "\"ok\"", description: "Colour of the mark. Use warn and critical only when someone should act." },
      { name: "className", type: "string", description: "Extra CSS class on the outer element." },
    ],
    usage: `"use client"
import { useRef } from "react"
import { ArLayer } from "@/components/ui/ar-layer"
import { ArPose } from "@/components/ui/ar-pose"

export default function Example() {
  const image = useRef<HTMLImageElement | null>(null)
  const people = [{ id: "me", label: "person", confidence: 0.9, box: [0.2, 0.1, 0.5, 0.8] as [number, number, number, number], keypoints: [
    { name: "left_hip", x: 0.5, y: 0.5 }, { name: "left_knee", x: 0.4, y: 0.52 }, { name: "left_ankle", x: 0.42, y: 0.8 },
  ] }]
  return (
    <div className="relative aspect-video">
      <img ref={image} src="/photo.jpg" alt="Open machine" className="h-full w-full object-contain" />
      <ArLayer media={image} detections={people}>
        <ArPose at="me" angles={[{ joint: "left_knee", from: "left_hip", to: "left_ankle", target: [80, 110] }]} />
      </ArLayer>
    </div>
  )
}`,
    accessibility: [
      "Marks are decorative for screen readers; labels are real text. Say the important part in your page text too.",
      "Movement stops when reduced motion is on.",
    ],
  },
  {
    slug: "ar-heat",
    title: "AR Heat",
    mode: "overlay",
    domains: ["Security & Perimeter", "Manufacturing QC", "Food, Plants & Healthcare"],
    summary: "A soft heat field painted on the picture for temperature, crowding, moisture or pressure.",
    whenToUse: [
      "Hot spots on machines and panels, leaks behind walls.",
      "Where people stand in a fixed camera view.",
    ],
    whenNotToUse: [
      "For a view from above with exact places; use 3D Heat Field.",
      "Needs an ArLayer around it.",
    ],
    props: [
      { name: "points", type: "ArHeatPoint[]", description: "Spots with a position, a value from 0 to 1 and an optional radius." },
      { name: "opacity", type: "number", default: "0.78", description: "How strongly the colour covers the picture." },
      { name: "legend", type: "[low: string, high: string]", description: "Words for both ends of the scale." },
      { name: "className", type: "string", description: "Extra CSS class on the outer element." },
    ],
    usage: `"use client"
import { useRef } from "react"
import { ArLayer } from "@/components/ui/ar-layer"
import { ArHeat } from "@/components/ui/ar-heat"

export default function Example() {
  const image = useRef<HTMLImageElement | null>(null)
  return (
    <div className="relative aspect-video">
      <img ref={image} src="/photo.jpg" alt="Open machine" className="h-full w-full object-contain" />
      <ArLayer media={image}>
        <ArHeat points={[{ at: [0.7, 0.5], value: 1, radius: 0.16 }]} legend={["28°", "78°"]} />
      </ArLayer>
    </div>
  )
}`,
    accessibility: [
      "Marks are decorative for screen readers; labels are real text. Say the important part in your page text too.",
      "Movement stops when reduced motion is on.",
    ],
  },
]
