import { describe, expect, test } from "vitest"
import {
  boxToView,
  filterDetections,
  fitRect,
  frameAt,
  labelCounts,
  type Detection,
} from "@/registry/sightui/lib/sightui"

const V = { width: 800, height: 800 }
const M = { width: 1920, height: 1080 }

describe("sightui core", () => {
  test("contain leaves bars", () => {
    const r = fitRect(M, V, "contain")!
    expect(r.x).toBeCloseTo(0)
    expect(r.y).toBeCloseTo(175)
    expect(r.width).toBeCloseTo(800)
    expect(r.height).toBeCloseTo(450)
  })

  test("cover crops the sides", () => {
    const r = fitRect(M, V, "cover")!
    expect(r.x).toBeCloseTo(-311.11, 1)
    expect(r.width).toBeCloseTo(1422.22, 1)
  })

  test("unknown media size gives null, not NaN", () => {
    expect(fitRect({ width: 0, height: 0 }, V, "contain")).toBeNull()
  })

  test("box maps into the visible frame", () => {
    const r = boxToView([0.5, 0.5, 0.1, 0.2], { x: 0, y: 175, width: 800, height: 450 })
    expect(r.x).toBeCloseTo(400)
    expect(r.y).toBeCloseTo(400)
    expect(r.width).toBeCloseTo(80)
    expect(r.height).toBeCloseTo(90)
  })

  test("frameAt takes the latest past frame within maxAge", () => {
    const f = [0, 0.1, 0.2, 2].map((time) => ({ time, detections: [] }))
    expect(frameAt(f, 0.15, 0.5)?.time).toBe(0.1)
    expect(frameAt(f, 0.9, 0.5)).toBeNull()
    expect(frameAt(f, -1, 0.5)).toBeNull()
    expect(frameAt([], 1, 0.5)).toBeNull()
  })

  test("a label that was never hidden stays visible", () => {
    const d = (label: string, confidence: number): Detection => ({
      label,
      confidence,
      box: [0, 0, 1, 1],
    })
    const out = filterDetections(
      [d("car", 0.9), d("person", 0.5), d("dog", 0.49)],
      { hidden: ["car"], minConfidence: 0.5 }
    )
    expect(out.map((x) => x.label)).toEqual(["person"])
  })

  test("labelCounts sorts by count, then name", () => {
    const d = (label: string): Detection => ({ label, confidence: 1, box: [0, 0, 1, 1] })
    expect(labelCounts([d("car"), d("bus"), d("car"), d("ant")])).toEqual([
      { label: "car", count: 2 },
      { label: "ant", count: 1 },
      { label: "bus", count: 1 },
    ])
  })

  test("Detection schema supports optional polygon and keypoints", () => {
    const d: Detection = {
      id: "obj-1",
      label: "person",
      confidence: 0.95,
      box: [0.1, 0.2, 0.3, 0.4],
      polygon: [
        [0.1, 0.2],
        [0.4, 0.2],
        [0.4, 0.6],
      ],
      keypoints: [{ name: "nose", x: 0.25, y: 0.25, confidence: 0.9 }],
    }
    expect(d.polygon?.length).toBe(3)
    expect(d.keypoints?.[0]?.name).toBe("nose")
  })
})
