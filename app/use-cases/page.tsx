import type { Metadata } from "next"
import { useCases } from "@/content/use-cases"
import { getPublishedUseCases } from "@/lib/use-cases-server"
import { UseCaseGallery } from "@/components/site/use-case-gallery"

export const metadata: Metadata = {
  title: "Use cases",
  description:
    "Reference blueprints showing how SightUI turns camera AI into decisions: CCTV, phone, vehicle, robot and smart-glasses scenarios across industries.",
}

export default function UseCasesPage() {
  const published = getPublishedUseCases()

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="max-w-3xl">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 font-mono text-[11px] text-muted-foreground">
          <span>{published.length} blueprints live · {useCases.length} planned</span>
        </div>
        <h1 className="text-balance text-[36px] font-medium leading-[1.1] tracking-[-0.03em] text-foreground md:text-[44px]">
          What camera AI looks like when it&apos;s actually useful
        </h1>
        <p className="mt-3 text-pretty text-[15px] text-muted-foreground">
          A plain camera shows you a picture. Camera AI should tell you what needs attention and what to do next. Each blueprint below compares the two, then shows the exact SightUI components that build it.
        </p>
        <p className="mt-3 text-[13px] text-muted-foreground">
          Reference blueprints with staged footage — not customer deployments or measured results.
        </p>
      </div>

      <div className="mt-10">
        <UseCaseGallery useCases={published} />
      </div>
    </div>
  )
}
