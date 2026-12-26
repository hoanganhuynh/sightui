import type { Metadata } from "next"
import { ComponentsIndexView } from "@/components/site/components-index-view"

export const metadata: Metadata = {
  title: "Components",
  description:
    "Free MIT React components for camera AI interfaces: 3D scenes, labels on the picture, panels, control rooms, phones, robots and cars.",
}

export default function ComponentsIndexPage() {
  return <ComponentsIndexView />
}
