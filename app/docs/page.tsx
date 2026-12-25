import type { Metadata } from "next"
import { DocsView } from "@/components/site/docs-views"

export const metadata: Metadata = {
  title: "Docs",
  description:
    "Install SightUI via shadcn CLI, integrate Web, ReactJS, Mobile, Golang, Rust, or Python YOLO/Supervision backends, and follow camera privacy guidelines.",
}

export default function DocsPage() {
  return <DocsView />
}
