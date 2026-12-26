# Detection Overlay

Frame-accurate SVG bounding boxes aligned over live or recorded video and images under contain, cover, or fill.

- Mode: `shared`
- Domains: Traffic & Parking, Construction & PPE, Manufacturing QC, Retail & Warehouse, Robotics & Drones

## Install

```bash
npx shadcn@latest registry add @sightui=https://sightui.dev/r/{name}.json
npx shadcn@latest add @sightui/detection-overlay
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `media` | `RefObject<HTMLVideoElement \| HTMLImageElement \| null>` | — | Ref to the underlying video or image element whose intrinsic size anchors coordinates. |
| `detections` | `Detection[]` | — | Normalized [0–1] detection items to render on the current frame. |
| `fit` | `"contain" \| "cover" \| "fill"` | `"contain"` | Matches the CSS object-fit mode applied to the media element. |
| `frameStyle` | `"box" \| "corners"` | `"box"` | Draw full bounding rectangles or corner brackets. |
| `strokeWidth` | `number` | `1.5` | Stroke width in CSS pixels for box outlines. |
| `showLabel` | `boolean` | `true` | Display the class name in the label pill. |
| `showIcon` | `boolean` | `true` | Display a semantic vector object glyph inside the label pill. |
| `showConfidence` | `boolean` | `true` | Display the confidence score alongside the label. |
| `lowConfidence` | `number` | `0.5` | Detections below this threshold switch to a dashed warning stroke. |
| `selectedId` | `string \| null` | `null` | ID of the currently selected tracked object. |
| `onSelect` | `(detection: Detection) => void` | — | Called when a tracked detection (with an id) is activated via click, Enter, or Space. |
| `labels` | `Record<string, string>` | — | Optional display-label overrides keyed by raw model class name. |
| `className` | `string` | — | Additional CSS classes applied to the SVG root. |

## Usage

```tsx
import { useRef } from "react"
import { DetectionOverlay } from "@/components/ui/detection-overlay"
import { useVideoDetections } from "@/hooks/use-video-detections"

export function IntersectionFeed() {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const detections = useVideoDetections(videoRef, { mode: "recorded", frames })
  return (
    <div className="relative aspect-video bg-black">
      <video ref={videoRef} src="/traffic.mp4" className="h-full w-full object-contain" muted />
      <DetectionOverlay media={videoRef} detections={detections} fit="contain" />
    </div>
  )
}
```

## When to use

- Rendering real-time YOLO, RT-DETR, or Supervision detections over a video or image stream.
- Supporting responsive containers or object-fit contain/cover without box drift.
- Letting operators pick a tracked object by keyboard or click.
- Busy scenes: labels step aside for each other and for anything beside the overlay marked data-keep-out; alerts keep their place first.

## When not to use

- When you only need a static thumbnail without interactive boxes or live stream sync.
- When rendering analytics charts or heatmaps outside the video frame.

## Accessibility

- Only detections with a stable id receive keyboard focus so focus never jumps between arbitrary objects.
- Selected boxes switch to corner brackets and high-contrast solid label backgrounds instead of relying on color alone.
- No motion transition is added to box coordinates so boxes stay locked to moving objects.
