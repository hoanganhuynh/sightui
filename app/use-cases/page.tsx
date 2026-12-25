import type { Metadata } from "next"
import { useCases } from "@/content/use-cases"
import { getPublishedUseCases } from "@/lib/use-cases-server"
import { UseCasesIndexView } from "@/components/site/use-cases-views"

export const metadata: Metadata = {
  title: "Use cases",
  description:
    "Reference blueprints showing how SightUI turns camera AI into decisions: CCTV, phone, vehicle, robot and smart-glasses scenarios across industries.",
}

export default function UseCasesPage() {
  const published = getPublishedUseCases()
  return <UseCasesIndexView published={published} total={useCases.length} />
}
