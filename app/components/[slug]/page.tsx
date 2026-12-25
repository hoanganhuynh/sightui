import Link from "next/link"
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { ChevronRight, FileText } from "lucide-react"
import { components, getComponentBySlug, type ComponentDoc } from "@/content/components"
import { DemoFrame } from "@/components/site/demo-frame"
import { PropsTable } from "@/components/site/props-table"
import { CopyButton } from "@/components/site/copy-button"
import { ComponentCard } from "@/components/site/component-card"
import { CommandTabs, CodeFile } from "@/components/site/code-blocks"
import { DocsMobileNav, DocsSidebar } from "@/components/site/docs-sidebar"
import { ComponentDomainIcon, IndustryIcon } from "@/components/site/sight-icons"

const MODE_LABELS: Record<ComponentDoc["mode"], string> = {
  shared: "Shared",
  watch: "Watch",
  aim: "Aim",
  supervise: "Supervise",
  glance: "Glance",
}

export function generateStaticParams() {
  return components.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const doc = getComponentBySlug(slug)
  if (!doc) return { title: "Not found" }
  return { title: doc.title, description: doc.summary }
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

function relatedFor(doc: ComponentDoc): ComponentDoc[] {
  const score = (c: ComponentDoc) =>
    (c.mode === doc.mode ? 2 : 0) + c.domains.filter((d) => doc.domains.includes(d)).length
  return components
    .filter((c) => c.slug !== doc.slug)
    .sort((a, b) => score(b) - score(a))
    .slice(0, 4)
}

export default async function ComponentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const doc = getComponentBySlug(slug)
  if (!doc) {
    notFound()
  }

  const copyPrompt = `Install SightUI ${doc.title} in this project:
npx shadcn@latest registry add @sightui=https://sightui.dev/r/{name}.json
npx shadcn@latest add @sightui/${doc.slug}
Read https://sightui.dev/components/${doc.slug}.md before writing code. Do not guess props.`

  const aiNotes = [
    `Install with \`npx shadcn@latest add @sightui/${doc.slug}\`; the file lands in components/ui/${doc.slug}.tsx.`,
    "Use only the props listed in the API reference — never invent props.",
    "All boxes are normalized [x, y, w, h] from 0 to 1 of the source frame, not pixels.",
    ...(doc.notes ?? []),
  ]

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="grid grid-cols-1 gap-10 md:grid-cols-[220px_minmax(0,1fr)]">
        <aside className="hidden min-w-0 md:block">
          <DocsSidebar current={`/components/${doc.slug}`} />
        </aside>

        <article className="flex min-w-0 flex-col gap-12">
          <DocsMobileNav title={doc.title} />

          <header className="flex flex-col gap-4">
            <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-[13px] text-muted-foreground">
              <Link href="/components" className="hover:text-foreground">Components</Link>
              <ChevronRight aria-hidden="true" className="size-3.5" />
              <span>{MODE_LABELS[doc.mode]}</span>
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
            <div className="flex flex-wrap items-center gap-2">
              <CopyButton text={copyPrompt} label="Copy prompt" variant="primary" />
              <a
                href={`/components/${doc.slug}.md`}
                className="inline-flex h-9 min-h-[44px] items-center gap-1.5 rounded-full border border-border bg-card px-4 text-[13px] font-medium text-foreground transition-colors hover:bg-muted sm:min-h-9"
              >
                <FileText aria-hidden="true" className="size-3.5" />
                Markdown
              </a>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {doc.domains.map((domain) => (
                <span
                  key={domain}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-0.5 text-[11px] text-muted-foreground"
                >
                  <IndustryIcon domain={domain} className="size-3 text-foreground/80" />
                  <span>{domain}</span>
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
            <DemoFrame slug={doc.slug} usage={doc.usage} />
          </section>

          <Section id="when-to-use" title="When to use">
            <Bullets items={doc.whenToUse} />
          </Section>

          <Section id="when-not-to-use" title="When not to use">
            <Bullets items={doc.whenNotToUse} />
          </Section>

          <Section
            id="installation"
            title="Installation"
            lead="Add the SightUI registry once, then install the component as source into your project."
          >
            <CommandTabs
              label="Installation commands"
              commands={[
                "shadcn@latest registry add @sightui=https://sightui.dev/r/{name}.json",
                `shadcn@latest add @sightui/${doc.slug}`,
              ]}
            />
            <p className="text-[13px] text-muted-foreground">
              Prefer copying by hand? Open the <span className="font-medium text-foreground">Code</span> tab above or the{" "}
              <a href={`/components/${doc.slug}.md`} className="underline underline-offset-4 hover:text-foreground">Markdown</a>{" "}
              page and paste the file into <code className="font-mono text-xs text-foreground">components/ui</code>.
            </p>
          </Section>

          <Section id="usage" title="Usage">
            <CodeFile filename="app/page.tsx" code={doc.usage} />
          </Section>

          <Section id="api-reference" title="API reference">
            <h3 className="font-mono text-[14px] font-medium text-foreground">{doc.title.replace(/\s+/g, "")}</h3>
            <PropsTable title={doc.title} propsList={doc.props} />
          </Section>

          <Section id="accessibility" title="Accessibility">
            <Bullets items={doc.accessibility} />
          </Section>

          <Section
            id="notes-for-ai"
            title="Notes for AI"
            lead="Give your coding assistant this summary instead of screenshots."
          >
            <div className="sight-surface flex flex-col gap-3 rounded-2xl border border-border bg-card p-4">
              <Bullets items={aiNotes} />
              <div>
                <CopyButton text={copyPrompt} label="Copy notes as prompt" />
              </div>
            </div>
          </Section>

          <Section id="related" title="Related">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {relatedFor(doc).map((c) => (
                <ComponentCard key={c.slug} item={c} />
              ))}
            </div>
          </Section>
        </article>
      </div>
    </div>
  )
}
