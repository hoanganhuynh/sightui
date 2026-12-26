# AR Marker

Marks one spot: a ring around a part, a disc lying on the ground, or a pin standing on it.

- Mode: `overlay`
- Domains: Field Repair & Inspection, Robotics & Drones, Automotive & Glasses

## Install

```bash
npx shadcn@latest registry add @sightui=https://sightui.dev/r/{name}.json
npx shadcn@latest add @sightui/ar-marker
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `at` | `string \| [x, y]` | — | A detection id to follow, or a fixed point from 0 to 1. |
| `kind` | `"ring" \| "ground" \| "pin"` | `"ring"` | Shape of the mark. |
| `tone` | `"neutral" \| "info" \| "ok" \| "warn" \| "critical"` | `"info"` | Colour of the mark. Use warn and critical only when someone should act. |
| `scale` | `number` | `1` | Size compared with the default. |
| `pulse` | `boolean` | `true` | Gentle pulse to catch the eye. |

## Usage

```tsx
"use client"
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
}
```

## When to use

- Showing exactly where to press, turn or stand.
- Following a tracked person or object without a box.

## When not to use

- When the spot needs words; use AR Callout.
- Needs an ArLayer around it.

## Accessibility

- Marks are decorative for screen readers; labels are real text. Say the important part in your page text too.
- Movement stops when reduced motion is on.
