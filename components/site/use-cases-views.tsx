"use client"

import Link from "next/link"
import { ArrowLeft, ArrowRight, BellRing, BrainCircuit, Camera, CheckCircle2, ScanEye, Sparkles, X } from "lucide-react"
import { CAMERA_LABELS, type UseCase } from "@/content/use-cases"
import { getComponentBySlug } from "@/content/components"
import { localizeComponent } from "@/content/i18n/components-vi"
import { CAMERA_LABELS_VI, SITE_VI } from "@/content/i18n/site-vi"
import { localizeUseCase } from "@/content/i18n/use-cases-vi"
import { UseCaseGallery } from "@/components/site/use-case-gallery"
import { UseCaseSceneView } from "@/components/site/use-case-scene"
import { CopyButton } from "@/components/site/copy-button"
import { CameraKindIcon, ComponentDomainIcon, IndustryIcon } from "@/components/site/sight-icons"
import { useLang } from "@/lib/i18n"

const STEP_ICONS = [Camera, ScanEye, BrainCircuit, BellRing]

export function UseCasesIndexView({
  published,
  total,
}: {
  published: UseCase[]
  total: number
}) {
  const lang = useLang()
  const vi = lang === "vi" ? SITE_VI.useCases : null

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="max-w-3xl">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 font-mono text-[11px] text-muted-foreground">
          <span>
            {vi
              ? `${published.length} ${vi.badgeLiveSuffix} ${total} ${vi.badgeTotalSuffix}`
              : `${published.length} blueprints live · ${total} planned`}
          </span>
        </div>
        <h1 className="text-balance text-[36px] font-medium leading-[1.1] tracking-[-0.03em] text-foreground md:text-[44px]">
          {vi ? vi.heading : "What camera AI looks like when it's actually useful"}
        </h1>
        <p className="mt-3 text-pretty text-[15px] text-muted-foreground">
          {vi
            ? vi.intro
            : "A plain camera shows you a picture. Camera AI should tell you what needs attention and what to do next. Each blueprint below compares the two, then shows the exact SightUI components that build it."}
        </p>
        <p className="mt-3 text-[13px] text-muted-foreground">
          {vi
            ? vi.disclaimer
            : "Reference blueprints with staged footage — not customer deployments or measured results."}
        </p>
      </div>

      <div className="mt-10">
        <UseCaseGallery useCases={published} />
      </div>
    </div>
  )
}

export function UseCaseDetailView({
  rawUc,
  rawPrev,
  rawNext,
  prompt,
}: {
  rawUc: UseCase
  rawPrev: UseCase
  rawNext: UseCase
  prompt: string
}) {
  const lang = useLang()
  const vi = lang === "vi" ? SITE_VI.useCases : null
  const uc = localizeUseCase(rawUc, lang)
  const prev = localizeUseCase(rawPrev, lang)
  const next = localizeUseCase(rawNext, lang)
  const cameraLabel = lang === "vi" ? CAMERA_LABELS_VI[uc.camera] : CAMERA_LABELS[uc.camera]

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <Link
        href="/use-cases"
        className="inline-flex items-center gap-1.5 text-[13px] text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft aria-hidden="true" className="size-3.5" />
        {vi ? vi.backToAll : "All use cases"}
      </Link>

      <header className="mt-5 flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-0.5 text-[11px] text-muted-foreground">
            <CameraKindIcon kind={uc.camera} className="size-3 text-foreground" />
            {cameraLabel}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-0.5 text-[11px] text-muted-foreground">
            <IndustryIcon domain={rawUc.industry} className="size-3 text-foreground" />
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
          <CopyButton
            text={prompt}
            label={lang === "vi" ? SITE_VI.copy.copyBuildPrompt : "Copy build prompt"}
            variant="primary"
          />
        </div>
        <p className="text-[13px] text-muted-foreground">
          <span className="font-medium text-foreground">{vi ? vi.deviceLabel : "Device:"}</span> {uc.device}
        </p>
      </header>

      <div className="mt-6">
        <UseCaseSceneView useCase={rawUc} />
      </div>

      <section
        aria-label={vi ? vi.compareAria : "Plain camera compared with SightUI and AI"}
        className="mt-6 grid gap-3 md:grid-cols-2"
      >
        <div className="flex flex-col gap-2 rounded-2xl border border-dashed border-border p-5">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
            <X aria-hidden="true" className="size-3.5" /> {vi ? vi.plainCamera : "Plain camera"}
          </span>
          <p className="text-[15px] leading-relaxed text-muted-foreground">{uc.withoutAi}</p>
        </div>
        <div className="sight-surface flex flex-col gap-2 rounded-2xl border border-[var(--sight-active)]/40 bg-card p-5">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--sight-active)]">
            <Sparkles aria-hidden="true" className="size-3.5" /> {vi ? vi.withAi : "With SightUI + AI"}
          </span>
          <p className="text-[15px] leading-relaxed text-foreground">{uc.withAi}</p>
        </div>
      </section>

      <section className="mt-10 grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="sight-surface flex flex-col gap-2 rounded-2xl border border-border bg-card p-5">
          <h2 className="text-base font-medium text-foreground">{vi ? vi.theProblem : "The problem"}</h2>
          <p className="text-[14px] leading-relaxed text-muted-foreground">{uc.problem}</p>
        </div>
        <div className="sight-surface flex flex-col gap-2 rounded-2xl border border-border bg-card p-5">
          <h2 className="text-base font-medium text-foreground">{vi ? vi.whatTeamGets : "What the team gets"}</h2>
          <ul className="flex flex-col gap-1.5">
            {uc.outcomes.map((o) => (
              <li key={o} className="flex items-start gap-2 text-[14px] text-muted-foreground">
                <CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[var(--sight-ok)]" />
                <span>{o}</span>
              </li>
            ))}
          </ul>
          <p className="mt-1 border-t border-border/60 pt-2 text-[13px] text-foreground">
            <span className="font-medium">{vi ? vi.whyItMatters : "Why it matters:"}</span> {uc.value}
          </p>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-medium tracking-[-0.02em] text-foreground">{vi ? vi.howItWorks : "How it works"}</h2>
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
          <h2 className="text-xl font-medium tracking-[-0.02em] text-foreground">
            {vi ? vi.builtWith : "Built with these components"}
          </h2>
          <span className="font-mono text-[12px] text-muted-foreground">
            {vi ? vi.backendLabel : "Backend:"} {uc.backend}
          </span>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {uc.components.map((slugName) => {
            const rawDoc = getComponentBySlug(slugName)
            if (!rawDoc) return null
            const doc = localizeComponent(rawDoc, lang)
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
            <ArrowLeft aria-hidden="true" className="size-3.5" /> {vi ? vi.prev : "Previous"}
          </span>
          <span className="text-[14px] font-medium text-foreground">{prev.title}</span>
        </Link>
        <Link
          href={`/use-cases/${next.slug}`}
          className="group flex flex-col items-end gap-1 rounded-2xl border border-border p-4 text-right transition-colors hover:border-foreground/25"
        >
          <span className="inline-flex items-center gap-1.5 text-[12px] text-muted-foreground">
            {vi ? vi.next : "Next"} <ArrowRight aria-hidden="true" className="size-3.5" />
          </span>
          <span className="text-[14px] font-medium text-foreground">{next.title}</span>
        </Link>
      </nav>
    </div>
  )
}
