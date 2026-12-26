# 3D Site Map

The whole site as a dark 3D model: what each camera covers, what it has lost, and incidents as columns of light that grow with severity.

- Mode: `scene`
- Domains: Traffic & Parking, Security & Perimeter, Construction & PPE, Retail & Warehouse

## Install

```bash
npx shadcn@latest registry add @sightui=https://sightui.dev/r/{name}.json
npx shadcn@latest add @sightui/site-map-3d
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `plan` | `SitePlan` | — | Blocks, roads, painted lines (marks) and parked cars, people or boxes (things), in metres. A block with lift floats, for upper floors. cityPlan and rackPlan make one for you. Leave it out for a sample city. |
| `cameras` | `SiteCamera[]` | `[]` | Position, heading, field of view, range and status of up to eight cameras. |
| `incidents` | `SiteIncident[]` | `[]` | Events with a severity from 0 to 1. Taller light means more serious. |
| `movers` | `SiteMover[]` | `[]` | Things on the move, with the path so far. The newest position comes last. Add a kind to show the real vehicle. |
| `selectedId` | `string \| null` | `null` | Incident that is picked now. |
| `onSelect` | `(id: string) => void` | — | Turns incident labels into buttons. |
| `view` | `Partial<SceneView>` | — | Overrides the camera: target, distance, azimuth, elevation, fov, fit. The camera glides to a new view. |
| `label` | `string` | `"3D site map"` | What the scene shows, for screen readers. |
| `hint` | `string` | `"Drag to turn"` | Short hint at the bottom. It fades once someone turns the scene. Pass an empty string to hide it. |
| `children` | `ReactNode` | — | Anything to lay over the scene: panels, buttons or your own ScenePin. |
| `className` | `string` | — | Extra CSS class on the outer element. |

## Usage

```tsx
"use client"
import { SiteMap3D, type SiteCamera, type SiteIncident } from "@/components/ui/site-map-3d"

const CAMERAS: SiteCamera[] = [
  { id: "north", at: [0, 0], height: 46, heading: 62, spread: 74, range: 62 },
  { id: "south", at: [0, 0], height: 46, heading: 172, spread: 74, range: 62, status: "offline" },
]
const INCIDENTS: SiteIncident[] = [{ id: "i1", at: [36, 36], severity: 1, title: "Truck blocking lane", detail: "2 min" }]

export default function Example() {
  return <SiteMap3D cameras={CAMERAS} incidents={INCIDENTS} className="aspect-video" />
}
```

## When to use

- Control rooms that need to see place and severity at a glance.
- Planning camera positions: blind spots show up at once.
- Following a robot or a vehicle between racks or streets.

## When not to use

- As a survey-grade map. Blocks are simple shapes, not measured buildings.
- With more than eight cameras in one scene; show the ones that matter.

## Accessibility

- The canvas has a text label that lists what is shown, and it can be turned with the arrow keys.
- With reduced motion on, the scene stands still and only redraws when something changes.
- With onSelect, every incident is a real button with a pressed state.
