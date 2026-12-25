import AxeBuilder from "@axe-core/playwright"
import { expect, test } from "@playwright/test"

test.describe("planned use case blueprint directory", () => {
  test("displays all 22 planned blueprints alongside 42 live cards and filters cleanly", async ({
    page,
  }) => {
    const errors: string[] = []
    page.on("pageerror", (err) => errors.push(err.message))

    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto("/use-cases")

    await expect(page.locator("[data-use-case]")).toHaveCount(42)
    await expect(page.locator("[data-planned-use-case]")).toHaveCount(22)

    await page.getByRole("button", { name: /Fleet & Wearables/ }).click()
    await expect(page.locator("[data-planned-use-case]")).toHaveCount(20)
    await expect(page.locator('[data-planned-use-case="predictive-cutin-blindspot"]')).toBeVisible()
    await expect(page.locator('[data-planned-use-case="ubi-driving-behavior-score"]')).toBeVisible()

    await page.getByRole("button", { name: /Handheld & AR/ }).click()
    await expect(page.locator("[data-planned-use-case]")).toHaveCount(2)
    await expect(page.locator('[data-planned-use-case="paper-ledger-ocr"]')).toBeVisible()
    await expect(page.locator('[data-planned-use-case="ai-photo-director"]')).toBeVisible()

    // Planned cards link directly to interactive SightUI component docs
    const link = page
      .locator('[data-planned-use-case="paper-ledger-ocr"]')
      .getByRole("link", { name: "Detection Overlay" })
    await expect(link).toHaveAttribute("href", "/components/detection-overlay")

    // Wait for the segmented pill's 250ms CSS color transition to reach final state before checking WCAG contrast
    await page
      .getByRole("group", { name: "Filter planned blueprints by camera sector" })
      .evaluate((el) => Promise.all(el.getAnimations({ subtree: true }).map((a) => a.finished)))

    const axeEn = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze()
    expect(axeEn.violations).toEqual([])

    // Verify full bilingual planned catalog in Vietnamese
    await page.goto("/use-cases?lang=vi")
    await expect(page.locator("[data-use-case]")).toHaveCount(42)
    await expect(page.locator("[data-planned-use-case]")).toHaveCount(22)

    await page.getByRole("button", { name: /Xe cộ & Thiết bị đeo/ }).click()
    await expect(page.locator("[data-planned-use-case]")).toHaveCount(20)
    await expect(page.locator('[data-planned-use-case="sentry-smart-guard"]')).toBeVisible()

    await page.getByRole("button", { name: /Cầm tay & AR/ }).click()
    await expect(page.locator("[data-planned-use-case]")).toHaveCount(2)
    await expect(page.locator('[data-planned-use-case="paper-ledger-ocr"]')).toBeVisible()

    await page
      .getByRole("group", { name: "Lọc các bản thiết kế chờ tư liệu theo nhóm camera" })
      .evaluate((el) => Promise.all(el.getAnimations({ subtree: true }).map((a) => a.finished)))

    const axeVi = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze()
    expect(axeVi.violations).toEqual([])

    expect(errors).toEqual([])
  })

  test("renders phone UI flows inside exact 375x812 frame on desktop and cleanly on 375px mobile", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 900 })

    // 1. Live phone use case blueprint
    await page.goto("/use-cases/appliance-repair-coach")
    const ucFrame = page.locator('[data-phone-frame="375x812"]')
    await expect(ucFrame).toBeVisible()
    const ucBox = await ucFrame.boundingBox()
    expect(ucBox?.width).toBeCloseTo(375, 1)
    expect(ucBox?.height).toBeCloseTo(812, 1)

    // 2. CaptureGuide component interactive demo
    await page.goto("/components/capture-guide")
    const cgFrame = page.locator('[data-phone-frame="375x812"]')
    await expect(cgFrame).toBeVisible()
    const cgBox = await cgFrame.boundingBox()
    expect(cgBox?.width).toBeCloseTo(375, 1)
    expect(cgBox?.height).toBeCloseTo(812, 1)

    // 3. Homepage Hero Aim · Phone context
    await page.goto("/")
    await page.getByRole("tab", { name: "Aim · Phone" }).click()
    const heroFrame = page.locator('[data-phone-frame="375x812"]')
    await expect(heroFrame).toBeVisible()
    const heroBox = await heroFrame.boundingBox()
    expect(heroBox?.width).toBeCloseTo(375, 1)
    expect(heroBox?.height).toBeCloseTo(812, 1)

    // Zero horizontal overflow at 375px mobile viewport
    await page.setViewportSize({ width: 375, height: 812 })
    await page.goto("/use-cases/appliance-repair-coach")
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth
    )
    expect(overflow).toBe(false)
  })

  test("streams fixed CCTV R2 case videos with 12 FPS tracking", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 })

    for (const [slug, minBoxes] of [
      ["natural-language-security", 2],
      ["senior-care-virtual-nurse", 1],
      ["construction-safety-progress", 3],
      ["retail-store-operations", 5],
      ["fnb-loss-control", 4],
      ["factory-quality-control", 2],
      ["ev-parking-fire-watch", 3],
      ["ecommerce-packing-check", 3],
      ["kitchen-hygiene-waste", 4],
      ["pet-health-watch", 3],
      ["vocational-training-coach", 2],
      ["sports-ai-referee", 4],
    ] as const) {
      await page.goto(`/use-cases/${slug}`)
      await expect(page.locator("video")).toBeVisible()
      await expect.poll(() => page.locator("g[data-detection]").count()).toBeGreaterThanOrEqual(
        minBoxes
      )
      await expect(page.getByText(/tracked$/i)).toBeVisible()
      await expect(page.getByRole("button", { name: "Pause" })).toBeVisible()
    }
  })

  test("streams phone, robotics, and vehicle R2 case videos with 12 FPS tracking", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 900 })

    for (const [slug, minBoxes] of [
      ["appliance-repair-coach", 3],
      ["physio-rehab-coach", 3],
      ["orchard-crop-doctor", 1],
      ["insurance-60s-claim", 2],
      ["clinic-treatment-tracking", 3],
      ["hotel-room-inspection", 1],
      ["fridge-recipe-waste", 1],
      ["grocery-health-ar", 1],
      ["resale-pricing-listing", 2],
      ["luxury-auth-check", 2],
      ["declutter-space-planner", 1],
      ["home-gym-coach", 3],
      ["racket-swing-analyzer", 2],
      ["meal-3d-calorie-scan", 3],
      ["apartment-defect-inspection", 2],
      ["field-voice-site-report", 2],
      ["interior-ar-floorplan", 1],
      ["music-instrument-tutor", 3],
      ["ar-tour-guide", 1],
      ["kids-living-encyclopedia", 2],
      ["ai-mirror-stylist", 3],
      ["lego-boardgame-ar", 2],
      ["skin-nail-health-tracker", 3],
      ["presentation-speech-coach", 4],
      ["fleet-driver-safety", 1],
      ["warehouse-robot-supervision", 3],
      ["drone-solar-inspection", 3],
    ] as const) {
      await page.goto(`/use-cases/${slug}`)
      await expect(page.locator("video")).toBeVisible()
      await expect.poll(() => page.locator("g[data-detection]").count()).toBeGreaterThanOrEqual(
        minBoxes
      )
      await expect(page.getByText(/tracked$/i)).toBeVisible()
      await expect(page.getByRole("button", { name: "Pause" })).toBeVisible()
    }
  })
})
