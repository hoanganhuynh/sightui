#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
PORT="${SMOKE_PORT:-4321}"
ITEMS=("$@")
if [ ${#ITEMS[@]} -eq 0 ]; then
  ITEMS=("detection-overlay" "adapters")
fi

TMP_DIR="$(mktemp -d)"
SERVER_PID=""

cleanup() {
  if [ -n "$SERVER_PID" ] && kill -0 "$SERVER_PID" 2>/dev/null; then
    kill "$SERVER_PID" 2>/dev/null || true
    wait "$SERVER_PID" 2>/dev/null || true
  fi
  rm -rf "$TMP_DIR"
}
trap cleanup EXIT INT TERM

cd "$ROOT_DIR"
npm run registry:build
npx shadcn@latest registry validate ./registry.json

npx serve public -l "$PORT" >/dev/null 2>&1 &
SERVER_PID=$!

# Wait for static server to listen
for _ in $(seq 1 30); do
  if curl -sf "http://localhost:${PORT}/r/core.json" >/dev/null 2>&1; then
    break
  fi
  sleep 0.3
done

if ! curl -sf "http://localhost:${PORT}/r/core.json" >/dev/null 2>&1; then
  echo "Smoke server failed to start on port ${PORT}" >&2
  exit 1
fi

cd "$TMP_DIR"
npx --yes create-next-app@latest app --ts --tailwind --eslint --app --no-src-dir --no-react-compiler --import-alias "@/*" --use-npm --yes
cd app
npx --yes shadcn@latest init -y -d
npx --yes shadcn@latest registry add "@sightui=http://localhost:${PORT}/r/{name}.json"

ADD_ARGS=()
for item in "${ITEMS[@]}"; do
  ADD_ARGS+=("@sightui/${item}")
done
npx --yes shadcn@latest add "${ADD_ARGS[@]}" --yes

# Verify no unresolved @/registry/ imports remain
if grep -rn "@/registry/" components lib hooks app 2>/dev/null; then
  echo "Found unresolved @/registry/ imports in installed files" >&2
  exit 1
fi

# Verify CSS variables were installed
if ! grep -q -- "--sight-critical" app/globals.css; then
  echo "Expected --sight-critical in app/globals.css" >&2
  exit 1
fi

# Build a page using whatever components/libs were installed
node -e '
const fs = require("fs");
const has = (p) => fs.existsSync(p);

const imports = [];
const body = [];

if (has("lib/sightui-adapters.ts")) {
  imports.push(`import { fromUltralytics } from "@/lib/sightui-adapters";`);
  body.push(`const sampleDetections = fromUltralytics([{ name: "car", class: 2, confidence: 0.94, box: { x1: 120, y1: 100, x2: 320, y2: 260 }, track_id: 1 }], { width: 1280, height: 720 });`);
} else if (has("lib/sightui.ts")) {
  imports.push(`import type { Detection } from "@/lib/sightui";`);
  body.push(`const sampleDetections: Detection[] = [{ id: "1", label: "car", confidence: 0.94, box: [0.1, 0.1, 0.2, 0.2] }];`);
}

if (has("components/ui/detection-overlay.tsx") && has("hooks/use-video-detections.ts")) {
  imports.push(`import { DetectionOverlay } from "@/components/ui/detection-overlay";`);
  imports.push(`import { useVideoDetections } from "@/hooks/use-video-detections";`);
}

if (has("components/ui/privacy-mask.tsx")) {
  imports.push(`import { PrivacyMask } from "@/components/ui/privacy-mask";`);
}
if (has("components/ui/class-filter.tsx")) {
  imports.push(`import { ClassFilter } from "@/components/ui/class-filter";`);
}
if (has("components/ui/camera-tile.tsx")) {
  imports.push(`import { CameraTile } from "@/components/ui/camera-tile";`);
}
if (has("components/ui/camera-grid.tsx")) {
  imports.push(`import { CameraGrid } from "@/components/ui/camera-grid";`);
}
if (has("components/ui/event-list.tsx")) {
  imports.push(`import { EventList } from "@/components/ui/event-list";`);
}
if (has("components/ui/vision-answer.tsx")) {
  imports.push(`import { VisionAnswer } from "@/components/ui/vision-answer";`);
}
if (has("components/ui/capture-guide.tsx")) {
  imports.push(`import { CaptureGuide } from "@/components/ui/capture-guide";`);
}
if (has("components/ui/machine-status.tsx")) {
  imports.push(`import { MachineStatus } from "@/components/ui/machine-status";`);
}
if (has("components/ui/glance-cue.tsx")) {
  imports.push(`import { GlanceCue } from "@/components/ui/glance-cue";`);
}

const jsxParts = [];
if (has("components/ui/detection-overlay.tsx")) {
  jsxParts.push(`
      <div className="relative h-64 w-96 bg-black">
        <video ref={videoRef} className="h-full w-full object-contain" muted />
        <DetectionOverlay media={videoRef} detections={liveDetections} />
        ${has("components/ui/privacy-mask.tsx") ? `<PrivacyMask media={videoRef} detections={liveDetections} />` : ""}
      </div>`);
}
if (has("components/ui/class-filter.tsx")) {
  jsxParts.push(`<ClassFilter classes={[{ label: "car", count: 1 }]} value={filter} onChange={setFilter} />`);
}
if (has("components/ui/camera-tile.tsx") && has("components/ui/camera-grid.tsx")) {
  jsxParts.push(`<CameraGrid layout={4} cameras={[{ id: "c1", label: "Gate 1", content: <CameraTile name="Gate 1" status="live"><div className="h-24 bg-neutral-800" /></CameraTile> }]} />`);
} else if (has("components/ui/camera-tile.tsx")) {
  jsxParts.push(`<CameraTile name="Gate 1" status="live"><div className="h-24 bg-neutral-800" /></CameraTile>`);
}
if (has("components/ui/event-list.tsx")) {
  jsxParts.push(`<EventList events={[{ id: "e1", cameraId: "c1", type: "intrusion", severity: "warning", status: "new", startedAt: "2026-12-24T10:00:00Z", detections: sampleDetections }]} />`);
}
if (has("components/ui/vision-answer.tsx")) {
  jsxParts.push(`<VisionAnswer state="idle" onAsk={() => {}} />`);
}
if (has("components/ui/capture-guide.tsx")) {
  jsxParts.push(`<CaptureGuide state="aligning" hint="move-closer"><div className="h-32 bg-neutral-900" /></CaptureGuide>`);
}
if (has("components/ui/machine-status.tsx")) {
  jsxParts.push(`<MachineStatus name="Bot-01" mode="auto" doing="Moving to aisle B" />`);
}
if (has("components/ui/glance-cue.tsx")) {
  jsxParts.push(`<GlanceCue cues={[{ id: "q1", text: "Turn left", level: "info", direction: "left" }]} />`);
}

const code = `"use client";
import { useRef, useState } from "react";
${imports.join("\n")}

export default function SmokePage() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  ${body.join("\n  ")}
  ${has("hooks/use-video-detections.ts") ? `const liveDetections = useVideoDetections(videoRef, { mode: "live", frame: { time: 0, detections: sampleDetections } });` : `const liveDetections = sampleDetections;`}
  ${has("components/ui/class-filter.tsx") ? `const [filter, setFilter] = useState({ hidden: [] as string[], minConfidence: 0.5 });` : ""}
  return (
    <main className="p-6 space-y-6">
      ${jsxParts.join("\n      ")}
    </main>
  );
}
`;
fs.writeFileSync("app/page.tsx", code);
'

# The documented examples have to compile too
node "$ROOT_DIR/scripts/write-example-pages.ts" "$PWD"

npm run build
echo "Smoke install passed for: ${ITEMS[*]}"
