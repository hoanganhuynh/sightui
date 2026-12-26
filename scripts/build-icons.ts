/**
 * Writes every SightUI icon as a standalone SVG: public/icons/sightui/<style>/<name>.svg
 * Run: node scripts/build-icons.ts
 */
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { ICON_STYLES, icons } from "../content/icons.ts"
import { sightIconToSvg } from "../registry/sightui/icons/to-svg.ts"

const OUT_DIR = fileURLToPath(new URL("../public/icons/sightui", import.meta.url))

function writeStyle(style: (typeof ICON_STYLES)[number]): number {
  const dir = path.join(OUT_DIR, style)
  fs.mkdirSync(dir, { recursive: true })

  const wanted = new Set(icons.map((icon) => `${icon.name}.svg`))
  const stale = fs.readdirSync(dir).filter((file) => file.endsWith(".svg") && !file.startsWith("._") && !wanted.has(file))
  stale.forEach((file) => fs.rmSync(path.join(dir, file)))

  icons.forEach((icon) => fs.writeFileSync(path.join(dir, `${icon.name}.svg`), `${sightIconToSvg(icon.art, style)}\n`))
  return icons.length
}

const total = ICON_STYLES.reduce((sum, style) => sum + writeStyle(style), 0)
process.stdout.write(`Wrote ${total} SVG files to ${path.relative(process.cwd(), OUT_DIR)}\n`)
