import AxeBuilder from "@axe-core/playwright"
import { expect, test } from "@playwright/test"

test.describe("planned use case blueprint directory", () => {
  test("displays all 34 planned blueprints alongside 10 live cards and filters cleanly", async ({
    page,
  }) => {
    const errors: string[] = []
    page.on("pageerror", (err) => errors.push(err.message))

    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto("/use-cases")

    await expect(page.locator("[data-use-case]")).toHaveCount(10)
    await expect(page.locator("[data-planned-use-case]")).toHaveCount(34)

    await page.getByRole("button", { name: /Handheld & AR/ }).click()
    await expect(page.locator("[data-planned-use-case]")).toHaveCount(25)
    await expect(page.locator('[data-planned-use-case="fridge-recipe-waste"]')).toBeVisible()
    await expect(page.locator('[data-planned-use-case="lego-boardgame-ar"]')).toBeVisible()

    // Planned cards link directly to interactive SightUI component docs
    const link = page
      .locator('[data-planned-use-case="fridge-recipe-waste"]')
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
    await expect(page.locator("[data-use-case]")).toHaveCount(10)
    await expect(page.locator("[data-planned-use-case]")).toHaveCount(34)

    await page.getByRole("button", { name: /Cầm tay & AR/ }).click()
    await expect(page.locator("[data-planned-use-case]")).toHaveCount(25)
    await expect(page.locator('[data-planned-use-case="meal-3d-calorie-scan"]')).toBeVisible()

    await page
      .getByRole("group", { name: "Lọc các bản thiết kế chờ tư liệu theo nhóm camera" })
      .evaluate((el) => Promise.all(el.getAnimations({ subtree: true }).map((a) => a.finished)))

    const axeVi = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze()
    expect(axeVi.violations).toEqual([])

    expect(errors).toEqual([])
  })
})
