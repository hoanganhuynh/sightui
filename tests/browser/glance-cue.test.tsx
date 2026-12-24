import { afterEach, describe, expect, test, vi } from "vitest"
import { render } from "vitest-browser-react"
import { GlanceCue, type Cue } from "@/registry/sightui/ui/glance-cue"

describe("GlanceCue", () => {
  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
  })

  test("shows only one cue at a time and urgent beats info even if info comes later", async () => {
    const cues: Cue[] = [
      { id: "c1", text: "Brake now", level: "urgent", direction: "ahead" },
      { id: "c2", text: "Turn left", level: "info", direction: "left" },
    ]
    const screen = await render(<GlanceCue cues={cues} />)
    expect(screen.container.querySelectorAll("[data-cue]").length).toBe(1)
    await expect.element(screen.getByText("Brake now")).toBeVisible()
    expect(screen.getByRole("alert").element()).toBeTruthy()
  })

  test("info auto-dismisses after infoMs while urgent stays until removed", async () => {
    vi.useFakeTimers()
    const infoCue: Cue = { id: "i1", text: "Exit ahead", level: "info", direction: "ahead" }
    const screen = await render(<GlanceCue cues={[infoCue]} infoMs={4000} />)
    await expect.element(screen.getByText("Exit ahead")).toBeVisible()
    expect(screen.getByRole("status").element()).toBeTruthy()

    await vi.advanceTimersByTimeAsync(4100)
    await expect.poll(() => screen.container.querySelectorAll("[data-cue]").length).toBe(0)

    // Re-rendering with same cue still present does not bring it back
    await screen.rerender(<GlanceCue cues={[infoCue]} infoMs={4000} />)
    expect(screen.container.querySelectorAll("[data-cue]").length).toBe(0)

    const urgentCue: Cue = { id: "u1", text: "Blind spot car", level: "urgent", direction: "right" }
    await screen.rerender(<GlanceCue cues={[urgentCue]} />)
    await vi.advanceTimersByTimeAsync(10000)
    await expect.element(screen.getByText("Blind spot car")).toBeVisible()

    await screen.rerender(<GlanceCue cues={[]} />)
    expect(screen.container.querySelectorAll("[data-cue]").length).toBe(0)
  })

  test("direction exposes visual arrow and screen-reader label, font >= 32px, warns > 5 words", async () => {
    const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {})
    const screen = await render(
      <GlanceCue
        cues={[
          {
            id: "w1",
            text: "This cue has more than five words",
            level: "caution",
            direction: "left",
          },
        ]}
      />
    )
    const textEl = screen.getByText("This cue has more than five words").element() as HTMLElement
    expect(parseFloat(getComputedStyle(textEl).fontSize)).toBeGreaterThanOrEqual(32)
    await expect.element(screen.getByText(/left/i)).toBeInTheDocument()
    expect(warnSpy).toHaveBeenCalled()
  })
})
