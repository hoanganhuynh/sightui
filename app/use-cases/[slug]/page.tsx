import Link from "next/link"
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { ArrowLeft, ArrowRight, Camera, CheckCircle2, ScanEye, BrainCircuit, BellRing, Sparkles, X } from "lucide-react"
import { CAMERA_LABELS, getUseCase } from "@/content/use-cases"
import { getComponentBySlug } from "@/content/components"
import { getPublishedUseCases } from "@/lib/use-cases-server"
import { UseCaseSceneView } from "@/components/site/use-case-scene"
import { CopyButton } from "@/components/site/copy-button"
import { CameraKindIcon, ComponentDomainIcon, IndustryIcon } from "@/components/site/sight-icons"

const STEP_ICONS = [Camera, ScanEye, BrainCircuit, BellRing]

export function generateStaticParams() {
  return getPublishedUseCases().map((u) => ({ slug: u.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const uc = getUseCase(slug)
  if (!uc) return { title: "Not found" }
  return { title: uc.title, description: uc.tagline }
}

export default async function UseCaseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const published = getPublishedUseCases()
  const index = published.findIndex((u) => u.slug === slug)
  const uc = published[index]
  if (!uc) notFound()

  const prev = published[(index - 1 + published.length) % published.length]
  const next = published[(index + 1) % published.length]

  const prompt = `Build a "${uc.title}" screen with SightUI.
npx shadcn@latest registry add @sightui=https://sightui.dev/r/{name}.json
npx shadcn@latest add ${uc.components.map((c) => `@sightui/${c}`).join(" ")}
Read https://sightui.dev/llms.txt before writing code. Do not guess props.`

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <Link
        href="/use-cases"
        className="inline-flex items-center gap-1.5 text-[13px] text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft aria-hidden="true" className="size-3.5" />
        All use cases
      </Link>

      <header className="mt-5 flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-0.5 text-[11px] text-muted-foreground">
            <CameraKindIcon kind={uc.camera} className="size-3 text-foreground" />
            {CAMERA_LABELS[uc.camera]}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-0.5 text-[11px] text-muted-foreground">
            <IndustryIcon domain={uc.industry} className="size-3 text-foreground" />
            {uc.industry}
          </span>
        </div>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl">
            <h1 className="text-balance text-[32px] font-medium leading-[1.1] tracking-[-0.03em] text-foreground sm:text-[42px]">
              {uc.title}
            </h1>
            <p className="mt-2 text-pretty text-[15px] text-muted-foreground">{uc.tagline}</p>
          </div>
          <CopyButton text={prompt} label="Copy build prompt" variant="primary" />
        </div>
        <p className="text-[13px] text-muted-foreground">
          <span className="font-medium text-foreground">Device:</span> {uc.device}
        </p>
      </header>

      <div className="mt-6">
        <UseCaseSceneView useCase={uc} />
      </div>

      <section aria-label="Plain camera compared with SightUI and AI" className="mt-6 grid gap-3 md:grid-cols-2">
        <div className="flex flex-col gap-2 rounded-2xl border border-dashed border-border p-5">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
            <X aria-hidden="true" className="size-3.5" /> Plain camera
          </span>
          <p className="text-[15px] leading-relaxed text-muted-foreground">{uc.withoutAi}</p>
        </div>
        <div className="sight-surface flex flex-col gap-2 rounded-2xl border border-[var(--sight-active)]/40 bg-card p-5">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--sight-active)]">
            <Sparkles aria-hidden="true" className="size-3.5" /> With SightUI + AI
          </span>
          <p className="text-[15px] leading-relaxed text-foreground">{uc.withAi}</p>
        </div>
      </section>

      <section className="mt-10 grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="sight-surface flex flex-col gap-2 rounded-2xl border border-border bg-card p-5">
          <h2 className="text-base font-medium text-foreground">The problem</h2>
          <p className="text-[14px] leading-relaxed text-muted-foreground">{uc.problem}</p>
        </div>
        <div className="sight-surface flex flex-col gap-2 rounded-2xl border border-border bg-card p-5">
          <h2 className="text-base font-medium text-foreground">What the team gets</h2>
          <ul className="flex flex-col gap-1.5">
            {uc.outcomes.map((o) => (
              <li key={o} className="flex items-start gap-2 text-[14px] text-muted-foreground">
                <CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[var(--sight-ok)]" />
                <span>{o}</span>
              </li>
            ))}
          </ul>
          <p className="mt-1 border-t border-border/60 pt-2 text-[13px] text-foreground">
            <span className="font-medium">Why it matters:</span> {uc.value}
          </p>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-medium tracking-[-0.02em] text-foreground">How it works</h2>
        <ol className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {uc.workflow.map((step, i) => {
            const Icon = STEP_ICONS[i] ?? Camera
            return (
              <li key={step.title} className="sight-surface relative flex flex-col gap-2 rounded-2xl border border-border bg-card p-4">
                <div className="flex items-center justify-between">
                  <span className="inline-flex size-8 items-center justify-center rounded-lg border border-border bg-secondary text-foreground">
                    <Icon aria-hidden="true" className="size-4" />
                  </span>
                  <span className="font-mono text-[11px] text-muted-foreground">0{i + 1}</span>
                </div>
                <h3 className="text-[14px] font-medium text-foreground">{step.title}</h3>
                <p className="text-[13px] leading-relaxed text-muted-foreground">{step.detail}</p>
              </li>
            )
          })}
        </ol>
      </section>

      <section className="mt-10">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h2 className="text-xl font-medium tracking-[-0.02em] text-foreground">Built with these components</h2>
          <span className="font-mono text-[12px] text-muted-foreground">Backend: {uc.backend}</span>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {uc.components.map((slugName) => {
            const doc = getComponentBySlug(slugName)
            if (!doc) return null
            return (
              <Link
                key={slugName}
                href={`/components/${slugName}`}
                className="sight-surface group flex flex-col gap-2 rounded-2xl border border-border bg-card p-4 transition-colors hover:border-foreground/25"
              >
                <span className="inline-flex items-center gap-2 text-[14px] font-medium text-foreground">
                  <ComponentDomainIcon slug={slugName} className="size-4 text-muted-foreground group-hover:text-foreground" />
                  {doc.title}
                </span>
                <span className="line-clamp-2 text-[12px] text-muted-foreground">{doc.summary}</span>
              </Link>
            )
          })}
        </div>
      </section>

      <nav aria-label="More use cases" className="mt-12 grid gap-3 border-t border-border/70 pt-6 sm:grid-cols-2">
        <Link
          href={`/use-cases/${prev.slug}`}
          className="group flex flex-col gap-1 rounded-2xl border border-border p-4 transition-colors hover:border-foreground/25"
        >
          <span className="inline-flex items-center gap-1.5 text-[12px] text-muted-foreground">
            <ArrowLeft aria-hidden="true" className="size-3.5" /> Previous
          </span>
          <span className="text-[14px] font-medium text-foreground">{prev.title}</span>
        </Link>
        <Link
          href={`/use-cases/${next.slug}`}
          className="group flex flex-col items-end gap-1 rounded-2xl border border-border p-4 text-right transition-colors hover:border-foreground/25"
        >
          <span className="inline-flex items-center gap-1.5 text-[12px] text-muted-foreground">
            Next <ArrowRight aria-hidden="true" className="size-3.5" />
          </span>
          <span className="text-[14px] font-medium text-foreground">{next.title}</span>
        </Link>
      </nav>
    </div>
  )
}
