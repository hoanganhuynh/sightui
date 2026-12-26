# Phase Steps

Shows where the camera is in its job: looking, found it, do this. As a full bar or a small pill.

- Mode: `panel`
- Domains: Food, Plants & Healthcare, Field Repair & Inspection, Automotive & Glasses, Security & Perimeter

## Install

```bash
npx shadcn@latest registry add @sightui=https://sightui.dev/r/{name}.json
npx shadcn@latest add @sightui/phase-steps
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `steps` | `PhaseStepItem[]` | — | Stages with a title and optional kicker, detail, icon and tone. |
| `current` | `string` | — | Id of the stage running now. |
| `onSelect` | `(id: string) => void` | — | Lets people jump to a stage. |
| `variant` | `"bar" \| "pill"` | `"bar"` | All stages in a row, or only the current one. |
| `label` | `string` | `"Progress"` | Name of the list for screen readers. |
| `className` | `string` | — | Extra CSS class on the outer element. |

## Usage

```tsx
import { PhaseSteps } from "@/components/ui/phase-steps"

const STEPS = [
  { id: "scan", title: "Reading the label" },
  { id: "find", title: "Found 3 jars" },
  { id: "act", title: "Pick the left one", tone: "ok" as const },
]

export default function Example() {
  return <PhaseSteps steps={STEPS} current="find" />
}
```

## When to use

- Any flow with two to five clear stages.

## When not to use

- Long checklists; use Step Checklist.

## Accessibility

- The running stage is marked with aria-current.
- Stages are buttons only when onSelect is set.
