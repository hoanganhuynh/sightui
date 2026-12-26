import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { compile } from "./compile.mjs"
import { ALL } from "./all.mjs"
const ROOT = fileURLToPath(new URL("../../../registry/sightui/icons", import.meta.url))
const TITLE = { cameras: "Cameras and capture devices", detection: "Detection, recognition and 3D sensing", tracking: "Tracking, zones and measuring", privacy: "Privacy", signal: "Picture quality and signal", events: "Events, evidence and playback", people: "People and safety", vehicles: "Vehicles and roads", machines: "Machines and goods", places: "Everyday things and places", interface: "Interface basics" }
const camel = (n) => n.replace(/-(\w)/g, (_, c) => c.toUpperCase())
const pascal = (n) => { const c = camel(n); return c[0].toUpperCase() + c.slice(1) }
const icons = await compile(ALL)
const cats = [...new Set(icons.map((i) => i.cat))]
fs.mkdirSync(path.join(ROOT, "data"), { recursive: true })
for (const cat of cats) {
  const list = icons.filter((i) => i.cat === cat)
  const q = JSON.stringify
  const data = list.map((i) => `export const ${camel(i.name)}Art: SightIconArt = {
  name: ${q(i.name)},
  linear: {
    stroke: ${q(i.linear.stroke)},${i.linear.fill ? `\n    fill: ${q(i.linear.fill)},` : ""}
  },
  bulk: {
    back: ${q(i.bulk.back)},
    front: ${q(i.bulk.front)},
  },
  bold: ${q(i.bold)},
}`).join("\n\n")
  fs.writeFileSync(path.join(ROOT, "data", `${cat}.ts`), `/** ${TITLE[cat]}. Original SightUI artwork, MIT. */\nimport type { SightIconArt } from "../types"\n\n${data}\n`)
  const comps = list.map((i) => `export const ${pascal(i.name)}Icon = /* @__PURE__ */ createSightIcon(${camel(i.name)}Art)`).join("\n")
  fs.writeFileSync(path.join(ROOT, `${cat}.ts`), `import { createSightIcon } from "./create-icon"\nimport {\n${list.map((i) => `  ${camel(i.name)}Art,`).join("\n")}\n} from "./data/${cat}"\n\n${comps}\n`)
}
fs.writeFileSync(path.join(ROOT, "index.ts"), cats.map((c) => `export * from "./${c}"`).join("\n") + `\nexport { createSightIcon, SightIcon } from "./create-icon"\nexport type { SightIconArt, SightIconProps, SightIconVariant } from "./types"\n`)
process.stdout.write(`${icons.length} icons: ${cats.map((c) => `${c} ${icons.filter((i) => i.cat === c).length}`).join(", ")}\n`)
