import type { Metadata } from "next"
import { IconsView } from "@/components/site/icons-view"
import { icons } from "@/content/icons"

export const metadata: Metadata = {
  title: "Icons",
  description: `${icons.length} free MIT icons for camera AI apps, each in linear, bulk, and bold. Copy as React or SVG.`,
}

export default function IconsPage() {
  return <IconsView />
}
