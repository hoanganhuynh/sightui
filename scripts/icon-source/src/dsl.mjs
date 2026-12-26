import { c, parse, trim, zone } from "./path.mjs"
export * from "./path.mjs"
const W = 1.5
export const BOLD_W = 2
const J = (...a) => a.flat(9).filter(Boolean).join("")
// expression helpers
export const fill = (d, rule) => ({ op: "fill", d: parse(J(d)), rule })
export const stroke = (d, w = W, cap, join) => ({ op: "stroke", d: parse(J(d)), w, cap, join })
export const union = (...a) => ({ op: "union", a: a.flat(9).filter(Boolean) })
export const sub = (a, b) => ({ op: "sub", a, b })
export const isect = (a, b) => ({ op: "isect", a, b })
export const grow = (d, by = W / 2) => (by > 0 ? union(fill(d), stroke(d, by * 2)) : by < 0 ? sub(fill(d), stroke(d, -by * 2)) : fill(d))
const has = (d) => (Array.isArray(d) ? d.flat(9).some(Boolean) : !!d)
const F = (d) => (has(d) ? fill(d) : null)
const G = (d, by) => (has(d) ? grow(J(d), by) : null)
const T = (d, w) => (has(d) ? stroke(d, w) : null)
/** Turns one description into the linear strokes plus geometry jobs for bulk and bold. */
export function build(def) {
  const { body, line, out, back, dot, odot, solid, solidCut, solidDot, lens = [], over, bw = BOLD_W, cut = W } = def
  const rings = lens.map(([x, y, r]) => c(x, y, r)), pupils = lens.map(([x, y, , r = 1]) => c(x, y, r))
  const gap = over?.gap ?? 1.25
  const near = over && zone([
    ...(has(over.line) ? [{ d: J(over.line), pad: W + gap }] : []),
    ...(has(over.shape) ? [{ d: J(over.shape), pad: W + gap, solid: true }] : []),
    ...(has(over.dot) ? [{ d: J(over.dot), pad: W / 2 + gap, solid: true }] : []),
  ])
  const under = J(def.bodyLine ?? body, line, out, back, solid, solidCut, rings)
  const linear = {
    stroke: J(near && has(under) ? trim(under, near) : under, over?.line, over?.shape, over?.cut),
    fill: J(near ? [dot, odot, solidDot, pupils].flat(9).filter((d) => d && !near(...center(d))) : [dot, odot, solidDot, pupils], over?.dot, over?.cutDot),
  }
  const knock = over && union(T(over.line, W + 2 * gap), has(over.shape) && G(over.shape, W / 2 + gap), has(over.dot) && G(over.dot, gap))
  const overFront = (w) => over && union(T(over.line, w), has(over.shape) && sub(G(over.shape), union(T(over.cut, cut), F(over.cutDot))), F(over.dot))
  const solids = has(solid) && sub(G(solid), union(T(solidCut, cut), F(solidDot)))
  const boldBase = union(
    has(body) && sub(G(body), union(T(line, cut), F(dot), rings.map((r) => stroke(r, W)))),
    solids, T(out, bw), T(back, bw), F(odot),
  )
  const wrap = (v, d) => (v ? (typeof v === "function" ? v() : v) : d)
  const bold = wrap(def.bold, over ? union(sub(boldBase, knock), overFront(bw)) : boldBase)
  const b = wrap(def.bulk, {})
  const backE = b.back ?? union(G(body), T(back))
  const frontBase = union(T(line), T(out), F(dot), F(odot), solids, rings.map((r) => stroke(r)), F(pupils.length ? pupils : null))
  const front = b.front ?? (over ? union(sub(frontBase, knock), overFront(W)) : frontBase)
  const lin = def.linear ? { stroke: J(def.linear.stroke), fill: J(def.linear.fill) } : linear
  return { linear: lin, bulk: { back: backE, front }, bold }
}
function center(d) { const p = parse(J(d)).filter((g) => g.length > 2); const xs = p.map((g) => g.at(-2)), ys = p.map((g) => g.at(-1)); return [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2] }
/** Family signature: four soft viewfinder corners. */
export const corners = (x = 2.75, y = 2.75, w = 18.5, h = 18.5, r = 4, a = 1.5) => {
  const X = x + w, Y = y + h
  return `M${x} ${y + r + a}v-${a}a${r} ${r} 0 0 1 ${r}-${r}h${a}M${X - r - a} ${y}h${a}a${r} ${r} 0 0 1 ${r} ${r}v${a}M${X} ${Y - r - a}v${a}a${r} ${r} 0 0 1-${r} ${r}h-${a}M${x + r + a} ${Y}h-${a}a${r} ${r} 0 0 1-${r}-${r}v-${a}`
}
