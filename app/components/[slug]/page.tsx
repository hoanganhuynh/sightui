import Link from "next/link"
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { components, getComponentBySlug, type Mode } from "@/content/components"
import { DemoFrame } from "@/components/site/demo-frame"
import { PropsTable } from "@/components/site/props-table"
import { CopyButton } from "@/components/site/copy-button"

const MODE_GROUPS: { mode: Mode; label: string }[] = [
  { mode: "shared", label: "Shared" },
  { mode: "watch", label: "Watch" },
  { mode: "aim", label: "Aim" },
  { mode: "supervise", label: "Supervise" },
  { mode: "glance", label: "Glance" },
]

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
  return {
    title: doc.title,
    description: doc.summary,
  }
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

  const installCmd = `npx shadcn@latest add @sightui/${doc.slug}`
  const copyPrompt = `Install SightUI ${doc.title} in this project:
npx shadcn@latest registry add @sightui=https://sightui.dev/r/{name}.json
npx shadcn@latest add @sightui/${doc.slug}
Read https://sightui.dev/components/${doc.slug}.md before writing code. Do not guess props.`

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-[210px_minmax(0,1fr)]">
        <aside aria-label="Components navigation" className="min-w-0">
          <nav className="hidden md:flex flex-col gap-5 sticky top-24">
            {MODE_GROUPS.map((g) => {
              const items = components.filter((c) => c.mode === g.mode)
              return (
                <div key={g.mode} className="flex flex-col gap-1.5">
                  <span className="px-2.5 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    {g.label}
                  </span>
                  {items.map((item) => (
                    <Link
                      key={item.slug}
                      href={`/components/${item.slug}`}
                      aria-current={item.slug === doc.slug ? "page" : undefined}
                      className={`rounded-full px-3 py-1.5 text-[13px] transition-colors ${
                        item.slug === doc.slug
                          ? "bg-card font-medium text-foreground"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {item.title}
                    </Link>
                  ))}
                </div>
              )
            })}
          </nav>

          <details className="rounded-[16px] border border-border bg-card p-3 md:hidden">
            <summary className="cursor-pointer text-[13px] font-medium text-foreground">
              Switch component ({doc.title})
            </summary>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {components.map((item) => (
                <Link
                  key={item.slug}
                  href={`/components/${item.slug}`}
                  className={`rounded-full px-3 py-1.5 text-xs ${
                    item.slug === doc.slug
                      ? "bg-primary text-primary-foreground"
                      : "border border-border bg-background text-muted-foreground"
                  }`}
                >
                  {item.title}
                </Link>
              ))}
            </div>
          </details>
        </aside>

        <div className="min-w-0 flex flex-col gap-8">
          <header className="flex flex-col gap-3">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex flex-col gap-2">
                <h1 className="text-[32px] font-medium leading-[1.1] tracking-[-0.03em] text-foreground sm:text-[40px]">
                  {doc.title}
                </h1>
                <p className="max-w-2xl text-[15px] text-muted-foreground">
                  {doc.summary}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <CopyButton text={copyPrompt} label="Copy prompt" variant="primary" />
                <a
                  href={`/components/${doc.slug}.md`}
                  className="inline-flex h-9 min-h-[44px] sm:min-h-9 items-center rounded-full border border-border bg-card px-4 text-[13px] font-medium text-foreground hover:bg-muted"
                >
                  Markdown
                </a>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {doc.domains.map((domain) => (
                <span
                  key={domain}
                  className="rounded-full border border-border bg-card px-2.5 py-0.5 text-[11px] text-muted-foreground"
                >
                  {domain}
                </span>
              ))}
            </div>
          </header>

          {doc.notes && doc.notes.length > 0 && (
            <div
              role="note"
              className="flex flex-col gap-2 rounded-[20px] border border-[var(--sight-warning,#FBBF24)]/50 bg-card p-4 text-[13px] text-foreground"
            >
              {doc.notes.map((note) => (
                <p key={note}>{note}</p>
              ))}
            </div>
          )}

          <DemoFrame slug={doc.slug} usage={doc.usage} />

          <section className="flex flex-col gap-3">
            <h2 className="text-lg font-medium text-foreground">Install</h2>
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-[20px] border border-border bg-card px-4 py-3">
              <code
                tabIndex={0}
                className="min-w-0 max-w-full overflow-x-auto font-mono text-xs text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                {installCmd}
              </code>
              <CopyButton text={installCmd} label="Copy command" />
            </div>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="text-lg font-medium text-foreground">Props</h2>
            <PropsTable title={doc.title} propsList={doc.props} />
          </section>

          <section className="grid gap-4 md:grid-cols-2">
            <div className="flex flex-col gap-2.5 rounded-[20px] border border-border bg-card p-5">
              <h2 className="text-base font-medium text-foreground">When to use</h2>
              <ul className="list-disc space-y-1.5 pl-4 text-[14px] text-muted-foreground">
                {doc.whenToUse.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-2.5 rounded-[20px] border border-border bg-card p-5">
              <h2 className="text-base font-medium text-foreground">When not to use</h2>
              <ul className="list-disc space-y-1.5 pl-4 text-[14px] text-muted-foreground">
                {doc.whenNotToUse.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          </section>

          <section className="flex flex-col gap-2.5 rounded-[20px] border border-border bg-card p-5">
            <h2 className="text-base font-medium text-foreground">Accessibility</h2>
            <ul className="list-disc space-y-1.5 pl-4 text-[14px] text-muted-foreground">
              {doc.accessibility.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  )
}
