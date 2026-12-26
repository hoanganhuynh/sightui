# AR Path

A lane of light lying on the ground in perspective, or a thin trail showing where something has been.

- Mode: `overlay`
- Domains: Automotive & Glasses, Robotics & Drones, Retail & Warehouse

## Install

```bash
npx shadcn@latest registry add @sightui=https://sightui.dev/r/{name}.json
npx shadcn@latest add @sightui/ar-path
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `points` | `[x, y][]` | — | Points from 0 to 1, nearest first. |
| `variant` | `"lane" \| "trail"` | `"lane"` | Wide lane on the ground, or thin trail. |
| `width` | `[near: number, far: number]` | `[0.3, 0.05]` | Lane width at both ends, as a share of the picture. |
| `progress` | `number` | `1` | How much of the path is drawn, 0 to 1. |
| `chevrons` | `boolean` | `true` | Arrows running along the lane. |
| `tone` | `"neutral" \| "info" \| "ok" \| "warn" \| "critical"` | `"ok"` | Colour of the mark. Use warn and critical only when someone should act. |

## Usage

```tsx
"use client"
import { useRef } from "react"
import { ArLayer } from "@/components/ui/ar-layer"
import { ArPath } from "@/components/ui/ar-path"

export default function Example() {
  const image = useRef<HTMLImageElement | null>(null)
  return (
    <div className="relative aspect-video">
      <img ref={image} src="/photo.jpg" alt="Open machine" className="h-full w-full object-contain" />
      <ArLayer media={image}>
        <ArPath points={[[0.5, 0.98], [0.5, 0.7], [0.52, 0.45], [0.55, 0.3]]} tone="info" />
      </ArLayer>
    </div>
  )
}
```

## When to use

- Walking or driving directions on a live view.
- The path of a ball, a hand or a robot.

## When not to use

- For routes across a whole building; use Mini Map or 3D Site Map.
- Needs an ArLayer around it.

## Accessibility

- Marks are decorative for screen readers; labels are real text. Say the important part in your page text too.
- Movement stops when reduced motion is on.
