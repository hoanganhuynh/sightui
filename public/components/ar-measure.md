# AR Measure

A measuring line between two points, with end ticks and the reading in the middle.

- Mode: `overlay`
- Domains: Field Repair & Inspection, Construction & PPE, Retail & Warehouse

## Install

```bash
npx shadcn@latest registry add @sightui=https://sightui.dev/r/{name}.json
npx shadcn@latest add @sightui/ar-measure
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `from` | `string \| [x, y]` | — | First end. |
| `to` | `string \| [x, y]` | — | Second end. |
| `label` | `string` | — | The reading, with its unit. |
| `tone` | `"neutral" \| "info" \| "ok" \| "warn" \| "critical"` | `"neutral"` | Colour of the mark. Use warn and critical only when someone should act. |
| `className` | `string` | — | Extra CSS class on the outer element. |

## Usage

```tsx
"use client"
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
}
```

## When to use

- Length of a scratch, width of a gap, height of a shelf.

## When not to use

- When your model cannot measure. Do not invent a number.
- Needs an ArLayer around it.

## Accessibility

- Marks are decorative for screen readers; labels are real text. Say the important part in your page text too.
- Movement stops when reduced motion is on.
