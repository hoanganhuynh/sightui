"use client"

import Link from "next/link"
import { ArrowLeft, ArrowRight, ChevronRight, FileText } from "lucide-react"
import { components, type ComponentDoc } from "@/content/components"
import { localizeComponent } from "@/content/i18n/components-vi"
import { MODE_LABELS_VI, SITE_VI } from "@/content/i18n/site-vi"
import { DemoFrame } from "@/components/site/demo-frame"
import { PropsTable } from "@/components/site/props-table"
import { CopyButton } from "@/components/site/copy-button"
import { ComponentCard } from "@/components/site/component-card"
import { CommandTabs, CodeFile } from "@/components/site/code-blocks"
import { DocsMobileNav, DocsSidebar } from "@/components/site/docs-sidebar"
import { ComponentDomainIcon, IndustryIcon } from "@/components/site/sight-icons"
import { useLang } from "@/lib/i18n"

const MODE_LABELS: Record<ComponentDoc["mode"], string> = {
  shared: "Shared",
  watch: "Watch",
  aim: "Aim",
  supervise: "Supervise",
  glance: "Glance",
}

function Section({
  id,
  title,
  lead,
  children,
}: {
  id: string
  title: string
  lead?: string
  children: React.ReactNode
}) {
  return (
    <section id={id} className="flex scroll-mt-24 flex-col gap-3">
      <h2 className="text-[22px] font-medium tracking-[-0.02em] text-foreground">{title}</h2>
      {lead && <p className="text-pretty text-[14px] text-muted-foreground">{lead}</p>}
      {children}
    </section>
  )
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-2">
      {items.map((line) => (
        <li key={line} className="flex gap-2.5 text-[15px] leading-relaxed text-muted-foreground">
          <span aria-hidden="true" className="mt-[9px] size-1.5 shrink-0 rounded-full bg-muted-foreground/60" />
          <span>{line}</span>
        </li>
      ))}
    </ul>
  )
}

export function ComponentDetailView({
  rawDoc,
  related,
  copyPrompt,
}: {
  rawDoc: ComponentDoc
  related: ComponentDoc[]
  copyPrompt: string
}) {
  const lang = useLang()
  const doc = localizeComponent(rawDoc, lang)
  const vi = lang === "vi" ? SITE_VI.componentDetail : null
  const modeLabel = lang === "vi" ? MODE_LABELS_VI[doc.mode] : MODE_LABELS[doc.mode]
  const currentIdx = components.findIndex((c) => c.slug === rawDoc.slug)
  const prevRaw = components[(currentIdx - 1 + components.length) % components.length]
  const nextRaw = components[(currentIdx + 1) % components.length]
  const prev = localizeComponent(prevRaw, lang)
  const next = localizeComponent(nextRaw, lang)

  const aiNotes =
    lang === "vi"
      ? [
          `Cài bằng lệnh \`npx shadcn@latest add @sightui/${doc.slug}\`; file lưu tại components/ui/${doc.slug}.tsx.`,
          "Chỉ dùng các prop có trong bảng API reference — không tự bịa thêm prop.",
          "Toạ độ mọi box là dạng chuẩn hoá [x, y, w, h] từ 0 đến 1 theo khung hình gốc, không phải pixel.",
          ...(doc.notes ?? []),
        ]
      : [
          `Install with \`npx shadcn@latest add @sightui/${doc.slug}\`; the file lands in components/ui/${doc.slug}.tsx.`,
          "Use only the props listed in the API reference — never invent props.",
          "All boxes are normalized [x, y, w, h] from 0 to 1 of the source frame, not pixels.",
          ...(doc.notes ?? []),
        ]

  return (
    <div className="w-full px-4 py-8 sm:px-8 lg:px-12">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-[240px_minmax(0,1fr)]">
        <aside className="hidden min-w-0 md:block md:border-r md:border-border/70 md:pr-5">
          <DocsSidebar current={`/components/${doc.slug}`} />
        </aside>

        <article className="flex min-w-0 flex-col gap-12">
          <DocsMobileNav title={doc.title} />

          <header className="flex flex-col gap-4">
            <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-[13px] text-muted-foreground">
              <Link href="/components" className="hover:text-foreground">
                {lang === "vi" ? SITE_VI.footer.components : "Components"}
              </Link>
              <ChevronRight aria-hidden="true" className="size-3.5" />
              <span>{modeLabel}</span>
              <ChevronRight aria-hidden="true" className="size-3.5" />
              <span className="text-foreground">{doc.title}</span>
            </nav>
            <div className="flex items-center gap-3">
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl border border-border bg-card text-foreground">
                <ComponentDomainIcon slug={doc.slug} className="size-5" />
              </span>
              <h1 className="text-[34px] font-medium leading-[1.1] tracking-[-0.03em] text-foreground sm:text-[42px]">
                {doc.title}
              </h1>
            </div>
            <p className="max-w-2xl text-pretty text-[16px] leading-relaxed text-muted-foreground">{doc.summary}</p>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <CopyButton
                  text={copyPrompt}
                  label={lang === "vi" ? SITE_VI.copy.copyPrompt : "Copy prompt"}
                  variant="primary"
                />
                <a
                  href={`/components/${doc.slug}.md`}
                  className="inline-flex h-9 min-h-[44px] items-center gap-1.5 rounded-full border border-border bg-card px-4 text-[13px] font-medium text-foreground transition-colors hover:bg-muted sm:min-h-9"
                >
                  <FileText aria-hidden="true" className="size-3.5" />
                  {vi ? vi.markdown : "Markdown"}
                </a>
              </div>
              <div className="flex items-center gap-1.5">
                <Link
                  href={`/components/${prev.slug}`}
                  aria-label={`${vi ? vi.prevComponent : "Previous component"}: ${prev.title}`}
                  title={prev.title}
                  className="inline-flex size-9 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <ArrowLeft aria-hidden="true" className="size-3.5" />
                </Link>
                <Link
                  href={`/components/${next.slug}`}
                  aria-label={`${vi ? vi.nextComponent : "Next component"}: ${next.title}`}
                  title={next.title}
                  className="inline-flex size-9 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <ArrowRight aria-hidden="true" className="size-3.5" />
                </Link>
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {rawDoc.domains.map((rawDomain, i) => (
                <span
                  key={rawDomain}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-0.5 text-[11px] text-muted-foreground"
                >
                  <IndustryIcon domain={rawDomain} className="size-3 text-foreground/80" />
                  <span>{doc.domains[i] ?? rawDomain}</span>
                </span>
              ))}
            </div>
          </header>

          {doc.notes && doc.notes.length > 0 && (
            <div
              role="note"
              className="-mt-6 flex flex-col gap-2 rounded-2xl border border-[var(--sight-warning,#FBBF24)]/50 bg-card p-4 text-[13px] text-foreground"
            >
              {doc.notes.map((note) => (
                <p key={note}>{note}</p>
              ))}
            </div>
          )}

          <section id="preview" aria-label="Live preview" className="scroll-mt-24">
            <DemoFrame slug={doc.slug} title={doc.title} usage={doc.usage} />
          </section>

          <Section id="when-to-use" title={vi ? vi.whenToUse : "When to use"}>
            <Bullets items={doc.whenToUse} />
          </Section>

          <Section id="when-not-to-use" title={vi ? vi.whenNotToUse : "When not to use"}>
            <Bullets items={doc.whenNotToUse} />
          </Section>

          <Section
            id="installation"
            title={vi ? vi.installation : "Installation"}
            lead={
              vi
                ? vi.installLead
                : "Add the SightUI registry once, then install the component as source into your project."
            }
          >
            <CommandTabs
              label={vi ? "Lệnh cài đặt" : "Installation commands"}
              commands={[
                "shadcn@latest registry add @sightui=https://sightui.dev/r/{name}.json",
                `shadcn@latest add @sightui/${doc.slug}`,
              ]}
            />
            <p className="text-[13px] text-muted-foreground">
              {vi ? vi.manualCopyPrefix : "Prefer copying by hand? Open the"}{" "}
              <span className="font-medium text-foreground">{vi ? vi.codeTab : "Code"}</span>{" "}
              {vi ? vi.manualCopyMid : "tab above or the"}{" "}
              <a href={`/components/${doc.slug}.md`} className="underline underline-offset-4 hover:text-foreground">
                Markdown
              </a>{" "}
              {vi ? vi.manualCopySuffix : "page and paste the file into"}{" "}
              <code className="font-mono text-xs text-foreground">components/ui</code>.
            </p>
          </Section>

          <Section id="usage" title={vi ? vi.usage : "Usage"}>
            <CodeFile filename="app/page.tsx" code={doc.usage} />
          </Section>

          <Section id="api-reference" title={vi ? vi.apiReference : "API reference"}>
            <h3 className="font-mono text-[14px] font-medium text-foreground">{rawDoc.title.replace(/\s+/g, "")}</h3>
            <PropsTable title={doc.title} propsList={doc.props} />
          </Section>

          <Section id="accessibility" title={vi ? vi.accessibility : "Accessibility"}>
            <Bullets items={doc.accessibility} />
          </Section>

          <Section
            id="notes-for-ai"
            title={vi ? vi.notesForAi : "Notes for AI"}
            lead={vi ? vi.notesForAiLead : "Give your coding assistant this summary instead of screenshots."}
          >
            <div className="sight-surface flex flex-col gap-3 rounded-2xl border border-border bg-card p-4">
              <Bullets items={aiNotes} />
              <div>
                <CopyButton
                  text={copyPrompt}
                  label={lang === "vi" ? SITE_VI.copy.copyNotesPrompt : "Copy notes as prompt"}
                />
              </div>
            </div>
          </Section>

          <Section id="related" title={vi ? vi.related : "Related"}>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {related.map((c) => (
                <ComponentCard key={c.slug} item={c} />
              ))}
            </div>
          </Section>

          <nav aria-label={lang === "vi" ? "Điều hướng thành phần" : "More components"} className="grid gap-3 border-t border-border/70 pt-6 sm:grid-cols-2">
            <Link
              href={`/components/${prev.slug}`}
              className="group flex flex-col gap-1 rounded-2xl border border-border bg-card/60 p-4 transition-colors hover:border-foreground/25 hover:bg-card"
            >
              <span className="inline-flex items-center gap-1.5 text-[12px] text-muted-foreground">
                <ArrowLeft aria-hidden="true" className="size-3.5 transition-transform group-hover:-translate-x-0.5" />
                {vi ? vi.prevComponent : "Previous"}
              </span>
              <span className="text-[14px] font-medium text-foreground">{prev.title}</span>
            </Link>
            <Link
              href={`/components/${next.slug}`}
              className="group flex flex-col items-end gap-1 rounded-2xl border border-border bg-card/60 p-4 text-right transition-colors hover:border-foreground/25 hover:bg-card"
            >
              <span className="inline-flex items-center gap-1.5 text-[12px] text-muted-foreground">
                {vi ? vi.nextComponent : "Next"}
                <ArrowRight aria-hidden="true" className="size-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
              <span className="text-[14px] font-medium text-foreground">{next.title}</span>
            </Link>
          </nav>
        </article>
      </div>
    </div>
  )
}
