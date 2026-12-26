# AR Pose

Draws a person's joints as a light skeleton, with angle arcs that turn amber outside the good range.

- Mode: `overlay`
- Domains: Food, Plants & Healthcare, Automotive & Glasses

## Install

```bash
npx shadcn@latest registry add @sightui=https://sightui.dev/r/{name}.json
npx shadcn@latest add @sightui/ar-pose
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `at` | `string` | — | Detection id with keypoints. Leave it out to draw everyone. |
| `bones` | `[from: string, to: string][]` | `COCO skeleton` | Pairs of joint names to connect. |
| `angles` | `ArPoseAngle[]` | `[]` | Joints to measure, with an optional good range and label. |
| `minConfidence` | `number` | `0.4` | Joints below this are left out. |
| `tone` | `"neutral" \| "info" \| "ok" \| "warn" \| "critical"` | `"ok"` | Colour of the mark. Use warn and critical only when someone should act. |
| `className` | `string` | — | Extra CSS class on the outer element. |

## Usage

```tsx
"use client"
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
}
```

## When to use

- Physiotherapy, gym form, sport technique and posture.
- Next to 3D Body Map: skeleton on the video, muscles on the model.

## When not to use

- To identify people.
- Needs an ArLayer around it.

## Accessibility

- Marks are decorative for screen readers; labels are real text. Say the important part in your page text too.
- Movement stops when reduced motion is on.
