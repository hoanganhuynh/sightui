import Link from "next/link"
import { components } from "@/content/components"
import { siteConfig } from "@/content/site"
import { HeroSection } from "@/components/site/hero"
import { FourModesSection } from "@/components/site/four-modes"
import { PrivacyShowcase } from "@/components/site/privacy-showcase"
import { ComponentCard } from "@/components/site/component-card"
import { CopyButton } from "@/components/site/copy-button"

const YOLO_SNIPPET = `# 1. Export Ultralytics YOLO detections
rows = model(frame)[0].summary()

# 2. Convert in React with SightUI
import { fromUltralytics } from "@/lib/sightui-adapters"
const detections = fromUltralytics(rows, { width: 1920, height: 1080 })`

const AGENT_PROMPT = `Install all free SightUI camera AI components in this project:
npx shadcn@latest registry add @sightui=https://sightui.dev/r/{name}.json
npx shadcn@latest add @sightui/all
Read https://sightui.dev/llms.txt before writing code. Do not guess props.`

export default function HomePage() {
  return (
    <div>
      <HeroSection />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-medium tracking-[-0.02em] text-foreground sm:text-3xl">
              11 free MIT building blocks
            </h2>
            <p className="mt-1.5 text-[15px] text-muted-foreground">
              Copy source directly via shadcn CLI across surveillance, phone capture, robotics, and glance HUDs.
            </p>
          </div>
          <Link
            href="/components"
            className="text-[13px] font-medium text-foreground underline underline-offset-4 hover:text-muted-foreground"
          >
            View all components
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {components.map((item) => (
            <ComponentCard key={item.slug} item={item} />
          ))}
        </div>
      </section>

      <FourModesSection />

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="rounded-[20px] border border-border bg-card p-6 sm:p-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-medium tracking-[-0.02em] text-foreground">
              {siteConfig.boundary.title}
            </h2>
            <p className="mt-2 text-[15px] text-muted-foreground">
              {siteConfig.boundary.description}
            </p>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {siteConfig.domains.map((domain) => (
              <Link
                key={domain}
                href={`/components?domain=${encodeURIComponent(domain)}`}
                className="inline-flex h-8 items-center rounded-full border border-border bg-background px-3 text-xs text-muted-foreground transition-colors hover:text-foreground"
              >
                {domain}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <PrivacyShowcase />

      <section className="mx-auto max-w-6xl px-4 pb-20 pt-10 sm:px-6">
        <div className="grid gap-6 rounded-[20px] border border-border bg-card p-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:items-center">
          <div className="flex flex-col gap-3">
            <h2 className="text-2xl font-medium tracking-[-0.02em] text-foreground">
              Works with your model
            </h2>
            <p className="text-[15px] text-muted-foreground">
              Bring YOLO, Supervision, or any vision-language model. SightUI normalizes bounding coordinates so resized streams never drift.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <CopyButton text={AGENT_PROMPT} label="Copy prompt" variant="primary" />
              <Link
                href="/docs"
                className="inline-flex h-9 min-h-[44px] sm:min-h-9 items-center rounded-full border border-border bg-background px-4 text-[13px] font-medium text-foreground hover:bg-muted"
              >
                Read docs
              </Link>
            </div>
          </div>

          <pre
            tabIndex={0}
            aria-label="YOLO Python and TypeScript integration example"
            className="overflow-x-auto rounded-[12px] border border-border bg-background p-4 text-xs leading-relaxed text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <code>{YOLO_SNIPPET}</code>
          </pre>
        </div>
      </section>
    </div>
  )
}
