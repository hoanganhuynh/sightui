import type { Metadata } from "next"
import { siteConfig } from "@/content/site"
import { CopyButton } from "@/components/site/copy-button"

export const metadata: Metadata = {
  title: "Docs",
  description:
    "Install SightUI via shadcn CLI, integrate Web, ReactJS, Mobile, Golang, Rust, or Python YOLO/Supervision backends, and follow camera privacy guidelines.",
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

const MULTI_BACKEND_SNIPPET = `# 1. Python (Ultralytics YOLO / Supervision)
results = YOLO("yolo11n.pt")("frame.jpg")
# -> fromUltralytics(results[0].summary(), { width: 1920, height: 1080 })

// 2. Golang WebSocket JSON Emitter
type DetectionFrame struct {
    Time       float64 \`json:"time"\`
    Detections []struct {
        ID         string     \`json:"id,omitempty"\`
        Label      string     \`json:"label"\`
        Confidence float64    \`json:"confidence"\`
        Box        [4]float64 \`json:"box"\` // normalized [0..1]
    } \`json:"detections"\`
}

// 3. Rust serde Emitter (axum / tokio / ort)
#[derive(serde::Serialize)]
pub struct DetectionFrame { pub time: f64, pub detections: Vec<Detection> }`

export default function DocsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 font-mono text-[11px] text-muted-foreground">
        <span>Web · ReactJS · Mobile · Golang · Rust · Python</span>
      </div>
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
            SightUI installs directly as React + TypeScript source into your repository via the shadcn CLI, ready for Web apps, Electron, or React Native / Mobile WebViews.
          </p>
          <div className="sight-surface flex flex-col gap-3 rounded-2xl border border-border bg-card p-4">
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
            All coordinates are normalized from 0 to 1 relative to the source media frame so resizing containers across Web or Mobile viewports or switching between <code className="font-mono text-xs">contain</code> and <code className="font-mono text-xs">cover</code> never shifts boxes.
          </p>
          <pre
            tabIndex={0}
            aria-label="Common detection TypeScript schema"
            className="sight-surface overflow-x-auto rounded-2xl border border-border bg-card p-4 font-mono text-xs leading-relaxed text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <code>{SCHEMA_SNIPPET}</code>
          </pre>
        </section>

        <section id="adapters" className="flex flex-col gap-3">
          <h2 className="text-xl font-medium text-foreground">
            3. Connecting YOLO, Golang, Rust &amp; Mobile
          </h2>
          <p className="text-[15px] text-muted-foreground">
            Stream normalized <code className="font-mono text-xs">DetectionFrame</code> JSON over WebSocket/SSE from Golang, Rust, or edge runtimes, or convert raw Python exports from Ultralytics YOLO and Roboflow Supervision in TypeScript with <code className="font-mono text-xs">fromUltralytics</code> and <code className="font-mono text-xs">fromSupervision</code>.
          </p>
          <pre
            tabIndex={0}
            aria-label="Multi-platform integration snippets for Python YOLO, Golang, and Rust"
            className="sight-surface overflow-x-auto rounded-2xl border border-border bg-card p-4 font-mono text-xs leading-relaxed text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <code>{MULTI_BACKEND_SNIPPET}</code>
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
