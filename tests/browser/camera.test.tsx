import { describe, expect, test, vi } from "vitest"
import { userEvent } from "vitest/browser"
import { render } from "vitest-browser-react"
import { CameraTile } from "@/registry/sightui/ui/camera-tile"
import { CameraGrid } from "@/registry/sightui/ui/camera-grid"

function ThrowingCamera(): never {
  throw new Error("Stream decode crash")
}

describe("CameraTile & CameraGrid", () => {
  test("CameraTile renders all 5 statuses with text and offline Retry", async () => {
    const onRetry = vi.fn()
    const screen = await render(
      <div>
        <CameraTile name="C1" status="loading" />
        <CameraTile name="C2" status="live" />
        <CameraTile name="C3" status="recording" />
        <CameraTile name="C4" status="delayed" latencyMs={4000} />
        <CameraTile name="C5" status="offline" onRetry={onRetry}>
          <div data-testid="feed">last frame</div>
        </CameraTile>
      </div>
    )

    await expect.element(screen.getByText("Connecting")).toBeVisible()
    await expect.element(screen.getByText("Live")).toBeVisible()
    await expect.element(screen.getByText("Recording")).toBeVisible()
    await expect.element(screen.getByText("Delayed 4 s")).toBeVisible()
    await expect.element(screen.getByText("Offline")).toBeVisible()

    const dimmed = screen.container.querySelector("[data-dimmed]")
    expect(dimmed).toBeTruthy()

    await screen.getByRole("button", { name: "Retry" }).click()
    expect(onRetry).toHaveBeenCalledTimes(1)
  })

  test("CameraTile formats timestamp in target timeZone with zone label", async () => {
    const screen = await render(
      <CameraTile
        name="Gate"
        status="live"
        timestamp="2026-12-24T01:00:00Z"
        timeZone="Asia/Ho_Chi_Minh"
      />
    )
    const timeEl = screen.container.querySelector("time")!
    expect(timeEl.textContent).toContain("08:00:00")
    expect(timeEl.textContent).toMatch(/GMT\+7|\+07|ICT/)
  })

  test("CameraGrid shows empty slots when fewer cameras than layout", async () => {
    const cameras = [1, 2, 3].map((n) => ({
      id: `cam-${n}`,
      label: `Cam ${n}`,
      content: <div>Feed {n}</div>,
    }))
    const screen = await render(<CameraGrid cameras={cameras} layout={4} />)
    await expect.element(screen.getByText("No camera")).toBeVisible()
  })

  test("CameraGrid paginates 12 cameras in layout 9", async () => {
    const cameras = Array.from({ length: 12 }, (_, i) => ({
      id: `cam-${i + 1}`,
      label: `Cam ${i + 1}`,
      content: <div>Feed {i + 1}</div>,
    }))
    const screen = await render(<CameraGrid cameras={cameras} layout={9} />)
    await expect.element(screen.getByText("1–9 of 12")).toBeVisible()
    await screen.getByRole("button", { name: /next/i }).click()
    await expect.element(screen.getByText("10–12 of 12")).toBeVisible()
  })

  test("Enter expands camera and Escape collapses and restores focus", async () => {
    const cameras = [
      { id: "c1", label: "Gate A", content: <div>Feed A</div> },
      { id: "c2", label: "Gate B", content: <div>Feed B</div> },
    ]
    const screen = await render(<CameraGrid cameras={cameras} layout={4} />)
    const expandBtn = screen.getByRole("button", { name: /expand gate b/i }).element() as HTMLElement
    expandBtn.focus()
    await userEvent.keyboard("{Enter}")

    await expect.element(screen.getByRole("button", { name: /collapse/i })).toBeVisible()
    await userEvent.keyboard("{Escape}")

    await expect.poll(() => screen.container.querySelector('[data-expanded="true"]')).toBeNull()
    const restoredBtn = screen.getByRole("button", { name: /expand gate b/i }).element()
    expect(document.activeElement).toBe(restoredBtn)
  })

  test("one throwing camera cell does not break sibling cells", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {})
    const cameras = [
      { id: "ok1", label: "Healthy 1", content: <div>Healthy Feed 1</div> },
      { id: "bad", label: "Broken", content: <ThrowingCamera /> },
      { id: "ok2", label: "Healthy 2", content: <div>Healthy Feed 2</div> },
    ]
    const screen = await render(<CameraGrid cameras={cameras} layout={4} />)
    await expect.element(screen.getByText("Healthy Feed 1")).toBeVisible()
    await expect.element(screen.getByText("Healthy Feed 2")).toBeVisible()
    await expect.element(screen.getByText(/failed to render/i)).toBeVisible()
  })
})
