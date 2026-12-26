<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./.github/assets/banner-dark.svg">
    <img src="./.github/assets/banner-light.svg" width="100%" alt="SightUI — UI components for apps that see.">
  </picture>
</p>

<p align="center">
  <a href="./LICENSE"><img alt="MIT license" src="https://img.shields.io/badge/License-MIT-18181b?style=flat-square"></a>
  <a href="./package.json"><img alt="React 19" src="https://img.shields.io/badge/React-19-18181b?style=flat-square&amp;logo=react"></a>
  <a href="./registry.json"><img alt="shadcn registry" src="https://img.shields.io/badge/shadcn-registry-18181b?style=flat-square&amp;logo=shadcnui"></a>
  <a href="./Package.swift"><img alt="SwiftUI package" src="https://img.shields.io/badge/SwiftUI-SPM-18181b?style=flat-square&amp;logo=swift"></a>
  <a href="#component-catalog"><img alt="32 components" src="https://img.shields.io/badge/32-components-2563eb?style=flat-square"></a>
  <a href="https://github.com/hoanganhuynh/sightui/stargazers"><img alt="GitHub stars" src="https://img.shields.io/github/stars/hoanganhuynh/sightui?style=flat-square&amp;color=18181b"></a>
</p>

<p align="center">
  <a href="#showcase"><b>Showcase</b></a> ·
  <a href="#quick-start"><b>Quick start</b></a> ·
  <a href="#component-catalog"><b>Components</b></a> ·
  <a href="#run-the-demos"><b>Run the demos</b></a> ·
  <a href="./public/llms.txt"><b>llms.txt</b></a>
</p>

**SightUI is an open-source React library for camera AI.** Connect your video and model output to show detections, alerts and controls directly on the feed.

Install individual components with the [shadcn CLI](#quick-start) or use the [SwiftUI package](#swiftui) for native apps.

## Showcase

Four of [64 scenarios](./content/use-cases.ts) with recorded video and simulated events. Select a preview to view the code.

<table>
<tr>
<td width="50%" valign="top">
<a href="./components/site/hero-watch-tab.tsx"><img src="./.github/assets/ev-watch.jpg" width="100%" alt="A thermal inset and hotspot mark the battery of a smoking scooter at charging bay 12."></a>
<br><strong>EV charging · CCTV</strong><br>
Locate an overheating battery and review the power cutoff.
</td>
<td width="50%" valign="top">
<a href="./components/site/scenario-ar-overlay.tsx"><img src="./.github/assets/cabin.jpg" width="100%" alt="A hand skeleton and gaze cone connect a two-finger gesture to the volume control."></a>
<br><strong>Touchless controls · Car</strong><br>
Adjust volume with two fingers and a glance.
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="./components/site/warehouse-mini-map.tsx"><img src="./.github/assets/warehouse.jpg" width="100%" alt="Warehouse robot camera with rack counts, a blocked aisle and a route map."></a>
<br><strong>Aisle inspection · Robot</strong><br>
Track stock and spot obstacles along the route.
</td>
<td width="50%" valign="top">
<a href="./public/components/glance-cue.md"><img src="./.github/assets/glasses.jpg" width="100%" alt="A street sign translated into a short direction cue on a glasses display."></a>
<br><strong>Sign translation · Smart glasses</strong><br>
Show the translation beside the original sign.
</td>
</tr>
</table>

## Quick start

In a React 19 project with Tailwind CSS 4 and [shadcn configured](https://ui.shadcn.com/docs/installation), register SightUI once and add the overlay.

```bash
npx shadcn@latest registry add "@sightui=https://raw.githubusercontent.com/hoanganhuynh/sightui/master/public/r/{name}.json"
npx shadcn@latest add @sightui/detection-overlay
```

### Draw your first detection

Put a clip at `public/camera.mp4`. The example marks a fixed region so you can check alignment before connecting a model.

```tsx
"use client"

import { useRef } from "react"
import { DetectionOverlay } from "@/components/ui/detection-overlay"

export function CameraFeed() {
  const video = useRef<HTMLVideoElement>(null)

  return (
    <div className="relative aspect-video overflow-hidden rounded-xl bg-black">
      <video
        ref={video}
        src="/camera.mp4"
        className="h-full w-full object-contain"
        muted autoPlay loop playsInline
      />
      <DetectionOverlay
        media={video}
        fit="contain"
        frameStyle="corners"
        detections={[
          { id: "bay-12", label: "Scooter", confidence: 0.96, box: [0.61, 0.44, 0.25, 0.48] },
        ]}
      />
    </div>
  )
}
```

Use `[x, y, width, height]` relative to the original frame. Values range from 0 to 1, starting at the top left. Match `fit` to the video’s CSS `object-fit`.

- **Live video** — Pass the latest detections and keep each track’s `id` stable.
- **Recorded video** — [Sync detections to playback](./registry/sightui/hooks/use-video-detections.ts) using [timestamped frames](./content/parking-ev-tracks.ts).
- **YOLO or Supervision** — Convert model output with the [adapters](./public/components/adapters.md).

## Component catalog

Select a component for installation, props and examples.

| Build | Components |
| --- | --- |
| Camera feeds | [Camera Tile](./public/components/camera-tile.md) · [Camera Grid](./public/components/camera-grid.md) · [Event List](./public/components/event-list.md) |
| Detection and privacy | [Detection Overlay](./public/components/detection-overlay.md) · [Class Filter](./public/components/class-filter.md) · [Privacy Mask](./public/components/privacy-mask.md) · [Adapters](./public/components/adapters.md) |
| On-camera guidance | [Capture Guide](./public/components/capture-guide.md) · [Vision Answer](./public/components/vision-answer.md) · [Machine Status](./public/components/machine-status.md) · [Glance Cue](./public/components/glance-cue.md) |
| AR annotations | [Layer](./public/components/ar-layer.md) · [Callout](./public/components/ar-callout.md) · [Marker](./public/components/ar-marker.md) · [Path](./public/components/ar-path.md) · [Measure](./public/components/ar-measure.md) · [Cuboid](./public/components/ar-cuboid.md) · [Loupe](./public/components/ar-loupe.md) · [Pose](./public/components/ar-pose.md) · [Heat](./public/components/ar-heat.md) |
| Panels and controls | [Phase Steps](./public/components/phase-steps.md) · [Stat Strip](./public/components/stat-strip.md) · [Insight Card](./public/components/insight-card.md) · [Step Checklist](./public/components/step-checklist.md) · [Mini Map](./public/components/mini-map.md) · [Person Card](./public/components/person-card.md) · [Direction Dial](./public/components/direction-dial.md) |
| 3D scenes | [Stage](./public/components/scene-3d.md) · [Body Map](./public/components/body-map-3d.md) · [Heat Field](./public/components/heat-field-3d.md) · [Site Map](./public/components/site-map-3d.md) · [Drive View](./public/components/drive-view-3d.md) |

<p align="center">
  <a href="./public/components/body-map-3d.md"><img src="./public/demo/previews/body-map-3d.webp" width="32%" alt="3D body map"></a>
  <a href="./public/components/site-map-3d.md"><img src="./public/demo/previews/site-map-3d.webp" width="32%" alt="3D site map"></a>
  <a href="./public/components/drive-view-3d.md"><img src="./public/demo/previews/drive-view-3d.webp" width="32%" alt="3D drive view"></a>
</p>

The [icon library](./registry/sightui/icons) includes 151 camera and vision symbols in linear, bulk and bold styles. Add it separately with `npx shadcn@latest add @sightui/icons`, or install the full registry with `npx shadcn@latest add @sightui/all`.

### SwiftUI

Add `https://github.com/hoanganhuynh/sightui.git` in Xcode under **File → Add Package Dependencies** and choose the `master` branch. Import `SightUI` in your app. The [native components](./registry/sightui/swiftui) target iOS 17+ and macOS 14+ with Swift tools 6.1.

## Run the demos

Use Node.js 24 LTS and npm.

```bash
git clone https://github.com/hoanganhuynh/sightui.git
cd sightui
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000) in English or [Vietnamese](http://localhost:3000/?lang=vi). Videos stream from Cloudflare R2.

- **Security camera** — Enable **Camera alerts** to hear the heat and smoke warnings.
- **Phone camera** — Toggle **Skeleton** to compare the original squat video with pose tracking.

| Command | Purpose |
| --- | --- |
| `npm run lint` | Check source files with ESLint |
| `npm run test:unit` | Run unit tests |
| `npx playwright install chromium` | Install the browser used by browser and end-to-end tests |
| `npm test` | Run unit and Chromium component tests |
| `npm run registry:build` | Generate shadcn payloads in `public/r/` |
| `npm run build` | Generate reference docs and export the static site to `out/` |
| `npx playwright test` | Test the static export, including accessibility and performance |
| `npm run smoke -- all` | Install the registry into a fresh project and build it |

## Contributing

[Suggest a use case or report a bug](https://github.com/hoanganhuynh/sightui/issues). Include the device, sample input and expected behavior. Remove personal data before sharing.

For new components, include a [demo](./demos), a [registry entry](./registry.json) and a [test](./tests).

## License and credits

[MIT](./LICENSE) · [Sound effects and attribution](./public/sfx/credits.txt) · [Body mesh source](./scripts/build-body-mesh.mjs)

Created by **[Anthony Huynh](https://github.com/hoanganhuynh)**. If you use SightUI, please consider [starring the repo](https://github.com/hoanganhuynh/sightui).
