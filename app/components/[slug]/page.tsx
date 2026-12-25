import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { components, getComponentBySlug, type ComponentDoc } from "@/content/components"
import { ComponentDetailView } from "@/components/site/component-detail-view"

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

  return (
    <ComponentDetailView
      rawDoc={doc}
      related={relatedFor(doc)}
      copyPrompt={copyPrompt}
    />
  )
}
