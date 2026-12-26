import { chromium } from "@playwright/test"
import { compile } from "./compile.mjs"
export const svg = (i, style, size) => {
  const o = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none">`
  const p = (d, extra = "") => (d ? `<path fill="currentColor" fill-rule="evenodd" ${extra} d="${d}"/>` : "")
  if (style === "linear") return `${o}<path stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" d="${i.linear.stroke}"/>${p(i.linear.fill)}</svg>`
  if (style === "bulk") return `${o}${p(i.bulk.back, 'opacity=".4"')}${p(i.bulk.front)}</svg>`
  return `${o}${p(i.bold)}</svg>`
}
const STY = ["linear", "bulk", "bold"]
export async function shoot(icons, out, { mode = "big", cols = 6, dark = false } = {}) {
  const cell = mode === "big"
    ? (i) => `<div class="c"><div class="r">${STY.map((s) => svg(i, s, 72)).join("")}</div><div class="r s">${STY.map((s) => svg(i, s, 24)).join("")}</div><b>${i.name}</b></div>`
    : (i) => `<div class="c m">${STY.map((s) => svg(i, s, mode === "mid" ? 40 : 24)).join("")}</div>`
  const html = `<body style="margin:0;background:${dark ? "#09090b" : "#fff"};color:${dark ? "#fafafa" : "#09090b"};font:10px system-ui"><style>.g{display:grid;grid-template-columns:repeat(${cols},max-content);gap:14px 26px;padding:20px;width:max-content}.r{display:flex;gap:12px}.s{gap:20px;margin:6px 0 2px;align-items:center}.m{display:flex;gap:14px}b{font-weight:500;opacity:.7}</style><div class="g">${icons.map(cell).join("")}</div></body>`
  const b = await chromium.launch({ channel: "chrome" })
  const pg = await b.newPage({ deviceScaleFactor: mode === "small" ? 2 : 1, viewport: { width: 1600, height: 900 } })
  await pg.setContent(html)
  await pg.locator(".g").screenshot({ path: out })
  await b.close()
}
if (process.argv[1].endsWith("sheet.mjs")) {
  const [files, out, mode = "big", cols = "6", filter = "", dark = ""] = process.argv.slice(2)
  let icons = await compile(files.split(","))
  if (filter) { const want = filter.split(","); icons = icons.filter((i) => want.includes(i.name)) }
  await shoot(icons, out, { mode, cols: +cols, dark: !!dark })
  process.stdout.write(`${icons.length} icons\n`)
}
