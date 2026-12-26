import fs from "node:fs"
import path from "node:path"
import { describe, expect, test } from "vitest"
import { COMPONENT_GROUPS } from "@/content/component-groups"
import { components } from "@/content/components"
import { COMPONENTS_VI } from "@/content/i18n/components-vi"
import { SITE_VI } from "@/content/i18n/site-vi"
import { demos } from "@/demos"
import registry from "@/registry.json"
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

  test("llms.txt links every component, includes domain routing and shadcn MCP, and stays under 6 KB", () => {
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

  test("every component is installable, has a demo, a group and a Vietnamese translation", () => {
    const installable = registry.items.map((i) => i.name).filter((name) => !["core", "all", "icons"].includes(name))
    expect(components.map((c) => c.slug).sort()).toEqual([...installable].sort())
    const all = registry.items.find((i) => i.name === "all")
    const groups = COMPONENT_GROUPS.map((g) => g.mode)
    for (const doc of components) {
      expect(all?.registryDependencies).toContain(`@sightui/${doc.slug}`)
      expect(demos[doc.slug], `Demo missing for ${doc.slug}`).toBeDefined()
      expect(groups).toContain(doc.mode)
      const vi = COMPONENTS_VI[doc.slug]
      expect(vi, `Vietnamese missing for ${doc.slug}`).toBeDefined()
      expect(Object.keys(vi.props).sort(), `Vietnamese props for ${doc.slug}`).toEqual(doc.props.map((p) => p.name).sort())
      expect(vi.whenToUse).toHaveLength(doc.whenToUse.length)
      expect(vi.whenNotToUse).toHaveLength(doc.whenNotToUse.length)
    }
  })

  test("every demo control and option has a Vietnamese label", () => {
    const isPlain = (option: string) => /^[\d/A-Z_]|[A-Z][a-z]+\/|^UTC$/.test(option)
    for (const [slug, demo] of Object.entries(demos)) {
      for (const control of demo.controls) {
        expect(SITE_VI.demoControls, `${slug} ${control.name}`).toHaveProperty(control.name)
        if (control.type !== "select") continue
        for (const option of control.options.filter((o) => !isPlain(o))) {
          expect(Object.keys(SITE_VI.demoOptions), `${slug} option`).toContain(option)
        }
      }
    }
  })
})
