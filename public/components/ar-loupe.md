# AR Loupe

Enlarges a small detail from the same picture into a round lens in the corner, tied to its source by a line.

- Mode: `overlay`
- Domains: Manufacturing QC, Field Repair & Inspection, Food, Plants & Healthcare

## Install

```bash
npx shadcn@latest registry add @sightui=https://sightui.dev/r/{name}.json
npx shadcn@latest add @sightui/ar-loupe
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `at` | `string \| [x, y]` | — | A detection id to follow, or a fixed point from 0 to 1. |
| `label` | `string` | — | Words under the lens. |
| `dock` | `"top-left" \| "top-right" \| "bottom-left" \| "bottom-right"` | `"top-right"` | Corner where the lens sits. |
| `size` | `number` | `128` | Lens width in CSS pixels. |
| `padding` | `number` | `0.15` | Extra picture around the detail, as a share of its size. |
| `tone` | `"neutral" \| "info" \| "ok" \| "warn" \| "critical"` | `"info"` | Colour of the mark. Use warn and critical only when someone should act. |
| `className` | `string` | — | Extra CSS class on the outer element. |

## Usage

```tsx
"use client"
import { useRef } from "react"
import { ArLayer } from "@/components/ui/ar-layer"
import { ArLoupe } from "@/components/ui/ar-loupe"

export default function Example() {
  const image = useRef<HTMLImageElement | null>(null)
  return (
    <div className="relative aspect-video">
      <img ref={image} src="/photo.jpg" alt="Open machine" className="h-full w-full object-contain" />
      <ArLayer media={image}>
        <ArLoupe at={[0.44, 0.52]} label="Hairline crack" tone="critical" />
      </ArLayer>
    </div>
  )
}
```

## When to use

- Cracks, tiny print, seals and solder points.
- Letting people check the proof with their own eyes.

## When not to use

- Low-resolution streams, where zooming only shows blur.
- Needs an ArLayer around it.

## Accessibility

- Marks are decorative for screen readers; labels are real text. Say the important part in your page text too.
- Movement stops when reduced motion is on.
