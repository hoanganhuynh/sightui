# AR Layer

The see-through layer that keeps labels, paths and marks glued to the picture, whatever its size or crop.

- Mode: `overlay`
- Domains: Field Repair & Inspection, Automotive & Glasses, Food, Plants & Healthcare, Robotics & Drones

## Install

```bash
npx shadcn@latest registry add @sightui=https://sightui.dev/r/{name}.json
npx shadcn@latest add @sightui/ar-layer
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `media` | `RefObject<HTMLVideoElement \| HTMLImageElement \| null>` | — | Ref to the picture or video underneath. |
| `detections` | `Detection[]` | `[]` | Objects that marks can follow by id. |
| `fit` | `"contain" \| "cover" \| "fill"` | `"contain"` | Same value as the object-fit of the picture. |
| `children` | `ReactNode` | — | The marks to draw. |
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
        <ArCallout at={[0.5, 0.45]} title="Water valve" detail="Turn left to open" />
      </ArLayer>
    </div>
  )
}
```

## When to use

- Any time you draw something on a photo, a video or a live camera.
- Drawing your own marks with ArSheet, ArStroke and useArLayer.

## When not to use

- For plain boxes around objects; Detection Overlay already does that.

## Accessibility

- Marks are decorative for screen readers; labels are real text. Say the important part in your page text too.
- Movement stops when reduced motion is on.
