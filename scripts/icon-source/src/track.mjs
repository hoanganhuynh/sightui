import { c, fill, flipX, l, poly, rot, rr, stroke, sub, trim, union, zone } from "./dsl.mjs"
import { CORNERS } from "./frame.mjs"
export const cat = "tracking"
const BUST = (x, y, k = 1) => c(x, y, 3.5 * k) + `M${x - 6.25 * k} ${y + 11 * k}c0-3 ${2.8 * k}-${4.75 * k} ${6.25 * k}-${4.75 * k}s${6.25 * k} ${1.75 * k} ${6.25 * k} ${4.75 * k}c0 ${k}-${0.8 * k} ${1.75 * k}-${1.75 * k} ${1.75 * k}h-${9 * k}c-${0.95 * k} 0-${1.75 * k}-${0.75 * k}-${1.75 * k}-${1.75 * k}z`
const ZP = [[4.75, 6.25], [18.75, 4.75], [19.5, 17.25], [7.25, 19.25]]
const dots = (P, r) => P.map((p) => c(...p, r)).join("")
const PAWN = (x) => c(x, 6.5, 1.75) + `M${x - 2} 13a2 2 0 0 1 4 0v3.25a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1z`
const RULER = (d) => rot(d, -45)
const SQ = "M5 19.5h9.25a3.75 3.75 0 0 0 0-7.5h-4.5a3.75 3.75 0 0 1 0-7.5h5.5"
/** One tracked dot whose arrow crosses a dashed counting line. */
const COUNT_LINE = "M12 2.75v2M12 7.75v1M12 15.25v1M12 19.25v2"
const crossing = (turn = (d) => d) => ({
  linear: { stroke: COUNT_LINE + turn("M4.5 12h16.5M17 8l4 4-4 4"), fill: turn(c(4.6, 12, 1.85)) },
  bulk: { back: stroke(COUNT_LINE, 2.25), front: union(stroke(turn("M4.5 12h16.5M17 8l4 4-4 4"), 1.75), fill(turn(c(4.6, 12, 2.4)))) },
  bold: () => union(stroke(COUNT_LINE, 2.25), stroke(turn("M4.5 12h16M16.75 7.75L21 12l-4.25 4.25"), 2.5), fill(turn(c(4.75, 12, 2.75)))),
})
export default {
  zone: { body: poly(ZP, 0.5), over: { dot: dots(ZP, 2), gap: 1 }, linear: { stroke: trim(poly(ZP, 0.5), zone([{ d: dots(ZP, 2), pad: 0, solid: true }])) + dots(ZP, 2) }, bulk: { front: fill(dots(ZP, 2.4)) } },
  tripwire: {
    back: "M4.25 3.75v4M4.25 16.25v4M19.75 3.75v4M19.75 16.25v4", odot: c(4.25, 12, 2.1) + c(19.75, 12, 2.1), out: "M8.9 12h.9M12 12h0M14.2 12h.9",
    linear: { stroke: "M4.25 3.75v4M4.25 16.25v4M19.75 3.75v4M19.75 16.25v4M9 12h1.4M13.6 12H15", fill: c(4.25, 12, 1.9) + c(19.75, 12, 1.9) },
    bulk: { back: stroke("M4.25 3.75v16.5M19.75 3.75v16.5", 2), front: union(fill(c(4.25, 12, 2.5) + c(19.75, 12, 2.5)), stroke("M9 12h1.4M13.6 12H15")) },
    bold: () => union(stroke("M4.25 3.75v16.5M19.75 3.75v16.5M9.1 12h1.1M13.8 12h1.1", 2.25), fill(c(4.25, 12, 2.75) + c(19.75, 12, 2.75))),
  },
  "line-in": crossing(),
  "people-count": { body: BUST(9, 7.25), out: "M15.75 7.25h3.25M17.4 5.6v3.3M20.6 5.6l.9-.6v5" },
  crowd: {
    body: c(5.25, 8.5, 2.25) + c(18.75, 8.5, 2.25) + "M2.75 17.25c0-2 1-3.5 3.25-3.5h12c2.25 0 3.25 1.5 3.25 3.5 0 .8-.6 1.25-1.25 1.25H4c-.65 0-1.25-.45-1.25-1.25z",
    over: { shape: c(12, 7, 3.25) + "M6.25 18.25c0-2.9 2.5-4.5 5.75-4.5s5.75 1.6 5.75 4.5c0 .9-.7 1.5-1.5 1.5h-8.5c-.8 0-1.5-.6-1.5-1.5z", gap: 0.9 },
    linear: { stroke: c(12, 7.75, 3.25) + "M6 19.25c0-3 2.6-4.75 6-4.75s6 1.75 6 4.75M5.9 11.2a2.6 2.6 0 1 1 .2-4.9M2.75 17.25c0-1.65.65-2.8 1.9-3.35M18.1 11.2a2.6 2.6 0 1 0-.2-4.9M21.25 17.25c0-1.65-.65-2.8-1.9-3.35" },
  },
  queue: { shift: [0, -0.75], body: PAWN(12) + PAWN(19.25), solid: PAWN(4.75), out: "M2.75 20.75h18.5" },
  "dwell-time": {
    linear: { stroke: CORNERS + c(12, 12, 5.25) + "M12 9.4V12l1.75 1.25" },
    bulk: { back: fill(c(12, 12, 6)), front: stroke(CORNERS + "M12 9v3l2 1.4") },
    bold: () => union(stroke(CORNERS, 1.75), sub(fill(c(12, 12, 6)), stroke("M12 9v3l2 1.4"))),
  },
  "heat-map": {
    body: "M10.2 3c3.4-.8 5.4 1.2 7.4 2.9 2.2 1.9 3.9 4 3.6 7.1-.4 4-3.5 5.2-6.3 6.9-2.9 1.75-6.2 1.6-8.7-.6-2.4-2-3.7-4.7-3.4-7.8C3.2 7.2 6.4 3.9 10.2 3z",
    line: "M11.3 7.6c1.9-.5 3.1.6 4.2 1.7 1.15 1.1 1.9 2.2 1.6 3.9-.35 2-2 2.7-3.5 3.4-1.7.8-3.4.6-4.7-.7-1.2-1.2-1.8-2.6-1.6-4.2.25-2.1 1.9-3.6 4-4.1z", dot: c(12.1, 12.2, 1.5),
    bulk: { front: fill("M11.2 6.9c2.2-.6 3.6.7 4.85 1.85 1.3 1.25 2.15 2.55 1.8 4.5-.4 2.3-2.3 3.1-4 3.9-1.95.9-3.9.7-5.4-.8-1.4-1.4-2.1-3-1.85-4.85.3-2.4 2.2-4 4.6-4.6z") },
  },
  trail: {
    out: SQ, odot: c(4.75, 19.5, 2), over: { shape: c(18.25, 4.75, 2.5), gap: 0.01 },
    linear: { stroke: SQ + c(18, 4.5, 2.25), fill: c(4.75, 19.5, 1.9) },
    bulk: { back: stroke(SQ, 2), front: union(fill(c(4.75, 19.5, 2.5)), sub(fill(c(18.25, 4.75, 3)), fill(c(18.25, 4.75, 1)))) },
    bold: () => union(stroke(SQ, 2.25), fill(c(4.75, 19.5, 2.5)), fill(c(18.25, 4.75, 3))),
  },
  "same-track": {
    body: rr(2.75, 12.75, 8.5, 8.5, 2.75), solid: rr(12.75, 2.75, 8.5, 8.5, 2.75), dot: c(7, 17, 1.4), solidDot: c(17, 7, 1.4),
    out: "M5.25 9.25V8.5a3.25 3.25 0 0 1 3.25-3.25h.75M18.75 14.75v.75a3.25 3.25 0 0 1-3.25 3.25h-.75",
  },
  measure: { body: RULER(rr(1.75, 7.75, 20.5, 8.5, 2.25)), line: RULER("M5.75 7.75v3M9.9 7.75v4.25M14.1 7.75v3M18.25 7.75v4.25") },
  angle: {
    linear: { stroke: "M14.25 3.75L4.4 18.4a1 1 0 0 0 .83 1.55H20.5M10 10.6a9.75 9.75 0 0 1 5.35 9.1" },
    bulk: { back: fill("M9.9 10.2a10.3 10.3 0 0 1 6.05 10.1H5.2a1.1 1.1 0 0 1-.9-1.7z"), front: stroke("M14.25 3.75L4.4 18.4a1 1 0 0 0 .83 1.55H20.5") },
    bold: () => union(stroke("M14.25 3.75L4.4 18.4a1 1 0 0 0 .83 1.55H20.5M10 10.6a9.75 9.75 0 0 1 5.35 9.1", 2.1)),
  },
  calibrate: {
    linear: { stroke: CORNERS + rr(7.25, 7.25, 9.5, 9.5, 2.25) + "M12 7.25v9.5M7.25 12h9.5" },
    bulk: { back: fill(rr(6, 6, 12, 12, 2.75)), front: union(stroke(CORNERS), fill("M8.75 6H12v6H6V8.75A2.75 2.75 0 0 1 8.75 6zM12 12h6v3.25A2.75 2.75 0 0 1 15.25 18H12z")) },
    bold: () => union(stroke(CORNERS, 1.75), sub(fill(rr(6, 6, 12, 12, 3)), fill(rr(12, 7.5, 4.5, 4.5, 1) + rr(7.5, 12, 4.5, 4.5, 1)))),
  },
  "line-out": crossing(flipX),
}
