import { c, l, rr } from "./dsl.mjs"
import { cells } from "./detect.mjs"
export const cat = "privacy"
const HEAD = c(12, 12, 9.25), PL = rr(2.75, 6.25, 18.5, 11.5, 3.5)
const SHIELD = "M10.6 3.1L5.7 4.95a2.75 2.75 0 0 0-1.8 2.58v4.02c0 4.3 2.85 7.35 6.9 9.4a2.7 2.7 0 0 0 2.4 0c4.05-2.05 6.9-5.1 6.9-9.4V7.53a2.75 2.75 0 0 0-1.8-2.58L13.4 3.1a4 4 0 0 0-2.8 0z"
const SHOULDERS = "M4.25 19.4c0-2.7 3.2-4.4 7.75-4.4s7.75 1.7 7.75 4.4c0 1.05-.85 1.85-1.9 1.85H6.15a1.85 1.85 0 0 1-1.9-1.85z"
export default {
  "face-blur": { body: HEAD, dot: cells(6, 7, 3, 4), line: "M9.75 16.75h4.5" },
  "plate-blur": { body: PL, dot: cells(6, 9, 3, 4) },
  "privacy-mask": { body: SHOULDERS, solid: rr(5.75, 2.75, 12.5, 8.5, 2.75), solidCut: l(9, 8.6, 11.4, 5.4) + l(12.6, 8.6, 15, 5.4) },
  "privacy-shield": { body: SHIELD, lens: [[12, 11.75, 3]] },
}
export { SHIELD }
