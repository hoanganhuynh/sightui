import { c, el, fill, grow, isect, l, poly, rot, rr, scale, stroke, sub, union } from "./dsl.mjs"
export const cat = "places"
const PILL = rot(rr(2.2, 7.6, 19.6, 8.8, 4.4), -45)
const CART = "M6 7h13.2a1.9 1.9 0 0 1 1.85 2.35l-1.05 4.35a2.75 2.75 0 0 1-2.67 2.1H9.75a2.75 2.75 0 0 1-2.7-2.22z"
const LEAF1 = "M12 12.25c-4 .3-6.65-1.9-6.75-6 4.05-.2 6.55 1.95 6.75 6z", LEAF2 = "M12 9.25c.05-4 2.35-6.35 6.75-6.5.05 4.15-2.4 6.4-6.75 6.5z", POT = "M6.5 15.75h11l-.95 3.75a2.35 2.35 0 0 1-2.3 1.75h-4.5a2.35 2.35 0 0 1-2.3-1.75z"
const HOUSE = "M3.75 11.1a3.25 3.25 0 0 1 1.2-2.5l4.95-4.05a3.3 3.3 0 0 1 4.2 0L19.05 8.6a3.25 3.25 0 0 1 1.2 2.5v6.15a3.5 3.5 0 0 1-3.5 3.5h-9.5a3.5 3.5 0 0 1-3.5-3.5z"
const FACT = "M2.75 18.25V10a1.1 1.1 0 0 1 1.7-.9l4.3 2.9v-2a1.1 1.1 0 0 1 1.7-.9l4.3 2.9V5.25a2 2 0 0 1 2-2h2.5a2 2 0 0 1 2 2v13a2.5 2.5 0 0 1-2.5 2.5H5.25a2.5 2.5 0 0 1-2.5-2.5z"
const ARM = "M7 2.75h2.6a1.75 1.75 0 0 1 1.7 2.15l-.35 1.5a1.75 1.75 0 0 1-1.7 1.35H8.6l-.35 4.9c1.3-1.8 3.2-2.9 5.4-2.9 2.6 0 4.2 1.35 5.35 3.1 1.35.3 2.25 1 2.25 2.4v2.5a3 3 0 0 1-3 3H6.4a3.65 3.65 0 0 1-3.6-4.2L4.4 5a2.65 2.65 0 0 1 2.6-2.25z"
const TORSO = "M9.75 8.25h4.5A2.75 2.75 0 0 1 17 11v3.4a1.35 1.35 0 0 1-1.6 1.3v4.2a1.35 1.35 0 0 1-1.35 1.35h-4.1A1.35 1.35 0 0 1 8.6 19.9v-4.2A1.35 1.35 0 0 1 7 14.4V11a2.75 2.75 0 0 1 2.75-2.75z"
const PENT = poly(Array.from({ length: 5 }, (_, i) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5; return [12 + 3.4 * Math.cos(a), 12 + 3.4 * Math.sin(a)] }), 0.6)
const SPOKES = (a, b) => Array.from({ length: 5 }, (_, i) => { const t = -Math.PI / 2 + (i * 2 * Math.PI) / 5; return l(12 + a * Math.cos(t), 12 + a * Math.sin(t), 12 + b * Math.cos(t), 12 + b * Math.sin(t)) }).join("")
const BALL = rot("M12 2.75v18.5M2.75 12h18.5M5.3 5.6c2.2 1.6 3.45 3.9 3.45 6.4s-1.25 4.8-3.45 6.4M18.7 5.6c-2.2 1.6-3.45 3.9-3.45 6.4s1.25 4.8 3.45 6.4", 24)
const PAD = "M12 12.25c2.65 0 5.75 3.1 5.75 5.65 0 1.85-1.35 3.1-3.1 3.1-1.05 0-1.65-.45-2.65-.45S10.4 21 9.35 21c-1.75 0-3.1-1.25-3.1-3.1 0-2.55 3.1-5.65 5.75-5.65z"
const TOES = rot(el(4.6, 10.9, 1.5, 2), -18, 4.6, 10.9) + rot(el(9.1, 5.9, 1.6, 2.2), -6, 9.1, 5.9) + rot(el(14.9, 5.9, 1.6, 2.2), 6, 14.9, 5.9) + rot(el(19.4, 10.9, 1.5, 2), 18, 19.4, 10.9)
/** Till: customer screen, sloped keys, cash drawer. */
const TILL = { keys: poly([[6, 9.75], [18, 9.75], [19.75, 16], [4.25, 16]], 1.6), drawer: rr(2.75, 16, 18.5, 5.25, 2), screen: rr(12.25, 2.75, 7, 4, 1.4), dots: c(8.6, 12.9, 0.95) + c(12, 12.9, 0.95) + c(15.4, 12.9, 0.95) }
export default {
  "retail-shelf": { body: rr(2.75, 2.75, 18.5, 18.5, 4.5), line: "M2.75 12h18.5", dot: rr(6, 5.75, 2.75, 4.25, 1) + rr(10.6, 7, 2.75, 3, 1) + rr(15.25, 5.75, 2.75, 4.25, 1) + rr(6, 15, 2.75, 3.25, 1) + rr(10.6, 14.25, 2.75, 4, 1) },
  cart: { body: CART, out: "M2.75 3.75h1a1.75 1.75 0 0 1 1.72 1.42L7.05 13.58", odot: c(10, 19.75, 1.5) + c(17.25, 19.75, 1.5), linear: { stroke: "M2.75 3.75h1a1.75 1.75 0 0 1 1.72 1.42L7.05 13.58a2.75 2.75 0 0 0 2.7 2.22h7.58a2.75 2.75 0 0 0 2.67-2.1l1.05-4.35A1.9 1.9 0 0 0 19.2 7H5.85", fill: c(10, 19.75, 1.4) + c(17.25, 19.75, 1.4) } },
  checkout: {
    linear: { stroke: TILL.keys + TILL.drawer + TILL.screen + "M15.75 6.75v3M10.25 18.6h3.5", fill: TILL.dots },
    bulk: { back: union(grow(TILL.keys), stroke("M15.75 6.75v3", 2)), front: union(sub(grow(TILL.drawer), stroke("M10.25 18.6h3.5")), grow(TILL.screen), fill(TILL.dots)) },
    bold: () => union(sub(union(grow(TILL.keys), grow(TILL.screen), stroke("M15.75 6.75v3", 2.5)), union(fill(TILL.dots), fill(rr(0, 14.5, 24, 9, 1)))), sub(grow(rr(2.75, 16.75, 18.5, 4.5, 2)), stroke("M10.25 19h3.5"))),
  },
  plant: { body: LEAF1 + LEAF2, solid: POT, out: "M12 9.25v6.5" , bold: () => union(grow(LEAF1 + LEAF2), stroke("M12 9.25v4", 1.75), sub(grow(POT), fill("M4 13h16v2H4z"))) },
  animal: { body: TOES, solid: PAD },
  pill: { body: PILL, line: l(8.9, 8.9, 15.1, 15.1), bulk: { front: isect(grow(PILL), fill("M-4-4L28 28H-4z")) }, bold: () => sub(grow(PILL), stroke(l(4, 4, 20, 20))) },
  bed: { out: "M2.75 5.25v14.5M2.75 16.25h18.5M21.25 19.75V13.5a3.25 3.25 0 0 0-3.25-3.25h-6a1.25 1.25 0 0 0-1.25 1.25v4.75", odot: "", linear: { stroke: "M2.75 5.25v14.5M2.75 16.25h18.5M21.25 19.75V13.5a3.25 3.25 0 0 0-3.25-3.25h-6a1.25 1.25 0 0 0-1.25 1.25v4.75" + c(6.75, 11.75, 1.75) }, bulk: { back: fill("M10 11.5a2 2 0 0 1 2-2h6a4 4 0 0 1 4 4v2.75H10z"), front: union(stroke("M2.75 5.25v14.5M2.75 16.25h18.5v3.5"), grow(c(6.6, 11.75, 1.75))) }, bold: () => union(stroke("M2.75 5.25v14.5M2.75 16.5h18.5v3.25", 2), fill("M10.25 11.5a2 2 0 0 1 2-2H18a4.25 4.25 0 0 1 4.25 4.25v2.75h-12z"), grow(c(6.75, 11.5, 1.75))) },
  body: { body: TORSO, solid: c(12, 4.4, 1.9), line: "M12 16.25v5", bold: () => union(sub(grow(TORSO), stroke("M12 16.5v7", 1.35)), grow(c(12, 4.4, 1.75))) },
  muscle: { body: ARM, line: "M8.25 12.65c.15 1.75 1.05 2.95 2.6 3.45" },
  ball: { body: c(12, 12, 9.25), line: BALL, bold: () => sub(grow(c(12, 12, 9.25)), stroke(scale(BALL, 1.15))) },
  pitch: { body: rr(2.75, 4.75, 18.5, 14.5, 3.5), line: "M12 4.75v4.75M12 14.5v4.75" + c(12, 12, 2.5) + "M2.75 9.5h1.5a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-1.5M21.25 9.5h-1.5a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h1.5", bold: () => sub(grow(rr(2.75, 4.75, 18.5, 14.5, 3.5)), stroke("M12 3v6.5M12 14.5V21" + c(12, 12, 2.5) + "M0 9.5h4.5a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1H0M24 9.5h-4.5a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1H24", 1.4)) },
  home: { body: HOUSE, line: "M9.25 20.75v-4a2.75 2.75 0 0 1 5.5 0v4", bulk: { front: fill("M8.75 21.5v-4.75a3.25 3.25 0 0 1 6.5 0v4.75z") }, bold: () => sub(grow(HOUSE), fill("M9.25 23v-6a2.75 2.75 0 0 1 5.5 0v6z")) },
  factory: { body: FACT, line: "M7 16.5h1.25M11.4 16.5h1.25M15.75 16.5H17" },
  building: { body: rr(5.25, 2.75, 13.5, 18.5, 3.5), line: "M9 7h.75M14.25 7H15M9 11h.75M14.25 11H15M10 21.25v-3.5a2 2 0 0 1 4 0v3.5", bulk: { front: union(stroke("M9 7h.75M14.25 7H15M9 11h.75M14.25 11H15"), fill("M9.5 22v-4.25a2.5 2.5 0 0 1 5 0V22z")) }, bold: () => sub(grow(rr(5.25, 2.75, 13.5, 18.5, 3.5)), union(stroke("M9 7h.75M14.25 7H15M9 11h.75M14.25 11H15"), fill("M10 24v-6.25a2 2 0 0 1 4 0V24z"))) },
  crane: { linear: { stroke: "M8.25 21.25V2.75L2.75 7.25h18.5L8.25 2.75M5.25 21.25h6M17.5 7.25v4.25" + rr(14.75, 11.5, 5.5, 4.5, 1.5) }, bulk: { back: stroke("M8.25 2.75L2.75 7.25h18.5zM17.5 7.25v4.25"), front: union(stroke("M8.25 21.25V7.25M5.25 21.25h6"), grow(rr(14.75, 11.75, 5.5, 4.5, 1.5))) }, bold: () => union(stroke("M8.25 21.25V2.75L2.75 7.25h18.5L8.25 2.75M5.25 21.25h6M17.5 7.25v4.25", 2), grow(rr(14.75, 11.75, 5.5, 4.5, 1.5))) },
}
