# Event List

Real-time chronological alert feed that freezes scroll position while operators inspect older events.

- Mode: `watch`
- Domains: Security & Perimeter, Traffic & Parking, Retail & Warehouse, Food, Plants & Healthcare

## Install

```bash
npx shadcn@latest registry add @sightui=https://sightui.dev/r/{name}.json
npx shadcn@latest add @sightui/event-list
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `events` | `CameraEvent[]` | — | Array of events sorted newest-first automatically. |
| `loading` | `boolean` | `false` | Displays fixed-height skeleton placeholders while loading. |
| `cameraNames` | `Record<string, string>` | — | Human-readable camera names keyed by `cameraId`. |
| `typeLabels` | `Record<string, string>` | — | Human-readable event type labels keyed by `type`. |
| `timeZone` | `string` | `"UTC"` | IANA time zone for event timestamps. |
| `selectedId` | `string \| null` | `null` | Currently selected event ID. |
| `onSelect` | `(event: CameraEvent) => void` | — | Called on click or Enter/Space selection. |
| `emptyMessage` | `string` | `"No events yet"` | Shown when there are no events to display. |
| `labels` | `EventListLabels` | — | Custom severity, new-events pill, and missing-snapshot labels. |
| `className` | `string` | — | Additional CSS classes applied to the container. |

## Usage

```tsx
<EventList
  events={events}
  cameraNames={{ "cam-1": "Nursing Wing B" }}
  typeLabels={{ fall: "Possible fall detected" }}
  onSelect={setSelectedEvent}
/>
```

## When to use

- Showing incoming safety, fall, intrusion, or traffic events alongside live camera feeds.
- Preventing live events from jumping the list while an operator is scrolled down.

## When not to use

- Multi-column analytical report tables or CSV export dashboards.

## Accessibility

- Implements roving-tabindex listbox navigation with ArrowUp, ArrowDown, and Enter.
- Floating new-events banner avoids shifting visible rows when scrolled down.
