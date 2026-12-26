import { c, corners, fill, rr, stroke, sub, union } from "./dsl.mjs"
export const CORNERS = corners()
export const PLATE = rr(6, 6, 12, 12, 3.5)
/** Viewfinder corners around one glyph. Bulk tints a plate behind it, bold cuts the glyph from that plate. */
export const frame = ({ line = "", dot = "", plate = PLATE, outline = "", w = 1.5, boldLine = line, boldDot = dot }) => ({
  linear: { stroke: CORNERS + outline + line, fill: dot },
  bulk: { back: fill(plate), front: union(stroke(CORNERS), line && stroke(line), dot && fill(dot)) },
  bold: () => union(stroke(CORNERS, 1.75), sub(fill(plate), union(boldLine && stroke(boldLine, w), boldDot && fill(boldDot)))),
})
export const dotAt = (x, y, r = 1) => c(x, y, r)
