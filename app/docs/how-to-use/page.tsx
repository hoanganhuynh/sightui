import Link from "next/link"
import type { Metadata } from "next"
import { ArrowRight, ChevronRight } from "lucide-react"
import { CommandTabs, CodeFile } from "@/components/site/code-blocks"
import { DocsMobileNav, DocsSidebar } from "@/components/site/docs-sidebar"

export const metadata: Metadata = {
  title: "How to use",
  description:
    "Install SightUI, connect your camera AI model, render overlays on live video, and let coding agents build screens for you.",
}

const STEPS = [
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

const PAGE_ORDER = [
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

export default function HowToUsePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="grid grid-cols-1 gap-10 md:grid-cols-[220px_minmax(0,1fr)]">
        <aside className="hidden min-w-0 md:block">
          <DocsSidebar current="/docs/how-to-use" />
        </aside>

        <article className="flex min-w-0 flex-col gap-12">
          <DocsMobileNav title="How to use" />

          <header className="flex flex-col gap-4">
            <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-[13px] text-muted-foreground">
              <Link href="/docs" className="hover:text-foreground">Docs</Link>
              <ChevronRight aria-hidden="true" className="size-3.5" />
              <span className="text-foreground">How to use</span>
            </nav>
            <h1 className="text-[34px] font-medium leading-[1.1] tracking-[-0.03em] text-foreground sm:text-[42px]">
              How to use SightUI
            </h1>
            <p className="max-w-2xl text-pretty text-[16px] leading-relaxed text-muted-foreground">
              From an empty project to a camera screen that tells operators what to do — in six steps. Works with any model: YOLO, Supervision, a vision-language API, or your own Go / Rust service.
            </p>
            <ol className="flex flex-wrap gap-1.5" aria-label="Steps on this page">
              {STEPS.map((s) => (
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

          <Step id="requirements" title="Requirements">
            <P>
              A React 19 project with TypeScript and the <Code>@/*</Code> path alias — for example Next.js or Vite — with Tailwind CSS v4. Components are copied into your repo as source, so you own and can edit every line. SightUI never opens a camera connection: you bring your own <Code>&lt;video&gt;</Code> (HLS, WebRTC or a file).
            </P>
          </Step>

          <Step id="add-registry" title="1. Add the registry">
            <P>Tell the shadcn CLI where SightUI lives. Run this once per project.</P>
            <CommandTabs label="Add registry" commands={["shadcn@latest registry add @sightui=https://sightui.dev/r/{name}.json"]} />
          </Step>

          <Step id="install" title="2. Install components">
            <P>Install everything, or only what a screen needs. Files land in <Code>components/ui</Code>, <Code>hooks</Code> and <Code>lib</Code>.</P>
            <CommandTabs label="Install all components" commands={["shadcn@latest add @sightui/all"]} />
            <P>Or a single component, for example the overlay:</P>
            <CommandTabs label="Install one component" commands={["shadcn@latest add @sightui/detection-overlay"]} />
          </Step>

          <Step id="connect-model" title="3. Connect your model">
            <P>
              Every component reads one format: boxes as <Code>[x, y, w, h]</Code> from 0 to 1 of the source frame. Convert YOLO or Supervision output with the adapters, or emit that JSON directly from your backend.
            </P>
            <CodeFile filename="lib/detections.ts" code={ADAPTER_CODE} />
            <P>
              Running Go, Rust or an edge device? See the{" "}
              <Link href="/#stack" className="underline underline-offset-4 hover:text-foreground">multi-stack examples</Link> and the{" "}
              <Link href="/docs#data-format" className="underline underline-offset-4 hover:text-foreground">data format reference</Link>.
            </P>
          </Step>

          <Step id="render" title="4. Draw on the video">
            <P>Put the overlay on top of your video. It handles letterboxing for <Code>contain</Code> and cropping for <Code>cover</Code>, so boxes stay on target when the player resizes.</P>
            <CodeFile filename="components/gate-camera.tsx" code={RENDER_CODE} />
          </Step>

          <Step id="go-live" title="5. Go live">
            <P>For live streams, pass the newest frame instead of a recorded list. Boxes hide automatically if the model falls behind, so operators never act on stale data.</P>
            <CodeFile filename="components/gate-camera.tsx" code={LIVE_CODE} />
            <P>
              Then add decisions on top: <Link href="/components/event-list" className="underline underline-offset-4 hover:text-foreground">Event List</Link> for alerts,{" "}
              <Link href="/components/vision-answer" className="underline underline-offset-4 hover:text-foreground">Vision Answer</Link> for questions,{" "}
              <Link href="/components/privacy-mask" className="underline underline-offset-4 hover:text-foreground">Privacy Mask</Link> for faces and plates.
            </P>
          </Step>

          <Step id="with-ai" title="6. Build with AI agents">
            <P>
              Every component page has a <span className="font-medium text-foreground">Copy prompt</span> button and a Markdown version. Point your agent at <a href="/llms.txt" className="underline underline-offset-4 hover:text-foreground">llms.txt</a> and it will install the right components and use real props.
            </P>
            <CommandTabs label="Enable the shadcn MCP server" commands={["shadcn@latest mcp init"]} />
            <P>
              Not sure which components fit your idea? Browse the <Link href="/use-cases" className="underline underline-offset-4 hover:text-foreground">use case blueprints</Link> — each one has a ready build prompt.
            </P>
          </Step>

          <Step id="reading-a-page" title="Reading a component page">
            <P>Every component page follows the same order, so you always know where to look.</P>
            <ol className="sight-surface flex flex-col divide-y divide-border/70 overflow-hidden rounded-2xl border border-border bg-card">
              {PAGE_ORDER.map(([name, desc], i) => (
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

          <section aria-label="Next steps" className="grid gap-3 sm:grid-cols-3">
            {[
              { href: "/components/detection-overlay", title: "Detection Overlay", desc: "Start with boxes on video." },
              { href: "/use-cases", title: "Use cases", desc: "See full screens by industry." },
              { href: "/docs", title: "Reference", desc: "Data format, adapters, privacy." },
            ].map((n) => (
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
