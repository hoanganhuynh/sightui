# Person Card

Shows a staff member your own system has confirmed: photo, name, role, shift and a verified mark.

- Mode: `panel`
- Domains: Construction & PPE, Retail & Warehouse, Security & Perimeter

## Important Warnings

- SightUI never recognises faces. It only shows what your backend already confirmed.

## Install

```bash
npx shadcn@latest registry add @sightui=https://sightui.dev/r/{name}.json
npx shadcn@latest add @sightui/person-card
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `name` | `string` | — | Name from your staff system. |
| `role` | `string` | — | Job or position. |
| `photo` | `string` | — | Picture address. Initials are shown without one. |
| `verified` | `boolean` | `false` | Your system has confirmed this person. |
| `facts` | `PersonFact[]` | `[]` | Short facts such as staff ID and shift. |
| `action` | `ReactNode` | — | A button or link. |
| `variant` | `"portrait" \| "row"` | `"portrait"` | Tall card or compact row. |
| `labels` | `{ verified?: string; unverified?: string }` | — | Words for both states. |
| `className` | `string` | — | Extra CSS class on the outer element. |

## Usage

```tsx
import { PersonCard } from "@/components/ui/person-card"

export default function Example() {
  return <PersonCard name="Anthony Huynh" role="Site engineer" verified facts={[{ id: "shift", label: "Shift", value: "07:00 to 15:00" }]} />
}
```

## When to use

- On-shift staff at a gate, a site or a counter.

## When not to use

- Naming customers, visitors or passers-by.
- Watchlists of any kind.

## Accessibility

- The verified state is written out, not only drawn.
- Initials replace a photo that fails to load.
