# SightUI

**UI components for apps that see.** Real-time React UI components for camera AI interfaces across CCTV/traffic, handheld phone capture, robots/drones, vehicles, and smart glasses.

SightUI covers the live camera and AI vision interaction layer only — bring your own charts and analytics dashboards for reporting.

## Components (MIT)

- **Core & Shared:** `core`, `adapters` (Ultralytics YOLO & Roboflow Supervision), `detection-overlay`, `privacy-mask`, `class-filter`, `vision-answer`
- **Watch (CCTV & Traffic):** `camera-tile`, `camera-grid`, `event-list`
- **Aim (Phone):** `capture-guide`
- **Supervise (Robots & Drones):** `machine-status`
- **Glance (Vehicles & Smart Glasses):** `glance-cue`

## Install via shadcn CLI

```bash
npx shadcn@latest registry add @sightui=https://sightui.dev/r/{name}.json
npx shadcn@latest add @sightui/all
```

## Development

```bash
npm run dev            # Run local Next.js docs & demo site
npm run registry:build # Build public/r/*.json registry payloads
npm test               # Run Vitest unit & real-Chromium browser tests
npm run build          # Generate agent docs (public/llms.txt, public/components/*.md) + static export in out/
npx playwright test    # Run Playwright E2E, axe-core WCAG 2.1 AA, and performance tests
npm run smoke -- all   # Install all components into a fresh Next.js project and build
```
