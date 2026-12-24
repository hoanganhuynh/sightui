import { describe, expect, test } from "vitest"
import {
  DetectionFormatError,
  fromSupervision,
  fromUltralytics,
} from "@/registry/sightui/lib/sightui-adapters"

const HD = { width: 1920, height: 1080 }
const yolo = (box: object, extra = {}) => ({
  name: "car",
  class: 2,
  confidence: 0.91,
  box,
  ...extra,
})
const sv = (extra = {}) => ({
  x_min: 192,
  y_min: 108,
  x_max: 384,
  y_max: 216,
  class_id: 2,
  confidence: 0.91,
  tracker_id: 7,
  class_name: "car",
  frame_index: 50,
  ...extra,
})

describe("sightui adapters", () => {
  test("ultralytics pixels", () => {
    expect(
      fromUltralytics([yolo({ x1: 192, y1: 108, x2: 384, y2: 216 }, { track_id: 7 })], HD)
    ).toEqual([
      {
        id: "7",
        label: "car",
        confidence: 0.91,
        box: [0.1, 0.1, 0.1, 0.1].map((n) => expect.closeTo(n, 5)),
      },
    ])
  })

  test("rotated box becomes its bounding box", () => {
    const box = { x1: 100, y1: 50, x2: 200, y2: 50, x3: 200, y3: 150, x4: 100, y4: 150 }
    expect(
      fromUltralytics([yolo(box)], { width: 1000, height: 500 })[0].box
    ).toEqual([0.1, 0.1, 0.1, 0.2].map((n) => expect.closeTo(n, 5)))
  })

  test("box outside the frame is clamped", () => {
    expect(
      fromUltralytics([yolo({ x1: -96, y1: 0, x2: 96, y2: 108 })], HD)[0].box
    ).toEqual([0, 0, 0.05, 0.1].map((n) => expect.closeTo(n, 5)))
  })

  test("zero-area boxes after clamping are dropped", () => {
    expect(
      fromUltralytics([yolo({ x1: -100, y1: 0, x2: -10, y2: 100 })], HD)
    ).toEqual([])
  })

  test("pixels passed as normalized explain the fix", () => {
    expect(() =>
      fromUltralytics([yolo({ x1: 192, y1: 108, x2: 384, y2: 216 })], {
        normalized: true,
      })
    ).toThrow(/look like pixels.*pass width and height/i)
  })

  test("normalized passed as pixels explain the fix", () => {
    expect(() =>
      fromUltralytics([yolo({ x1: 0.1, y1: 0.1, x2: 0.2, y2: 0.2 })], HD)
    ).toThrow(/already normalized.*normalized: true/i)
  })

  test("bad value names its path", () => {
    const good = yolo({ x1: 1, y1: 1, x2: 9, y2: 9 })
    expect(() =>
      fromUltralytics([good, yolo({ x1: "abc", y1: 1, x2: 9, y2: 9 })], HD)
    ).toThrow('rows[1].box.x1: expected a number, got "abc"')
  })

  test("non-array input throws DetectionFormatError", () => {
    try {
      fromUltralytics({} as unknown, HD)
      throw new Error("should have thrown")
    } catch (e) {
      expect(e).toBeInstanceOf(DetectionFormatError)
      expect((e as DetectionFormatError).message).toBe("rows: expected an array")
      expect((e as DetectionFormatError).path).toBe("rows")
    }
  })

  test("supervision rows group into timed frames", () => {
    const out = fromSupervision(
      [sv(), sv({ frame_index: 25 }), sv({ tracker_id: "" })],
      { ...HD, fps: 25 }
    )
    expect(out.map((f) => [f.time, f.detections.length])).toEqual([
      [1, 1],
      [2, 2],
    ])
    expect(out[1].detections[1].id).toBeUndefined()
  })

  test("supervision without a class name or confidence asks for the option", () => {
    expect(() =>
      fromSupervision([sv({ class_name: undefined })], { ...HD, fps: 25 })
    ).toThrow(/classNames/)
    expect(() =>
      fromSupervision([sv({ confidence: "" })], { ...HD, fps: 25 })
    ).toThrow(/defaultConfidence/)
  })
})
