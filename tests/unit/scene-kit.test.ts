import { describe, expect, test } from "vitest"
import { spreadLabels, type LabelBox } from "@/registry/sightui/lib/scene-kit"

const STAGE = 400
const label = (left: number, top: number, width = 120, height = 40): LabelBox => ({ left, top, width, height })
const isApart = (aTop: number, a: LabelBox, bTop: number, b: LabelBox) => aTop + a.height <= bTop || bTop + b.height <= aTop

describe("spreadLabels", () => {
  test("leaves labels alone when none of them meet", () => {
    expect(spreadLabels([label(10, 50), label(200, 50), label(10, 200)], STAGE)).toEqual([50, 50, 200])
  })

  test("moves two crossing labels apart and keeps the higher one on top", () => {
    const boxes = [label(10, 110), label(40, 90)]
    const tops = spreadLabels(boxes, STAGE)
    expect(isApart(tops[0], boxes[0], tops[1], boxes[1])).toBe(true)
    expect(tops[1]).toBeLessThan(tops[0])
  })

  test("sorts out a pile of three", () => {
    const boxes = [label(10, 100), label(20, 105), label(30, 110)]
    const tops = spreadLabels(boxes, STAGE)
    expect(isApart(tops[0], boxes[0], tops[1], boxes[1])).toBe(true)
    expect(isApart(tops[1], boxes[1], tops[2], boxes[2])).toBe(true)
  })

  test("never pushes a label off the stage", () => {
    const tops = spreadLabels([label(10, 10), label(10, 14), label(10, 355), label(10, 358)], STAGE)
    tops.forEach((top) => {
      expect(top).toBeGreaterThanOrEqual(10)
      expect(top + 40).toBeLessThanOrEqual(STAGE - 10)
    })
  })

  test("goes below a legend that has no room above it", () => {
    const legend = label(200, 14, 160, 26)
    const [top] = spreadLabels([label(210, 20)], STAGE, [legend])
    expect(top).toBeGreaterThanOrEqual(legend.top + legend.height)
  })
})
