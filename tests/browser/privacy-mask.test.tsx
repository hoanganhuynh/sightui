import { useRef } from "react"
import { afterEach, describe, expect, test, vi } from "vitest"
import { render } from "vitest-browser-react"
import type { Detection } from "@/registry/sightui/lib/sightui"
import { PrivacyMask } from "@/registry/sightui/ui/privacy-mask"

const SVG_16_9 = `data:image/svg+xml;utf8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720"><rect width="1280" height="720" fill="#404040"/></svg>'
)}`

function MaskHarness({
  detections,
  mode = "solid",
  padding = 0.1,
  holdMs = 1000,
  labels,
}: {
  detections: Detection[]
  mode?: "solid" | "blur"
  padding?: number
  holdMs?: number
  labels?: string[]
}) {
  const imgRef = useRef<HTMLImageElement | null>(null)
  return (
    <div style={{ position: "relative", width: 800, height: 800 }}>
      <img
        ref={imgRef}
        src={SVG_16_9}
        alt="scene"
        style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }}
      />
      <PrivacyMask
        media={imgRef}
        detections={detections}
        fit="contain"
        mode={mode}
        padding={padding}
        holdMs={holdMs}
        labels={labels}
      />
    </div>
  )
}

function parseAlpha(color: string): number {
  const rgba = color.match(/rgba?\([^)]+\)/)
  if (!rgba) return 1
  const parts = color.match(/[\d.]+/g) ?? []
  return parts.length >= 4 ? Number(parts[3]) : 1
}

describe("PrivacyMask", () => {
  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
  })

  test("expands mask by 10% padding in contain layout", async () => {
    const screen = await render(
      <MaskHarness
        detections={[{ id: "f1", label: "face", confidence: 0.9, box: [0.4, 0.4, 0.1, 0.1] }]}
        padding={0.1}
      />
    )
    await expect.poll(() => screen.container.querySelectorAll("[data-mask]").length).toBe(1)
    const mask = screen.container.querySelector("[data-mask]") as HTMLElement
    expect(parseFloat(mask.style.left)).toBeCloseTo(312, 1)
    expect(parseFloat(mask.style.top)).toBeCloseTo(350.5, 1)
    expect(parseFloat(mask.style.width)).toBeCloseTo(96, 1)
    expect(parseFloat(mask.style.height)).toBeCloseTo(54, 1)
  })

  test("does not mask unconfigured labels like car", async () => {
    const screen = await render(
      <MaskHarness
        detections={[{ id: "c1", label: "car", confidence: 0.95, box: [0.2, 0.2, 0.2, 0.2] }]}
      />
    )
    await new Promise((r) => setTimeout(r, 30))
    expect(screen.container.querySelectorAll("[data-mask]").length).toBe(0)
  })

  test("holds mask for holdMs when detection drops, then clears", async () => {
    vi.useFakeTimers()
    const face: Detection = { id: "f1", label: "face", confidence: 0.9, box: [0.4, 0.4, 0.1, 0.1] }
    const screen = await render(<MaskHarness detections={[face]} holdMs={1000} />)
    await expect.poll(() => screen.container.querySelectorAll("[data-mask]").length).toBe(1)

    await screen.rerender(<MaskHarness detections={[]} holdMs={1000} />)
    await vi.advanceTimersByTimeAsync(500)
    expect(screen.container.querySelectorAll("[data-mask]").length).toBe(1)

    await vi.advanceTimersByTimeAsync(600)
    await expect.poll(() => screen.container.querySelectorAll("[data-mask]").length).toBe(0)
  })

  test("keeps both masks when two untracked faces appear and one drops", async () => {
    vi.useFakeTimers()
    const faceA: Detection = { label: "face", confidence: 0.9, box: [0.1, 0.1, 0.1, 0.1] }
    const faceB: Detection = { label: "face", confidence: 0.9, box: [0.6, 0.6, 0.1, 0.1] }
    const screen = await render(<MaskHarness detections={[faceA, faceB]} holdMs={1000} />)
    await expect.poll(() => screen.container.querySelectorAll("[data-mask]").length).toBe(2)

    await screen.rerender(<MaskHarness detections={[faceA]} holdMs={1000} />)
    await vi.advanceTimersByTimeAsync(400)
    expect(screen.container.querySelectorAll("[data-mask]").length).toBe(2)
  })

  test("solid mode is fully opaque with alpha 1", async () => {
    const screen = await render(
      <MaskHarness
        mode="solid"
        detections={[{ id: "p1", label: "plate", confidence: 0.9, box: [0.4, 0.4, 0.1, 0.1] }]}
      />
    )
    await expect.poll(() => screen.container.querySelector("[data-mask]")).toBeTruthy()
    const mask = screen.container.querySelector("[data-mask]") as HTMLElement
    const style = getComputedStyle(mask)
    expect(parseAlpha(style.backgroundColor)).toBe(1)
    expect(Number(style.opacity)).toBe(1)
  })

  test("blur falls back to solid when backdrop-filter is unsupported", async () => {
    vi.spyOn(CSS, "supports").mockReturnValue(false)
    const screen = await render(
      <MaskHarness
        mode="blur"
        detections={[{ id: "f1", label: "face", confidence: 0.9, box: [0.4, 0.4, 0.1, 0.1] }]}
      />
    )
    await expect.poll(() => screen.container.querySelector("[data-mask]")).toBeTruthy()
    const mask = screen.container.querySelector("[data-mask]") as HTMLElement
    expect(mask.dataset.mode).toBe("solid")
    expect(parseAlpha(getComputedStyle(mask).backgroundColor)).toBe(1)
  })
})
