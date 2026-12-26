# Mini Map

A small floor plan with zones, the path so far, the way ahead and markers that show where things look.

- Mode: `panel`
- Domains: Robotics & Drones, Retail & Warehouse, Traffic & Parking

## Install

```bash
npx shadcn@latest registry add @sightui=https://sightui.dev/r/{name}.json
npx shadcn@latest add @sightui/mini-map
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `string` | — | Name of the place, for screen readers. |
| `zones` | `MapZone[]` | `[]` | Rectangles with an optional label and tone. |
| `path` | `[x, y][]` | `[]` | Where it has been. |
| `route` | `[x, y][]` | `[]` | Where it is going, drawn dashed. |
| `markers` | `MapMarker[]` | `[]` | Robots, people, vehicles or pins, with an optional heading. |
| `aspect` | `number` | `1.6` | Width divided by height of the place. |
| `className` | `string` | — | Extra CSS class on the outer element. |

## Usage

```tsx
import { MiniMap } from "@/components/ui/mini-map"

export default function Example() {
  return (
    <MiniMap
      label="Warehouse floor"
      zones={[{ id: "a", box: [0.08, 0.1, 0.5, 0.18], label: "Rack A" }]}
      path={[[0.1, 0.9], [0.1, 0.4], [0.6, 0.4]]}
      markers={[{ id: "r7", at: [0.6, 0.4], kind: "robot", heading: 90, label: "R-07" }]}
    />
  )
}
```

## When to use

- Beside a robot, drone or walking view.

## When not to use

- When severity and height matter; use 3D Site Map.

## Accessibility

- The map has a text description of its zones and markers.
