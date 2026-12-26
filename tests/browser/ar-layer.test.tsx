/* eslint-disable @next/next/no-img-element */
import { useRef, type ReactNode } from "react"
import { describe, expect, test } from "vitest"
import { render } from "vitest-browser-react"
import type { Detection } from "@/registry/sightui/lib/sightui"
import { ArLayer } from "@/registry/sightui/ui/ar-layer"
import { ArCallout } from "@/registry/sightui/ui/ar-callout"
import { ArMarker } from "@/registry/sightui/ui/ar-marker"
import { ArPath } from "@/registry/sightui/ui/ar-path"
import { ArMeasure } from "@/registry/sightui/ui/ar-measure"
import { ArCuboid } from "@/registry/sightui/ui/ar-cuboid"
import { ArLoupe } from "@/registry/sightui/ui/ar-loupe"
import { ArPose } from "@/registry/sightui/ui/ar-pose"
import { ArHeat, type ArHeatPoint } from "@/registry/sightui/ui/ar-heat"

// 200x100 picture, so a 400x400 stage letterboxes it into 400x200 starting at y=100.
const PICTURE =
  "data:image/svg+xml;utf8," +
  encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="200" height="100"><rect width="200" height="100" fill="#345"/></svg>')

const DOOR: Detection = { id: "door", label: "car door", confidence: 0.9, box: [0.5, 0.5, 0.2, 0.4] }

const LEG: Detection = {
  id: "leg",
  label: "person",
  confidence: 0.9,
  box: [0.1, 0.1, 0.5, 0.8],
  keypoints: [
    { name: "left_hip", x: 0.2, y: 0.2, confidence: 0.9 },
    { name: "left_knee", x: 0.2, y: 0.6, confidence: 0.9 },
    { name: "left_ankle", x: 0.4, y: 0.6, confidence: 0.9 },
    { name: "right_knee", x: 0.8, y: 0.6, confidence: 0.1 },
  ],
}

function Stage({ detections = [DOOR], children }: { detections?: Detection[]; children: ReactNode }) {
  const ref = useRef<HTMLImageElement | null>(null)
  return (
    <div style={{ position: "relative", width: 400, height: 400 }} data-testid="stage">
      <img ref={ref} src={PICTURE} alt="" style={{ width: "100%", height: "100%", objectFit: "contain" }} />
      <ArLayer media={ref} detections={detections}>
        {children}
      </ArLayer>
    </div>
  )
}

const rel = (container: Element, selector: string) => {
  const stage = container.querySelector('[data-testid="stage"]')!.getBoundingClientRect()
  const node = container.querySelector(selector)
  if (!node) return null
  const r = node.getBoundingClientRect()
  return { x: r.x - stage.x, y: r.y - stage.y, w: r.width, h: r.height, cx: r.x - stage.x + r.width / 2, cy: r.y - stage.y + r.height / 2 }
}

describe("ArLayer", () => {
  test("places marks on the picture itself, not on the letterbox", async () => {
    const { container } = await render(
      <Stage>
        <ArMarker at="door" kind="pin" />
      </Stage>
    )
    // Box centre is (0.6, 0.7) of a 400x200 picture that starts at y=100.
    await expect.poll(() => rel(container, "[data-ar-marker]")?.cx ?? 0).toBeCloseTo(240, 0)
    expect(rel(container, "[data-ar-marker]")!.cy).toBeCloseTo(240, 0)
  })

  test("finds an object by id, by label or by a plain point, and draws nothing when it left the frame", async () => {
    const { container } = await render(
      <Stage>
        <ArMarker at="car door" kind="pin" />
        <ArMarker at={[0.25, 0.5]} kind="pin" />
        <ArMarker at="bicycle" kind="pin" />
        <ArCallout at="bicycle" title="Bicycle" />
      </Stage>
    )
    await expect.poll(() => container.querySelectorAll("[data-ar-marker]").length).toBe(2)
    expect(container.querySelector("[data-ar-callout]")).toBeNull()
  })

  test("lets clicks through to the video", async () => {
    const { container } = await render(
      <Stage>
        <ArMarker at="door" />
      </Stage>
    )
    expect(getComputedStyle(container.querySelector("[data-ar-layer]")!).pointerEvents).toBe("none")
  })
})

describe("ArCallout", () => {
  test("shows title and detail beside the object and stays inside the stage near an edge", async () => {
    const edge: Detection = { ...DOOR, id: "edge", box: [0.9, 0.5, 0.1, 0.2] }
    const { container, getByText } = await render(
      <Stage detections={[edge]}>
        <ArCallout at="edge" side="right" title="Door opening" detail="Keep slightly left" tone="warn" />
      </Stage>
    )
    await expect.element(getByText("Door opening")).toBeVisible()
    await expect.element(getByText("Keep slightly left")).toBeVisible()
    await expect.poll(() => {
      const r = rel(container, "[data-ar-callout]")
      return r ? r.x >= 0 && r.x + r.w <= 400.5 : false
    }).toBe(true)
  })

  test("keeps label text at 11px or larger", async () => {
    const { getByText } = await render(
      <Stage>
        <ArCallout at="door" title="Door" detail="Opening" />
      </Stage>
    )
    expect(parseFloat(getComputedStyle(getByText("Opening").element()).fontSize)).toBeGreaterThanOrEqual(11)
  })
})

describe("ArMarker, ArPath, ArMeasure, ArCuboid", () => {
  test("ground marker lies under the object's feet", async () => {
    const { container } = await render(
      <Stage>
        <ArMarker at="door" kind="ground" pulse={false} />
      </Stage>
    )
    // Bottom edge of the box: 0.9 of 200px, plus the 100px letterbox.
    await expect.poll(() => rel(container, "[data-ar-marker]")?.cy ?? 0).toBeCloseTo(280, 0)
  })

  test("lane gets narrower into the distance, trail shows how far it has gone", async () => {
    const { container } = await render(
      <Stage>
        <ArPath points={[[0.5, 0.95], [0.5, 0.5], [0.5, 0.2]]} width={[0.4, 0.05]} />
        <ArPath variant="trail" points={[[0.1, 0.5], [0.9, 0.5]]} progress={0.5} />
      </Stage>
    )
    await expect.poll(() => container.querySelectorAll('[data-ar-path="lane"] [data-chevron]').length).toBeGreaterThan(2)
    const chevrons = Array.from(container.querySelectorAll('[data-ar-path="lane"] [data-chevron]'))
    const widths = chevrons.map((n) => n.getBoundingClientRect().width)
    expect(widths[0]).toBeGreaterThan(widths[widths.length - 1])
    const done = container.querySelector('[data-ar-path="trail"] [data-travelled]')!.getBoundingClientRect()
    expect(done.width).toBeGreaterThan(140)
    expect(done.width).toBeLessThan(185)
  })

  test("a path with fewer than two points draws nothing", async () => {
    const { container } = await render(
      <Stage>
        <ArPath points={[[0.5, 0.5]]} />
        <ArMarker at="door" kind="pin" />
      </Stage>
    )
    await expect.poll(() => container.querySelectorAll("[data-ar-marker]").length).toBe(1)
    expect(container.querySelector("[data-ar-path]")).toBeNull()
  })

  test("measure line carries its reading between two points", async () => {
    const { container, getByText } = await render(
      <Stage>
        <ArMeasure from={[0.25, 0.5]} to={[0.75, 0.5]} label="1.8 m" />
      </Stage>
    )
    await expect.element(getByText("1.8 m")).toBeVisible()
    await expect.poll(() => rel(container, "[data-ar-measure] [data-reading]")?.cx ?? 0).toBeCloseTo(200, 0)
  })

  test("cuboid adds a back face towards the vanishing point", async () => {
    const { container } = await render(
      <Stage>
        <ArCuboid at="door" vanish={[0.1, 0.3]} depth={0.3} />
      </Stage>
    )
    await expect.poll(() => container.querySelectorAll("[data-ar-cuboid] [data-face]").length).toBeGreaterThanOrEqual(3)
    const front = rel(container, '[data-ar-cuboid] [data-face="front"]')!
    const back = rel(container, '[data-ar-cuboid] [data-face="back"]')!
    expect(back.w).toBeLessThan(front.w)
    expect(back.cx).toBeLessThan(front.cx)
  })
})

describe("ArLoupe and ArPose", () => {
  test("loupe draws the magnified region and names it", async () => {
    const { container, getByText } = await render(
      <Stage>
        <ArLoupe at="door" label="Stitching" dock="top-left" />
      </Stage>
    )
    await expect.element(getByText("Stitching")).toBeVisible()
    const canvas = container.querySelector<HTMLCanvasElement>("[data-ar-loupe] canvas")!
    await expect
      .poll(() => canvas.getContext("2d")!.getImageData(canvas.width / 2, canvas.height / 2, 1, 1).data[3])
      .toBe(255)
  })

  test("pose joins confident joints only and reads the joint angle", async () => {
    const { container, getByText } = await render(
      <Stage detections={[LEG]}>
        <ArPose angles={[{ joint: "left_knee", from: "left_hip", to: "left_ankle", target: [80, 100] }]} />
      </Stage>
    )
    await expect.poll(() => container.querySelectorAll("[data-ar-pose] [data-joint]").length).toBe(3)
    expect(container.querySelectorAll("[data-ar-pose] [data-bone]").length).toBe(2)
    // Hip straight up and ankle straight right make a right angle once the picture's 2:1 shape is applied.
    await expect.element(getByText("90°")).toBeVisible()
    expect(container.querySelector("[data-angle]")!.getAttribute("data-on-target")).toBe("true")
  })
})

describe("ArHeat", () => {
  const POINTS: ArHeatPoint[] = [{ at: [0.25, 0.5], value: 1, radius: 0.15 }]

  test("is hot at the spot, clear elsewhere, and covers only the picture", async () => {
    const { container, getByText } = await render(
      <Stage>
        <ArHeat points={POINTS} legend={["28°", "78°"]} />
      </Stage>
    )
    await expect.element(getByText("78°")).toBeVisible()
    const canvas = container.querySelector<HTMLCanvasElement>("[data-ar-heat] canvas")!
    const pixel = (x: number, y: number) =>
      Array.from(canvas.getContext("2d")!.getImageData(Math.floor(canvas.width * x), Math.floor(canvas.height * y), 1, 1).data)
    await expect.poll(() => pixel(0.25, 0.5)[0]).toBeGreaterThan(240)
    expect(pixel(0.25, 0.5)[2]).toBeLessThan(100)
    expect(pixel(0.8, 0.5)[3]).toBe(0)
    const box = rel(container, "[data-ar-heat] canvas")!
    expect(box.y).toBeCloseTo(100, 0)
    expect(box.h).toBeCloseTo(200, 0)
  })
})
