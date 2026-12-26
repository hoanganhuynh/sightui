import fs from "node:fs"
import path from "node:path"
import { components } from "../content/components.ts"

/**
 * Turns the documented example of every installed component into a page of the test app, so the install check
 * compiles the exact code people copy from the docs. Usage: node write-example-pages.ts <app folder>
 */
const appDir = process.argv[2]
if (!appDir) throw new Error("Usage: node scripts/write-example-pages.ts <app folder>")

const isInstalled = (slug: string) => fs.existsSync(path.join(appDir, "components/ui", `${slug}.tsx`))
const pages = components.filter((doc) => doc.usage.includes("export default function") && isInstalled(doc.slug))

for (const { slug, usage } of pages) {
  const dir = path.join(appDir, "app/examples", slug)
  fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(path.join(dir, "page.tsx"), `${usage}\n`)
}
process.stdout.write(`Example pages: ${pages.map((p) => p.slug).join(", ") || "none"}\n`)
