"use client"

import Link from "next/link"
import { ArrowRightIcon as ArrowRight, ChevronRightIcon as ChevronRight } from "@/registry/sightui/icons"
import { siteConfig } from "@/content/site"
import { SITE_VI } from "@/content/i18n/site-vi"
import { CopyButton } from "@/components/site/copy-button"
import { CommandTabs, CodeFile } from "@/components/site/code-blocks"
import { DocsMobileNav, DocsSidebar } from "@/components/site/docs-sidebar"
import { useLang } from "@/lib/i18n"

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

export function DocsView() {
  const lang = useLang()
  const vi = lang === "vi" ? SITE_VI.docs : null

  return (
    <div className="sight-container-wide py-8">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-[240px_minmax(0,1fr)]">
        <aside className="hidden min-w-0 md:block md:border-r md:border-border/70 md:pr-5">
          <DocsSidebar current="/docs" />
        </aside>

        <article className="min-w-0 max-w-3xl">
          <DocsMobileNav title={vi ? vi.title : "Documentation"} />
          <div className="mt-2 mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 font-mono text-[11px] text-muted-foreground md:mt-0">
            <span>{vi ? vi.badge : "Web · ReactJS · Mobile · Golang · Rust · Python"}</span>
          </div>
          <h1 className="text-[36px] font-medium leading-[1.1] tracking-[-0.03em] text-foreground md:text-[44px]">
            {vi ? vi.title : "Documentation"}
          </h1>
          <p className="mt-3 text-[15px] text-muted-foreground">
            {vi ? vi.intro : siteConfig.boundary.description}
          </p>

      <div className="mt-10 flex flex-col gap-10">
        <section id="installation" className="flex flex-col gap-3">
          <h2 className="text-xl font-medium text-foreground">{vi ? vi.s1Title : "1. Installation"}</h2>
          <p className="text-[15px] text-muted-foreground">
            {vi
              ? vi.s1Desc
              : "SightUI installs directly as React + TypeScript source into your repository via the shadcn CLI, ready for Web apps, Electron, or React Native / Mobile WebViews."}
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
              <CopyButton
                text={INSTALL_CMD}
                label={lang === "vi" ? SITE_VI.copy.copyInstallCmd : "Copy install commands"}
              />
            </div>
          </div>
        </section>

        <section id="data-format" className="flex flex-col gap-3">
          <h2 className="text-xl font-medium text-foreground">{vi ? vi.s2Title : "2. Common data format"}</h2>
          <p className="text-[15px] text-muted-foreground">
            {vi ? (
              vi.s2Desc
            ) : (
              <>
                All coordinates are normalized from 0 to 1 relative to the source media frame so resizing containers across Web or Mobile viewports or switching between <code className="font-mono text-xs">contain</code> and <code className="font-mono text-xs">cover</code> never shifts boxes.
              </>
            )}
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
            {vi ? vi.s3Title : "3. Connecting YOLO, Golang, Rust & Mobile"}
          </h2>
          <p className="text-[15px] text-muted-foreground">
            {vi ? (
              vi.s3Desc
            ) : (
              <>
                Stream normalized <code className="font-mono text-xs">DetectionFrame</code> JSON over WebSocket/SSE from Golang, Rust, or edge runtimes, or convert raw Python exports from Ultralytics YOLO and Roboflow Supervision in TypeScript with <code className="font-mono text-xs">fromUltralytics</code> and <code className="font-mono text-xs">fromSupervision</code>.
              </>
            )}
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
            {vi ? vi.s4Title : "4. Privacy & real-time limits"}
          </h2>
          <ul className="list-disc space-y-2 pl-5 text-[15px] text-muted-foreground">
            {vi ? (
              vi.s4Bullets.map((item) => (
                <li key={item.lead}>
                  <strong className="font-medium text-foreground">{item.lead}</strong> {item.body}
                </li>
              ))
            ) : (
              <>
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
              </>
            )}
          </ul>
        </section>
      </div>
        </article>
      </div>
    </div>
  )
}

const STEPS_EN = [
  { id: "requirements", label: "Requirements" },
  { id: "add-registry", label: "1. Add the registry" },
  { id: "install", label: "2. Install components" },
  { id: "connect-model", label: "3. Connect your model" },
  { id: "render", label: "4. Draw on the video" },
  { id: "go-live", label: "5. Go live" },
  { id: "with-ai", label: "6. Build with AI agents" },
  { id: "reading-a-page", label: "Reading a component page" },
]

const ADAPTER_CODE = `import { fromUltralytics } from "@/lib/sightui-adapters"

// Ultralytics YOLO: results[0].summary() exported as JSON from Python
const detections = fromUltralytics(rows, { width: 1920, height: 1080 })
// → [{ id, label, confidence, box: [x, y, w, h] }]  (all 0–1)`

const RENDER_CODE = `"use client"

import { useRef } from "react"
import { DetectionOverlay } from "@/components/ui/detection-overlay"
import { useVideoDetections } from "@/hooks/use-video-detections"
import type { DetectionFrame } from "@/lib/sightui"

export function GateCamera({ frames }: { frames: DetectionFrame[] }) {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const detections = useVideoDetections(videoRef, { mode: "recorded", frames })

  return (
    <div className="relative aspect-video overflow-hidden rounded-xl bg-black">
      <video ref={videoRef} src="/gate.mp4" muted playsInline className="h-full w-full object-contain" />
      <DetectionOverlay media={videoRef} detections={detections} fit="contain" />
    </div>
  )
}`

const LIVE_CODE = `// Live stream: push the newest frame from your WebSocket / SSE
const detections = useVideoDetections(videoRef, {
  mode: "live",
  current: latestFrame,   // DetectionFrame from Go, Rust or Python
  staleAfterMs: 500,      // hide boxes if the model falls behind
})`

const PAGE_ORDER_EN = [
  ["Preview", "Live demo with controls for every state. Toggle Code to see the source."],
  ["When to use / When not to use", "Pick the right component quickly, and see what to use instead."],
  ["Installation", "Registry + install command for pnpm, npm, yarn or bun."],
  ["Usage", "A minimal, copy-ready example with the file path."],
  ["API reference", "Every prop with type, default and description."],
  ["Accessibility", "Keyboard, screen reader and motion behaviour."],
  ["Notes for AI", "A short summary to paste into your coding assistant."],
  ["Related", "Components that are usually used together."],
]

function Step({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="flex scroll-mt-24 flex-col gap-3">
      <h2 className="text-[22px] font-medium tracking-[-0.02em] text-foreground">{title}</h2>
      {children}
    </section>
  )
}

function P({ children }: { children: React.ReactNode }) {
  return <p className="text-pretty text-[15px] leading-relaxed text-muted-foreground">{children}</p>
}

function Code({ children }: { children: React.ReactNode }) {
  return <code className="rounded-md bg-secondary px-1.5 py-0.5 font-mono text-[12.5px] text-foreground">{children}</code>
}

export function HowToUseView() {
  const lang = useLang()
  const vi = lang === "vi" ? SITE_VI.howToUse : null
  const steps = vi ? vi.steps : STEPS_EN
  const pageOrder = vi ? vi.orderItems : PAGE_ORDER_EN

  return (
    <div className="sight-container-wide py-8">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-[240px_minmax(0,1fr)]">
        <aside className="hidden min-w-0 md:block md:border-r md:border-border/70 md:pr-5">
          <DocsSidebar current="/docs/how-to-use" />
        </aside>

        <article className="flex min-w-0 max-w-3xl flex-col gap-12">
          <DocsMobileNav title={vi ? "Hướng dẫn" : "How to use"} />

          <header className="flex flex-col gap-4">
            <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-[13px] text-muted-foreground">
              <Link href="/docs" className="hover:text-foreground">
                {lang === "vi" ? SITE_VI.footer.docs : "Docs"}
              </Link>
              <ChevronRight aria-hidden="true" className="size-3.5" />
              <span className="text-foreground">{lang === "vi" ? SITE_VI.footer.howToUse : "How to use"}</span>
            </nav>
            <h1 className="text-[34px] font-medium leading-[1.1] tracking-[-0.03em] text-foreground sm:text-[42px]">
              {vi ? vi.title : "How to use SightUI"}
            </h1>
            <p className="max-w-2xl text-pretty text-[16px] leading-relaxed text-muted-foreground">
              {vi
                ? vi.intro
                : "From an empty project to a camera screen that tells operators what to do — in six steps. Works with any model: YOLO, Supervision, a vision-language API, or your own Go / Rust service."}
            </p>
            <ol className="flex flex-wrap gap-1.5" aria-label={vi ? "Các bước trong trang" : "Steps on this page"}>
              {steps.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="inline-flex h-7 items-center rounded-full border border-border bg-card px-3 text-xs text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ol>
          </header>

          <Step id="requirements" title={vi ? vi.reqTitle : "Requirements"}>
            <P>
              {vi ? (
                <>
                  {vi.reqBodyBefore}
                  <Code>&lt;video&gt;</Code>
                  {vi.reqBodyAfter}
                </>
              ) : (
                <>
                  A React 19 project with TypeScript and the <Code>@/*</Code> path alias — for example Next.js or Vite — with Tailwind CSS v4. Components are copied into your repo as source, so you own and can edit every line. SightUI never opens a camera connection: you bring your own <Code>&lt;video&gt;</Code> (HLS, WebRTC or a file).
                </>
              )}
            </P>
          </Step>

          <Step id="add-registry" title={vi ? vi.s1Title : "1. Add the registry"}>
            <P>{vi ? vi.s1Desc : "Tell the shadcn CLI where SightUI lives. Run this once per project."}</P>
            <CommandTabs label={vi ? "Thêm registry" : "Add registry"} commands={["shadcn@latest registry add @sightui=https://sightui.dev/r/{name}.json"]} />
          </Step>

          <Step id="install" title={vi ? vi.s2Title : "2. Install components"}>
            <P>
              {vi ? (
                vi.s2Desc
              ) : (
                <>
                  Install everything, or only what a screen needs. Files land in <Code>components/ui</Code>, <Code>hooks</Code> and <Code>lib</Code>.
                </>
              )}
            </P>
            <CommandTabs label={vi ? "Cài tất cả thành phần" : "Install all components"} commands={["shadcn@latest add @sightui/all"]} />
            <P>{vi ? vi.s2Or : "Or a single component, for example the overlay:"}</P>
            <CommandTabs label={vi ? "Cài 1 thành phần" : "Install one component"} commands={["shadcn@latest add @sightui/detection-overlay"]} />
          </Step>

          <Step id="connect-model" title={vi ? vi.s3Title : "3. Connect your model"}>
            <P>
              {vi ? (
                vi.s3Desc
              ) : (
                <>
                  Every component reads one format: boxes as <Code>[x, y, w, h]</Code> from 0 to 1 of the source frame. Convert YOLO or Supervision output with the adapters, or emit that JSON directly from your backend.
                </>
              )}
            </P>
            <CodeFile filename="lib/detections.ts" code={ADAPTER_CODE} />
            <P>
              {vi ? vi.s3LinkIntro : "Running Go, Rust or an edge device? See the"}{" "}
              <Link href="/#stack" className="underline underline-offset-4 hover:text-foreground">
                {vi ? vi.s3Link1 : "multi-stack examples"}
              </Link>{" "}
              {vi ? vi.s3LinkMid : "and the"}{" "}
              <Link href="/docs#data-format" className="underline underline-offset-4 hover:text-foreground">
                {vi ? vi.s3Link2 : "data format reference"}
              </Link>
              .
            </P>
          </Step>

          <Step id="render" title={vi ? vi.s4Title : "4. Draw on the video"}>
            <P>
              {vi ? (
                vi.s4Desc
              ) : (
                <>
                  Put the overlay on top of your video. It handles letterboxing for <Code>contain</Code> and cropping for <Code>cover</Code>, so boxes stay on target when the player resizes.
                </>
              )}
            </P>
            <CodeFile filename="components/gate-camera.tsx" code={RENDER_CODE} />
          </Step>

          <Step id="go-live" title={vi ? vi.s5Title : "5. Go live"}>
            <P>
              {vi
                ? vi.s5Desc
                : "For live streams, pass the newest frame instead of a recorded list. Boxes hide automatically if the model falls behind, so operators never act on stale data."}
            </P>
            <CodeFile filename="components/gate-camera.tsx" code={LIVE_CODE} />
            <P>
              {vi ? vi.s5After : "Then add decisions on top:"}{" "}
              <Link href="/components/event-list" className="underline underline-offset-4 hover:text-foreground">
                Event List
              </Link>{" "}
              {vi ? vi.s5Links[0].desc : "for alerts,"}{" "}
              <Link href="/components/vision-answer" className="underline underline-offset-4 hover:text-foreground">
                Vision Answer
              </Link>{" "}
              {vi ? vi.s5Links[1].desc : "for questions,"}{" "}
              <Link href="/components/privacy-mask" className="underline underline-offset-4 hover:text-foreground">
                Privacy Mask
              </Link>{" "}
              {vi ? vi.s5Links[2].desc : "for faces and plates."}
            </P>
          </Step>

          <Step id="with-ai" title={vi ? vi.s6Title : "6. Build with AI agents"}>
            <P>
              {vi ? vi.s6DescPrefix : "Every component page has a"}{" "}
              <span className="font-medium text-foreground">
                {lang === "vi" ? SITE_VI.copy.copyPrompt : "Copy prompt"}
              </span>{" "}
              {vi ? vi.s6DescMid : "button and a Markdown version. Point your agent at"}{" "}
              <a href="/llms.txt" className="underline underline-offset-4 hover:text-foreground">
                llms.txt
              </a>{" "}
              {vi ? vi.s6DescSuffix : "and it will install the right components and use real props."}
            </P>
            <CommandTabs label={vi ? "Bật shadcn MCP server" : "Enable the shadcn MCP server"} commands={["shadcn@latest mcp init"]} />
            <P>
              {vi ? vi.s6After : "Not sure which components fit your idea? Browse the"}{" "}
              <Link href="/use-cases" className="underline underline-offset-4 hover:text-foreground">
                {vi ? vi.s6UseCasesLink : "use case blueprints"}
              </Link>{" "}
              {vi ? vi.s6AfterSuffix : "— each one has a ready build prompt."}
            </P>
          </Step>

          <Step id="reading-a-page" title={vi ? vi.orderTitle : "Reading a component page"}>
            <P>{vi ? vi.orderDesc : "Every component page follows the same order, so you always know where to look."}</P>
            <ol className="sight-surface flex flex-col divide-y divide-border/70 overflow-hidden rounded-2xl border border-border bg-card">
              {pageOrder.map(([name, desc], i) => (
                <li key={name} className="flex gap-4 px-4 py-3">
                  <span className="w-5 shrink-0 font-mono text-[12px] text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[14px] font-medium text-foreground">{name}</span>
                    <span className="text-[13px] text-muted-foreground">{desc}</span>
                  </div>
                </li>
              ))}
            </ol>
          </Step>

          <section aria-label={vi ? "Bước tiếp theo" : "Next steps"} className="grid gap-3 sm:grid-cols-3">
            {(vi
              ? vi.nextSteps
              : [
                  { href: "/components/detection-overlay", title: "Detection Overlay", desc: "Start with boxes on video." },
                  { href: "/use-cases", title: "Use cases", desc: "See full screens by industry." },
                  { href: "/docs", title: "Reference", desc: "Data format, adapters, privacy." },
                ]
            ).map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className="sight-surface group flex flex-col gap-1 rounded-2xl border border-border bg-card p-4 transition-colors hover:border-foreground/25"
              >
                <span className="inline-flex items-center justify-between text-[14px] font-medium text-foreground">
                  {n.title}
                  <ArrowRight aria-hidden="true" className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                </span>
                <span className="text-[13px] text-muted-foreground">{n.desc}</span>
              </Link>
            ))}
          </section>
        </article>
      </div>
    </div>
  )
}
