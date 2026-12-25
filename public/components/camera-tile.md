# Camera Tile

Single camera stream frame showing stream name, semantic status badge, IANA-timezone clock, and offline retry.

- Mode: `watch`
- Domains: Security & Perimeter, Traffic & Parking, Retail & Warehouse, Construction & PPE

## Install

```bash
npx shadcn@latest registry add @sightui=https://sightui.dev/r/{name}.json
npx shadcn@latest add @sightui/camera-tile
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `name` | `string` | — | Camera label shown in the top-left badge. |
| `status` | `"loading" \| "live" \| "recording" \| "delayed" \| "offline"` | — | Current stream health state rendered with icon dot and text. |
| `children` | `ReactNode` | — | Video element, canvas, or overlay composition inside the 16:9 frame. |
| `timestamp` | `string` | — | ISO 8601 timestamp formatted in `timeZone`. |
| `timeZone` | `string` | `"UTC"` | IANA time zone string such as `Asia/Ho_Chi_Minh`. |
| `latencyMs` | `number` | — | Delay in milliseconds displayed when `status` is `delayed`. |
| `onRetry` | `() => void` | — | Displays a Retry button over dimmed media when `status` is `offline`. |
| `labels` | `CameraTileLabels` | — | Custom text overrides for all five statuses and Retry button. |
| `className` | `string` | — | Additional CSS classes applied to the tile root. |

## Usage

```tsx
<CameraTile name="Gate North" status="delayed" latencyMs={4000} timestamp="2026-12-24T01:00:00Z" timeZone="Asia/Ho_Chi_Minh">
  <video src="/gate.mp4" className="h-full w-full object-cover" muted />
</CameraTile>
```

## When to use

- Displaying live, recording, connecting, delayed, or offline camera feeds.
- Showing accurate wall-clock timestamps across camera sites in different time zones.

## When not to use

- Static media cards that do not carry live stream health or latency.

## Accessibility

- Every stream status pairs a colored dot with explicit text and tabular numerals.
- Offline retry button meets 44px touch targets on mobile viewports.
