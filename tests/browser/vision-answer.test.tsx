import { describe, expect, test, vi } from "vitest"
import { userEvent } from "vitest/browser"
import { render } from "vitest-browser-react"
import type { Evidence } from "@/registry/sightui/lib/sightui"
import { VisionAnswer } from "@/registry/sightui/ui/vision-answer"

describe("VisionAnswer", () => {
  test("Enter submits trimmed question and ignores blank input", async () => {
    const onAsk = vi.fn()
    const screen = await render(<VisionAnswer state="idle" onAsk={onAsk} />)
    const input = screen.getByRole("textbox")

    await userEvent.click(input)
    await userEvent.type(input, "   ")
    await userEvent.keyboard("{Enter}")
    expect(onAsk).not.toHaveBeenCalled()

    await userEvent.clear(input)
    await userEvent.type(input, "  When did the white truck leave?  ")
    await userEvent.keyboard("{Enter}")
    expect(onAsk).toHaveBeenCalledTimes(1)
    expect(onAsk).toHaveBeenCalledWith("When did the white truck leave?")
  })

  test("looking disables submit and exposes one polite status region", async () => {
    const screen = await render(<VisionAnswer state="looking" onAsk={() => {}} />)
    const submit = screen.getByRole("button", { name: /ask|looking/i }).element() as HTMLButtonElement
    expect(submit.disabled).toBe(true)
    const liveRegions = screen.container.querySelectorAll('[aria-live="polite"]')
    expect(liveRegions.length).toBe(1)
    expect(liveRegions[0].textContent?.trim().length).toBeGreaterThan(0)
  })

  test("clicking 1:23 evidence chip calls onEvidence with exact object", async () => {
    const onEvidence = vi.fn()
    const ev: Evidence = { time: 83, cameraId: "lot-north" }
    const screen = await render(
      <VisionAnswer
        state="answered"
        data={{
          question: "When did the truck leave?",
          answer: "The white truck left at 1:23.",
          certainty: "sure",
          evidence: [ev],
        }}
        onAsk={() => {}}
        onEvidence={onEvidence}
      />
    )
    await screen.getByRole("button", { name: /1:23/ }).click()
    expect(onEvidence).toHaveBeenCalledWith(ev)
  })

  test("unsure certainty displays Not sure above the answer", async () => {
    const screen = await render(
      <VisionAnswer
        state="answered"
        data={{
          question: "Is the bolt tight?",
          answer: "It appears slightly loose.",
          certainty: "unsure",
          evidence: [{ time: 12 }],
        }}
        onAsk={() => {}}
      />
    )
    const unsure = screen.getByText("Not sure").element() as HTMLElement
    const answer = screen.getByText("It appears slightly loose.").element() as HTMLElement
    expect(unsure.compareDocumentPosition(answer) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
  })

  test("answered with empty evidence shows No footage to back this up", async () => {
    const screen = await render(
      <VisionAnswer
        state="answered"
        data={{
          question: "Any deliveries?",
          answer: "None spotted.",
          certainty: "sure",
          evidence: [],
        }}
        onAsk={() => {}}
      />
    )
    await expect.element(screen.getByText("No footage to back this up")).toBeVisible()
  })

  test("error state keeps question in input and renders literal HTML tags safely", async () => {
    const screen = await render(<VisionAnswer state="idle" onAsk={() => {}} />)
    const input = screen.getByRole("textbox").element() as HTMLInputElement
    await userEvent.type(input, "Check valve status")

    await screen.rerender(
      <VisionAnswer
        state="error"
        errorMessage="Model unavailable"
        data={{
          question: "Check valve status",
          answer: "<b>bold</b>",
          certainty: "sure",
          evidence: [],
        }}
        onAsk={() => {}}
      />
    )
    expect((screen.getByRole("textbox").element() as HTMLInputElement).value).toBe(
      "Check valve status"
    )

    await screen.rerender(
      <VisionAnswer
        state="answered"
        data={{
          question: "Check valve status",
          answer: "<b>bold</b>",
          certainty: "sure",
          evidence: [],
        }}
        onAsk={() => {}}
      />
    )
    await expect.element(screen.getByText("<b>bold</b>")).toBeVisible()
    expect(screen.container.querySelector("b")).toBeNull()
  })
})
