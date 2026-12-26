import { compile } from "./compile.mjs"
import { bbox, flat } from "./dsl.mjs"
import { ALL } from "./all.mjs"
const print = (...a) => process.stdout.write(`${a.join(" ")}\n`)
const area = (d) => { // even-odd area through signed nesting: use scan grid
  const subs = flat(d, 10); let n = 0; const S = 8
  for (let i = 0; i < 24 * S; i++) for (let j = 0; j < 24 * S; j++) { const x = (i + 0.5) / S, y = (j + 0.5) / S; let k = false; for (const { pts } of subs) for (let a = 0; a < pts.length; a++) { const [ax, ay] = pts[a], [bx, by] = pts[(a + 1) % pts.length]; if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) k = !k } if (k) n++ }
  return n / (S * S)
}
const icons = await compile(ALL)
const cats = {}
for (const i of icons) (cats[i.cat] ??= []).push(i.name)
print(icons.length, Object.entries(cats).map(([k, v]) => `${k} ${v.length}`).join(", "))
const names = icons.map((i) => i.name); print("dupes", names.filter((n, k) => names.indexOf(n) !== k))
const rows = icons.map((i) => {
  const lb = [i.linear.stroke && bbox(i.linear.stroke).map((v, k) => v + (k < 2 ? -0.75 : 0.75)), i.linear.fill && bbox(i.linear.fill)].filter(Boolean)
  const U = (b) => [Math.min(...b.map((x) => x[0])), Math.min(...b.map((x) => x[1])), Math.max(...b.map((x) => x[2])), Math.max(...b.map((x) => x[3]))]
  return { name: i.name, linear: U(lb), bulk: U([bbox(i.bulk.back), i.bulk.front && bbox(i.bulk.front)].filter(Boolean)), bold: bbox(i.bold), ink: area(i.bold), len: i.bold.length + i.bulk.back.length + i.bulk.front.length + i.linear.stroke.length }
})
for (const r of rows) for (const s of ["linear", "bulk", "bold"]) {
  const [a, b, c, d] = r[s], cx = (a + c) / 2, cy = (b + d) / 2, m = Math.max(c - a, d - b), f = []
  if (a < 1 || b < 1 || c > 23 || d > 23) f.push("outside 1..23")
  if (Math.abs(cx - 12) > 0.6) f.push("cx " + cx.toFixed(2)); if (Math.abs(cy - 12) > 0.6) f.push("cy " + cy.toFixed(2))
  if (m < 17.5) f.push("small " + m.toFixed(1)); if (m > 20.8) f.push("large " + m.toFixed(1))
  if (f.length) print(r.name.padEnd(20), s.padEnd(7), f.join(", "))
}
print("ink low", rows.sort((a, b) => a.ink - b.ink).slice(0, 14).map((r) => r.name + " " + r.ink.toFixed(0)).join(", "))
print("ink high", rows.slice(-14).map((r) => r.name + " " + r.ink.toFixed(0)).join(", "))
print("bytes", rows.reduce((s, r) => s + r.len, 0), "longest", rows.sort((a, b) => b.len - a.len).slice(0, 6).map((r) => r.name + " " + r.len).join(", "))
