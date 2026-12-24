import { afterEach, describe, expect, test, vi } from "vitest"
import { page } from "vitest/browser"
import { render } from "vitest-browser-react"
import { CaptureGuide, type CaptureHint } from "@/registry/sightui/ui/capture-guide"

describe("CaptureGuide", () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  test("aligning with move-closer shows Move closer on mobile portrait", async () => {
    await page.viewport(375, 667)
    const screen = await render(
      <CaptureGuide state="aligning" hint="move-closer">
        <div className="h-full w-full bg-neutral-900" />
      </CaptureGuide>
    )
    await expect.element(screen.getByText("Move closer")).toBeVisible()
  })

  test("denied shows permission instructions and Try again button", async () => {
    const onRetry = vi.fn()
    const screen = await render(<CaptureGuide state="denied" onRetry={onRetry} />)
    await expect.element(screen.getByText(/permission|allow/i)).toBeVisible()
    await screen.getByRole("button", { name: "Try again" }).click()
    expect(onRetry).toHaveBeenCalledTimes(1)
  })

  test("unavailable shows No camera found", async () => {
    const screen = await render(<CaptureGuide state="unavailable" />)
    await expect.element(screen.getByText("No camera found")).toBeVisible()
  })

  test("debounces rapid hint changes so screen reader only gets final hint", async () => {
    vi.useFakeTimers()
    const hints: CaptureHint[] = [
      "move-closer",
      "move-back",
      "center",
      "more-light",
      "hold-still",
    ]
    const screen = await render(<CaptureGuide state="aligning" hint={hints[0]} />)

    for (let i = 1; i < hints.length; i++) {
      await vi.advanceTimersByTimeAsync(80)
      await screen.rerender(<CaptureGuide state="aligning" hint={hints[i]} />)
    }

    const live = screen.container.querySelector('[aria-live="polite"]') as HTMLElement
    expect(live.textContent).not.toContain("Move back")

    await vi.advanceTimersByTimeAsync(400)
    await expect.poll(() => live.textContent).toBe("Hold still")
  })

  test("progress sets aria-valuenow=60", async () => {
    const screen = await render(<CaptureGuide state="aligning" progress={0.6} />)
    const bar = screen.getByRole("progressbar").element()
    expect(bar.getAttribute("aria-valuenow")).toBe("60")
  })

  test("landscape 667x375 keeps hint visible within viewport", async () => {
    await page.viewport(667, 375)
    const screen = await render(
      <div style={{ width: 667, height: 375 }}>
        <CaptureGuide state="aligning" hint="center" progress={0.4}>
          <div style={{ width: "100%", height: "100%", background: "#111" }} />
        </CaptureGuide>
      </div>
    )
    const hintEl = screen.getByText("Center in frame").element() as HTMLElement
    const rect = hintEl.getBoundingClientRect()
    expect(rect.top).toBeGreaterThanOrEqual(0)
    expect(rect.bottom).toBeLessThanOrEqual(375)
  })

  test("ready shows Got it text rather than color alone", async () => {
    const screen = await render(<CaptureGuide state="ready" />)
    await expect.element(screen.getByText("Got it")).toBeVisible()
  })
})
