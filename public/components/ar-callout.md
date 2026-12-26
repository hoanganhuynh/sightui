# AR Callout

A small glass card tied to a point by a neat 45° line. It picks the side with room and never covers what it points to.

- Mode: `overlay`
- Domains: Field Repair & Inspection, Manufacturing QC, Food, Plants & Healthcare, Automotive & Glasses

## Install

```bash
npx shadcn@latest registry add @sightui=https://sightui.dev/r/{name}.json
npx shadcn@latest add @sightui/ar-callout
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `at` | `string \| [x, y]` | — | A detection id to follow, or a fixed point from 0 to 1. |
| `title` | `string` | — | The main words. Keep them short. |
| `detail` | `string` | — | A second, quieter line. |
| `icon` | `ReactNode` | — | Small icon in front of the text. |
| `tone` | `"neutral" \| "info" \| "ok" \| "warn" \| "critical"` | `"info"` | Colour of the mark. Use warn and critical only when someone should act. |
| `side` | `"left" \| "right" \| "top" \| "bottom"` | `"right"` | Preferred side. It moves over when there is no room. |
| `gap` | `number` | `30` | Distance from the point in CSS pixels. |
| `className` | `string` | — | Extra CSS class on the outer element. |

## Usage

```tsx
"use client"
import { useRef } from "react"
import { ArLayer } from "@/components/ui/ar-layer"
import { ArCallout } from "@/components/ui/ar-callout"

export default function Example() {
  const image = useRef<HTMLImageElement | null>(null)
  return (
    <div className="relative aspect-video">
      <img ref={image} src="/photo.jpg" alt="Open machine" className="h-full w-full object-contain" />
      <ArLayer media={image}>
        <ArCallout at={[0.62, 0.48]} tone="warn" title="Loose nut" detail="A quarter turn" />
      </ArLayer>
    </div>
  )
}
```

## When to use

- Naming a part, a fault or a price right where it is.
- One or two things worth saying on a frame.

## When not to use

- More than three at once; the picture gets lost.
- Needs an ArLayer around it.

## Accessibility

- Marks are decorative for screen readers; labels are real text. Say the important part in your page text too.
- Movement stops when reduced motion is on.
