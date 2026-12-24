import { useState } from "react"
import { describe, expect, test, vi } from "vitest"
import { userEvent } from "vitest/browser"
import { render } from "vitest-browser-react"
import type { DetectionFilter } from "@/registry/sightui/lib/sightui"
import { ClassFilter } from "@/registry/sightui/ui/class-filter"

describe("ClassFilter", () => {
  test("unchecking car calls onChange with hidden: ['car']", async () => {
    const onChange = vi.fn()
    const screen = await render(
      <ClassFilter
        classes={[
          { label: "car", count: 3 },
          { label: "person", count: 1 },
        ]}
        value={{ hidden: [], minConfidence: 0.5 }}
        onChange={onChange}
      />
    )
    await screen.getByRole("checkbox", { name: /car/i }).click()
    expect(onChange).toHaveBeenCalledWith({ hidden: ["car"], minConfidence: 0.5 })
  })

  test("hiding all classes shows empty notice and Select all restores", async () => {
    function Controlled() {
      const [val, setVal] = useState<DetectionFilter>({
        hidden: ["car", "person"],
        minConfidence: 0.5,
      })
      return (
        <div>
          <ClassFilter
            classes={[
              { label: "car", count: 2 },
              { label: "person", count: 1 },
            ]}
            value={val}
            onChange={setVal}
          />
          <div data-testid="hidden">{val.hidden.join(",")}</div>
        </div>
      )
    }

    const screen = await render(<Controlled />)
    await expect.element(screen.getByText("No classes selected")).toBeVisible()
    await screen.getByRole("button", { name: "Select all" }).click()
    await expect.element(screen.getByTestId("hidden")).toHaveTextContent("")
  })

  test("newly appearing class is checked while existing class stays hidden", async () => {
    const classes1 = [{ label: "car", count: 2 }]
    const classes2 = [
      { label: "car", count: 2 },
      { label: "person", count: 1 },
    ]
    const screen = await render(
      <ClassFilter
        classes={classes1}
        value={{ hidden: ["car"], minConfidence: 0.5 }}
        onChange={() => {}}
      />
    )
    await screen.rerender(
      <ClassFilter
        classes={classes2}
        value={{ hidden: ["car"], minConfidence: 0.5 }}
        onChange={() => {}}
      />
    )
    const carCheckbox = screen.getByRole("checkbox", { name: /car/i }).element() as HTMLInputElement
    const personCheckbox = screen.getByRole("checkbox", { name: /person/i }).element() as HTMLInputElement
    expect(carCheckbox.checked).toBe(false)
    expect(personCheckbox.checked).toBe(true)
  })

  test("ArrowRight on confidence slider increases threshold by 0.05", async () => {
    function SliderHarness() {
      const [val, setVal] = useState<DetectionFilter>({ hidden: [], minConfidence: 0.5 })
      return (
        <div>
          <ClassFilter
            classes={[{ label: "car", count: 1 }]}
            value={val}
            onChange={setVal}
          />
          <div data-testid="conf">{val.minConfidence.toFixed(2)}</div>
        </div>
      )
    }
    const screen = await render(<SliderHarness />)
    const slider = screen.getByRole("slider")
    ;(slider.element() as HTMLElement).focus()
    await userEvent.keyboard("{ArrowRight}")
    await expect.element(screen.getByTestId("conf")).toHaveTextContent("0.55")
  })

  test("20 classes do not overflow a 320px container", async () => {
    const twenty = Array.from({ length: 20 }, (_, i) => ({
      label: `object_category_${i + 1}`,
      count: i + 1,
    }))
    const screen = await render(
      <div data-testid="box" style={{ width: 320 }}>
        <ClassFilter
          classes={twenty}
          value={{ hidden: [], minConfidence: 0.5 }}
          onChange={() => {}}
        />
      </div>
    )
    const box = screen.getByTestId("box").element() as HTMLElement
    expect(box.scrollWidth).toBeLessThanOrEqual(box.clientWidth)
  })
})
