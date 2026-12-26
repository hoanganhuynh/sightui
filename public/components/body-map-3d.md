# 3D Body Map

A real 3D person that takes the pose your camera sees. Working muscles light up and joints can carry a short note.

- Mode: `scene`
- Domains: Food, Plants & Healthcare, Automotive & Glasses

## Important Warnings

- The body comes from the MakeHuman base mesh, released under CC0. The file is about 190 KB when compressed.

## Install

```bash
npx shadcn@latest registry add @sightui=https://sightui.dev/r/{name}.json
npx shadcn@latest add @sightui/body-map-3d
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `loads` | `MuscleLoad[]` | `[]` | Muscles to light, each with a load from 0 to 1. Add side for one side, isPinned to show a card. |
| `pose` | `BodyPoseName \| BodyPose` | `"stand"` | A named pose, or joint angles in degrees. poseFromKeypoints turns model output into angles. |
| `joints` | `BodyJointNote[]` | `[]` | Short notes on joints, such as an angle or a correction. |
| `facing` | `"front" \| "back" \| "left" \| "right" \| "three-quarter"` | `"three-quarter"` | Side turned to the viewer. |
| `focus` | `"full" \| "upper" \| "lower"` | `"full"` | Whole body, or a closer view of one half. |
| `accent` | `[low: string, high: string]` | `["#FFB36B", "#FF4A1C"]` | Colours for light and heavy load. |
| `names` | `Partial<Record<MuscleId, string>>` | — | Your own muscle names, for example in another language. |
| `label` | `string` | `"3D body"` | What the scene shows, for screen readers. |
| `hint` | `string` | `"Drag to turn"` | Short hint at the bottom. It fades once someone turns the scene. Pass an empty string to hide it. |
| `meshUrl` | `string` | `"/sightui/body-mesh.json"` | Where the body file is served from. |
| `children` | `ReactNode` | — | Anything to lay over the scene: panels, buttons or your own ScenePin. |
| `className` | `string` | — | Extra CSS class on the outer element. |

## Usage

```tsx
"use client"
import { BodyMap3D } from "@/components/ui/body-map-3d"

const LOADS = [
  { muscle: "quads" as const, load: 0.72, isPinned: true },
  { muscle: "glutes" as const, load: 0.55 },
]
const NOTES = [{ joint: "kneeLeft" as const, text: "Knee 112°" }]

export default function Example() {
  return <BodyMap3D pose="squat" loads={LOADS} joints={NOTES} className="aspect-[4/5]" />
}
```

## When to use

- Coaching a squat, a stretch or a racket swing from a phone camera.
- Showing which muscles an exercise uses, and how hard each side works.
- Replaying a movement by feeding new poses as the video plays.

## When not to use

- As a medical diagnosis. Muscle load from one camera is an estimate.
- Do not put many 3D scenes on one page: browsers limit how many can run at once. Use still pictures in lists.

## Accessibility

- The canvas has a text label that lists what is shown, and it can be turned with the arrow keys.
- With reduced motion on, the scene stands still and only redraws when something changes.
