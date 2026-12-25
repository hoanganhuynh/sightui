import { getPublishedUseCases } from "@/lib/use-cases-server"
import { HomeView } from "@/components/site/home-view"

export default function HomePage() {
  const published = getPublishedUseCases()
  return <HomeView published={published} />
}
