# AR Cuboid

Turns a flat box into a see-through block that leans towards the vanishing point.

- Mode: `overlay`
- Domains: Traffic & Parking, Robotics & Drones, Retail & Warehouse

## Install

```bash
npx shadcn@latest registry add @sightui=https://sightui.dev/r/{name}.json
npx shadcn@latest add @sightui/ar-cuboid
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `at` | `string \| [x, y]` | — | A detection id to follow, or a fixed point from 0 to 1. |
| `vanish` | `[x, y]` | `[0.5, 0.4]` | Vanishing point of the scene, 0 to 1. |
| `depth` | `number` | `0.22` | How far the back face moves towards it. |
| `tone` | `"neutral" \| "info" \| "ok" \| "warn" \| "critical"` | `"info"` | Colour of the mark. Use warn and critical only when someone should act. |

## Usage

```tsx
"use client"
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
}
```

## When to use

- Vehicles, packages and pallets where depth matters.

## When not to use

- People and faces; use a ground marker.
- Needs an ArLayer around it.

## Accessibility

- Marks are decorative for screen readers; labels are real text. Say the important part in your page text too.
- Movement stops when reduced motion is on.
