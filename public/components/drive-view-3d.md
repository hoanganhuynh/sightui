# 3D Drive View

Your car from behind with everything its cameras see: cars, trucks, bikes and people as clean 3D figures, plus lanes, route and risk areas.

- Mode: `scene`
- Domains: Automotive & Glasses, Traffic & Parking, Robotics & Drones

## Important Warnings

- This is a display, not a certified safety system.

## Install

```bash
npx shadcn@latest registry add @sightui=https://sightui.dev/r/{name}.json
npx shadcn@latest add @sightui/drive-view-3d
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `objects` | `DriveObject[]` | `[]` | Road users with kind, metres to the right and ahead, heading and tone. They glide to new positions. |
| `zones` | `DriveZone[]` | `[]` | Marked areas on the road, such as a blind spot or a pothole. |
| `lanes` | `{ count: number; own: number }` | `{ count: 2, own: 0 }` | How many lanes, and which one is yours, counted from the left. |
| `bend` | `number` | `0` | Curve of the road. Positive turns right; 0.004 is a gentle bend. |
| `route` | `{ right: number; ahead: number; tone?: SceneTone } \| null` | `null` | Planned path as a ribbon of light. |
| `speed` | `number` | `0` | Speed in km/h. Moves the road under the car. |
| `isScanning` | `boolean` | `true` | Rings that show the cameras are looking all round. |
| `view` | `Partial<SceneView>` | — | Overrides the camera: target, distance, azimuth, elevation, fov, fit. The camera glides to a new view. |
| `label` | `string` | `"3D driving view"` | What the scene shows, for screen readers. |
| `hint` | `string` | `"Drag to turn"` | Short hint at the bottom. It fades once someone turns the scene. Pass an empty string to hide it. |
| `children` | `ReactNode` | — | Anything to lay over the scene: panels, buttons or your own ScenePin. |
| `className` | `string` | — | Extra CSS class on the outer element. |

## Usage

```tsx
"use client"
import { DriveView3D, type DriveObject } from "@/components/ui/drive-view-3d"

const OBJECTS: DriveObject[] = [
  { id: "lead", kind: "car", at: [0, 24], tone: "critical", title: "Braking", detail: "24 m", isBraking: true },
  { id: "bike", kind: "motorbike", at: [-3.4, 9], tone: "warn", title: "Motorbike" },
]
const LANES = { count: 3, own: 1 }

export default function Example() {
  return <DriveView3D objects={OBJECTS} lanes={LANES} speed={48} className="aspect-video" />
}
```

## When to use

- Car screens that explain why the car warns or slows down.
- Replaying a near miss from dashcam data.
- Blind spots, cut-ins, narrow gaps and parking.

## When not to use

- As a certified driver assistance display.
- Head-up displays while driving; use Glance Cue for one short message.

## Accessibility

- The canvas has a text label that lists what is shown, and it can be turned with the arrow keys.
- With reduced motion on, the scene stands still and only redraws when something changes.
