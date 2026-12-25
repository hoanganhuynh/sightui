import type { Metadata } from "next"
import { siteConfig } from "@/content/site"
import { CopyButton } from "@/components/site/copy-button"

export const metadata: Metadata = {
  title: "Docs",
  description:
    "Install SightUI via shadcn CLI, convert YOLO or Supervision outputs, and follow camera privacy guidelines.",
}

const INSTALL_CMD = `${siteConfig.registryAddCommand}
${siteConfig.installAllCommand}`

const SCHEMA_SNIPPET = `type Point = [x: number, y: number] // 0–1
type Keypoint = { name?: string; x: number; y: number; confidence?: number }

type Detection = {
  id?: string
  label: string
  confidence: number
  box: [x: number, y: number, w: number, h: number] // 0–1
  polygon?: Point[]
  keypoints?: Keypoint[]
  attributes?: Record<string, string | number>
}

type DetectionFrame = { time: number; detections: Detection[] }`

const PYTHON_SNIPPET = `# Ultralytics YOLO -> JSON
from ultralytics import YOLO
import json

results = YOLO("yolo11n.pt")("frame.jpg")
with open("detections.json", "w") as f:
    json.dump(results[0].summary(), f)

# Roboflow Supervision -> JSONSink
import supervision as sv

sink = sv.JSONSink("supervision.json")
with sink:
    for frame_index, frame in enumerate(frames):
        detections = sv.Detections.from_ultralytics(model(frame)[0])
        sink.append(detections, custom_data={"frame_index": frame_index})`

export default function DocsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <h1 className="text-[36px] font-medium leading-[1.1] tracking-[-0.03em] text-foreground md:text-[44px]">
        Documentation
      </h1>
      <p className="mt-3 text-[15px] text-muted-foreground">
        {siteConfig.boundary.description}
      </p>

      <div className="mt-10 flex flex-col gap-10">
        <section id="installation" className="flex flex-col gap-3">
          <h2 className="text-xl font-medium text-foreground">1. Installation</h2>
          <p className="text-[15px] text-muted-foreground">
            SightUI installs directly as React + TypeScript source into your repository via the shadcn CLI. Every component depends only on React and your local <code className="font-mono text-xs">cn</code> helper.
          </p>
          <div className="flex flex-col gap-3 rounded-[20px] border border-border bg-card p-4">
            <pre
              tabIndex={0}
              aria-label="Installation commands"
              className="overflow-x-auto font-mono text-xs leading-relaxed text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <code>{INSTALL_CMD}</code>
            </pre>
            <div>
              <CopyButton text={INSTALL_CMD} label="Copy install commands" />
            </div>
          </div>
        </section>

        <section id="data-format" className="flex flex-col gap-3">
          <h2 className="text-xl font-medium text-foreground">2. Common data format</h2>
          <p className="text-[15px] text-muted-foreground">
            All coordinates are normalized from 0 to 1 relative to the source media frame so resizing containers or switching between <code className="font-mono text-xs">contain</code> and <code className="font-mono text-xs">cover</code> never shifts boxes.
          </p>
          <pre
            tabIndex={0}
            aria-label="Common detection TypeScript schema"
            className="overflow-x-auto rounded-[20px] border border-border bg-card p-4 font-mono text-xs leading-relaxed text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <code>{SCHEMA_SNIPPET}</code>
          </pre>
        </section>

        <section id="adapters" className="flex flex-col gap-3">
          <h2 className="text-xl font-medium text-foreground">
            3. Connecting YOLO &amp; Supervision
          </h2>
          <p className="text-[15px] text-muted-foreground">
            Export raw detections from Python and convert them in TypeScript with <code className="font-mono text-xs">fromUltralytics</code> or <code className="font-mono text-xs">fromSupervision</code>. Mismatched pixel vs normalized inputs throw a <code className="font-mono text-xs">DetectionFormatError</code> with the exact fix.
          </p>
          <pre
            tabIndex={0}
            aria-label="Python export snippet for Ultralytics YOLO and Supervision"
            className="overflow-x-auto rounded-[20px] border border-border bg-card p-4 font-mono text-xs leading-relaxed text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <code>{PYTHON_SNIPPET}</code>
          </pre>
        </section>

        <section id="privacy" className="flex flex-col gap-3">
          <h2 className="text-xl font-medium text-foreground">
            4. Privacy &amp; real-time limits
          </h2>
          <ul className="list-disc space-y-2 pl-5 text-[15px] text-muted-foreground">
            <li>
              <strong className="font-medium text-foreground">UI masking is not redaction security:</strong> <code className="font-mono text-xs">PrivacyMask</code> runs in the browser after the original stream arrives. Sensitive deployments must blur or mask media on the server.
            </li>
            <li>
              <strong className="font-medium text-foreground">Missed frames stay covered:</strong> Keep <code className="font-mono text-xs">holdMs</code> enabled (default 1000 ms) so brief detector dropouts do not expose faces.
            </li>
            <li>
              <strong className="font-medium text-foreground">Not safety-rated hardware:</strong> <code className="font-mono text-xs">MachineStatus</code> stop controls and <code className="font-mono text-xs">GlanceCue</code> alerts are UI indicators, not certified E-stop or ADAS systems.
            </li>
            <li>
              <strong className="font-medium text-foreground">Real-time stale guards:</strong> Live feeds compute staleness from browser arrival time (<code className="font-mono text-xs">staleAfterMs</code>, default 500 ms) rather than assuming camera clocks match.
            </li>
          </ul>
        </section>
      </div>
    </div>
  )
}
