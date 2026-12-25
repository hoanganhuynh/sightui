# Capture Guide

Handheld camera reticle with permission recovery, progress ring/bar, and debounced alignment coaching.

- Mode: `aim`
- Domains: Field Repair & Inspection, Food, Plants & Healthcare, Retail & Warehouse, Manufacturing QC

## Install

```bash
npx shadcn@latest registry add @sightui=https://sightui.dev/r/{name}.json
npx shadcn@latest add @sightui/capture-guide
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `state` | `"requesting" \| "denied" \| "unavailable" \| "aligning" \| "ready"` | — | Current camera permission or alignment stage. |
| `hint` | `"move-closer" \| "move-back" \| "center" \| "hold-still" \| "more-light"` | — | Live alignment guidance shown during `aligning`. |
| `shape` | `"rect" \| "square" \| "circle"` | `"rect"` | Guide reticle geometry. |
| `progress` | `number` | — | Capture readiness fraction from 0 to 1. |
| `onRetry` | `() => void` | — | Retry callback rendered when permission is denied. |
| `labels` | `CaptureGuideLabels` | — | Custom copy for permission, ready, retry, and hint messages. |
| `children` | `ReactNode` | — | Camera preview `<video>` stream beneath the reticle. |
| `className` | `string` | — | Additional CSS classes applied to the container. |

## Usage

```tsx
<CaptureGuide state="aligning" hint="move-closer" shape="rect" progress={0.6}>
  <video ref={videoRef} autoPlay playsInline muted className="h-full w-full object-cover" />
</CaptureGuide>
```

## When to use

- Guiding phone users to frame a damaged part, meal, plant leaf, or inspection surface.
- Handling camera permission prompts, denials, and missing-hardware states cleanly.

## When not to use

- Fixed overhead CCTV streams where the user does not aim the camera.

## Accessibility

- Debounces rapid alignment hint updates before announcing to screen readers so speech is not spammed.
- Ready state always pairs color change with explicit 'Got it' text.
