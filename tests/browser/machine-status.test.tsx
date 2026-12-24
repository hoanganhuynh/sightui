import { describe, expect, test, vi } from "vitest"
import { render } from "vitest-browser-react"
import { MachineStatus } from "@/registry/sightui/ui/machine-status"

describe("MachineStatus", () => {
  test("auto shows current task and next task", async () => {
    const screen = await render(
      <MachineStatus
        name="Picker-04"
        mode="auto"
        doing="Scanning aisle 3"
        next="Deliver bin B12"
      />
    )
    await expect.element(screen.getByText("Scanning aisle 3")).toBeVisible()
    await expect.element(screen.getByText("Next: Deliver bin B12")).toBeVisible()
  })

  test("awaiting approves displayed request id", async () => {
    const onApprove = vi.fn()
    const screen = await render(
      <MachineStatus
        name="Picker-04"
        mode="awaiting"
        doing="Paused at crosswalk"
        request={{
          id: "req-42",
          title: "Pedestrian in path",
          detail: "Confirm path is clear to proceed",
        }}
        onApprove={onApprove}
        onDeny={() => {}}
      />
    )
    await screen.getByRole("button", { name: "Approve" }).click()
    expect(onApprove).toHaveBeenCalledWith("req-42")
  })

  test("expired request disables Approve and Deny and shows Expired", async () => {
    const screen = await render(
      <MachineStatus
        name="Picker-04"
        mode="awaiting"
        doing="Waiting"
        request={{
          id: "req-old",
          title: "Cross ramp",
          expiresAt: "2020-01-01T00:00:00Z",
        }}
        onApprove={() => {}}
        onDeny={() => {}}
      />
    )
    await expect.element(screen.getByText("Expired")).toBeVisible()
    expect((screen.getByRole("button", { name: "Approve" }).element() as HTMLButtonElement).disabled).toBe(true)
    expect((screen.getByRole("button", { name: "Deny" }).element() as HTMLButtonElement).disabled).toBe(true)
  })

  test("lost disables Approve while keeping Stop enabled with warning label", async () => {
    const onStop = vi.fn()
    const screen = await render(
      <MachineStatus
        name="Drone-02"
        mode="lost"
        doing="Returning home"
        lastSeen="2026-12-24T10:00:00Z"
        request={{ id: "req-9", title: "Land now" }}
        onApprove={() => {}}
        onStop={onStop}
      />
    )
    await expect.element(screen.getByText(/Connection lost/i)).toBeVisible()
    expect((screen.getByRole("button", { name: "Approve" }).element() as HTMLButtonElement).disabled).toBe(true)

    const stopBtn = screen.getByRole("button", {
      name: "Stop (may not reach the machine)",
    })
    expect((stopBtn.element() as HTMLButtonElement).disabled).toBe(false)
    await stopBtn.click()
    await stopBtn.click()
    expect(onStop).toHaveBeenCalledTimes(2)
  })

  test("stopped shows stop reason", async () => {
    const screen = await render(
      <MachineStatus
        name="Picker-04"
        mode="stopped"
        doing="Halted"
        reason="Operator requested stop"
      />
    )
    await expect.element(screen.getByText("Operator requested stop")).toBeVisible()
  })
})
