import { expect, test } from "@playwright/test"

test.describe("home and docs", () => {
  test("hero renders live detections, filters car, adjusts threshold, and pauses video", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto("/")
    await expect(page.locator("h1")).toHaveText("UI components for apps that see")

    // Wait for fixture video metadata and overlay boxes
    await expect(page.locator('g[data-detection][data-label="car"]')).toBeVisible()
    const initialCount = await page.locator("g[data-detection]").count()
    expect(initialCount).toBeGreaterThanOrEqual(2)

    // Unchecking car removes car boxes
    await page.getByRole("checkbox", { name: /car/i }).uncheck()
    await expect(page.locator('g[data-detection][data-label="car"]')).toHaveCount(0)

    // Re-check car, then raise threshold from 0.5 to 0.9 to drop truck (0.88)
    await page.getByRole("checkbox", { name: /car/i }).check()
    await expect(page.locator('g[data-detection][data-label="car"]')).toBeVisible()
    const beforeSliderCount = await page.locator("g[data-detection]").count()
    const slider = page.getByRole("slider")
    await slider.focus()
    for (let i = 0; i < 8; i++) {
      await page.keyboard.press("ArrowRight")
    }
    const afterSliderCount = await page.locator("g[data-detection]").count()
    expect(afterSliderCount).toBeLessThan(beforeSliderCount)

    // Pause button pauses hero video
    await page.getByRole("button", { name: "Pause" }).click()
    const paused = await page
      .locator("[data-hero-video]")
      .evaluate((v: HTMLVideoElement) => v.paused)
    expect(paused).toBe(true)
  })

  test("reduced motion disables autoplay", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" })
    await page.goto("/")
    await page.waitForTimeout(200)
    const paused = await page
      .locator("[data-hero-video]")
      .evaluate((v: HTMLVideoElement) => v.paused)
    expect(paused).toBe(true)
  })

  test("hero 5-context switcher and four-modes arrow key tabs work", async ({
    page,
  }) => {
    await page.goto("/")
    await page.getByRole("tab", { name: "Aim · Phone" }).click()
    await expect(page.getByText("Move closer")).toBeVisible()

    await page.getByRole("tab", { name: "Supervise · Robot" }).click()
    await expect(page.getByText("AMR-07 · Zone B")).toBeVisible()

    await page.getByRole("tab", { name: "Glance · Car" }).click()
    await expect(page.getByText("Cyclist right")).toBeVisible()

    const watchTab = page.getByRole("tab", { name: "Watch", exact: true })
    await watchTab.focus()
    await page.keyboard.press("ArrowRight")
    await expect(page.getByRole("tab", { name: "Aim", exact: true })).toHaveAttribute(
      "aria-selected",
      "true"
    )
    await page.keyboard.press("ArrowRight")
    await expect(
      page.getByRole("tab", { name: "Supervise", exact: true })
    ).toHaveAttribute("aria-selected", "true")
    await page.keyboard.press("ArrowRight")
    await expect(
      page.getByRole("tab", { name: "Glance", exact: true })
    ).toHaveAttribute("aria-selected", "true")
  })

  test("only in-viewport video plays", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 720 })
    await page.goto("/")
    await expect
      .poll(() =>
        page
          .locator("[data-hero-video]")
          .evaluate((v: HTMLVideoElement) => !v.paused)
      )
      .toBe(true)

    const privacyVideo = page.locator("[data-privacy-video]")
    expect(
      await privacyVideo.evaluate((v: HTMLVideoElement) => v.paused)
    ).toBe(true)

    await privacyVideo.scrollIntoViewIfNeeded()
    await expect
      .poll(() =>
        privacyVideo.evaluate((v: HTMLVideoElement) => !v.paused)
      )
      .toBe(true)
    await expect
      .poll(() =>
        page
          .locator("[data-hero-video]")
          .evaluate((v: HTMLVideoElement) => v.paused)
      )
      .toBe(true)
  })

  test("docs page covers installation, schema, adapters, and privacy", async ({
    page,
  }) => {
    await page.goto("/docs")
    await expect(page.locator("h1")).toHaveText("Documentation")
    await expect(page.getByText("1. Installation")).toBeVisible()
    await expect(page.getByText("2. Common data format")).toBeVisible()
    await expect(page.getByText(/3\. Connecting YOLO/)).toBeVisible()
    await expect(page.getByText(/4\. Privacy/)).toBeVisible()
  })
})
