import { c, fill, grow, isect, l, poly, rot, rr, scale, stroke, sub, union } from "./dsl.mjs"
import { EYE } from "./detect.mjs"


export const cat = "interface"
/** Pure glyphs: bulk keeps the leading part full tone and lets the other part sit back. */
const glyph = (front, back) => ({ linear: { stroke: front + back }, bulk: { back: stroke(back, 2), front: stroke(front, 2) }, bold: () => stroke(front + back, 2.75) })
const spin = (d, deg) => rot(d, deg)
const GEAR = (() => { const P = []; for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4, at = (r, o) => [12 + r * Math.cos(a + o), 12 + r * Math.sin(a + o)]; P.push([...at(7.05, -0.31), 1], [...at(9.6, -0.2), 1.3], [...at(9.6, 0.2), 1.3], [...at(7.05, 0.31), 1]) } return rot(poly(P), 22.5) })()
const TRI = "M9.85 4.15a2.5 2.5 0 0 1 4.3 0l6.75 11.7a2.75 2.75 0 0 1-2.4 4.15h-13a2.75 2.75 0 0 1-2.4-4.15z"
const PIN = "M12 21.25c-.7 0-1.35-.3-1.85-.8-2.9-2.9-5.9-6.1-5.9-10.1a7.75 7.75 0 0 1 15.5 0c0 4-3 7.2-5.9 10.1-.5.5-1.15.8-1.85.8z"
const LAYER = (y) => poly([[12, y - 4.6, 2.2], [21, y, 1.4], [12, y + 4.6, 2.2], [3, y, 1.4]])
const CRES = "M20.6 14.5a.9.9 0 0 0-1.15-1.15 7.1 7.1 0 0 1-8.8-8.8A.9.9 0 0 0 9.5 3.4a9.1 9.1 0 1 0 11.1 11.1z"
const FUN = "M5.5 3.75h13a1.75 1.75 0 0 1 1.75 1.75v1.1a3 3 0 0 1-.9 2.15l-4.2 4.1a3 3 0 0 0-.9 2.15v2.85a2 2 0 0 1-1 1.75l-1.5.85a1.35 1.35 0 0 1-2-1.2V15a3 3 0 0 0-.9-2.15l-4.2-4.1a3 3 0 0 1-.9-2.15V5.5A1.75 1.75 0 0 1 5.5 3.75z"
const PLAY = poly([[5, 1.4, 3.25], [22.9, 12, 3.25], [5, 22.6, 3.25]])
const raysN = (n, r1, r2) => Array.from({ length: n }, (_, i) => { const a = (i * 2 * Math.PI) / n; return l(12 + r1 * Math.cos(a), 12 + r1 * Math.sin(a), 12 + r2 * Math.cos(a), 12 + r2 * Math.sin(a)) }).join("")
const arrow = (deg) => glyph(spin("M13.75 6.25L19.5 12l-5.75 5.75", deg), spin("M19 12H4.5", deg))
const chevron = (deg) => glyph(spin("M9.25 5.5L15.75 12", deg), spin("M15.75 12l-6.5 6.5", deg))
const MINI = poly([[12, 3.1, 1.6], [17.4, 6.1, 1.6], [17.4, 12.3, 1.6], [12, 15.3, 1.6], [6.6, 12.3, 1.6], [6.6, 6.1, 1.6]])
export default {
  search: { body: c(10.75, 10.75, 8), out: "M16.6 16.6l4.4 4.4", line: "M7.25 10.75a3.5 3.5 0 0 1 3.5-3.5", bw: 2.5 },
  filter: { body: FUN, line: "M4.3 8.5h15.4", linear: { stroke: FUN + "M8 7.75h5" }, bulk: { front: isect(grow(FUN), fill("M0 0h24v8.6H0z")) }, bold: () => sub(grow(FUN), stroke("M7.75 7.75h5.5")) },
  settings: { body: GEAR, lens: [[12, 12, 3]] },
  check: glyph("M9.5 17.75L19.75 6.75", "M4.25 12.5l5.25 5.25"),
  close: glyph("M6 6l12 12", "M18 6L6 18"),
  plus: glyph("M4.25 12h15.5", "M12 4.25v15.5"),
  minus: { linear: { stroke: "M4.25 12h15.5" }, bulk: { back: stroke("M12 12h7.75", 2), front: stroke("M4.25 12H12", 2) }, bold: () => stroke("M4.25 12h15.5", 2.75) },
  "arrow-right": arrow(0), "arrow-left": arrow(180), "arrow-up": arrow(-90), "arrow-down": arrow(90),
  "chevron-right": chevron(0), "chevron-left": chevron(180), "chevron-up": chevron(-90), "chevron-down": chevron(90),
  play: { body: PLAY, linear: { stroke: PLAY }, bulk: { front: fill(scale(PLAY, 0.5, 11, 12)) } },
  pause: { body: rr(14, 3.75, 5.25, 16.5, 2), solid: rr(4.75, 3.75, 5.25, 16.5, 2) },
  eye: { body: EYE, lens: [[12, 12, 3]] },
  "eye-off": { body: EYE, lens: [[12, 12, 3]], over: { line: l(4.25, 3.75, 19.75, 20.25) } },
  copy: { body: rr(8.25, 2.75, 13, 13, 4), over: { shape: rr(2.75, 8.25, 13, 13, 4), gap: 1 }, linear: { stroke: rr(2.75, 8.25, 13, 13, 4) + "M8.4 5.6a4 4 0 0 1 3.85-2.85h5a4 4 0 0 1 4 4v5a4 4 0 0 1-2.85 3.85" } },
  download: { out: "M12 3.25v11.5M7.25 10.25L12 15l4.75-4.75", back: "M3.75 16.25v.75a3.75 3.75 0 0 0 3.75 3.75h9A3.75 3.75 0 0 0 20.25 17v-.75", bw: 2.4 },
  code: { out: "M7.5 6.75L2.75 12l4.75 5.25M16.5 6.75L21.25 12l-4.75 5.25", back: "M13.9 4.25l-3.8 15.5", bw: 2.4 },
  info: { body: c(12, 12, 9.25), line: "M12 11.25v5", dot: c(12, 7.9, 1.05) },
  warning: { body: TRI, line: "M12 9v4", dot: c(12, 16.1, 1.05) },
  layers: { solid: LAYER(7.5), out: "", back: "M3.6 12.3l6.9 3.6a3.25 3.25 0 0 0 3 0l6.9-3.6M3.6 16.8l6.9 3.6a3.25 3.25 0 0 0 3 0l6.9-3.6" },
  "map-pin": { body: PIN, lens: [[12, 10.25, 2.75]] },
  clock: { body: c(12, 12, 9.25), line: "M12 6.75V12l3.5 2.25" },
  moon: { body: CRES, linear: { stroke: CRES, fill: starAt(17.4, 6.6, 3) }, bulk: { front: fill(starAt(17.4, 6.6, 3.2)) }, bold: () => union(grow(CRES), fill(starAt(17.4, 6.6, 3.2))) },
  sun: { body: c(12, 12, 4.25), out: raysN(8, 8.25, 9.25), bulk: { back: stroke(raysN(8, 8.25, 9.25), 1.75), front: grow(c(12, 12, 4.25)) } },
  menu: { out: "M3.75 6.5h16.5M3.75 17.5h16.5", back: "M3.75 12h10.5", bw: 2.4 },
  "external-link": { body: "M10.25 4.25h-3a4 4 0 0 0-4 4v8.5a4 4 0 0 0 4 4h8.5a4 4 0 0 0 4-4v-3", linear: { stroke: "M10 4.25H7.25a4 4 0 0 0-4 4v8.5a4 4 0 0 0 4 4h8.5a4 4 0 0 0 4-4V14M14.25 3.25h5.5a1 1 0 0 1 1 1v5.5M20.25 3.75L11.5 12.5" }, bulk: { back: fill(rr(2.5, 3.5, 18, 18, 4.75)), front: stroke("M14.25 3.25h5.5a1 1 0 0 1 1 1v5.5M20.25 3.75L11.5 12.5", 1.75) }, bold: () => union(sub(fill(rr(2.5, 3.5, 18, 18, 4.75)), union(fill("M12.6 1h12v10.4h-12z"), stroke("M20.25 3.75L11.5 12.5", 5))), stroke("M14.25 3.25h5.5a1 1 0 0 1 1 1v5.5M20.25 3.75L11.5 12.5", 2.1)) },
  expand: {
    linear: { stroke: "M14.5 2.75h3.75a3 3 0 0 1 3 3V9.5M9.5 21.25H5.75a3 3 0 0 1-3-3V14.5" + l(20.3, 3.7, 14, 10) + l(3.7, 20.3, 10, 14) },
    bulk: { back: stroke(l(20.3, 3.7, 14, 10) + l(3.7, 20.3, 10, 14), 2), front: stroke("M14.5 2.75h3.75a3 3 0 0 1 3 3V9.5M9.5 21.25H5.75a3 3 0 0 1-3-3V14.5", 2) },
    bold: () => stroke("M14.25 3.25h3.5a3 3 0 0 1 3 3v3.5M9.75 20.75h-3.5a3 3 0 0 1-3-3v-3.5" + l(19.8, 4.2, 14, 10) + l(4.2, 19.8, 10, 14), 2.5),
  },
  "rotate-3d": { shift: [0.85, 0],
    body: MINI, line: "M7 6.6l5 2.75 5-2.75M12 9.35v5.4", over: { line: "M4.4 12.2c-1.05.75-1.65 1.6-1.65 2.55 0 2.6 4.14 4.5 9.25 4.5 2.9 0 5.45-.6 7.1-1.6M16.8 16.5l2.75.95-.95 2.75", gap: 0.9 },
    linear: { stroke: MINI + "M7 6.6l5 2.75 5-2.75M12 9.35v5.4" + "M4.1 12.4c-.85.7-1.35 1.5-1.35 2.35 0 2.6 4.14 4.5 9.25 4.5 2.9 0 5.45-.6 7.1-1.6M16.8 16.5l2.75.95-.95 2.75" },
  },
}
function starAt(x, y, R) { return `M${x} ${y - R}c.4 ${R * 0.62} ${R * 0.38} ${R - 0.4} ${R} ${R}-${R * 0.62}.4-${R - 0.4} ${R * 0.38}-${R} ${R}-.4-${R * 0.62}-${R * 0.38}-${R - 0.4}-${R}-${R} ${R * 0.62}-.4 ${R - 0.4}-${R * 0.38} ${R}-${R}z` }
