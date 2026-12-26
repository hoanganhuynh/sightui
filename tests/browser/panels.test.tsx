import { useState } from "react"
import { describe, expect, test, vi } from "vitest"
import { render } from "vitest-browser-react"
import { userEvent } from "vitest/browser"
import { DirectionDial } from "@/registry/sightui/ui/direction-dial"
import { InsightCard } from "@/registry/sightui/ui/insight-card"
import { MiniMap } from "@/registry/sightui/ui/mini-map"
import { PersonCard } from "@/registry/sightui/ui/person-card"
import { PhaseSteps, type PhaseStepItem } from "@/registry/sightui/ui/phase-steps"
import { StatStrip } from "@/registry/sightui/ui/stat-strip"
import { StepChecklist } from "@/registry/sightui/ui/step-checklist"

const STEPS: PhaseStepItem[] = [
  { id: "scan", title: "Looking", kicker: "Step 1", detail: "Reading the road" },
  { id: "find", title: "Found a door", kicker: "Step 2" },
  { id: "act", title: "Move left", kicker: "Step 3", tone: "warn" },
]

describe("PhaseSteps", () => {
  test("marks the current step and reports the picked one", async () => {
    const onSelect = vi.fn()
    const screen = await render(<PhaseSteps steps={STEPS} current="find" onSelect={onSelect} />)
    expect(screen.container.querySelector('[aria-current="step"]')?.textContent).toContain("Found a door")
    await userEvent.click(screen.getByRole("button", { name: /Move left/ }))
    expect(onSelect).toHaveBeenCalledWith("act")
  })

  test("without onSelect the steps are plain text, not buttons", async () => {
    const screen = await render(<PhaseSteps steps={STEPS} current="scan" />)
    expect(screen.container.querySelectorAll("button").length).toBe(0)
  })

  test("pill variant shows only the current step and its position", async () => {
    const screen = await render(<PhaseSteps variant="pill" steps={STEPS} current="act" />)
    await expect.element(screen.getByText("3/3")).toBeVisible()
    await expect.element(screen.getByText("Move left")).toBeVisible()
    expect(screen.container.textContent).not.toContain("Looking")
  })
})

describe("StatStrip", () => {
  const items = [
    { id: "a", label: "Jars", value: 4 },
    { id: "b", label: "Sugar-free", value: "2", tone: "ok" as const, detail: "safe" },
    { id: "c", label: "Score", value: "91", progress: 0.91 },
    { id: "d", label: "Alerts", value: 1, tone: "warn" as const },
  ]
  test("pairs every label with its value for screen readers", async () => {
    const screen = await render(<StatStrip items={items} label="Scan summary" />)
    const list = screen.container.querySelector("dl")!
    expect(list.getAttribute("aria-label")).toBe("Scan summary")
    expect(list.querySelectorAll("dt").length).toBe(4)
    expect(list.querySelectorAll("dd").length).toBeGreaterThanOrEqual(4)
  })
  test("uses two columns in a narrow panel and one row in a wide one", async () => {
    const rows = (root: Element) => new Set(Array.from(root.querySelectorAll("[data-stat]")).map((n) => Math.round(n.getBoundingClientRect().top))).size
    const narrow = await render(<div style={{ width: 320 }}><StatStrip items={items} /></div>)
    expect(rows(narrow.container)).toBe(2)
    const wide = await render(<div style={{ width: 900 }}><StatStrip items={items} /></div>)
    expect(rows(wide.container)).toBe(1)
  })
  test("draws nothing for an empty list", async () => {
    const screen = await render(<StatStrip items={[]} />)
    expect(screen.container.querySelector("dl")).toBeNull()
  })
})

describe("InsightCard", () => {
  test("announces a finished insight and runs its actions", async () => {
    const onClick = vi.fn()
    const screen = await render(
      <InsightCard title="With AI" actions={<button onClick={onClick}>Got it</button>}>
        Bend a little deeper
      </InsightCard>
    )
    await expect.element(screen.getByText("Bend a little deeper")).toBeVisible()
    await userEvent.click(screen.getByRole("button", { name: "Got it" }))
    expect(onClick).toHaveBeenCalledOnce()
    expect(screen.container.querySelector("[aria-busy]")?.getAttribute("aria-busy")).toBe("false")
  })
  test("thinking state is busy and hides the old text", async () => {
    const screen = await render(<InsightCard title="With AI" status="thinking">Old text</InsightCard>)
    expect(screen.container.querySelector("[aria-busy]")?.getAttribute("aria-busy")).toBe("true")
    expect(screen.container.textContent).not.toContain("Old text")
    await expect.element(screen.getByText("Looking…")).toBeVisible()
  })
})

describe("StepChecklist", () => {
  test("counts finished steps and says each state in words", async () => {
    const screen = await render(
      <StepChecklist
        title="Repair"
        steps={[
          { id: "1", label: "Unplug", state: "done" },
          { id: "2", label: "Loosen the nut", state: "current", detail: "A quarter turn" },
          { id: "3", label: "Seal is cracked", state: "problem" },
          { id: "4", label: "Close the lid", state: "todo" },
        ]}
      />
    )
    await expect.element(screen.getByText("1/4")).toBeVisible()
    expect(screen.container.querySelector('[aria-current="step"]')?.textContent).toContain("Loosen the nut")
    for (const word of ["Done", "Now", "Needs attention", "To do"]) expect(screen.container.textContent).toContain(word)
  })
  test("lets people tick a step when onToggle is given", async () => {
    function Live() {
      const [done, setDone] = useState(false)
      return <StepChecklist title="Repair" steps={[{ id: "1", label: "Unplug", state: done ? "done" : "todo" }]} onToggle={() => setDone((d) => !d)} />
    }
    const screen = await render(<Live />)
    const box = screen.getByRole("checkbox", { name: /Unplug/ })
    await userEvent.click(box)
    await expect.element(box).toBeChecked()
  })
})

describe("MiniMap", () => {
  test("places zones, path and markers and describes them in text", async () => {
    const screen = await render(
      <div style={{ width: 200 }}>
        <MiniMap
          label="Aisle 12"
          aspect={1}
          zones={[{ id: "l", box: [0, 0, 0.3, 1], label: "L12", tone: "ok" }]}
          path={[[0.5, 0.9], [0.5, 0.2]]}
          markers={[
            { id: "bot", at: [0.5, 0.9], kind: "robot", heading: 0, label: "AMR-07" },
            { id: "p", at: [0.5, 0.3], kind: "person", label: "Staff" },
          ]}
        />
      </div>
    )
    const map = screen.getByRole("img", { name: /Aisle 12/ }).element()
    expect(map.getAttribute("aria-label")).toContain("AMR-07")
    expect(map.getAttribute("aria-label")).toContain("Staff")
    const root = map.getBoundingClientRect()
    const bot = screen.container.querySelector('[data-marker="bot"]')!.getBoundingClientRect()
    expect((bot.y + bot.height / 2 - root.y) / root.height).toBeCloseTo(0.9, 1)
    expect(screen.container.querySelectorAll("[data-zone]").length).toBe(1)
  })
})

describe("PersonCard", () => {
  test("says in words whether the person is verified and shows shift facts", async () => {
    const screen = await render(
      <PersonCard name="Minh Tran" role="Picker" verified facts={[{ id: "shift", label: "Shift", value: "A2" }]} />
    )
    await expect.element(screen.getByText("Minh Tran")).toBeVisible()
    await expect.element(screen.getByRole("img", { name: "Verified", exact: true })).toBeVisible()
    await expect.element(screen.getByText("A2")).toBeVisible()
  })
  test("falls back to initials without a photo and never claims an unknown person is verified", async () => {
    const screen = await render(<PersonCard variant="row" name="Guest" verified={false} />)
    expect(screen.container.querySelector("img[src]")).toBeNull()
    expect(screen.container.querySelector("[data-person-card]")?.textContent).toContain("G")
    await expect.element(screen.getByRole("img", { name: "Not verified" })).toBeVisible()
  })
})

describe("DirectionDial", () => {
  test("puts targets on the correct side and says the side in words", async () => {
    const screen = await render(
      <div style={{ width: 320 }}>
        <DirectionDial
          targets={[
            { id: "bike", label: "Cyclist", bearing: 60, detail: "3 m", tone: "warn" },
            { id: "van", label: "Van", bearing: -50 },
            { id: "walk", label: "Crossing", bearing: 4 },
          ]}
        />
      </div>
    )
    const x = (id: string) => screen.container.querySelector(`[data-target="${id}"]`)!.getBoundingClientRect().x
    expect(x("van")).toBeLessThan(x("walk"))
    expect(x("walk")).toBeLessThan(x("bike"))
    await expect.element(screen.getByText("Right · 3 m")).toBeVisible()
    await expect.element(screen.getByText("Left", { exact: true })).toBeVisible()
    await expect.element(screen.getByText("Ahead", { exact: true })).toBeVisible()
  })
  test("says so when nothing is around", async () => {
    const screen = await render(<DirectionDial targets={[]} />)
    await expect.element(screen.getByText("Nothing nearby")).toBeVisible()
  })
})
