import { c, fill, grow, l, poly, rr, stroke, sub, trim, union, zone } from "./dsl.mjs"
export const cat = "people"
const BUST = (x, y, k = 1) => c(x, y, 3.5 * k) + `M${x - 6.25 * k} ${y + 11 * k}c0-3 ${2.8 * k}-${4.75 * k} ${6.25 * k}-${4.75 * k}s${6.25 * k} ${1.75 * k} ${6.25 * k} ${4.75 * k}c0 ${k}-${0.8 * k} ${1.75 * k}-${1.75 * k} ${1.75 * k}h-${9 * k}c-${0.95 * k} 0-${1.75 * k}-${0.75 * k}-${1.75 * k}-${1.75 * k}z`
const SH = "M4.25 19.5c0-2.8 3.2-4.75 7.75-4.75s7.75 1.95 7.75 4.75c0 1-.8 1.75-1.8 1.75H6.05c-1 0-1.8-.75-1.8-1.75z"
/** Line figure: near limbs are full tone, far limbs and ground sit behind. */
const figure = (head, near, far, ground = "") => ({
  linear: { stroke: head + near + far + ground },
  bulk: { back: union(stroke(far, 2.25), ground && stroke(ground)), front: union(grow(head), stroke(near, 2.25)) },
  bold: () => union(grow(head), stroke(near + far, 2.75), ground && stroke(ground, 2)),
})
const FIRE = "M12.4 2.85c.7 3.9 6.85 5.7 6.85 11.25a7.25 7.25 0 0 1-14.5 0c0-2.55 1.25-4.45 2.9-5.85.35 1.4 1.05 2.2 2.1 2.45-.2-2.95.55-5.75 2.65-7.85z"
const HELM = "M7 8.5V8a5 5 0 0 1 10 0v.5z"
/** Lying figure under an arrow that shows the way down. */
const LYING = { head: c(4.95, 15.65, 2.2), body: "M9.4 17.4h5.6l2.75-3.4 3.4 3.4", ground: "M2.75 21.25h18.5", arc: "M15 3a10 10 0 0 0-9.75 7M3 7.75l2.2 2.5 2.7-2" }
/** Puffs that grow as they drift away from a stack. */
const PUFFS = [[8.6, 10.6, 1.9], [11.6, 8, 3], [16.6, 7.4, 4.65]]
const STACK = poly([[5.35, 15], [10.65, 15], [11.75, 21.25], [4.25, 21.25]], 0.9)
/** Outer outline of overlapping circles, as arcs that meet. */
const outlineOf = (circles) => circles.map((k, i) => trim(c(...k), zone(circles.filter((_, j) => j !== i).map((q) => ({ d: c(...q), pad: 0, solid: true }))), 0.2)).join("")
export default {
  person: { body: SH, solid: c(12, 7.25, 4.5) },
  worker: {
    linear: { stroke: HELM + "M5.5 8.5h13M8 8.5v.5a4 4 0 0 0 8 0v-.5" + "M4.25 19.75c0-2.6 3.2-4 7.75-4s7.75 1.4 7.75 4c0 .85-.65 1.5-1.5 1.5H5.75c-.85 0-1.5-.65-1.5-1.5z" },
    bulk: { back: union(fill("M7.25 10h9.5a4.75 4.75 0 0 1-9.5 0z"), grow("M4.25 19.75c0-2.6 3.2-4 7.75-4s7.75 1.4 7.75 4c0 .85-.65 1.5-1.5 1.5H5.75c-.85 0-1.5-.65-1.5-1.5z")), front: union(grow(HELM), stroke("M5.5 8.5h13")) },
    bold: () => union(grow(HELM), stroke("M5.5 8.5h13", 2), fill("M7.5 10.9h9a4.6 4.6 0 0 1-9 0z"), grow("M4.25 20c0-2 3.2-3.25 7.75-3.25s7.75 1.25 7.75 3.25c0 .7-.55 1.25-1.25 1.25h-13c-.7 0-1.25-.55-1.25-1.25z")),
  },
  helmet: { shift: [0, -0.9], body: "M4.25 15.5v-.75a7.75 7.75 0 0 1 15.5 0v.75z", solid: rr(2.75, 15.5, 18.5, 3.75, 1.875), line: "M9.5 12V8a1.5 1.5 0 0 1 1.5-1.5h2A1.5 1.5 0 0 1 14.5 8v4", bold: () => union(sub(grow("M4.25 15.5v-.75a7.75 7.75 0 0 1 15.5 0v.75z"), union(stroke("M9.5 12V8a1.5 1.5 0 0 1 1.5-1.5h2A1.5 1.5 0 0 1 14.5 8v4"), fill(rr(1, 13.4, 22, 8, 1)))), grow(rr(2.75, 15.5, 18.5, 3.75, 1.875))) },
  "safety-vest": {
    body: "M8.6 2.75H7.25a1.75 1.75 0 0 0-1.75 1.75v3c0 1-.15 1.6-.4 2.4-.25.75-.35 1.2-.35 2v6.6a2.75 2.75 0 0 0 2.75 2.75h9a2.75 2.75 0 0 0 2.75-2.75v-6.6c0-.8-.1-1.25-.35-2-.25-.8-.4-1.4-.4-2.4v-3a1.75 1.75 0 0 0-1.75-1.75H15.4L12 8.25z",
    line: "M12 8.25v13M4.75 13h14.5M4.75 17h14.5",
    bold: () => sub(grow("M8.6 2.75H7.25a1.75 1.75 0 0 0-1.75 1.75v3c0 1-.15 1.6-.4 2.4-.25.75-.35 1.2-.35 2v6.6a2.75 2.75 0 0 0 2.75 2.75h9a2.75 2.75 0 0 0 2.75-2.75v-6.6c0-.8-.1-1.25-.35-2-.25-.8-.4-1.4-.4-2.4v-3a1.75 1.75 0 0 0-1.75-1.75H15.4L12 8.25z"), stroke("M12 8v3.2M12 14.8v.6M3 13h18M3 17h18M12 19v4")),
  },
  pedestrian: figure(c(13.25, 4.25, 1.75), "M12.5 9l-1.1 5.1 3.1 2.4 1 4.5M12.5 9l2.3 2.7 2.7.75", "M12.5 9l-3.6 1.2-.9 3M11.4 14.1l-1.2 3.4-2.95 3.5"),
  fall: {
    linear: { stroke: LYING.head + LYING.body + LYING.ground + LYING.arc },
    bulk: { back: stroke(LYING.ground + LYING.arc), front: union(grow(LYING.head), stroke(LYING.body, 2.5)) },
    bold: () => union(grow(LYING.head), stroke(LYING.body, 3), stroke(LYING.ground + LYING.arc, 2)),
  },
  intruder: { shift: [1, 0], body: BUST(9, 7.25), out: "M18.75 4v5.25", odot: c(18.75, 12.6, 1.1) },
  fire: { body: FIRE, line: "", dot: "", linear: { stroke: FIRE + "M12.2 13.4c.3 1.25 2.3 1.9 2.3 3.75a2.5 2.5 0 0 1-5 0c0-1.75 1.6-2.35 2.7-3.75z" }, bulk: { front: fill("M12.3 12.2c.3 1.55 3 2.35 3 4.75a3.3 3.3 0 0 1-6.6 0c0-2.2 2.1-2.95 3.6-4.75z") }, bold: () => sub(grow(FIRE), fill("M12.3 12.9c.3 1.4 2.7 2.15 2.7 4.3a2.95 2.95 0 0 1-5.9 0c0-2 1.9-2.65 3.2-4.3z")) },
  smoke: {
    shift: [-0.75, 0],
    linear: { stroke: outlineOf(PUFFS) + STACK },
    bulk: { back: grow(PUFFS.map((p) => c(...p)).join("")), front: grow(STACK) },
    bold: () => union(grow(PUFFS.map((p) => c(...p)).join("")), grow(STACK)),
  },
}
