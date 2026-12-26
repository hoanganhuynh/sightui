# Direction Dial

A half-circle dial that tells which way to look and how near it is.

- Mode: `panel`
- Domains: Automotive & Glasses, Robotics & Drones, Security & Perimeter

## Install

```bash
npx shadcn@latest registry add @sightui=https://sightui.dev/r/{name}.json
npx shadcn@latest add @sightui/direction-dial
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `targets` | `DialTarget[]` | — | Things to point at: label, bearing in degrees, distance from 0 to 1. |
| `label` | `string` | `"Around you"` | Name of the dial for screen readers. |
| `span` | `number` | `180` | Total angle shown, in degrees. |
| `labels` | `{ left?: string; ahead?: string; right?: string; none?: string }` | — | Words on the dial. |
| `className` | `string` | — | Extra CSS class on the outer element. |

## Usage

```tsx
import { DirectionDial } from "@/components/ui/direction-dial"

export default function Example() {
  return <DirectionDial targets={[{ id: "bike", label: "Motorbike", bearing: -52, distance: 0.4, tone: "warn" }]} />
}
```

## When to use

- Things outside the picture: a horn, a bike behind, a caller to the left.

## When not to use

- Exact positions; use Mini Map or 3D Drive View.

## Accessibility

- Directions are also listed as text, such as left or ahead.
