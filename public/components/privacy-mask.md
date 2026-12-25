# Privacy Mask

UI-level solid or blur redaction over faces and license plates with hold-over persistence when a detector flickers.

- Mode: `shared`
- Domains: Traffic & Parking, Security & Perimeter, Field Repair & Inspection, Retail & Warehouse

## Important Warnings

- UI masking is NOT security: the original unmasked video still reaches the browser. Production systems requiring compliance must redact media on the server before streaming.
- Privacy Mask can only cover what your model detects (plus holdMs persistence). If your detector misses a face or plate entirely, it remains visible.

## Install

```bash
npx shadcn@latest registry add @sightui=https://sightui.dev/r/{name}.json
npx shadcn@latest add @sightui/privacy-mask
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `media` | `RefObject<HTMLVideoElement \| HTMLImageElement \| null>` | — | Ref to the underlying video or image element. |
| `detections` | `Detection[]` | — | Current frame detections; labels matching `labels` are masked. |
| `fit` | `"contain" \| "cover" \| "fill"` | `"contain"` | Matches the CSS object-fit mode of the media element. |
| `labels` | `string[]` | `["face", "plate"]` | Detection labels covered by the mask. |
| `mode` | `"solid" \| "blur"` | `"solid"` | Opaque solid block (recommended default) or backdrop blur with automatic solid fallback. |
| `padding` | `number` | `0.1` | Fractional expansion applied to each side of the box. |
| `holdMs` | `number` | `1000` | Milliseconds to retain a mask after a detection disappears. |
| `className` | `string` | — | Additional CSS classes applied to the mask container. |

## Usage

```tsx
<div className="relative aspect-video bg-black">
  <video ref={videoRef} src="/street.mp4" className="h-full w-full object-contain" muted />
  <PrivacyMask media={videoRef} detections={detections} mode="solid" holdMs={1000} />
</div>
```

## When to use

- Redacting detected faces and license plates by default in review or demo interfaces.
- Preventing brief frame flickers from exposing a face when a detector drops tracking for a few frames.

## When not to use

- As a security boundary: UI masking runs in the browser after the unredacted video has already been downloaded.
- For facial identification or personal watchlists.

## Accessibility

- Container is marked aria-hidden since masks redact visual regions rather than exposing interactive controls.
- Automatically falls back from blur to opaque solid when CSS backdrop-filter is unsupported.
