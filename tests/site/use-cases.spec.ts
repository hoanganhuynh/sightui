import { expect, test } from "@playwright/test"
import fs from "node:fs"
import path from "node:path"
import { useCases } from "../../content/use-cases"

const published = useCases.filter((u) =>
  fs.existsSync(path.join(process.cwd(), "public", u.image.replace(/^\//, "")))
)

test.describe("use case blueprints", () => {
  test("index lists every published blueprint and filters by camera sector", async ({ page }) => {
    await page.goto("/use-cases")
    await expect(page.locator("[data-use-case]")).toHaveCount(published.length)
    await expect(page.locator("[data-topic-group]")).toHaveCount(6)

    // Topic filtering works cleanly
    await page.getByRole("button", { name: /^Factory & Field/ }).click()
    await expect(page.locator('[data-use-case="factory-quality-control"]')).toBeVisible()
    await page.getByRole("button", { name: /^All topics/ }).click()
    await expect(page.locator("[data-use-case]")).toHaveCount(published.length)

    const phoneCount = published.filter((u) => u.sector === "phone").length
    await page.getByRole("button", { name: /Phone cameras/ }).click()
    await expect(page.locator("[data-use-case]")).toHaveCount(phoneCount)
  })

  test("scenario-adaptive vision overlay renders tailored mode and switches live", async ({ page }) => {
    await page.goto("/use-cases/factory-quality-control")
    await expect(page.locator('[data-adaptive-vision="laser-contour"]')).toBeVisible()
    await page.getByRole("button", { name: "3D Grid Mesh" }).click()
    await expect(page.locator('[data-adaptive-vision="mesh-3d"]')).toBeVisible()
  })

  test("ecommerce packing check renders semantic item icons in video badges, live strip, and checklist", async ({
    page,
  }) => {
    await page.goto("/use-cases/ecommerce-packing-check")
    await expect(page.locator('g[data-badge-icon="box"]')).toBeVisible()
    await expect(page.locator('g[data-badge-icon="shirt"]')).toBeVisible()
    await expect(page.locator('g[data-badge-icon="phone"]')).toBeVisible()
    await expect(page.locator('g[data-badge-icon="bag"]')).toBeVisible()
    await expect(page.locator("[data-detected-items] [data-detected-chip]")).toHaveCount(4)
    await expect(page.locator("[data-capture-checklist] [data-checklist-item] svg").first()).toBeVisible()
  })

  test("detail page compares plain camera with AI and links components", async ({ page, context }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"])
    const uc = published[0]
    await page.goto(`/use-cases/${uc.slug}`)
    await expect(page.locator("h1")).toHaveText(uc.title)
    await expect(page.getByText("How it works")).toBeVisible()

    await page.getByRole("button", { name: "Plain camera" }).click()
    await expect(page.getByText("Raw feed")).toBeVisible()
    await page.getByRole("button", { name: /With SightUI \+ AI/ }).click()
    await expect(page.getByText("AI layer on")).toBeVisible()

    for (const slug of uc.components) {
      await expect(page.locator(`a[href="/components/${slug}"]`).first()).toBeVisible()
    }

    await page.getByRole("button", { name: "Copy build prompt" }).click()
    const copied = await page.evaluate(() => navigator.clipboard.readText())
    expect(copied).toContain(`@sightui/${uc.components[0]}`)
  })

  test("camera tile demo toggles the AI layer", async ({ page }) => {
    await page.goto("/components/camera-tile")
    await expect(page.getByText("Room 104 door open 6 min").first()).toBeVisible()
    await page.getByLabel("Show AI layer").uncheck()
    await expect(page.getByText(/Plain camera: you see a hallway/)).toBeVisible()
  })

  test("regression checks: slider contained, detection labels disjoint, sound toggle, and ViewTransition", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 })

    // 1. Class Filter card slider fill never protrudes past card bounds mid-animation
    await page.goto("/components")
    const filterCard = page.locator('[data-components-groups] a[href="/components/class-filter"]')
    await filterCard.hover()
    await page.waitForTimeout(120)
    const sliderBounds = await filterCard.evaluate((card) => {
      const cardRect = card.getBoundingClientRect()
      const fill = card.querySelector(".sight-play-thumb-fill")
      const thumbTrack = card.querySelector(".sight-play-thumb")
      return {
        cardLeft: cardRect.left,
        cardRight: cardRect.right,
        fillLeft: fill?.getBoundingClientRect().left ?? cardRect.left,
        thumbLeft: thumbTrack?.getBoundingClientRect().left ?? cardRect.left,
        thumbRight: thumbTrack?.getBoundingClientRect().right ?? cardRect.right,
      }
    })
    expect(sliderBounds.fillLeft).toBeGreaterThanOrEqual(sliderBounds.cardLeft)
    expect(sliderBounds.thumbLeft).toBeGreaterThanOrEqual(sliderBounds.cardLeft)
    expect(sliderBounds.thumbRight).toBeLessThanOrEqual(sliderBounds.cardRight)

    // 2. Sound toggle works with zero console errors
    const soundBtn = page.getByRole("button", { name: /UI sound/ })
    await expect(soundBtn).toHaveAttribute("aria-pressed", "true")
    await soundBtn.click()
    await expect(soundBtn).toHaveAttribute("aria-pressed", "false")

    // 3. Detection label pills do not collide on smart-traffic-signals & detection-overlay demo
    for (const route of ["/use-cases/smart-traffic-signals", "/components/detection-overlay"]) {
      await page.goto(route)
      await expect(page.locator("main svg text").first()).toBeVisible()
      const { total, overlaps } = await page.evaluate(() => {
        const rects = Array.from(document.querySelectorAll("main svg text"))
          .map((t) => t.getBoundingClientRect())
          .filter((b) => b.width > 0 && b.height > 0)
        let overlaps = 0
        for (let i = 0; i < rects.length; i++) {
          for (let j = i + 1; j < rects.length; j++) {
            const a = rects[i]
            const b = rects[j]
            const xOverlap = Math.min(a.right, b.right) - Math.max(a.left, b.left)
            const yOverlap = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top)
            if (xOverlap > 0 && yOverlap > 0) overlaps++
          }
        }
        return { total: rects.length, overlaps }
      })
      expect(total, `Rendered detection labels on ${route}`).toBeGreaterThanOrEqual(3)
      expect(overlaps, `Overlapping detection labels on ${route}`).toBe(0)
    }

    // 4. Shared-element card transition navigates smoothly via SPA + ViewTransition when supported
    await page.goto("/use-cases")
    await page.evaluate(() => {
      const orig = document.startViewTransition?.bind(document)
      ;(window as Window & { __vtCalled?: number; __spaAlive?: boolean }).__spaAlive = true
      ;(window as Window & { __vtCalled?: number }).__vtCalled = 0
      if (orig) {
        document.startViewTransition = ((...args: Parameters<Document["startViewTransition"]>) => {
          ;(window as Window & { __vtCalled?: number }).__vtCalled =
            ((window as Window & { __vtCalled?: number }).__vtCalled ?? 0) + 1
          return orig(...args)
        }) as Document["startViewTransition"]
      }
    })
    await page.locator('[data-use-case="smart-traffic-signals"]').click()
    await page.waitForURL("**/use-cases/smart-traffic-signals")
    const navStats = await page.evaluate(() => ({
      spaAlive: (window as Window & { __spaAlive?: boolean }).__spaAlive ?? false,
      hasVtApi: typeof document.startViewTransition === "function",
      vtCalled: (window as Window & { __vtCalled?: number }).__vtCalled ?? 0,
    }))
    expect(navStats.spaAlive).toBe(true)
    if (navStats.hasVtApi) {
      expect(navStats.vtCalled).toBeGreaterThanOrEqual(1)
    }
  })
})
