import { c, fill, grow, l, rr, scale, stroke, sub, union } from "./dsl.mjs"
import { CORNERS, frame } from "./frame.mjs"
export const cat = "signal"
const ray = (n, r1, r2, cx = 12, cy = 12, o = 0) => Array.from({ length: n }, (_, i) => { const a = o + (i * 2 * Math.PI) / n; return l(cx + r1 * Math.cos(a), cy + r1 * Math.sin(a), cx + r2 * Math.cos(a), cy + r2 * Math.sin(a)) }).join("")
const TILE = rr(2.75, 4.25, 18.5, 15.5, 4.25)
const MOON = "M13.7 7.9a4.9 4.9 0 1 0 2.55 6.6 4.1 4.1 0 0 1-2.55-6.6z"
/** Film frame with sprocket holes, one more frame behind it, and speed lines. */
const FILM = { front: rr(7.75, 9.25, 11.25, 12, 3), holes: [12.4, 18.1].flatMap((y) => [10.35, 13.1, 15.85].map((x) => `M${x} ${y}h.6`)).join(""), behind: "M11.25 5.75h6.5a3.75 3.75 0 0 1 3.75 3.75v7.25", speed: "M2.75 12h1.9M2.75 15.25h.9M2.75 18.5h1.9" }
export default {
  "no-signal": { body: TILE, line: "M9.75 9.75l4.5 4.5M14.25 9.75l-4.5 4.5", out: "" },
  "weak-signal": { linear: { stroke: rr(3.25, 14.75, 3, 6, 1.25) + rr(10.5, 9.25, 3, 11.5, 1.25) + rr(17.75, 3.25, 3, 17.5, 1.25) }, bulk: { back: grow(rr(10.5, 9.25, 3, 11.5, 1.25) + rr(17.75, 3.25, 3, 17.5, 1.25)), front: grow(rr(3.25, 14.75, 3, 6, 1.25)) }, bold: () => union(grow(rr(3.25, 14.75, 3, 6, 1.25)), stroke(rr(10.5, 9.25, 3, 11.5, 1.25) + rr(17.75, 3.25, 3, 17.5, 1.25))) },
  "low-light": (() => {
    const D = (r) => Array.from({ length: 8 }, (_, i) => c(12 + 8.1 * Math.cos((i * Math.PI) / 4), 12 + 8.1 * Math.sin((i * Math.PI) / 4), r)).join(""), H = "M12 7.25a4.75 4.75 0 0 0 0 9.5z"
    return { linear: { stroke: c(12, 12, 4), fill: H + D(1) }, bulk: { back: fill(c(12, 12, 4.75)), front: fill(H + D(1.15)) }, bold: () => union(stroke(c(12, 12, 4), 2), fill(H), fill(D(1.3))) }
  })(),
  "night-vision": {
    linear: { stroke: CORNERS + MOON }, bulk: { back: fill(c(12, 12, 6.5)), front: union(stroke(CORNERS), fill(scale(MOON, 0.95))) }, bold: () => union(stroke(CORNERS, 1.75), grow(MOON, 0.6)),
  },
  glare: { solid: c(9, 9, 3.25), out: ray(8, 5.9, 6.4, 9, 9), odot: c(15.75, 15.75, 1.1), body: c(19, 19, 2.1) },
  "out-of-focus": {
    linear: { stroke: CORNERS + c(10.25, 12, 3.5) + c(13.75, 12, 3.5) },
    bulk: { back: fill(c(9.9, 12, 4.25)), front: union(stroke(CORNERS), stroke(c(14.1, 12, 3.5))) },
    bold: () => union(stroke(CORNERS, 1.75), sub(fill(c(9.75, 12, 4.25)), fill(c(14.25, 12, 5.25))), fill(c(14.25, 12, 4))),
  },
  occluded: { body: c(9.25, 9.25, 6.5), over: { shape: rr(10.5, 10.5, 10.75, 10.75, 3), gap: 1.1 } },
  stream: { shift: [0, -0.75], out: "M2.75 7.5c2.3-2 4.6-2 6.9 0s4.6 2 6.9 0c1.5-1.3 3-1.75 4.7-1.4", back: "M2.75 12.75c2.3-2 4.6-2 6.9 0s4.6 2 6.9 0c1.5-1.3 3-1.75 4.7-1.4M2.75 18c2.3-2 4.6-2 6.9 0s4.6 2 6.9 0c1.5-1.3 3-1.75 4.7-1.4" },
  "frame-rate": {
    shift: [0, -1.25],
    linear: { stroke: FILM.front + FILM.holes + FILM.behind + FILM.speed },
    bulk: { back: union(stroke(FILM.behind, 1.75), stroke(FILM.speed)), front: sub(grow(FILM.front), stroke(FILM.holes)) },
    bold: () => union(sub(grow(FILM.front), stroke(FILM.holes)), stroke(FILM.behind + FILM.speed, 2)),
  },
  latency: { body: c(13.75, 13.5, 7.25), line: "M13.75 9.75v3.75l2.4 1.6", out: "M11.5 2.75H16M2.75 9.75h2.5M2.75 13.5h.75M2.75 17.25h2.5" },
}
export { ray, MOON }
