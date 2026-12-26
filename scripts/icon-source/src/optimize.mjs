import { n2 } from "./path.mjs"
const bez = (p, t) => { const u = 1 - t; return [0, 1].map((k) => u ** 3 * p[k] + 3 * u * u * t * p[2 + k] + 3 * u * t * t * p[4 + k] + t ** 3 * p[6 + k]) }
const circle = ([ax, ay], [bx, by], [cx, cy]) => {
  const d = 2 * (ax * (by - cy) + bx * (cy - ay) + cx * (ay - by)); if (Math.abs(d) < 1e-6) return null
  const A = ax * ax + ay * ay, B = bx * bx + by * by, C = cx * cx + cy * cy
  const x = (A * (by - cy) + B * (cy - ay) + C * (ay - by)) / d, y = (A * (cx - bx) + B * (ax - cx) + C * (bx - ax)) / d
  return { x, y, r: Math.hypot(ax - x, ay - y) }
}
const TOL = 0.02
function asArc(p) {
  const s = bez(p, 0), m = bez(p, 0.5), e = bez(p, 1), k = circle(s, m, e)
  if (!k || k.r > 40 || k.r < 0.06) return null
  for (const t of [0.15, 0.3, 0.7, 0.85]) { const q = bez(p, t); if (Math.abs(Math.hypot(q[0] - k.x, q[1] - k.y) - k.r) > TOL / 2) return null }
  const cross = (m[0] - s[0]) * (e[1] - s[1]) - (m[1] - s[1]) * (e[0] - s[0])
  let da = Math.atan2(e[1] - k.y, e[0] - k.x) - Math.atan2(s[1] - k.y, s[0] - k.x)
  const sweep = cross < 0 ? 0 : 1
  if (sweep && da < 0) da += 2 * Math.PI; if (!sweep && da > 0) da -= 2 * Math.PI
  return { ...k, sweep: cross < 0 ? 0 : 1, da: Math.abs(da) }
}
/** Absolute M/L/C/Z → compact relative path with true arcs and merged segments. */
export function compact(segs, minSeg = 0.035) {
  const subs = []; let cur
  for (const g of segs) { if (g[0] === "M") { cur = { s: [g[1], g[2]], g: [], z: false }; subs.push(cur) } else if (g[0] === "Z") cur.z = true; else cur.g.push(g) }
  let out = "", X = 0, Y = 0
  const R = (v) => Math.round(v * 100) / 100
  const num = (a) => a.map(n2).reduce((r, v) => { const w = v.replace(/^(-?)0\./, "$1."); return r + (r === "" || w[0] === "-" || (w[0] === "." && /\.\d*$/.test(r.split(/[ -]/).at(-1) ?? "")) ? "" : " ") + w }, "")
  for (const { s, g, z } of subs) {
    // 1. to typed segments
    let x = s[0], y = s[1]; const T = []
    for (const q of g) {
      const [ex, ey] = q.slice(-2), len = Math.hypot(ex - x, ey - y)
      if (q[0] === "L") { if (len < 0.004) continue; T.push({ k: "L", s: [x, y], e: [ex, ey] }) }
      else {
        const p = [x, y, ...q.slice(1)]
        if (len < minSeg && Math.hypot(q[1] - x, q[2] - y) < 0.1) { if (T.length) { T.at(-1).e = [ex, ey]; if (T.at(-1).k === "C") { T.at(-1).p[6] = ex; T.at(-1).p[7] = ey } } else { x = ex; y = ey; s[0] = ex; s[1] = ey } ; x = ex; y = ey; continue }
        const h = Math.abs((q[1] - x) * (ey - y) - (q[2] - y) * (ex - x)) / (len || 1) + Math.abs((q[3] - x) * (ey - y) - (q[4] - y) * (ex - x)) / (len || 1)
        const a = h < 0.01 ? null : asArc(p)
        T.push(h < 0.01 ? { k: "L", s: [x, y], e: [ex, ey] } : a ? { k: "A", s: [x, y], e: [ex, ey], ...a } : { k: "C", s: [x, y], e: [ex, ey], p })
      }
      x = ex; y = ey
    }
    // 2. merge neighbours
    const M = []
    for (const t of T) {
      const l = M.at(-1)
      if (l?.k === "L" && t.k === "L") { const c = Math.abs((l.e[0] - l.s[0]) * (t.e[1] - l.s[1]) - (l.e[1] - l.s[1]) * (t.e[0] - l.s[0])) / Math.hypot(t.e[0] - l.s[0], t.e[1] - l.s[1]); const fwd = (l.e[0] - l.s[0]) * (t.e[0] - t.s[0]) + (l.e[1] - l.s[1]) * (t.e[1] - t.s[1]); if (c < 0.01 && fwd > 0) { l.e = t.e; continue } }
      if (l?.k === "A" && t.k === "A" && l.sweep === t.sweep && Math.abs(l.r - t.r) < 0.02 + l.r * 0.004 && Math.hypot(l.x - t.x, l.y - t.y) < 0.03 + l.r * 0.004 && l.da + t.da < 5.9) {
        const r = l.da > t.da ? l : t; l.e = t.e; l.da += t.da; l.x = r.x; l.y = r.y; l.r = r.r; continue
      }
      M.push({ ...t })
    }
    // 3. emit
    out += "M" + num([R(s[0]), R(s[1])]); X = R(s[0]); Y = R(s[1]); const sx = X, sy = Y
    M.forEach((t, i) => {
      const ex = R(t.e[0]), ey = R(t.e[1]), dx = R(ex - X), dy = R(ey - Y)
      if (t.k === "L") { if (z && i === M.length - 1 && ex === sx && ey === sy) return; if (!dx && !dy) return; out += !dy ? "h" + num([dx]) : !dx ? "v" + num([dy]) : "l" + num([dx, dy]) }
      else if (t.k === "A") { if (!dx && !dy) return; const rr = Math.max(R(t.r), R(Math.hypot(dx, dy) / 2)); out += `a${num([rr, rr])} 0 ${t.da > Math.PI ? 1 : 0} ${t.sweep}${dx < 0 ? "" : " "}${num([dx, dy])}` }
      else out += "c" + num(t.p.slice(2).map((v, k) => R(R(v) - (k % 2 ? Y : X))))
      X = ex; Y = ey
    })
    if (z) { out += "z"; X = sx; Y = sy }
  }
  return out
}
