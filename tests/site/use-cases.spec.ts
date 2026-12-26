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

    // Topics are a checkbox list: ticking several adds up, and "All topics" clears them
    const allTopics = page.getByRole("checkbox", { name: /^All topics/ })
    await expect(allTopics).toBeChecked()
    await page.getByRole("checkbox", { name: /^Factory & Field/ }).check()
    await expect(allTopics).not.toBeChecked()
    await expect(page.locator("[data-topic-group]")).toHaveCount(1)
    await expect(page.locator('[data-use-case="factory-quality-control"]')).toBeVisible()
    await page.getByRole("checkbox", { name: /^Retail/ }).check()
    await expect(page.locator("[data-topic-group]")).toHaveCount(2)
    await allTopics.check()
    await expect(page.locator("[data-use-case]")).toHaveCount(published.length)

    const phoneCount = published.filter((u) => u.sector === "phone").length
    await page.getByRole("button", { name: /Phone cameras/ }).click()
    await expect(page.locator("[data-use-case]")).toHaveCount(phoneCount)
  })

  test("clicking any use case opens a two-thirds-width right slide-over panel with live UI and JSON tab", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto("/use-cases")
    await page.locator('[data-use-case="factory-quality-control"]').click()

    const drawer = page.locator('dialog[data-right-panel="2/3"][open]')
    await expect(drawer).toBeVisible()
    await expect(drawer).toHaveAttribute("data-active-slug", "factory-quality-control")
    expect(page.url()).toContain("case=factory-quality-control")

    await expect
      .poll(async () =>
        drawer.evaluate((el) => {
          const r = el.getBoundingClientRect()
          return { width: Math.round(r.width), right: Math.round(r.right) }
        })
      )
      .toEqual({ width: 853, right: 1280 })

    await drawer.getByRole("button", { name: /AI Agent · JSON/i }).click()
    await expect(drawer.locator("pre code")).toContainText("factory-quality-control")
    await drawer.getByRole("button", { name: "User UI" }).click()

    await drawer.getByRole("button", { name: "Next blueprint" }).click()
    await expect(drawer).not.toHaveAttribute("data-active-slug", "factory-quality-control")

    await drawer.getByRole("button", { name: "Close panel" }).click()
    await expect(drawer).toBeHidden()
  })

  for (const { slug, frame } of [
    { slug: "construction-safety-progress", frame: "imac" },
    { slug: "auto-crash-reconstruction", frame: "imac" },
    { slug: "predictive-cutin-blindspot", frame: "car" },
  ]) {
    test(`${slug} is demoed on its own device (${frame}), with the 16:9 feed filling the screen`, async ({ page }) => {
      await page.goto(`/use-cases/${slug}`)
      const device = page.locator("main [data-device-frame]")
      await expect(device).toHaveAttribute("data-device-frame", frame)
      const ratio = await device.locator("video").evaluate((el) => {
        const r = el.getBoundingClientRect()
        return r.width / r.height
      })
      expect(ratio).toBeGreaterThan(1.75)
      expect(ratio).toBeLessThan(1.8)

      // The agent tab shows the bare feed, no device around it
      await page.getByRole("button", { name: /AI Agent · JSON/i }).click()
      await expect(device).toHaveCount(0)
    })
  }

  test("smart-glasses scenes have no device around them", async ({ page }) => {
    await page.goto("/use-cases/glasses-sign-translation")
    await expect(page.locator("main video")).toBeVisible()
    await expect(page.locator("main [data-device-frame]")).toHaveCount(0)
  })

  for (const slug of ["retail-store-operations", "ev-parking-fire-watch"]) {
    test(`${slug} keeps its camera labels apart on a phone-width screen`, async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 812 })
      await page.goto(`/use-cases/${slug}`)
      const stage = page.locator("[data-badge]").first()
      await expect(stage).toBeAttached()
      await page.getByRole("button", { name: "Pause" }).click()

      const clashes = await page.evaluate(() => {
        const shown = [...document.querySelectorAll<SVGGElement>("[data-badge]")].filter(
          (el) => getComputedStyle(el).visibility !== "hidden"
        )
        const fixed = [...document.querySelectorAll("[data-keep-out]")]
        const boxes = [...shown.map((el) => el.querySelector("rect")!), ...fixed]
          .map((el) => el.getBoundingClientRect())
          .filter((r) => r.width > 0)
        const clash = (a: DOMRect, b: DOMRect) =>
          Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1
        const pairs = shown.flatMap((_, i) => boxes.slice(i + 1).filter((other) => clash(boxes[i], other)))
        return { shown: shown.length, clashes: pairs.length }
      })
      expect(clashes.shown).toBeGreaterThan(0)
      expect(clashes.clashes).toBe(0)
    })
  }

  test("crew roster shows a loaded face photo for every worker", async ({ page }) => {
    await page.goto("/use-cases/construction-safety-progress")
    const faces = page.locator("[data-domain-widget] [data-person-card] img")
    await expect(faces).toHaveCount(3)
    await faces.first().scrollIntoViewIfNeeded()
    await expect
      .poll(() => faces.evaluateAll((els) => els.every((el) => (el as HTMLImageElement).naturalWidth > 0)))
      .toBe(true)
  })

  test("a scene with a 3D view fills it in as the camera understands more", async ({ page }) => {
    await page.goto("/use-cases/ev-parking-fire-watch")
    const view = page.locator('main [data-scene-view="site"]')
    await view.scrollIntoViewIfNeeded()
    await expect(view.locator("[data-scene-3d] canvas")).toBeVisible()
    await page.locator("main [data-phase-pipeline] button").nth(2).click()
    await view.scrollIntoViewIfNeeded()
    await expect(view.getByText(/Battery fire/)).toBeVisible({ timeout: 15000 })
  })

  test("phone mockup layers stay inside the mockup, under the sticky header", async ({ page }) => {
    await page.goto("/use-cases/ai-photo-director")
    const mockup = page.locator('[data-phone-frame="375x812"]').locator("..")
    await expect(mockup).toHaveCSS("isolation", "isolate")
  })

  test("stats and phase text is never cut off inside the detail panel", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto("/use-cases?case=predictive-cutin-blindspot")
    const drawer = page.locator('dialog[data-right-panel="2/3"][open]')
    await expect(drawer.locator("[data-bottom-stats]")).toBeVisible()
    const cut = await drawer.evaluate((el) =>
      [...el.querySelectorAll("[data-bottom-stats] span, [data-phase-pipeline] span")]
        .filter((n) => getComputedStyle(n).overflow !== "visible" && n.scrollWidth > n.clientWidth + 1)
        .map((n) => n.textContent)
    )
    expect(cut).toEqual([])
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
    await expect(page.locator("[data-capture-checklist] li svg").first()).toBeVisible()
  })

  test("detail page compares plain camera with AI and links components", async ({ page, context }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"])
    const uc = published[0]
    await page.goto(`/use-cases/${uc.slug}`)
    await expect(page.locator("h1")).toHaveText(uc.title)
    // SightUI ships the interface, not the model: no algorithm walkthrough on the page.
    await expect(page.getByText("How it works")).toHaveCount(0)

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

    // Camera audio is opt-in and belongs to the camera demo only.
    await expect(page.getByRole("button", { name: "Camera alerts" })).toHaveCount(0)
    await page.goto("/")
    const soundBtn = page.getByRole("button", { name: "Camera alerts" })
    await expect(soundBtn).toHaveAttribute("aria-pressed", "false")
    await soundBtn.click()
    await expect(soundBtn).toHaveAttribute("aria-pressed", "true")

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

    // 4. Card opens the right panel smoothly, and "Full page" navigates via SPA + ViewTransition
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
    const drawer = page.locator('dialog[data-right-panel="2/3"][open]')
    await expect(drawer).toBeVisible()
    await drawer.getByRole("link", { name: /Full page/ }).click()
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
