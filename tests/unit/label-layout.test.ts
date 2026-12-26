import { describe, expect, it } from "vitest"
import { layoutLabels, type LabelBox, type LabelSpot } from "@/registry/sightui/lib/label-layout"

const VIEW = { width: 400, height: 240 }
const box = (x: number, y: number, priority = 0, width = 100, height = 22) => ({ x, y, width, height, priority })
const at = (label: LabelBox, spot: LabelSpot): LabelBox => ({ ...label, x: label.x + spot.dx, y: label.y + spot.dy })
const overlap = (a: LabelBox, b: LabelBox) =>
  a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height

describe("layoutLabels", () => {
  it("leaves labels alone when nothing is in the way", () => {
    expect(layoutLabels([box(20, 20), box(200, 100)], VIEW)).toEqual([
      { dx: 0, dy: 0, isHidden: false },
      { dx: 0, dy: 0, isHidden: false },
    ])
  })

  it("moves the less important of two labels that collide", () => {
    const labels = [box(100, 100), box(110, 108, 2)]
    const [low, high] = layoutLabels(labels, VIEW)
    expect(high).toEqual({ dx: 0, dy: 0, isHidden: false })
    expect(low.isHidden).toBe(false)
    expect(overlap(at(labels[0], low), at(labels[1], high))).toBe(false)
  })

  it("steps around fixed controls", () => {
    const button = { x: 280, y: 190, width: 110, height: 40 }
    const label = box(270, 200)
    const [spot] = layoutLabels([label], VIEW, { keepOut: [button] })
    expect(spot.isHidden).toBe(false)
    expect(overlap(at(label, spot), button)).toBe(false)
  })

  it("hides a label that would have to move too far", () => {
    const wall = { x: 0, y: 0, width: 400, height: 240 }
    expect(layoutLabels([box(100, 100)], VIEW, { keepOut: [wall] })[0].isHidden).toBe(true)
  })

  it("keeps only the most important labels on a small picture", () => {
    const labels = [box(10, 10), box(150, 10, 3), box(10, 100, 1), box(150, 100, 2)]
    expect(layoutLabels(labels, VIEW, { maxVisible: 2 }).map((s) => s.isHidden)).toEqual([true, false, true, false])
  })
})
