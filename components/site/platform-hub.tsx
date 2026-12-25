"use client"

import Link from "next/link"
import { useRef, useState } from "react"
import { siteConfig } from "@/content/site"
import { SITE_VI } from "@/content/i18n/site-vi"
import { CopyButton } from "@/components/site/copy-button"
import { PlatformIcon } from "@/components/site/sight-icons"
import { SegIndicator } from "@/components/site/motion"
import { useLang } from "@/lib/i18n"
import { playSound } from "@/lib/sound"

type PlatformId = "react" | "mobile" | "go" | "rust" | "python"

const STACK_SNIPPETS: Record<
  PlatformId,
  {
    filename: string
    runtime: string
    description: string
    code: string
  }
> = {
  react: {
    filename: "intersection-feed.tsx",
    runtime: "React 19 · Next.js · Web",
    description: "Drop normalized 0–1 frames straight into DetectionOverlay over HLS, WebRTC, or MP4.",
    code: `import { DetectionOverlay } from "@/components/ui/detection-overlay"
import { useVideoDetections } from "@/hooks/use-video-detections"

export function LiveCamera({ videoRef, liveFrame }) {
  const detections = useVideoDetections(videoRef, { mode: "live", current: liveFrame, staleAfterMs: 500 })
  return <DetectionOverlay media={videoRef} detections={detections} fit="contain" />
}`,
  },
  mobile: {
    filename: "CameraOverlay.tsx",
    runtime: "React Native · iOS Swift · Android Kotlin",
    description: "Reuse pure fitRect() and normalized [0–1] boxes across native camera views or mobile WebViews.",
    code: `// Headless math helper (zero DOM dependencies) works in RN, Expo & mobile WebViews
import { fitRect, boxToView } from "@/lib/sightui"

const viewport = fitRect({ width: 1280, height: 720 }, screenSize, "cover")
const rect = boxToView(detection.box, viewport) // { x, y, width, height } in dp/pt`,
  },
  go: {
    filename: "stream_detections.go",
    runtime: "Golang · WebSocket / SSE",
    description: "Stream SightUI DetectionFrame JSON payloads directly from Go ONNX / OpenCV workers.",
    code: `type Detection struct {
    ID         string     \`json:"id,omitempty"\`
    Label      string     \`json:"label"\`
    Confidence float64    \`json:"confidence"\`
    Box        [4]float64 \`json:"box"\` // normalized [x, y, w, h] 0..1
}

type DetectionFrame struct {
    Time       float64     \`json:"time"\`
    Detections []Detection \`json:"detections"\`
}`,
  },
  rust: {
    filename: "detection_ws.rs",
    runtime: "Rust · serde / axum / ort",
    description: "Emit zero-allocation normalized detection frames from Rust edge inference services.",
    code: `#[derive(serde::Serialize)]
pub struct Detection {
    pub id: Option<String>,
    pub label: String,
    pub confidence: f32,
    pub box_norm: [f32; 4], // serialize as "box": [x, y, w, h] 0..1
}

#[derive(serde::Serialize)]
pub struct DetectionFrame {
    pub time: f64,
    pub detections: Vec<Detection>,
}`,
  },
  python: {
    filename: "export_yolo.py",
    runtime: "Python · Ultralytics YOLO · Supervision",
    description: "Convert YOLO or Roboflow Supervision inference dicts directly via SightUI TypeScript adapters.",
    code: `# Export Ultralytics YOLO or Roboflow Supervision JSON
rows = YOLO("yolo11n.pt")(frame)[0].summary()

# Convert in React / TypeScript client:
# const detections = fromUltralytics(rows, { width: 1920, height: 1080 })`,
  },
}

const AGENT_PROMPT = `Install all free SightUI camera AI components in this project:
npx shadcn@latest registry add @sightui=https://sightui.dev/r/{name}.json
npx shadcn@latest add @sightui/all
Read https://sightui.dev/llms.txt before writing code. Do not guess props.`

const TABS: { id: PlatformId; label: string }[] = [
  { id: "react", label: "ReactJS / Web" },
  { id: "mobile", label: "Mobile Apps" },
  { id: "go", label: "Golang" },
  { id: "rust", label: "Rust" },
  { id: "python", label: "Python / YOLO" },
]

export function PlatformHub() {
  const lang = useLang()
  const vi = lang === "vi" ? SITE_VI.stackHub : null
  const [active, setActive] = useState<PlatformId>("react")
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const listRef = useRef<HTMLDivElement | null>(null)
  const current = STACK_SNIPPETS[active]
  const activeRuntime = vi ? vi.snippets[active].runtime : current.runtime
  const activeDescription = vi ? vi.snippets[active].description : current.description

  const move = (idx: number) => {
    const next = TABS[idx]
    playSound("tick")
    setActive(next.id)
    tabRefs.current[idx]?.focus()
  }

  return (
    <section id="stack" className="w-full scroll-mt-20 border-t border-border/60 pb-20 pt-14">
      <div className="sight-container">
      <div className="sight-surface grid gap-8 overflow-hidden rounded-2xl border border-border bg-card p-6 sm:p-7 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:items-center">
        <div className="flex flex-col gap-4">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-secondary px-3 py-1 font-mono text-[11px] text-muted-foreground">
            <PlatformIcon platform={active} className="size-3.5 text-foreground" />
            <span>{vi ? vi.badge : "Universal Camera Wire Contract"}</span>
          </div>

          <h2 className="text-2xl font-medium tracking-[-0.02em] text-foreground sm:text-3xl">
            {vi ? vi.title : "Works across your entire stack"}
          </h2>
          <p className="text-[15px] text-muted-foreground">
            {vi ? (
              vi.description
            ) : (
              <>
                Ship React UI in Web or Mobile apps while streaming one normalized <code className="font-mono text-xs text-foreground">0–1</code> JSON contract from Golang, Rust, Python, or edge models.
              </>
            )}
          </p>

          <div className="flex flex-wrap gap-1.5">
            {siteConfig.platforms.map((p) => (
              <span
                key={p.id}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/80 px-2.5 py-1 text-xs text-muted-foreground"
              >
                <PlatformIcon platform={p.id} className="size-3 text-foreground" />
                <span>
                  {lang === "vi"
                    ? SITE_VI.platforms[p.id as keyof typeof SITE_VI.platforms] ?? p.label
                    : p.label}
                </span>
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            <CopyButton
              text={AGENT_PROMPT}
              label={lang === "vi" ? SITE_VI.copy.copyPrompt : "Copy prompt"}
              variant="primary"
            />
            <Link
              href="/docs/how-to-use"
              className="inline-flex h-9 min-h-[44px] sm:min-h-9 items-center rounded-full border border-border bg-secondary px-4 text-[13px] font-medium text-foreground transition-colors hover:bg-muted"
            >
              {vi ? vi.readDocs : "Read multi-stack docs"}
            </Link>
          </div>
        </div>

        <div className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-white/10 bg-[#09090b] text-zinc-100">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-3 py-2.5">
            <div
              ref={listRef}
              role="tablist"
              aria-label="Supported runtimes and languages"
              className="sight-seg flex flex-wrap gap-1"
            >
              <SegIndicator containerRef={listRef} activeKey={active} light />
              {TABS.map((t, idx) => {
                const selected = t.id === active
                return (
                  <button
                    key={t.id}
                    ref={(el) => {
                      tabRefs.current[idx] = el
                    }}
                    type="button"
                    role="tab"
                    data-seg-item=""
                    aria-selected={selected}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => {
                      playSound("tick")
                      setActive(t.id)
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "ArrowRight") {
                        e.preventDefault()
                        move((idx + 1) % TABS.length)
                      } else if (e.key === "ArrowLeft") {
                        e.preventDefault()
                        move((idx - 1 + TABS.length) % TABS.length)
                      }
                    }}
                    className={`inline-flex h-7 items-center gap-1.5 rounded-full px-2.5 font-mono text-[11px] transition-colors duration-[250ms] ${
                      selected
                        ? "bg-white text-black font-medium"
                        : "text-zinc-400 hover:bg-white/5 hover:text-zinc-100"
                    }`}
                  >
                    <PlatformIcon platform={t.id} className="size-3" />
                    <span>{t.label}</span>
                  </button>
                )
              })}
            </div>
            <CopyButton text={current.code} label={lang === "vi" ? SITE_VI.copy.copySnippet : "Copy snippet"} />
          </div>

          <div key={active} className="sight-panel-enter flex flex-col">
            <div className="flex items-center justify-between border-b border-white/5 px-4 py-2 font-mono text-[11px] text-zinc-400">
              <span>{current.filename}</span>
              <span>{activeRuntime}</span>
            </div>
            <pre
              tabIndex={0}
              aria-label={`${activeRuntime} integration example`}
              className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-zinc-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <code>{current.code}</code>
            </pre>
            <div className="border-t border-white/5 bg-white/[0.02] px-4 py-2 text-[12px] text-zinc-400">
              {activeDescription}
            </div>
          </div>
        </div>
      </div>
      </div>
    </section>
  )
}
