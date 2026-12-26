# Stat Strip

A row of large, easy numbers under a camera view, each with an optional tick scale. Wraps to two columns on phones.

- Mode: `panel`
- Domains: Traffic & Parking, Food, Plants & Healthcare, Retail & Warehouse, Manufacturing QC

## Install

```bash
npx shadcn@latest registry add @sightui=https://sightui.dev/r/{name}.json
npx shadcn@latest add @sightui/stat-strip
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `items` | `StatItem[]` | — | Label and value, with optional detail, icon, tone and progress from 0 to 1. |
| `label` | `string` | `"Live numbers"` | Name of the group for screen readers. |
| `className` | `string` | — | Extra CSS class on the outer element. |

## Usage

```tsx
import { StatStrip } from "@/components/ui/stat-strip"

const ITEMS = [
  { id: "reps", label: "Reps", value: 8, detail: "of 12" },
  { id: "form", label: "Form", value: "91%", tone: "ok" as const, progress: 0.91 },
]

export default function Example() {
  return <StatStrip items={ITEMS} label="Workout" />
}
```

## When to use

- Two to five numbers people read while watching.

## When not to use

- Trends over time; use a chart.

## Accessibility

- Built as a description list, so each number is read with its label.
- Numbers use even-width digits and do not jump.
