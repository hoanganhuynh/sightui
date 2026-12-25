import fs from "node:fs"
import path from "node:path"
import { describe, expect, test } from "vitest"
import { components } from "@/content/components"
import {
  renderComponentMarkdown,
  renderLlmsTxt,
} from "@/scripts/build-agent-docs"

function extractSourcePropNames(filePath: string): string[] {
  const src = fs.readFileSync(filePath, "utf8")
  const match = src.match(/export type \w+Props = \{([\s\S]*?)\n\}/)
  if (!match) {
    throw new Error(`Could not find Props type in ${filePath}`)
  }
  const names: string[] = []
  for (const line of match[1].split("\n")) {
    const propMatch = line.match(/^\s{2}([a-zA-Z0-9_]+)\??:/)
    if (propMatch) {
      names.push(propMatch[1])
    }
  }
  return names
}

describe("agent docs and prop parity", () => {
  test("every component markdown contains install, props, When to use, and When not to use", () => {
    expect(components).toHaveLength(11)
    for (const doc of components) {
      const md = renderComponentMarkdown(doc)
      expect(md).toContain(`npx shadcn@latest add @sightui/${doc.slug}`)
      expect(md).toContain("## Props")
      expect(md).toContain("## When to use")
      expect(md).toContain("## When not to use")
      for (const p of doc.props) {
        expect(md).toContain(`\`${p.name}\``)
      }
    }
  })

  test("llms.txt links all 11 components, includes domain routing and shadcn MCP, and stays under 6 KB", () => {
    const txt = renderLlmsTxt(components)
    expect(Buffer.byteLength(txt, "utf8")).toBeLessThan(6144)
    expect(txt).toContain("shadcn")
    expect(txt).toContain("mcp")
    expect(txt).toContain("Industry & Use-Case Routing")
    for (const doc of components) {
      expect(txt).toContain(`/components/${doc.slug}.md`)
    }
  })

  test("content/components.ts props match component TypeScript source 1-to-1", () => {
    for (const doc of components) {
      if (doc.slug === "adapters") continue
      const sourcePath = path.join(
        process.cwd(),
        "registry/sightui/ui",
        `${doc.slug}.tsx`
      )
      const sourceProps = extractSourcePropNames(sourcePath).sort()
      const docProps = doc.props.map((p) => p.name).sort()
      expect(docProps, `Props mismatch for ${doc.slug}`).toEqual(sourceProps)
    }
  })
})
