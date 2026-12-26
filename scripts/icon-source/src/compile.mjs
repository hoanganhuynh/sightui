import { spawnSync } from "node:child_process"
import fs from "node:fs"
import os from "node:os"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { build, parse } from "./dsl.mjs"
import { compact } from "./optimize.mjs"
const GEOM_SOURCE = fileURLToPath(new URL("../geom.swift", import.meta.url))
const GEOM = path.join(os.tmpdir(), "sightui-icon-geom")
/** Builds the shape engine into the temp folder when it is missing or older than its source. */
function buildGeom() {
  if (fs.existsSync(GEOM) && fs.statSync(GEOM).mtimeMs > fs.statSync(GEOM_SOURCE).mtimeMs) return
  const r = spawnSync("swiftc", ["-O", GEOM_SOURCE, "-o", GEOM], { encoding: "utf8" })
  if (r.status !== 0) throw new Error(`Could not build geom.swift (needs macOS and swiftc): ${r.stderr ?? r.error}`)
}
export async function compile(files) {
  const all = []
  for (const file of files) { const m = await import(`./${file}.mjs?${Date.now()}`); for (const [name, def] of Object.entries(m.default)) all.push({ name, cat: m.cat ?? file, file, shift: def.shift, ...build(def) }) }
  buildGeom()
  const jobs = {}
  for (const i of all) { jobs[`${i.name}|back`] = i.bulk.back; jobs[`${i.name}|front`] = i.bulk.front; jobs[`${i.name}|bold`] = i.bold }
  const r = spawnSync(GEOM, { input: JSON.stringify(jobs), maxBuffer: 1 << 28 })
  if (r.status !== 0) throw new Error("geom failed: " + r.stderr)
  const res = JSON.parse(r.stdout)
  const mv = (g, [dx, dy] = [0, 0]) => g.map((q) => [q[0], ...q.slice(1).map((v, k) => v + (k % 2 ? dy : dx))])
  const lin = (d, sh) => (d ? compact(mv(parse(d), sh)) : undefined)
  return all.map((i) => ({ name: i.name, cat: i.cat, linear: { stroke: lin(i.linear.stroke, i.shift) ?? "", fill: lin(i.linear.fill, i.shift) }, bulk: { back: compact(mv(res[`${i.name}|back`], i.shift)), front: compact(mv(res[`${i.name}|front`], i.shift)) }, bold: compact(mv(res[`${i.name}|bold`], i.shift)) }))
}
