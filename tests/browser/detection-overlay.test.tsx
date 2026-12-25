import { useRef, useState } from "react"
import { afterEach, describe, expect, test, vi } from "vitest"
import { page, userEvent } from "vitest/browser"
import { render } from "vitest-browser-react"
import type { Detection, DetectionFrame } from "@/registry/sightui/lib/sightui"
import { useVideoDetections } from "@/registry/sightui/hooks/use-video-detections"
import { DetectionOverlay } from "@/registry/sightui/ui/detection-overlay"

const FIXTURE_FRAMES: DetectionFrame[] = Array.from({ length: 151 }, (_, i) => {
  const t = i / 25
  return {
    time: t,
    detections: [
      {
        id: "target",
        label: "vehicle",
        confidence: 0.92,
        box: [0.1 + 0.1 * t, 0.4, 0.1, 0.1],
      },
    ],
  }
})

function seekVideo(video: HTMLVideoElement, time: number): Promise<void> {
  return new Promise((resolve, reject) => {
    const onError = () => reject(new Error("Video load error"))
    const doSeek = () => {
      if (Math.abs(video.currentTime - time) < 0.001 && video.readyState >= 2) {
        resolve()
        return
      }
      video.addEventListener("seeked", () => resolve(), { once: true })
      video.currentTime = time
    }
    video.addEventListener("error", onError, { once: true })
    if (video.readyState >= 1) {
      doSeek()
    } else {
      video.addEventListener("loadedmetadata", doSeek, { once: true })
    }
  })
}

async function detectWhiteBoxInImage(
  base64Png: string,
  containerRect: DOMRect
): Promise<{ x: number; y: number; width: number; height: number }> {
  const img = new Image()
  img.src = `data:image/png;base64,${base64Png}`
  await new Promise<void>((resolve, reject) => {
    img.onload = () => resolve()
    img.onerror = () => reject(new Error("Screenshot decode failed"))
  })

  const canvas = document.createElement("canvas")
  canvas.width = img.naturalWidth
  canvas.height = img.naturalHeight
  const ctx = canvas.getContext("2d")!
  ctx.drawImage(img, 0, 0)

  const scaleX = img.naturalWidth / window.innerWidth
  const scaleY = img.naturalHeight / window.innerHeight
  const sx = Math.max(0, Math.floor(containerRect.left * scaleX))
  const sy = Math.max(0, Math.floor(containerRect.top * scaleY))
  const sw = Math.min(img.naturalWidth - sx, Math.ceil(containerRect.width * scaleX))
  const sh = Math.min(img.naturalHeight - sy, Math.ceil(containerRect.height * scaleY))

  const data = ctx.getImageData(sx, sy, sw, sh).data
  let minX = sw
  let minY = sh
  let maxX = -1
  let maxY = -1
  for (let py = 0; py < sh; py++) {
    for (let px = 0; px < sw; px++) {
      const idx = (py * sw + px) * 4
      if (data[idx] > 220 && data[idx + 1] > 220 && data[idx + 2] > 220) {
        if (px < minX) minX = px
        if (px > maxX) maxX = px
        if (py < minY) minY = py
        if (py > maxY) maxY = py
      }
    }
  }
  if (maxX < minX || maxY < minY) {
    throw new Error("White region not found in screenshot")
  }
  return {
    x: minX / scaleX,
    y: minY / scaleY,
    width: (maxX - minX + 1) / scaleX,
    height: (maxY - minY + 1) / scaleY,
  }
}

function VideoHarness({
  fit = "contain",
  size = 800,
  hideOverlay = false,
}: {
  fit?: "contain" | "cover" | "fill"
  size?: number
  hideOverlay?: boolean
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const detections = useVideoDetections(videoRef, {
    mode: "recorded",
    frames: FIXTURE_FRAMES,
  })
  return (
    <div
      data-testid="stage"
      style={{ position: "relative", width: size, height: size, overflow: "hidden" }}
    >
      <video
        ref={videoRef}
        src="/demo/fixture.webm"
        muted
        playsInline
        preload="auto"
        style={{
          width: "100%",
          height: "100%",
          objectFit: fit,
          display: "block",
        }}
      />
      {!hideOverlay && (
        <DetectionOverlay media={videoRef} detections={detections} fit={fit} />
      )}
    </div>
  )
}

describe("DetectionOverlay & useVideoDetections", () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  test("contain maps box to fitted frame at t=3", async () => {
    const screen = await render(<VideoHarness fit="contain" size={800} />)
    const video = screen.container.querySelector("video")!
    await seekVideo(video, 3)

    await expect.poll(() => {
      const rectEl = screen.container.querySelector("g[data-detection] rect")
      if (!rectEl) return null
      return {
        x: Number(rectEl.getAttribute("x")),
        y: Number(rectEl.getAttribute("y")),
        width: Number(rectEl.getAttribute("width")),
        height: Number(rectEl.getAttribute("height")),
      }
    }).toMatchObject({
      x: expect.closeTo(320, 0),
      y: expect.closeTo(355, 0),
      width: expect.closeTo(80, 0),
      height: expect.closeTo(45, 0),
    })
  })

  test("cover maps box with side cropping at t=3", async () => {
    const screen = await render(<VideoHarness fit="cover" size={800} />)
    const video = screen.container.querySelector("video")!
    await seekVideo(video, 3)

    await expect.poll(() => {
      const rectEl = screen.container.querySelector("g[data-detection] rect")
      if (!rectEl) return null
      return {
        x: Number(rectEl.getAttribute("x")),
        y: Number(rectEl.getAttribute("y")),
        width: Number(rectEl.getAttribute("width")),
        height: Number(rectEl.getAttribute("height")),
      }
    }).toMatchObject({
      x: expect.closeTo(257.8, 0),
      y: expect.closeTo(320, 0),
      width: expect.closeTo(142.2, 0),
      height: expect.closeTo(80, 0),
    })
  })

  test("overlay aligns within 2px of actual rendered video pixels", async () => {
    await page.viewport(900, 900)
    function ToggleOverlayHarness() {
      const [show, setShow] = useState(true)
      const videoRef = useRef<HTMLVideoElement | null>(null)
      const detections = useVideoDetections(videoRef, {
        mode: "recorded",
        frames: FIXTURE_FRAMES,
      })
      return (
        <div>
          <button type="button" onClick={() => setShow((v) => !v)}>
            Toggle
          </button>
          <div
            data-testid="stage"
            style={{
              position: "relative",
              width: 800,
              height: 800,
              overflow: "hidden",
              backgroundColor: "#000000",
            }}
          >
            <video
              ref={videoRef}
              src="/demo/fixture.webm"
              muted
              playsInline
              preload="auto"
              style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }}
            />
            {show && <DetectionOverlay media={videoRef} detections={detections} fit="contain" />}
          </div>
        </div>
      )
    }

    const screen = await render(<ToggleOverlayHarness />)
    const video = screen.container.querySelector("video")!
    await seekVideo(video, 3)

    await expect
      .poll(() => Number(screen.container.querySelector("g[data-detection] rect")?.getAttribute("x") ?? 0))
      .toBeGreaterThan(200)
    const rectEl = screen.container.querySelector("g[data-detection] rect")!
    const overlayRect = {
      x: Number(rectEl.getAttribute("x")),
      y: Number(rectEl.getAttribute("y")),
      width: Number(rectEl.getAttribute("width")),
      height: Number(rectEl.getAttribute("height")),
    }

    await screen.getByRole("button", { name: "Toggle" }).click()
    await expect.poll(() => screen.container.querySelector("g[data-detection]")).toBeNull()

    const stage = screen.container.querySelector('[data-testid="stage"]')!
    const b64 = await page.screenshot({ save: false })
    const whiteBox = await detectWhiteBoxInImage(b64, stage.getBoundingClientRect())

    expect(Math.abs(whiteBox.x - overlayRect.x)).toBeLessThanOrEqual(2)
    expect(Math.abs(whiteBox.y - overlayRect.y)).toBeLessThanOrEqual(2)
    expect(Math.abs(whiteBox.width - overlayRect.width)).toBeLessThanOrEqual(2)
    expect(Math.abs(whiteBox.height - overlayRect.height)).toBeLessThanOrEqual(2)
  })

  test("resizing container from 800x800 to 400x400 updates rect", async () => {
    function ResizableHarness() {
      const [size, setSize] = useState(800)
      const videoRef = useRef<HTMLVideoElement | null>(null)
      const detections = useVideoDetections(videoRef, {
        mode: "recorded",
        frames: FIXTURE_FRAMES,
      })
      return (
        <div>
          <button type="button" onClick={() => setSize(400)}>
            Shrink
          </button>
          <div style={{ position: "relative", width: size, height: size, overflow: "hidden" }}>
            <video
              ref={videoRef}
              src="/demo/fixture.webm"
              muted
              playsInline
              preload="auto"
              style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }}
            />
            <DetectionOverlay media={videoRef} detections={detections} fit="contain" />
          </div>
        </div>
      )
    }

    const screen = await render(<ResizableHarness />)
    const video = screen.container.querySelector("video")!
    await seekVideo(video, 3)

    await expect
      .poll(() => Number(screen.container.querySelector("g[data-detection] rect")?.getAttribute("x")))
      .toBeCloseTo(320, 0)

    await screen.getByRole("button", { name: "Shrink" }).click()

    await expect.poll(() => {
      const rectEl = screen.container.querySelector("g[data-detection] rect")
      if (!rectEl) return null
      return {
        x: Number(rectEl.getAttribute("x")),
        y: Number(rectEl.getAttribute("y")),
        width: Number(rectEl.getAttribute("width")),
        height: Number(rectEl.getAttribute("height")),
      }
    }).toMatchObject({
      x: expect.closeTo(160, 0),
      y: expect.closeTo(177.5, 0),
      width: expect.closeTo(40, 0),
      height: expect.closeTo(22.5, 0),
    })
  })

  test("scrubbing while paused updates detections without playing", async () => {
    const screen = await render(<VideoHarness fit="contain" size={800} />)
    const video = screen.container.querySelector("video")!
    await seekVideo(video, 3)
    await expect
      .poll(() => Number(screen.container.querySelector("g[data-detection] rect")?.getAttribute("x")))
      .toBeCloseTo(320, 0)

    await seekVideo(video, 1)
    expect(video.paused).toBe(true)
    await expect
      .poll(() => Number(screen.container.querySelector("g[data-detection] rect")?.getAttribute("x")))
      .toBeCloseTo(160, 0)
  })

  test("renders no rects and no NaN before media dimensions load", async () => {
    function EmptyMediaHarness() {
      const videoRef = useRef<HTMLVideoElement | null>(null)
      return (
        <div style={{ position: "relative", width: 800, height: 800 }}>
          <video ref={videoRef} style={{ width: "100%", height: "100%" }} />
          <DetectionOverlay
            media={videoRef}
            detections={[{ id: "1", label: "car", confidence: 0.9, box: [0.1, 0.1, 0.2, 0.2] }]}
          />
        </div>
      )
    }

    const screen = await render(<EmptyMediaHarness />)
    expect(screen.container.querySelectorAll("rect").length).toBe(0)
    expect(screen.container.innerHTML).not.toContain("NaN")
  })

  test("live mode clears stale detections after staleAfterMs", async () => {
    vi.useFakeTimers()

    function LiveHarness() {
      const videoRef = useRef<HTMLVideoElement | null>(null)
      const [frame, setFrame] = useState<DetectionFrame | null>({
        time: 0,
        detections: [{ id: "1", label: "car", confidence: 0.9, box: [0.1, 0.1, 0.2, 0.2] }],
      })
      const detections = useVideoDetections(
        videoRef,
        { mode: "live", frame },
        { staleAfterMs: 500 }
      )
      return (
        <div style={{ position: "relative", width: 800, height: 800 }}>
          <img
            ref={videoRef as unknown as React.RefObject<HTMLImageElement | null>}
            alt=""
            onClick={() => setFrame(frame)}
          />
          <div data-testid="count">{detections.length}</div>
        </div>
      )
    }

    const screen = await render(<LiveHarness />)
    expect(screen.getByTestId("count").element().textContent).toBe("1")

    await vi.advanceTimersByTimeAsync(600)
    await expect.element(screen.getByTestId("count")).toHaveTextContent("0")
  })

  test("Tab + Enter selects detection with id, and detections without id are not focusable", async () => {
    const onSelect = vi.fn()
    const detections: Detection[] = [
      { label: "anon", confidence: 0.8, box: [0.1, 0.1, 0.1, 0.1] },
      { id: "car-42", label: "car", confidence: 0.9, box: [0.4, 0.4, 0.1, 0.1] },
      { id: "low-1", label: "truck", confidence: 0.3, box: [0.6, 0.6, 0.1, 0.1] },
    ]

    function StaticImageHarness() {
      const imgRef = useRef<HTMLImageElement | null>(null)
      // 1x1 transparent/gray SVG data URI with explicit intrinsic size
      const svgSrc = `data:image/svg+xml;utf8,${encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800"><rect width="800" height="800" fill="#404040"/></svg>'
      )}`
      return (
        <div style={{ position: "relative", width: 800, height: 800 }}>
          <img
            ref={imgRef}
            src={svgSrc}
            alt="scene"
            style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }}
          />
          <DetectionOverlay
            media={imgRef}
            detections={detections}
            lowConfidence={0.5}
            onSelect={onSelect}
          />
        </div>
      )
    }

    const screen = await render(<StaticImageHarness />)
    await expect.poll(() => screen.container.querySelectorAll("g[data-detection]").length).toBe(3)

    const groups = Array.from(screen.container.querySelectorAll("g[data-detection]"))
    expect(groups[0].getAttribute("tabindex")).toBeNull()
    expect(groups[1].getAttribute("tabindex")).toBe("0")
    expect(groups[2].hasAttribute("data-low")).toBe(true)

    await userEvent.tab()
    expect(document.activeElement).toBe(groups[1])

    await userEvent.keyboard("{Enter}")
    expect(onSelect).toHaveBeenCalledTimes(1)
    expect(onSelect).toHaveBeenCalledWith(detections[1])
  })

  test("renders semantic item icons inside badge pills and hides them when showIcon is false", async () => {
    const detections: Detection[] = [
      { id: "box-1", label: "parcel box", confidence: 0.95, box: [0.1, 0.2, 0.2, 0.2] },
      { id: "shirt-1", label: "T-shirt · M", confidence: 0.93, box: [0.4, 0.3, 0.2, 0.2] },
      { id: "phone-1", label: "phone case", confidence: 0.94, box: [0.65, 0.3, 0.15, 0.15] },
      { id: "gift-1", label: "tote gift · missing", confidence: 0.91, box: [0.7, 0.6, 0.2, 0.2] },
    ]
    const svgSrc = `data:image/svg+xml;utf8,${encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800"><rect width="800" height="800" fill="#202020"/></svg>'
    )}`

    function IconHarness() {
      const imgRef = useRef<HTMLImageElement | null>(null)
      const [showIcon, setShowIcon] = useState(true)
      return (
        <div>
          <button type="button" onClick={() => setShowIcon(false)}>
            hide-icons
          </button>
          <div style={{ position: "relative", width: 800, height: 800 }}>
            <img
              ref={imgRef}
              src={svgSrc}
              alt="packing"
              style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }}
            />
            <DetectionOverlay media={imgRef} detections={detections} showIcon={showIcon} />
          </div>
        </div>
      )
    }

    const screen = await render(<IconHarness />)
    await expect
      .poll(() =>
        Array.from(screen.container.querySelectorAll("g[data-badge-icon]")).map((el) =>
          el.getAttribute("data-badge-icon")
        )
      )
      .toEqual(["box", "shirt", "phone", "bag"])

    await userEvent.click(screen.getByRole("button", { name: "hide-icons" }))
    await expect.poll(() => screen.container.querySelectorAll("g[data-badge-icon]").length).toBe(0)
  })
})
