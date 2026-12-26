// SVG path parsing (to absolute M/L/C/Z), printing, trimming and small shape helpers.
const f = (v) => {
  const s = (Math.round(v * 100) / 100).toFixed(2).replace(/\.?0+$/, "")
  return s === "-0" ? "0" : s
}
function arc(x1, y1, rx, ry, phi, fa, fs, x2, y2) {
  if (x1 === x2 && y1 === y2) return []
  rx = Math.abs(rx); ry = Math.abs(ry)
  if (!rx || !ry) return [["L", x2, y2]]
  const p = (phi * Math.PI) / 180, c = Math.cos(p), s = Math.sin(p)
  const dx = (x1 - x2) / 2, dy = (y1 - y2) / 2
  const xp = c * dx + s * dy, yp = -s * dx + c * dy
  const l = (xp * xp) / (rx * rx) + (yp * yp) / (ry * ry)
  if (l > 1) { rx *= Math.sqrt(l); ry *= Math.sqrt(l) }
  const num = rx * rx * ry * ry - rx * rx * yp * yp - ry * ry * xp * xp
  let k = Math.sqrt(Math.max(0, num / (rx * rx * yp * yp + ry * ry * xp * xp)))
  if (fa === fs) k = -k
  const cxp = (k * rx * yp) / ry, cyp = (-k * ry * xp) / rx
  const cx = c * cxp - s * cyp + (x1 + x2) / 2, cy = s * cxp + c * cyp + (y1 + y2) / 2
  const a1 = Math.atan2((yp - cyp) / ry, (xp - cxp) / rx)
  let da = Math.atan2((-yp - cyp) / ry, (-xp - cxp) / rx) - a1
  if (fs && da < 0) da += 2 * Math.PI
  if (!fs && da > 0) da -= 2 * Math.PI
  const n = Math.ceil(Math.abs(da) / (Math.PI / 2) - 1e-6), d = da / n, t = (4 / 3) * Math.tan(d / 4)
  const out = []
  for (let i = 0; i < n; i++) {
    const a = a1 + i * d, b = a + d
    const pt = (u, v) => [c * rx * u - s * ry * v + cx, s * rx * u + c * ry * v + cy]
    const [ax, ay] = pt(Math.cos(a) - t * Math.sin(a), Math.sin(a) + t * Math.cos(a))
    const [bx, by] = pt(Math.cos(b) + t * Math.sin(b), Math.sin(b) - t * Math.cos(b))
    const e = i === n - 1 ? [x2, y2] : pt(Math.cos(b), Math.sin(b))
    out.push(["C", ax, ay, bx, by, e[0], e[1]])
  }
  return out
}
export function parse(d) {
  const tok = []
  const re = /([a-zA-Z])|(-?(?:\d*\.\d+|\d+\.?)(?:e-?\d+)?)/g
  let m
  const cmds = []
  let cur = null
  // Arc flags may be packed; read args with awareness of command.
  const src = d.trim()
  let i = 0
  const ws = () => { while (i < src.length && /[\s,]/.test(src[i])) i++ }
  const num = () => { ws(); const r = /^[+-]?(?:\d*\.\d+|\d+\.?)(?:e[+-]?\d+)?/.exec(src.slice(i)); if (!r) throw new Error("num at " + i + " in " + d); i += r[0].length; return +r[0] }
  const flag = () => { ws(); const v = src[i++]; if (v !== "0" && v !== "1") throw new Error("flag in " + d); return +v }
  const more = () => { ws(); return i < src.length && /[-+.\d]/.test(src[i]) }
  const out = []
  let x = 0, y = 0, sx = 0, sy = 0, px = null, py = null, pq = null
  while ((ws(), i < src.length)) {
    let c = src[i++]
    if (!/[a-zA-Z]/.test(c)) throw new Error("cmd " + c + " in " + d)
    let first = true
    do {
      const r = c === c.toLowerCase(), C = c.toUpperCase()
      const ox = r ? x : 0, oy = r ? y : 0
      let np = null, nq = null
      if (C === "Z") { out.push(["Z"]); x = sx; y = sy; first = false; px = null; pq = null; break }
      if (C === "M") { x = num() + ox; y = num() + oy; if (first) { out.push(["M", x, y]); sx = x; sy = y } else out.push(["L", x, y]) }
      else if (C === "L") { x = num() + ox; y = num() + oy; out.push(["L", x, y]) }
      else if (C === "H") { x = num() + ox; out.push(["L", x, y]) }
      else if (C === "V") { y = num() + oy; out.push(["L", x, y]) }
      else if (C === "C") { const a = [num() + ox, num() + oy, num() + ox, num() + oy, num() + ox, num() + oy]; out.push(["C", ...a]); np = [a[2], a[3]]; x = a[4]; y = a[5] }
      else if (C === "S") { const a = [num() + ox, num() + oy, num() + ox, num() + oy]; const h = px ? [2 * x - px[0], 2 * y - px[1]] : [x, y]; out.push(["C", ...h, ...a]); np = [a[0], a[1]]; x = a[2]; y = a[3] }
      else if (C === "Q" || C === "T") {
        const q = C === "Q" ? [num() + ox, num() + oy] : pq ? [2 * x - pq[0], 2 * y - pq[1]] : [x, y]
        const e = [num() + ox, num() + oy]
        out.push(["C", x + (2 / 3) * (q[0] - x), y + (2 / 3) * (q[1] - y), e[0] + (2 / 3) * (q[0] - e[0]), e[1] + (2 / 3) * (q[1] - e[1]), ...e]); nq = q; x = e[0]; y = e[1]
      } else if (C === "A") { const rx = num(), ry = num(), ph = num(), fa = flag(), fs = flag(), ex = num() + ox, ey = num() + oy; out.push(...arc(x, y, rx, ry, ph, fa, fs, ex, ey)); x = ex; y = ey }
      else throw new Error("cmd " + c)
      px = np; pq = nq; first = false
    } while (more())
  }
  return out
}
export function print(segs) {
  let s = "", x = 0, y = 0, last = ""
  const near = (a, b) => Math.abs(a - b) < 0.005
  const num = (a) => a.map(f).reduce((r, v) => r + (r === "" || v[0] === "-" ? "" : " ") + v, "")
  let sx = 0, sy = 0
  for (const g of segs) {
    if (g[0] === "M") { s += "M" + num([g[1], g[2]]); [x, y] = [g[1], g[2]]; sx = x; sy = y }
    else if (g[0] === "L") {
      if (near(g[1], x) && near(g[2], y)) continue
      if (near(g[2], y)) s += "H" + f(g[1]); else if (near(g[1], x)) s += "V" + f(g[2]); else s += "L" + num([g[1], g[2]])
      ;[x, y] = [g[1], g[2]]
    } else if (g[0] === "C") {
      if (near(g[5], x) && near(g[6], y) && Math.hypot(g[1] - x, g[2] - y) < 0.05) continue
      s += "C" + num(g.slice(1)); [x, y] = [g[5], g[6]]
    } else { s += "Z"; x = sx; y = sy }
  }
  return s
}
export const map = (d, fn) => print6(parse(d).map((g) => [g[0], ...pairs(g.slice(1)).flatMap(([a, b]) => fn(a, b))]))
const pairs = (a) => a.reduce((r, v, i) => (i % 2 ? [...r.slice(0, -1), [r.at(-1)[0], v]] : [...r, [v]]), [])
const print6 = (segs) => segs.map((g) => g[0] + g.slice(1).map((v) => +v.toFixed(4)).join(" ")).join("")
export const rot = (d, deg, cx = 12, cy = 12) => { const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a); return map(d, (x, y) => [cx + (x - cx) * c - (y - cy) * s, cy + (x - cx) * s + (y - cy) * c]) }
export const move = (d, dx, dy) => map(d, (x, y) => [x + dx, y + dy])
export const flipX = (d, cx = 12) => map(d, (x, y) => [2 * cx - x, y])
export const flipY = (d, cy = 12) => map(d, (x, y) => [x, 2 * cy - y])
export const scale = (d, k, cx = 12, cy = 12) => map(d, (x, y) => [cx + (x - cx) * k, cy + (y - cy) * k])
export const n2 = f
export const rr = (x, y, w, h, r) => `M${f(x)} ${f(y + r)}a${f(r)} ${f(r)} 0 0 1 ${f(r)}-${f(r)}h${f(w - 2 * r)}a${f(r)} ${f(r)} 0 0 1 ${f(r)} ${f(r)}v${f(h - 2 * r)}a${f(r)} ${f(r)} 0 0 1-${f(r)} ${f(r)}h${f(-(w - 2 * r))}a${f(r)} ${f(r)} 0 0 1-${f(r)}-${f(r)}z`.replace(/h0a/g, "a").replace(/v0a/g, "a")
export const c = (x, y, r) => `M${f(x - r)} ${f(y)}a${f(r)} ${f(r)} 0 1 0 ${f(2 * r)} 0a${f(r)} ${f(r)} 0 1 0-${f(2 * r)} 0z`
export const el = (x, y, rx, ry) => `M${f(x - rx)} ${f(y)}a${f(rx)} ${f(ry)} 0 1 0 ${f(2 * rx)} 0a${f(rx)} ${f(ry)} 0 1 0-${f(2 * rx)} 0z`
export const l = (...p) => p.reduce((s, v, i) => s + (i % 2 ? " " + f(v) : (i ? "L" : "M") + f(v)), "")
/** Rounded polygon: points [x, y, r?]. closed by default. */
export const poly = (pts, r = 1, closed = true) => {
  const n = pts.length, seg = []
  for (let i = 0; i < n; i++) {
    const p = pts[i], a = pts[(i - 1 + n) % n], b = pts[(i + 1) % n], rad = p[2] ?? r
    if (!closed && (i === 0 || i === n - 1)) { seg.push([i ? "L" : "M", p[0], p[1]]); continue }
    const u = [a[0] - p[0], a[1] - p[1]], v = [b[0] - p[0], b[1] - p[1]]
    const lu = Math.hypot(...u), lv = Math.hypot(...v)
    const ang = Math.acos(Math.max(-1, Math.min(1, (u[0] * v[0] + u[1] * v[1]) / (lu * lv))))
    const t = Math.min(rad / Math.tan(ang / 2), lu * 0.499, lv * 0.499), rr2 = t * Math.tan(ang / 2)
    const s = [p[0] + (u[0] / lu) * t, p[1] + (u[1] / lu) * t], e = [p[0] + (v[0] / lv) * t, p[1] + (v[1] / lv) * t]
    seg.push([seg.length ? "L" : "M", ...s])
    if (rr2 > 0.01) seg.push(["A", rr2, u[0] * v[1] - u[1] * v[0] < 0 ? 1 : 0, ...e])
  }
  return seg.map((g) => (g[0] === "A" ? `A${f(g[1])} ${f(g[1])} 0 0 ${g[2]} ${f(g[3])} ${f(g[4])}` : `${g[0]}${f(g[1])} ${f(g[2])}`)).join("") + (closed ? "z" : "")
}
// ---- trimming of centre lines around a zone
const bez = (p, t) => { const u = 1 - t; return [0, 1].map((k) => u * u * u * p[k] + 3 * u * u * t * p[2 + k] + 3 * u * t * t * p[4 + k] + t * t * t * p[6 + k]) }
const split = (p, t0, t1) => {
  const cut = (q, t) => { const L = (a, b) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; const P = [[q[0], q[1]], [q[2], q[3]], [q[4], q[5]], [q[6], q[7]]]; const a = L(P[0], P[1]), b = L(P[1], P[2]), c2 = L(P[2], P[3]), d = L(a, b), e = L(b, c2), g = L(d, e); return [[...P[0], ...a, ...d, ...g], [...g, ...e, ...c2, ...P[3]]] }
  const right = t0 > 0 ? cut(p, t0)[1] : p
  return t1 < 1 ? cut(right, (t1 - t0) / (1 - t0))[0] : right
}
const asCubics = (d) => {
  const subs = []; let cur, x, y, sx, sy
  for (const g of parse(d)) {
    if (g[0] === "M") { cur = { segs: [], closed: false }; subs.push(cur); [x, y] = [g[1], g[2]]; sx = x; sy = y }
    else if (g[0] === "Z") { if (Math.hypot(x - sx, y - sy) > 0.01) cur.segs.push({ line: true, p: [x, y, x + (sx - x) / 3, y + (sy - y) / 3, x + (2 * (sx - x)) / 3, y + (2 * (sy - y)) / 3, sx, sy] }); cur.closed = true; x = sx; y = sy }
    else if (g[0] === "L") { const [ex, ey] = [g[1], g[2]]; cur.segs.push({ line: true, p: [x, y, x + (ex - x) / 3, y + (ey - y) / 3, x + (2 * (ex - x)) / 3, y + (2 * (ey - y)) / 3, ex, ey] }); x = ex; y = ey }
    else { cur.segs.push({ line: false, p: [x, y, ...g.slice(1)] }); x = g[5]; y = g[6] }
  }
  return subs
}
export const flat = (d, n = 24) => asCubics(d).map((s) => ({ closed: s.closed, pts: s.segs.length ? [[s.segs[0].p[0], s.segs[0].p[1]], ...s.segs.flatMap((g) => (g.line ? [[g.p[6], g.p[7]]] : Array.from({ length: n }, (_, i) => bez(g.p, (i + 1) / n))))] : [] }))
export const zone = (items) => {
  const polys = items.flatMap(({ d, pad, solid }) => flat(d).map((s) => ({ ...s, pad, solid })))
  return (x, y) => polys.some(({ pts, pad, solid }) => {
    let inside = false
    for (let i = 0; i < pts.length - 1; i++) {
      const [ax, ay] = pts[i], [bx, by] = pts[i + 1]
      const t = Math.max(0, Math.min(1, ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2 || 1)))
      if (Math.hypot(x - ax - t * (bx - ax), y - ay - t * (by - ay)) < pad) return true
      if (solid && ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) inside = !inside
    }
    return inside
  })
}
export function trim(d, inside, minLen = 0.7) {
  const out = []
  for (const s of asCubics(d)) {
    let runs = [[]], all = true
    for (const g of s.segs) {
      const N = 96, hit = (t) => inside(...bez(g.p, t))
      let prev = hit(0), start = prev ? null : 0
      if (prev) { all = false; if (runs.at(-1).length) runs.push([]) }
      for (let i = 1; i <= N; i++) {
        const now = hit(i / N)
        if (now !== prev) {
          all = false
          let a = (i - 1) / N, b = i / N
          for (let k = 0; k < 24; k++) { const m = (a + b) / 2; if (hit(m) === prev) a = m; else b = m }
          if (now) { runs.at(-1).push({ line: g.line, p: split(g.p, start, a) }); runs.push([]); start = null } else start = b
        }
        prev = now
      }
      if (start !== null) runs.at(-1).push({ line: g.line, p: split(g.p, start, 1) })
    }
    runs = runs.filter((r) => r.length)
    if (!runs.length) continue
    const join = (a, b) => Math.hypot(a.at(-1).p[6] - b[0].p[0], a.at(-1).p[7] - b[0].p[1]) < 0.01
    if (s.closed && !all && runs.length > 1 && join(runs.at(-1), runs[0])) { runs = [[...runs.at(-1), ...runs[0]], ...runs.slice(1, -1)] }
    for (const r of runs) {
      const len = r.reduce((t, g) => t + Math.hypot(g.p[6] - g.p[0], g.p[7] - g.p[1]), 0)
      if (len < minLen && !(all && s.closed)) continue
      out.push(["M", r[0].p[0], r[0].p[1]], ...r.map((g) => (g.line ? ["L", g.p[6], g.p[7]] : ["C", ...g.p.slice(2)])), ...(all && s.closed ? [["Z"]] : []))
    }
  }
  return print(out)
}
export const bbox = (d) => { const p = flat(d).flatMap((s) => s.pts); return [Math.min(...p.map((q) => q[0])), Math.min(...p.map((q) => q[1])), Math.max(...p.map((q) => q[0])), Math.max(...p.map((q) => q[1]))] }
