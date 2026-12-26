# Step Checklist

Steps that tick themselves off as the camera sees them done, with the current one clearly in front.

- Mode: `panel`
- Domains: Field Repair & Inspection, Food, Plants & Healthcare, Manufacturing QC

## Install

```bash
npx shadcn@latest registry add @sightui=https://sightui.dev/r/{name}.json
npx shadcn@latest add @sightui/step-checklist
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `title` | `string` | — | Name of the job. |
| `steps` | `ChecklistStep[]` | — | Steps with a state: todo, current, done or problem. |
| `onToggle` | `(id: string) => void` | — | Lets people tick steps by hand. |
| `labels` | `Partial<Record<StepState, string>>` | — | Words for the four states. |
| `className` | `string` | — | Extra CSS class on the outer element. |

## Usage

```tsx
import { StepChecklist } from "@/components/ui/step-checklist"

const STEPS = [
  { id: "1", label: "Unplug the machine", state: "done" as const },
  { id: "2", label: "Loosen the brass nut", detail: "A quarter turn", state: "current" as const },
  { id: "3", label: "Replace the seal", state: "todo" as const },
]

export default function Example() {
  return <StepChecklist title="Fix the leak" steps={STEPS} />
}
```

## When to use

- Repairs, cooking, packing and safety checks.

## When not to use

- Two or three stages of one flow; use Phase Steps.

## Accessibility

- Every state is said in words, not only by colour.
- With onToggle, each step is a real checkbox.
