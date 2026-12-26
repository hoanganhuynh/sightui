import { c, fill, grow, l, poly, rr, stroke, sub, union } from "./dsl.mjs"
export const cat = "events"
const BELL = "M6.25 9.25a5.75 5.75 0 0 1 11.5 0v2.6c0 .75.2 1.5.6 2.15l.85 1.4a1.6 1.6 0 0 1-1.35 2.4H6.15a1.6 1.6 0 0 1-1.35-2.4l.85-1.4c.4-.65.6-1.4.6-2.15z"
const CLAP = "M9.6 20.75c.65.35 1.5.5 2.4.5s1.75-.15 2.4-.5"
export const PLAYP = (x, y, k = 1) => poly([[x - 2.6 * k, y - 3.9 * k, 1.3 * k], [x + 4.4 * k, y, 1.3 * k], [x - 2.6 * k, y + 3.9 * k, 1.3 * k]])
export default {
  snapshot: { body: rr(3.75, 2.75, 16.5, 18.5, 3.75), line: "M7.25 13.25l2.6-3a1 1 0 0 1 1.5 0l1.5 1.75.9-.95a1 1 0 0 1 1.45 0l1.55 1.7M7.75 17.25h5", dot: c(14.75, 7.25, 1.15) },
  clip: { body: rr(6.25, 5.25, 11.5, 13.5, 2.5), dot: PLAYP(11.7, 12, 0.7), out: "M2.75 7.5v9M21.25 7.5v9" },
  live: { bw: 1.9, odot: c(12, 12, 2.25), out: "M8.1 15.9a5.5 5.5 0 0 1 0-7.8M15.9 8.1a5.5 5.5 0 0 1 0 7.8", back: "M5.1 18.9a9.75 9.75 0 0 1 0-13.8M18.9 5.1a9.75 9.75 0 0 1 0 13.8" },
  recording: { body: c(12, 12, 9.25), dot: c(12, 12, 4), bold: () => sub(grow(c(12, 12, 9.25)), stroke(c(12, 12, 5.25))), },
  playback: { out: "M5.4 6.4a8.75 8.75 0 1 1-2.1 7.3M3.9 3.25v3.6a.9.9 0 0 0 .9.9h3.6", odot: PLAYP(11.7, 12.5, 0.8), bulk: { back: fill(c(12, 12.4, 8.6)) , front: union(stroke("M5.4 6.4a8.75 8.75 0 1 1-2.1 7.3M3.9 3.25v3.6a.9.9 0 0 0 .9.9h3.6"), fill(PLAYP(11.7, 12.5, 0.85))) } },
  timeline: { body: rr(2.75, 7, 8, 4.75, 1.75) + rr(5.75, 15.25, 15.5, 4.75, 1.75), over: { line: "M14.5 5v16.25", dot: c(14.5, 4, 1.9), gap: 1 } },
  event: { body: BELL, out: CLAP, over: { dot: c(17.5, 6, 2.5), gap: 1 } },
  alert: { body: "M6.25 12.75a5.75 5.75 0 0 1 11.5 0v4.5H6.25z", solid: rr(3.75, 17.25, 16.5, 3.5, 1.5), out: "M12 2.75v1.5M4.2 5.7l1.1 1.1M19.8 5.7l-1.1 1.1", line: "M9.5 13a2.6 2.6 0 0 1 2.6-2.6", bulk: { front: union(grow(rr(3.75, 17.25, 16.5, 3.5, 1.5)), stroke("M12 2.75v1.5M4.2 5.7l1.1 1.1M19.8 5.7l-1.1 1.1M9.5 13a2.6 2.6 0 0 1 2.6-2.6")) } },
  "false-alarm": { body: BELL, out: CLAP, over: { line: "M15.75 3.75l4.5 4.5M20.25 3.75l-4.5 4.5", gap: 1.1 } },
  acknowledge: { body: BELL, out: CLAP, over: { line: "M14.75 6.1l1.9 1.9 3.9-4", gap: 1.1 } },
}
