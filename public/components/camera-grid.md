# Camera Grid

Paginated 1, 4, or 9-camera monitoring wall with per-cell error isolation and keyboard expand/collapse.

- Mode: `watch`
- Domains: Security & Perimeter, Traffic & Parking, Retail & Warehouse, Construction & PPE

## Install

```bash
npx shadcn@latest registry add @sightui=https://sightui.dev/r/{name}.json
npx shadcn@latest add @sightui/camera-grid
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `cameras` | `{ id: string; label: string; content: ReactNode }[]` | — | Ordered list of camera cells to paginate across the grid. |
| `layout` | `1 \| 4 \| 9` | — | Number of slots per page. |
| `labels` | `CameraGridLabels` | — | Custom empty slot, pagination, expand, collapse, and error fallback labels. |
| `className` | `string` | — | Additional CSS classes applied to the grid container. |

## Usage

```tsx
<CameraGrid
  layout={4}
  cameras={streams.map((s) => ({
    id: s.id,
    label: s.name,
    content: <CameraTile name={s.name} status={s.status} />,
  }))}
/>
```

## When to use

- Monitoring 4 to dozens of camera tiles cleanly without rendering all streams simultaneously.
- Isolating a crashing video decoder in one cell so neighboring feeds stay visible.

## When not to use

- A single standalone camera view (use Camera Tile directly).

## Accessibility

- Pressing Enter on Expand isolates a single feed; pressing Escape returns to the grid and restores focus to that cell's Expand button.
- Each cell sits inside an isolated ErrorBoundary so one stream error never blanks the rest of the wall.
