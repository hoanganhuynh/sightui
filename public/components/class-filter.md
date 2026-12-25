# Class Filter

Toggle detected classes and confidence threshold using a deny-list so newly appearing labels remain visible.

- Mode: `shared`
- Domains: Traffic & Parking, Retail & Warehouse, Construction & PPE, Manufacturing QC

## Install

```bash
npx shadcn@latest registry add @sightui=https://sightui.dev/r/{name}.json
npx shadcn@latest add @sightui/class-filter
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `classes` | `{ label: string; count: number }[]` | — | Detected classes and counts, typically derived with `labelCounts()`. |
| `value` | `DetectionFilter` | — | Current `{ hidden, minConfidence }` filter state. |
| `onChange` | `(filter: DetectionFilter) => void` | — | Called whenever a class is toggled or the confidence slider changes. |
| `labels` | `ClassFilterLabels` | — | Override heading, Select all button, empty-selection message, slider label, and class names. |
| `className` | `string` | — | Additional CSS classes applied to the card wrapper. |

## Usage

```tsx
const [filter, setFilter] = useState<DetectionFilter>({ hidden: [], minConfidence: 0.5 })
const visible = filterDetections(detections, filter)
return <ClassFilter classes={labelCounts(detections)} value={filter} onChange={setFilter} />
```

## When to use

- Letting operators hide noisy classes and raise the confidence cutoff in real time.
- Working with open-vocabulary or multi-class models where new labels appear mid-stream.

## When not to use

- When an operator must pick a single exclusive category (use a radio group instead).
- For post-hoc analytics filtering inside reporting dashboards.

## Accessibility

- Uses native HTML checkboxes and range inputs with associated labels and Arrow-key 0.05 stepping.
- Displays an explicit empty-state message and one-click Select all recovery when all classes are hidden.
