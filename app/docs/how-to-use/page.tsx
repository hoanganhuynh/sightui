import type { Metadata } from "next"
import { HowToUseView } from "@/components/site/docs-views"

export const metadata: Metadata = {
  title: "How to use",
  description:
    "Install SightUI, connect your camera AI model, render overlays on live video, and let coding agents build screens for you.",
}

export default function HowToUsePage() {
  return <HowToUseView />
}
