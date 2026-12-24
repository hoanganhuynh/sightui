import { describe, expect, test, vi } from "vitest"
import { userEvent } from "vitest/browser"
import { render } from "vitest-browser-react"
import type { CameraEvent } from "@/registry/sightui/lib/sightui"
import { EventList } from "@/registry/sightui/ui/event-list"

function makeEvent(id: string, iso: string, severity: CameraEvent["severity"] = "info"): CameraEvent {
  return {
    id,
    cameraId: "cam-1",
    type: "intrusion",
    severity,
    status: "new",
    startedAt: iso,
    detections: [],
  }
}

describe("EventList", () => {
  test("sorts newest first and renders text severity labels", async () => {
    const events: CameraEvent[] = [
      makeEvent("e1", "2026-12-24T10:00:00Z", "info"),
      makeEvent("e2", "2026-12-24T10:05:00Z", "critical"),
      makeEvent("e3", "2026-12-24T10:02:00Z", "warning"),
    ]
    const screen = await render(<EventList events={events} />)
    const items = Array.from(screen.container.querySelectorAll('[role="option"]'))
    expect(items.map((el) => el.getAttribute("data-event-id"))).toEqual(["e2", "e3", "e1"])
    await expect.element(screen.getByText("Critical")).toBeVisible()
    await expect.element(screen.getByText("Warning")).toBeVisible()
    await expect.element(screen.getByText("Info")).toBeVisible()
  })

  test("loading shows fixed-height skeleton placeholders", async () => {
    const screen = await render(<EventList events={[]} loading />)
    const skeletons = screen.container.querySelectorAll("[data-skeleton]")
    expect(skeletons.length).toBeGreaterThan(0)
    expect((skeletons[0] as HTMLElement).getBoundingClientRect().height).toBeGreaterThan(0)
  })

  test("preserves scroll position when scrolled down and new events arrive", async () => {
    const initial = Array.from({ length: 20 }, (_, i) =>
      makeEvent(`e-${i}`, `2026-12-24T10:${String(i).padStart(2, "0")}:00Z`)
    )
    const screen = await render(
      <div style={{ height: 240 }}>
        <EventList events={initial} />
      </div>
    )
    const scroller = screen.container.querySelector('[data-scroll-list]') as HTMLElement
    scroller.scrollTop = 300
    scroller.dispatchEvent(new Event("scroll"))

    const anchorItem = screen.container.querySelector('[data-event-id="e-10"]') as HTMLElement
    const beforeTop = anchorItem.getBoundingClientRect().top

    const incoming = [
      makeEvent("n1", "2026-12-24T11:01:00Z", "critical"),
      makeEvent("n2", "2026-12-24T11:02:00Z", "warning"),
      makeEvent("n3", "2026-12-24T11:03:00Z", "info"),
      ...initial,
    ]
    await screen.rerender(
      <div style={{ height: 240 }}>
        <EventList events={incoming} />
      </div>
    )

    const bannerBtn = screen.getByRole("button", { name: "3 new events" })
    await expect.element(bannerBtn).toBeVisible()

    const afterTop = (
      screen.container.querySelector('[data-event-id="e-10"]') as HTMLElement
    ).getBoundingClientRect().top
    expect(Math.abs(afterTop - beforeTop)).toBeLessThanOrEqual(1)

    await bannerBtn.click()
    await expect.element(screen.container.querySelector('[data-event-id="n3"]') as HTMLElement).toBeVisible()
    expect(scroller.scrollTop).toBe(0)
  })

  test("shows new events immediately when at top of list", async () => {
    const initial = [makeEvent("e1", "2026-12-24T10:00:00Z")]
    const screen = await render(<EventList events={initial} />)
    await screen.rerender(
      <EventList events={[makeEvent("e2", "2026-12-24T10:05:00Z"), ...initial]} />
    )
    expect(screen.container.querySelector('[data-event-id="e2"]')).toBeTruthy()
  })

  test("renders fallback placeholder when snapshot image fails to load", async () => {
    const ev: CameraEvent = {
      ...makeEvent("bad-img", "2026-12-24T10:00:00Z"),
      snapshotUrl: "http://127.0.0.1:0/nonexistent.jpg",
    }
    const screen = await render(<EventList events={[ev]} />)
    const img = screen.container.querySelector("img")
    if (img) {
      img.dispatchEvent(new Event("error"))
    }
    await expect
      .poll(() => screen.container.querySelector("[data-snapshot-fallback]"))
      .toBeTruthy()
  })

  test("ArrowDown/ArrowUp moves selection and Enter calls onSelect", async () => {
    const onSelect = vi.fn()
    const events = [
      makeEvent("e2", "2026-12-24T10:05:00Z"),
      makeEvent("e1", "2026-12-24T10:00:00Z"),
    ]
    const screen = await render(<EventList events={events} onSelect={onSelect} />)
    const first = screen.container.querySelector('[data-event-id="e2"]') as HTMLElement
    first.focus()
    await userEvent.keyboard("{ArrowDown}")
    const second = screen.container.querySelector('[data-event-id="e1"]') as HTMLElement
    expect(document.activeElement).toBe(second)
    await userEvent.keyboard("{Enter}")
    expect(onSelect).toHaveBeenCalledWith(events[1])
  })
})
