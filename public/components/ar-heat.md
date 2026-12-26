# AR Heat

A soft heat field painted on the picture for temperature, crowding, moisture or pressure.

- Mode: `overlay`
- Domains: Security & Perimeter, Manufacturing QC, Food, Plants & Healthcare

## Install

```bash
npx shadcn@latest registry add @sightui=https://sightui.dev/r/{name}.json
npx shadcn@latest add @sightui/ar-heat
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `points` | `ArHeatPoint[]` | — | Spots with a position, a value from 0 to 1 and an optional radius. |
| `opacity` | `number` | `0.78` | How strongly the colour covers the picture. |
| `legend` | `[low: string, high: string]` | — | Words for both ends of the scale. |
| `className` | `string` | — | Extra CSS class on the outer element. |

## Usage

```tsx
"use client"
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
}
```

## When to use

- Hot spots on machines and panels, leaks behind walls.
- Where people stand in a fixed camera view.

## When not to use

- For a view from above with exact places; use 3D Heat Field.
- Needs an ArLayer around it.

## Accessibility

- Marks are decorative for screen readers; labels are real text. Say the important part in your page text too.
- Movement stops when reduced motion is on.
