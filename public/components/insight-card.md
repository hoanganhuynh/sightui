# Insight Card

One helpful thing the AI noticed, in a glass card with a soft glow running round its edge.

- Mode: `panel`
- Domains: Food, Plants & Healthcare, Automotive & Glasses, Retail & Warehouse, Field Repair & Inspection

## Install

```bash
npx shadcn@latest registry add @sightui=https://sightui.dev/r/{name}.json
npx shadcn@latest add @sightui/insight-card
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `title` | `string` | — | Short heading. |
| `children` | `ReactNode` | — | The insight itself. |
| `status` | `"ready" \| "thinking"` | `"ready"` | Thinking hides the text and shows a calm wait. |
| `icon` | `ReactNode` | — | Replaces the sparkle. |
| `badge` | `string` | — | Small tag next to the title. |
| `actions` | `ReactNode` | — | Buttons at the bottom. |
| `labels` | `{ thinking?: string }` | — | Words for the waiting state. |
| `className` | `string` | — | Extra CSS class on the outer element. |

## Usage

```tsx
import { InsightCard } from "@/components/ui/insight-card"

export default function Example() {
  return (
    <InsightCard title="With AI" badge="Just now">
      Your left knee drifts inwards. Push it out over your little toe.
    </InsightCard>
  )
}
```

## When to use

- The single most useful sentence on the screen.
- Showing that the AI is still thinking.

## When not to use

- Alarms; the glow is friendly, not urgent.
- More than one per screen.

## Accessibility

- New text is announced politely, and the waiting state is marked busy.
- The glow stands still with reduced motion.
