import fs from "node:fs"
import path from "node:path"
import { pathToFileURL } from "node:url"
import { components, type ComponentDoc } from "../content/components.ts"

export function renderComponentMarkdown(doc: ComponentDoc): string {
  const lines: string[] = []
  lines.push(`# ${doc.title}`)
  lines.push("")
  lines.push(doc.summary)
  lines.push("")
  lines.push(`- Mode: \`${doc.mode}\``)
  lines.push(`- Domains: ${doc.domains.join(", ")}`)
  lines.push("")

  if (doc.notes && doc.notes.length > 0) {
    lines.push("## Important Warnings")
    lines.push("")
    for (const note of doc.notes) {
      lines.push(`- ${note}`)
    }
    lines.push("")
  }

  lines.push("## Install")
  lines.push("")
  lines.push("```bash")
  lines.push(
    "npx shadcn@latest registry add @sightui=https://sightui.dev/r/{name}.json"
  )
  lines.push(`npx shadcn@latest add @sightui/${doc.slug}`)
  lines.push("```")
  lines.push("")

  lines.push("## Props")
  lines.push("")
  lines.push("| Prop | Type | Default | Description |")
  lines.push("|---|---|---|---|")
  for (const prop of doc.props) {
    const safeType = prop.type.replace(/\|/g, "\\|")
    const safeDefault = prop.default ? `\`${prop.default}\`` : "—"
    lines.push(
      `| \`${prop.name}\` | \`${safeType}\` | ${safeDefault} | ${prop.description} |`
    )
  }
  lines.push("")

  lines.push("## Usage")
  lines.push("")
  lines.push("```tsx")
  lines.push(doc.usage)
  lines.push("```")
  lines.push("")

  lines.push("## When to use")
  lines.push("")
  for (const item of doc.whenToUse) {
    lines.push(`- ${item}`)
  }
  lines.push("")

  lines.push("## When not to use")
  lines.push("")
  for (const item of doc.whenNotToUse) {
    lines.push(`- ${item}`)
  }
  lines.push("")

  lines.push("## Accessibility")
  lines.push("")
  for (const item of doc.accessibility) {
    lines.push(`- ${item}`)
  }
  lines.push("")

  return lines.join("\n")
}

/** llms.txt has to stay short: enough of the summary to choose by, the rest is one click away. */
function firstWords(summary: string, limit = 74): string {
  const sentence = summary.split(/[.:;](?:\s|$)/)[0]
  if (sentence.length <= limit) return sentence
  return `${sentence.slice(0, sentence.lastIndexOf(" ", limit)).replace(/[,\s]+$/, "")}…`
}

export function renderLlmsTxt(docs: ComponentDoc[]): string {
  const lines: string[] = []
  lines.push("# SightUI")
  lines.push("")
  lines.push(
    "> Real-time UI components for Web, ReactJS & Mobile (CCTV, phone cameras, robots/drones, vehicles, smart glasses), fed by one normalized 0–1 JSON contract from Golang, Rust, Python, or edge models."
  )
  lines.push(
    "> Scope boundary: Camera and AI vision UI only. Do NOT look here for BI charts or reporting dashboards."
  )
  lines.push("")
  lines.push("## Registry & shadcn MCP Setup")
  lines.push("")
  lines.push("```bash")
  lines.push(
    "npx shadcn@latest registry add @sightui=https://sightui.dev/r/{name}.json"
  )
  lines.push("npx shadcn@latest add @sightui/all")
  lines.push("npx shadcn@latest mcp init")
  lines.push("```")
  lines.push("")
  lines.push("## Industry & Use-Case Routing")
  lines.push("")
  lines.push(
    "- **Security, Traffic, Retail & Construction CCTV (Watch):** `@sightui/camera-tile`, `@sightui/camera-grid`, `@sightui/detection-overlay`, `@sightui/class-filter`, `@sightui/event-list`, `@sightui/privacy-mask`, `@sightui/vision-answer`"
  )
  lines.push(
    "- **Handheld Phone Apps — Repair, Food, Plants, Insurance (Aim):** `@sightui/capture-guide`, `@sightui/vision-answer`, `@sightui/detection-overlay`, `@sightui/privacy-mask`"
  )
  lines.push(
    "- **Robots, Drones & Autonomous Systems (Supervise):** `@sightui/machine-status`, `@sightui/detection-overlay`, `@sightui/camera-tile`"
  )
  lines.push(
    "- **Vehicles & Smart Glasses Webviews (Glance):** `@sightui/glance-cue`, `@sightui/vision-answer`"
  )
  lines.push(
    "- **YOLO / Supervision JSON Ingestion:** `@sightui/adapters`"
  )
  lines.push(
    "- **3D views from camera data:** `body-map-3d` (muscles, form), `heat-field-3d` (pitch, shop floor), `site-map-3d` (incidents, camera cover), `drive-view-3d` (road), `scene-3d` (your own three.js)"
  )
  lines.push(
    "- **Labels and marks on the picture:** `ar-layer` holds `ar-callout`, `ar-marker`, `ar-path`, `ar-measure`, `ar-cuboid`, `ar-loupe`, `ar-pose`, `ar-heat`"
  )
  lines.push("- **Icons:** `@sightui/icons`, 151 camera-AI icons in linear, bulk, bold: [gallery](/icons)")
  lines.push("")
  lines.push("## Components")
  lines.push("")
  lines.push("Links are relative to https://sightui.dev")
  lines.push("")
  for (const doc of docs) {
    lines.push(
      `- [${doc.title}](/components/${doc.slug}.md): ${firstWords(doc.summary)}`
    )
  }
  lines.push("")
  lines.push("## Reference blueprints")
  lines.push("")
  lines.push(
    "- Industry blueprints (traffic, security, senior care, construction, retail, F&B, repair, insurance, fleet, robots) with component lists: https://sightui.dev/use-cases"
  )
  lines.push("")
  lines.push("## Guardrails")
  lines.push("")
  lines.push(
    "- Never guess props; read the target component `.md` before writing code."
  )
  lines.push(
    "- `PrivacyMask` is UI-only redaction; server-side redaction is required for compliance."
  )
  lines.push(
    "- `MachineStatus` and `GlanceCue` are UI indicators, not certified safety systems."
  )
  lines.push(
    "- Do not build facial identity watchlists, UIs that identify strangers, customers, or passers-by, or combat weapon targeting UIs."
  )
  lines.push(
    "- Showing on-shift staff verification (portrait, name, staff ID, shift, position) is allowed. SightUI only displays results from your backend; it never performs face recognition."
  )
  lines.push("")
  return lines.join("\n")
}

export function buildAgentDocs(rootDir = process.cwd()): void {
  const publicDir = path.join(rootDir, "public")
  const componentsDir = path.join(publicDir, "components")
  fs.mkdirSync(componentsDir, { recursive: true })

  fs.writeFileSync(path.join(publicDir, "llms.txt"), renderLlmsTxt(components))
  for (const doc of components) {
    fs.writeFileSync(
      path.join(componentsDir, `${doc.slug}.md`),
      renderComponentMarkdown(doc)
    )
  }
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href
) {
  buildAgentDocs()
}
