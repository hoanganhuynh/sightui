# Adapters

Pure TypeScript converters turning Ultralytics YOLO and Roboflow Supervision JSON outputs into normalized SightUI detections.

- Mode: `shared`
- Domains: Traffic & Parking, Manufacturing QC, Security & Perimeter, Robotics & Drones

## Install

```bash
npx shadcn@latest registry add @sightui=https://sightui.dev/r/{name}.json
npx shadcn@latest add @sightui/adapters
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `rows` | `unknown` | — | Raw JSON array exported by YOLO `result.summary()` or Supervision `JSONSink`. |
| `opts` | `Size \| { normalized: true } \| SupervisionOptions` | — | Source pixel dimensions `{ width, height }` (or `{ normalized: true }` for YOLO) plus `{ fps, frameKey, classNames, defaultConfidence }` for Supervision. |

## Usage

```tsx
import { fromUltralytics, fromSupervision } from "@/lib/sightui-adapters"

const detections = fromUltralytics(yoloRows, { width: 1920, height: 1080 })
const frames = fromSupervision(svRows, { width: 1920, height: 1080, fps: 25 })
```

## When to use

- Ingesting `result.summary()` JSON from Ultralytics YOLO (axis-aligned or rotated OBB).
- Ingesting `sv.JSONSink` frame rows from Roboflow Supervision.

## When not to use

- Running model inference in the browser (SightUI consumes JSON outputs from your model).

## Accessibility

- Throws `DetectionFormatError` with exact field path and actionable fix when pixels vs 0–1 coordinates are mixed up.
