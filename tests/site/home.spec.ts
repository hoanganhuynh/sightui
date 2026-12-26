import { expect, test } from "@playwright/test"

test.describe("home and docs", () => {
  test("hero shows the EV thermal feed, charging events and playback controls", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto("/")
    await expect(page.locator("h1")).toHaveText("UI components for apps that see")

    const panel = page.locator("#hero-tabpanel")
    await panel.scrollIntoViewIfNeeded()
    await expect(panel.locator("video")).toHaveAttribute("poster", "/demo/parking-ev.webp")
    await expect(panel.locator("[data-ev-thermal-pip]")).toBeVisible()
    await expect(panel.locator("[data-event-id=ev-heat]")).toBeVisible()
    await panel.locator("[data-event-id=ev-cut]").click()
    await expect(panel.locator("[data-phase-pipeline]")).toHaveAttribute("data-active-phase", "3")
    const thermal = panel.getByRole("button", { name: "Thermal overlay" })
    await thermal.click()
    await expect(panel.locator("[data-ev-thermal-pip]")).toHaveCount(0)
    await thermal.click()
    await expect(panel.locator("[data-ev-thermal-pip]")).toBeVisible()

    // Pause button pauses hero video
    await panel.locator("video").evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }))
    await panel.getByRole("button", { name: "Pause", exact: true }).click()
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
    await page.getByRole("tab", { name: "Phone camera" }).click()
    const phone = page.getByRole("tabpanel", { name: "Phone camera" })
    await expect(phone.locator("video")).toHaveAttribute("poster", "/demo/home-gym.webp")
    await expect(phone).toContainText("Push knees out")
    const skeleton = phone.getByRole("button", { name: "Skeleton", exact: true })
    await expect(skeleton).toHaveAttribute("aria-pressed", "true")
    await skeleton.click()
    await expect(phone.locator('[data-surface-mode="pose-stick"]')).toHaveCount(0)
    await skeleton.click()
    await expect(skeleton).toHaveAttribute("aria-pressed", "true")

    await page.getByRole("tab", { name: "Warehouse robot" }).click()
    await expect(page.getByText("AMR-07 · Zone B")).toBeVisible()

    await page.getByRole("tab", { name: "Car screen" }).click()
    const car = page.getByRole("tabpanel", { name: "Car screen" })
    await expect(car.locator("video")).toHaveAttribute("poster", "/demo/cabin-gesture-wave.webp")
    await expect(car.locator('[data-ar-scene="gesture-gaze-cabin-control"]')).toBeVisible()
    await expect(car).toContainText("Two raised fingers")
    await expect(car).not.toContainText("Cyclist right")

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

  test("every hero tab tells the same story as the use case panel", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto("/")
    const panel = page.getByRole("tabpanel", { name: /camera|robot|screen|glasses/i })
    for (const name of ["Security camera", "Phone camera", "Warehouse robot", "Car screen", "Smart glasses"]) {
      await page.getByRole("tab", { name }).click()
      await expect(panel.locator("[data-phase-pipeline]"), name).toBeVisible()
      await expect(panel.locator("[data-ai-glow]"), name).toBeVisible()
      await expect(panel, name).not.toContainText("norm [")
    }
  })

  test("device mockups keep clear of the hero panel edge", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto("/")
    const panel = page.getByRole("tabpanel", { name: /camera|robot|screen/i })
    for (const [name, frame] of [
      ["Security camera", '[data-device-frame="imac"]'],
      ["Phone camera", "[data-phone-frame]"],
      ["Car screen", '[data-device-frame="car"]'],
    ]) {
      await page.getByRole("tab", { name }).click()
      await expect(panel.locator(frame)).toBeVisible()
      const [outer, inner] = await Promise.all([panel.boundingBox(), panel.locator(frame).boundingBox()])
      expect(inner!.x - outer!.x, name).toBeGreaterThanOrEqual(12)
    }
  })

  test("thermal overlay follows the EV clip after switching tabs and back", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto("/")
    await page.locator("#hero-tabpanel").scrollIntoViewIfNeeded()
    const box = page.locator('#hero-tabpanel [data-surface-mode="thermal-isotherm"]')
    await expect(box).toBeVisible()
    await page.getByRole("tab", { name: "Smart glasses" }).click()
    await expect(page.locator("[data-hero-video]")).toHaveCount(0)
    await page.getByRole("tab", { name: "Security camera" }).click()
    await expect(box).toBeVisible()
    await expect(box.locator("[data-detection]").first()).toBeVisible({ timeout: 12000 })
  })

  test("hero side walls move by themselves, can be stopped, and give way to a swipe row on phones", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto("/")
    const active = page.locator('.sight-wall[data-side="left"] .sight-wall-item[data-active="true"]')
    const index = () => active.evaluate((n) => Array.from(n.parentElement!.children).indexOf(n))
    const first = await index()
    await expect.poll(index, { timeout: 8000 }).not.toBe(first)
    await page.getByRole("button", { name: "Stop the side scenes" }).click()
    const stopped = await index()
    await page.waitForTimeout(4200)
    expect(await index()).toBe(stopped)

    await page.setViewportSize({ width: 390, height: 844 })
    await expect(page.locator("[data-hero-walls]")).toBeHidden()
    await expect(page.locator("[data-hero-row] a")).toHaveCount(6)
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth
    )
    expect(overflow).toBe(false)
  })

  test("3D views load only when reached, switch by arrow keys, and never push the page sideways", async ({ page }) => {
    await page.goto("/")
    const section = page.locator("[data-views-3d]")
    await expect(section.getByRole("tab")).toHaveCount(4)
    await expect(section.locator("canvas")).toHaveCount(0)

    await section.getByRole("tabpanel").scrollIntoViewIfNeeded()
    await expect(section.locator("[data-scene-3d] canvas")).toBeVisible()
    await expect(section.getByRole("button", { name: "Quadriceps" })).toBeVisible({ timeout: 15000 })

    await section.getByRole("tab", { name: /^Body/ }).focus()
    await page.keyboard.press("ArrowRight")
    const map = section.getByRole("tab", { name: /^Incident map/ })
    await expect(map).toBeFocused()
    await expect(map).toHaveAttribute("aria-selected", "true")
    await expect(section.locator("[data-scene-3d] canvas")).toHaveCount(1)
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
  })

  test("only in-viewport video plays", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 720 })
    await page.goto("/")
    await page.locator("[data-hero-video]").scrollIntoViewIfNeeded()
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
