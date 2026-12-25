import { expect, test } from "@playwright/test"
import { components } from "../../content/components"

test.describe("component pages", () => {
  for (const item of components) {
    test(`renders /components/${item.slug} cleanly and stacks controls on mobile`, async ({
      page,
      context,
    }) => {
      await context.grantPermissions(["clipboard-read", "clipboard-write"])
      const consoleErrors: string[] = []
      page.on("console", (msg) => {
        if (msg.type() === "error") consoleErrors.push(msg.text())
      })
      page.on("pageerror", (err) => consoleErrors.push(err.message))

      await page.setViewportSize({ width: 1280, height: 800 })
      const res = await page.goto(`/components/${item.slug}`)
      expect(res?.status()).toBe(200)
      await expect(page.locator("h1")).toHaveText(item.title)

      await page.getByRole("button", { name: "Copy prompt" }).click()
      const copied = await page.evaluate(() => navigator.clipboard.readText())
      expect(copied).toBe(
        `Install SightUI ${item.title} in this project:\nnpx shadcn@latest registry add @sightui=https://sightui.dev/r/{name}.json\nnpx shadcn@latest add @sightui/${item.slug}\nRead https://sightui.dev/components/${item.slug}.md before writing code. Do not guess props.`
      )

      // Mobile 375px: controls sit below demo and zero horizontal scroll
      await page.setViewportSize({ width: 375, height: 812 })
      const stageBox = await page.locator("[data-demo-stage]").boundingBox()
      const controlsBox = await page.locator("[data-controls-panel]").boundingBox()
      expect(stageBox).toBeTruthy()
      expect(controlsBox).toBeTruthy()
      expect(controlsBox!.y).toBeGreaterThanOrEqual(
        stageBox!.y + stageBox!.height - 1
      )

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth
      )
      expect(overflow).toBe(false)
      expect(consoleErrors).toEqual([])
    })
  }

  test("changing control panel values updates live demos", async ({ page }) => {
    await page.goto("/components/detection-overlay")
    await page.getByLabel("Boxes").selectOption("50")
    await expect(page.getByText(/Showing 50 boxes/)).toBeVisible()
    await page.getByLabel("Boxes").selectOption("0")
    await expect(page.getByText("No detections on this frame.")).toBeVisible()

    await page.goto("/components/camera-tile")
    await page.getByLabel("Stream status").selectOption("offline")
    await expect(
      page.locator('[data-camera-tile][data-status="offline"]').getByText("Offline", { exact: true })
    ).toBeVisible()
    await expect(page.getByRole("button", { name: "Retry" })).toBeVisible()

    await page.goto("/components/machine-status")
    await page.getByLabel("Expired request").check()
    await expect(
      page.locator("[data-machine-status]").getByText("Expired", { exact: true })
    ).toBeVisible()
  })
})
