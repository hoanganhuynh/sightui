import { c, corners, el, fill, grow, l, poly, rr, stroke, sub, trim, union, zone } from "./dsl.mjs"
import { CORNERS, frame, PLATE } from "./frame.mjs"
const EYE = "M2.95 13.1a2 2 0 0 1 0-2.2C4.95 7.7 8.2 5.25 12 5.25s7.05 2.45 9.05 5.65a2 2 0 0 1 0 2.2c-2 3.2-5.25 5.65-9.05 5.65S4.95 16.3 2.95 13.1z"
export const star = (x, y, R) => { const a = R * 0.13, b = R * 0.87; return `M${x} ${y - R}c${a} ${b - a * 0.6} ${a * 1.6} ${b} ${R} ${R}-${b - a * 0.6} ${a}-${b} ${a * 1.6}-${R} ${R}-${a}-${b - a * 0.6}-${a * 1.6}-${b}-${R}-${R} ${b - a * 0.6}-${a} ${b}-${a * 1.6} ${R}-${R}z` }
const BLOB = "M8.9 3.7c3.2-1.6 6.9-.8 8.5 1.9.95 1.6.75 2.95 1.85 4.5 1.65 2.3 2.75 4.7 1.05 7.55-1.75 2.95-5.6 3.95-9.6 3.4-4.6-.65-7.75-3.35-7.95-7.7C2.55 9.1 5.2 5.55 8.9 3.7z"
const HATCH = [l(2, 13, 13, 2), l(2, 19.4, 20, 1.4), l(6, 21.8, 22, 5.8)]
const inBlob = zone([{ d: BLOB, pad: 0, solid: true }]), nearEdge = zone([{ d: BLOB, pad: 3 }])
const HATCHED = HATCH.map((d) => trim(d, (x, y) => !inBlob(x, y) || nearEdge(x, y))).join("")
const CUBE = poly([[2.75, 8.1, 2], [8.1, 2.75, 2], [21.25, 2.75, 3], [21.25, 15.9, 2], [15.9, 21.25, 2], [2.75, 21.25, 3]])
const HAND = poly([[11.75, 20.25, 2], [7.4, 16.4, 1], [8.9, 11.75, 1], [12, 11, 1], [14.75, 11.75, 1], [16.9, 14, 1]], 1)
const PAGE = rr(4.75, 2.75, 14.5, 18.5, 3.5)
const TIPS = [[3.9, 12.1], [7.6, 5], [12, 3.75], [16.1, 5], [20, 9.25]]
const KN = [[7.4, 16], [9, 11.8], [12, 11], [14.75, 11.8], [16.8, 13.9]]
const cells = (x, y, s, n) => Array.from({ length: n * 2 }, (_, i) => [i % n, Math.floor(i / n)]).filter(([a, b]) => (a + b) % 2 === 0).map(([a, b]) => rr(x + a * s, y + b * s, s, s, 0.6)).join("")
export const cat = "detection"
/** Three upright slices that shrink toward one vanishing point. */
const NEAR = poly([[2.75, 3.5], [8.25, 5.6], [8.25, 18.4], [2.75, 20.5]], 1.5)
const FAR = poly([[11.25, 6.4], [15.25, 7.7], [15.25, 16.3], [11.25, 17.6]], 1.2) + poly([[18.25, 8.7], [21.25, 9.6], [21.25, 14.4], [18.25, 15.3]], 0.9)
export default {
  "detection-frame": frame({ dot: c(12, 12, 2.25) }),
  "tracking-frame": {
    linear: { stroke: corners(8.25, 4.75, 13, 14.5, 3.5, 0.75) + "M2.75 8h2M2.75 12h3.5M2.75 16h2", fill: c(14.75, 12, 2) },
    bulk: { back: union(fill(rr(11, 7.5, 7.5, 9, 2.5)), stroke("M2.75 8h2M2.75 12h3.5M2.75 16h2")), front: union(stroke(corners(8.25, 4.75, 13, 14.5, 3.5, 0.75)), fill(c(14.75, 12, 2))) },
    bold: () => union(stroke("M2.75 8h2M2.75 12h3.25M2.75 16h2" + corners(8.25, 4.75, 13, 14.5, 3.5, 0.75), 1.75), fill(rr(11.75, 8.5, 6, 7, 2.25))),
  },
  scan: {
    linear: { stroke: CORNERS + "M2.75 12h18.5" },
    bulk: { back: fill(PLATE), front: stroke(CORNERS + "M2.75 12h18.5") },
    bold: () => union(stroke(CORNERS + "M2.75 12h18.5", 2), sub(fill(PLATE), stroke("M2 12h20", 5, "butt"))),
  },
  focus: {
    linear: { stroke: "M7.75 3.75h-1a4 4 0 0 0-4 4v8.5a4 4 0 0 0 4 4h1M16.25 3.75h1a4 4 0 0 1 4 4v8.5a4 4 0 0 1-4 4h-1" + c(12, 12, 3.5), fill: c(12, 12, 1) },
    bulk: { back: fill(c(12, 12, 6)), front: union(stroke("M7.75 3.75h-1a4 4 0 0 0-4 4v8.5a4 4 0 0 0 4 4h1M16.25 3.75h1a4 4 0 0 1 4 4v8.5a4 4 0 0 1-4 4h-1"), fill(c(12, 12, 2.25))) },
    bold: () => union(stroke("M7.75 3.75h-1a4 4 0 0 0-4 4v8.5a4 4 0 0 0 4 4h1M16.25 3.75h1a4 4 0 0 1 4 4v8.5a4 4 0 0 1-4 4h-1", 2), sub(fill(c(12, 12, 5.5)), stroke(c(12, 12, 2.75)))),
  },
  reticle: {
    linear: { stroke: c(12, 12, 7) + "M12 2.75v4.5M12 16.75v4.5M2.75 12h4.5M16.75 12h4.5", fill: c(12, 12, 1.25) },
    bulk: { back: grow(c(12, 12, 7)), front: union(stroke("M12 2.75v4.5M12 16.75v4.5M2.75 12h4.5M16.75 12h4.5"), fill(c(12, 12, 1.75))) },
    bold: () => union(stroke("M12 2.75v3M12 18.25v3M2.75 12h3M18.25 12h3", 1.75), sub(fill(c(12, 12, 7.5)), union(stroke(c(12, 12, 3.5))))),
  },
  "face-frame": frame({ dot: c(9.6, 10.4, 1.05) + c(14.4, 10.4, 1.05), line: "M9.4 14.1c.65.8 1.55 1.25 2.6 1.25s1.95-.45 2.6-1.25", plate: c(12, 12, 6.5) }),
  "pose-skeleton": {
    linear: { stroke: c(12, 4.75, 2) + "M5 13.25l3.1-3.4a2 2 0 0 1 1.5-.6h4.8a2 2 0 0 1 1.5.6l3.1 3.4M12 9.25v5.5M8 20l4-5.25L16 20", fill: c(4.75, 13.5, 1.5) + c(19.25, 13.5, 1.5) + c(12, 14.75, 1.5) + c(7.75, 20.25, 1.5) + c(16.25, 20.25, 1.5) },
    bulk: { back: stroke("M5 13.25l3.1-3.4a2 2 0 0 1 1.5-.6h4.8a2 2 0 0 1 1.5.6l3.1 3.4M12 9.25v5.5M8 20l4-5.25L16 20", 2), front: union(grow(c(12, 4.75, 2)), fill(c(4.75, 13.5, 1.75) + c(19.25, 13.5, 1.75) + c(12, 14.75, 1.75) + c(7.75, 20.25, 1.75) + c(16.25, 20.25, 1.75) + c(12, 9.25, 1.5))) },
    bold: () => union(stroke("M5 13.25l3.1-3.4a2 2 0 0 1 1.5-.6h4.8a2 2 0 0 1 1.5.6l3.1 3.4M12 9.25v5.5M8 20l4-5.25L16 20", 2), grow(c(12, 4.75, 2)), fill(c(4.75, 13.5, 2) + c(19.25, 13.5, 2) + c(12, 14.75, 2) + c(7.75, 20, 2) + c(16.25, 20, 2))),
  },
  "hand-pose": { shift: [0, 0.75],
    body: HAND, out: KN.map((k, i) => l(...k, ...TIPS[i])).join(""), odot: TIPS.map((t) => c(...t, 1.5)).join(""), dot: c(12.1, 15.4, 1.1),
    linear: { stroke: HAND + KN.map((k, i) => l(...k, ...TIPS[i])).join(""), fill: TIPS.map((t) => c(...t, 1.4)).join("") },
  },
  "segmentation-mask": (() => {
    const B = "M9 6.7c2-.85 3.75.1 4.35 1.6.45 1.1 1.15 1.35 2.1 1.95 1.8 1.1 2.65 3.15 1.55 5-1.2 2.05-3.95 2.6-6.5 2-2.75-.65-4.55-2.5-4.6-5.05-.05-2.4.95-4.6 3.1-5.5z"
    return {
      linear: { stroke: CORNERS + B, fill: "" },
      bulk: { back: grow(B), front: union(stroke(CORNERS), stroke("M8.6 11.6l1.9-1.9M10 14.7l3.2-3.2")) },
      bold: () => union(stroke(CORNERS, 1.75), sub(grow(B, 0.5), stroke("M8.6 11.6l1.9-1.9M10 14.7l3.2-3.2", 1.35))),
    }
  })(),
  "bounding-cuboid": { body: poly([[2.75, 9.6, 1.6], [9.1, 3.75, 1.6], [21.25, 3.75, 2.6], [21.25, 14.4, 1.8], [14.9, 20.25, 1.6], [2.75, 20.25, 2.6]]), line: "M3.4 9.6h9.1a2.25 2.25 0 0 1 2.25 2.25v7.9M14.1 10.2l6.1-5.6" },
  "point-cloud": (() => {
    const P = [[12, 12, 1.9], [7.25, 12, 1.5], [16.75, 12, 1.5], [9.6, 7.9, 1.5], [14.4, 7.9, 1.5], [9.6, 16.1, 1.5], [14.4, 16.1, 1.5]]
    const O = [[3.4, 12, 0.9], [20.6, 12, 0.9], [5.5, 6.6, 0.95], [18.5, 6.6, 0.95], [5.5, 17.4, 0.95], [18.5, 17.4, 0.95], [12, 3.7, 0.95], [12, 20.3, 0.95]]
    const j = (a, k = 0) => a.map(([x, y, r]) => c(x, y, r + k)).join("")
    return { linear: { stroke: "", fill: j(P, -0.25) + j(O, -0.05) }, bulk: { back: fill(j(O, 0.3)), front: fill(j(P)) }, bold: () => fill(j(P, 0.35) + j(O, 0.3)) }
  })(),
  lidar: {
    body: "M6.75 8.5c0-1.8 2.35-3 5.25-3s5.25 1.2 5.25 3v7.75c0 1.8-2.35 3-5.25 3s-5.25-1.2-5.25-3z",
    line: "M6.75 8.5c0 1.8 2.35 3 5.25 3s5.25-1.2 5.25-3", dot: c(12, 15.25, 1.15),
    out: "M3.9 9l-1.15-.5M3.5 12.75H2.4M3.9 16.5l-1.15.5M20.1 9l1.15-.5M20.5 12.75h1.1M20.1 16.5l1.15.5",
  },
  "depth-map": { linear: { stroke: NEAR + FAR }, bulk: { back: grow(FAR), front: grow(NEAR) }, bold: () => grow(NEAR + FAR) },
  confidence: { body: c(12, 12, 9.25), line: "M6.9 13.3a5.2 5.2 0 0 1 7.6-5.9M12 13.6l3.9-3.9", dot: c(12, 13.6, 1.5) },
  "class-label": {
    body: rr(3.25, 2.75, 17.5, 15.5, 4.5), over: { shape: rr(4.75, 13.75, 14.5, 7.5, 3.25), cut: "M11.25 17.5h4", cutDot: c(8.1, 17.5, 1.1), gap: 1.1 },
  },
  "vision-ai": { body: EYE, dot: star(12, 12, 4.4) },
  "visual-question": frame({ line: "M10.15 10.1a1.95 1.95 0 1 1 2.9 1.7c-.65.38-1.05.8-1.05 1.5", dot: c(12, 15.6, 0.95) }),
  "ocr-text": frame({ line: "M8.75 9.9V8.75h6.5V9.9M12 8.75v6.5M10.75 15.25h2.5" }),
  barcode: {
    linear: { stroke: CORNERS, fill: rr(6.5, 7.5, 1.5, 9, 0.75) + rr(9.5, 7.5, 2.5, 9, 0.75) + rr(13.5, 7.5, 1.5, 9, 0.75) + rr(16.25, 7.5, 1.25, 9, 0.6) },
    bulk: { back: fill(rr(9.25, 7, 2.75, 10, 1) + rr(16, 7, 1.75, 10, 0.85)), front: union(stroke(CORNERS), fill(rr(6.25, 7, 1.75, 10, 0.85) + rr(13.25, 7, 1.5, 10, 0.75))) },
    bold: () => union(stroke(CORNERS, 2), fill(rr(6, 7, 2, 10, 1) + rr(9.25, 7, 3, 10, 1) + rr(13.5, 7, 1.5, 10, 0.75) + rr(16, 7, 2, 10, 1))),
  },
  "qr-code": {
    body: rr(3.25, 3.25, 7, 7, 2.25) + rr(13.75, 3.25, 7, 7, 2.25) + rr(3.25, 13.75, 7, 7, 2.25), dot: c(6.75, 6.75, 1) + c(17.25, 6.75, 1) + c(6.75, 17.25, 1),
    odot: rr(13, 13, 3, 3, 1) + rr(18.5, 13, 3, 3, 1) + rr(15.75, 15.75, 3, 3, 1) + rr(13, 18.5, 3, 3, 1) + rr(18.5, 18.5, 3, 3, 1),
  },
  "document-scan": { body: PAGE, line: "M8.75 7.5h3.5M8.75 17.25h6.5", over: { line: "M2.75 12.5h18.5" } },
  "license-plate": { body: rr(2.75, 6.25, 18.5, 11.5, 3.5), line: "M6.5 14.5l1.7-5h.1l1.7 5M7.1 13h2.3M12.4 10.4l1.35-.9v5" + rr(16, 9.5, 2, 5, 1) },
}
export { cells, EYE }
