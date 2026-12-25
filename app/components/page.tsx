import type { Metadata } from "next"
import { ComponentsIndexView } from "@/components/site/components-index-view"

export const metadata: Metadata = {
  title: "Components",
  description:
    "Browse 11 free MIT React components for real-time camera AI interfaces across Watch, Aim, Supervise, and Glance.",
}

export default function ComponentsIndexPage() {
  return <ComponentsIndexView />
}
