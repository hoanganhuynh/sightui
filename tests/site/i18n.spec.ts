import AxeBuilder from "@axe-core/playwright"
import { expect, test } from "@playwright/test"

const VI_ROUTES = [
  "/",
  "/components",
  "/components/detection-overlay",
  "/use-cases",
  "/use-cases/smart-traffic-signals",
  "/docs",
  "/docs/how-to-use",
]

test.describe("bilingual EN / VI site", () => {
  test("toggles between English and Vietnamese across routes cleanly", async ({ page }) => {
    const consoleErrors: string[] = []
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text())
    })
    page.on("pageerror", (err) => consoleErrors.push(err.message))

    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto("/")

    await expect(page.locator("html")).toHaveAttribute("lang", "en")
    await expect(page.locator("h1")).toContainText("UI components for apps that see")

    const langBtn = page.getByRole("button", { name: /^EN —/ })
    await langBtn.click()

    await expect(page.locator("html")).toHaveAttribute("lang", "vi")
    await expect(page.locator("h1")).toContainText("Kho UI cho ứng dụng biết nhìn")
    await expect(page.getByText("Không chỉ là camera xem cho vui. Phải ra quyết định.")).toBeVisible()

    // Persists across route changes
    await page.goto("/use-cases")
    await expect(page.locator("h1")).toContainText("Camera AI thực sự hữu ích trông như thế nào")
    await page.getByRole("button", { name: /Camera điện thoại/ }).click()
    await expect(page.locator('[data-use-case="appliance-repair-coach"]')).toBeVisible()

    await page.goto("/components/detection-overlay")
    await expect(page.locator("h1")).toContainText("Khung nhận diện (Detection Overlay)")
    await expect(page.getByRole("heading", { name: "Khi nào nên dùng" })).toBeVisible()

    await page.goto("/docs/how-to-use")
    await expect(page.locator("h1")).toContainText("Cách sử dụng SightUI")

    // Switch back to English cleanly
    await page.getByRole("button", { name: /^VI —/ }).click()
    await expect(page.locator("html")).toHaveAttribute("lang", "en")
    await expect(page.locator("h1")).toContainText("How to use SightUI")

    expect(consoleErrors).toEqual([])
  })

  test("?lang=vi query param boots directly in Vietnamese and passes WCAG + mobile 375px layout", async ({
    page,
  }) => {
    for (const route of VI_ROUTES) {
      await page.setViewportSize({ width: 375, height: 812 })
      await page.goto(`${route}${route.includes("?") ? "&" : "?"}lang=vi`)
      await expect(page.locator("html")).toHaveAttribute("lang", "vi")

      const layout = await page.evaluate(() => {
        const overflow = document.documentElement.scrollWidth > document.documentElement.clientWidth
        const navLinks = Array.from(document.querySelectorAll("header nav a"))
          .map((a) => ({ text: a.textContent ?? "", r: a.getBoundingClientRect() }))
          .filter((item) => item.r.width > 0)
        const rightBtn = document.querySelector("header button")?.getBoundingClientRect()
        const maxNavRight = Math.max(0, ...navLinks.map((n) => n.r.right))
        return {
          overflow,
          headerGap: rightBtn ? rightBtn.left - maxNavRight : 999,
        }
      })

      expect(layout.overflow, `Overflow on ${route}?lang=vi (375px)`).toBe(false)
      expect(layout.headerGap, `Header crowding on ${route}?lang=vi (375px)`).toBeGreaterThanOrEqual(4)

      const axeResults = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze()
      expect(
        axeResults.violations,
        `Axe violations on ${route}?lang=vi: ${JSON.stringify(
          axeResults.violations.map((v) => ({ id: v.id, nodes: v.nodes.length }))
        )}`
      ).toEqual([])
    }
  })

  test("mobile 375px English header also stays uncrowded with EN toggle button", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 })
    await page.goto("/")
    const gap = await page.evaluate(() => {
      const navLinks = Array.from(document.querySelectorAll("header nav a"))
        .map((a) => a.getBoundingClientRect())
        .filter((r) => r.width > 0)
      const rightBtn = document.querySelector("header button")?.getBoundingClientRect()
      const maxNavRight = Math.max(0, ...navLinks.map((r) => r.right))
      return rightBtn ? rightBtn.left - maxNavRight : 999
    })
    expect(gap).toBeGreaterThanOrEqual(4)
  })
})
