import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { getUseCase } from "@/content/use-cases"
import { getPublishedUseCases } from "@/lib/use-cases-server"
import { UseCaseDetailView } from "@/components/site/use-cases-views"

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

  return <UseCaseDetailView rawUc={uc} rawPrev={prev} rawNext={next} prompt={prompt} />
}
