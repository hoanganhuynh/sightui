import AxeBuilder from "@axe-core/playwright"
import { expect, test } from "@playwright/test"

test.describe("use case blueprint directory", () => {
  test("lists all 64 blueprints as live, with no planned directory left", async ({ page }) => {
    const errors: string[] = []
    page.on("pageerror", (err) => errors.push(err.message))

    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto("/use-cases")
    await expect(page.locator("[data-use-case]")).toHaveCount(64)
    await expect(page.locator("[data-planned-use-case]")).toHaveCount(0)

    const axeEn = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze()
    expect(axeEn.violations).toEqual([])

    await page.goto("/use-cases?lang=vi")
    await expect(page.locator("[data-use-case]")).toHaveCount(64)
    await expect(page.locator("[data-planned-use-case]")).toHaveCount(0)

    expect(errors).toEqual([])
  })

  test("new footage scenes draw their own AR interface instead of boxes", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 })
    for (const slug of ["predictive-cutin-blindspot", "cabin-drowsy-medical-alert", "paper-ledger-ocr", "glasses-sign-translation"]) {
      await page.goto(`/use-cases/${slug}`)
      await expect(page.locator("video")).toBeVisible()
      await expect(page.locator(`[data-ar-scene="${slug}"]`)).toBeAttached()
      await expect(page.locator("g[data-detection]")).toHaveCount(0)
      await expect(page.getByRole("button", { name: "Pause" })).toBeVisible()
    }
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
