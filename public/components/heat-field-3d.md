# 3D Heat Field

Where things happen most, raised into glowing hills with contour lines on a pitch, a court or a floor plan.

- Mode: `scene`
- Domains: Retail & Warehouse, Security & Perimeter, Food, Plants & Healthcare

## Install

```bash
npx shadcn@latest registry add @sightui=https://sightui.dev/r/{name}.json
npx shadcn@latest add @sightui/heat-field-3d
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `spots` | `HeatSpot[]` | — | Places with a position from 0 to 1, a value from 0 to 1 and an optional radius. |
| `surface` | `"football" \| "basketball" \| "tennis" \| "pickleball" \| "badminton" \| "floor"` | `"football"` | Ground with real markings, or a plain floor. |
| `aspect` | `number` | `1.6` | Width divided by depth of the plain floor. |
| `pins` | `HeatPin[]` | `[]` | Lights on stems that mark single events, with an optional title and detail. |
| `palette` | `"ice" \| "fire" \| [low, middle, high]` | `"ice"` | Ready-made colours, or three of your own. |
| `legend` | `[low: string, high: string]` | — | Words for both ends of the scale. |
| `label` | `string` | `"3D heat map"` | What the scene shows, for screen readers. |
| `hint` | `string` | `"Drag to turn"` | Short hint at the bottom. It fades once someone turns the scene. Pass an empty string to hide it. |
| `view` | `Partial<SceneView>` | — | Overrides the camera: target, distance, azimuth, elevation, fov, fit. The camera glides to a new view. |
| `children` | `ReactNode` | — | Anything to lay over the scene: panels, buttons or your own ScenePin. |
| `className` | `string` | — | Extra CSS class on the outer element. |

## Usage

```tsx
"use client"
import { HeatField3D, type HeatSpot } from "@/components/ui/heat-field-3d"

const SPOTS: HeatSpot[] = [
  { at: [0.38, 0.35], value: 0.95, radius: 0.1 },
  { at: [0.72, 0.36], value: 0.8, radius: 0.07 },
]

export default function Example() {
  return <HeatField3D surface="football" spots={SPOTS} legend={["Less", "More"]} className="aspect-video" />
}
```

## When to use

- Player movement and ball touches on a pitch or court.
- Where shoppers stop, or where a crowd gathers.
- Moving between two time ranges: the hills melt from one to the other.

## When not to use

- When people need exact numbers. Put a table next to it.
- Do not put many 3D scenes on one page: browsers limit how many can run at once. Use still pictures in lists.

## Accessibility

- The canvas has a text label that lists what is shown, and it can be turned with the arrow keys.
- With reduced motion on, the scene stands still and only redraws when something changes.
