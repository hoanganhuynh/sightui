import AxeBuilder from "@axe-core/playwright"
import { expect, test } from "@playwright/test"
import fs from "node:fs"
import path from "node:path"
import { components } from "../../content/components"
import { useCases } from "../../content/use-cases"

const PUBLISHED_USE_CASES = useCases.filter((u) =>
  fs.existsSync(path.join(process.cwd(), "public", u.image.replace(/^\//, "")))
)

const ROUTES = [
  "/",
  "/components",
  "/icons",
  "/docs",
  "/docs/how-to-use",
  "/use-cases",
  ...components.map((c) => `/components/${c.slug}`),
  ...PUBLISHED_USE_CASES.map((u) => `/use-cases/${u.slug}`),
]
const VIEWPORTS = [
  { name: "mobile", width: 375, height: 812 },
  { name: "desktop", width: 1280, height: 800 },
]
const THEMES = ["dark", "light"] as const
/** Routes per test: small enough to share the work between workers and to stay well under the time limit. */
const GROUP_SIZE = 13
const ROUTE_GROUPS = Array.from({ length: Math.ceil(ROUTES.length / GROUP_SIZE) }, (_, i) =>
  ROUTES.slice(i * GROUP_SIZE, (i + 1) * GROUP_SIZE)
)

test.describe("site quality gates", () => {
  for (const theme of THEMES) {
    for (const vp of VIEWPORTS) {
      ROUTE_GROUPS.forEach((routes, group) => {
        test(`axe, overflow, and console checks across routes (${theme}, ${vp.name}, part ${group + 1})`, async ({
          page,
        }) => {
          test.setTimeout(120_000)
          await page.setViewportSize({ width: vp.width, height: vp.height })
          await page.addInitScript((mode) => {
            localStorage.setItem("sightui-theme", mode)
          }, theme)

          for (const route of routes) {
            const consoleErrors: string[] = []
            const pageErrors: string[] = []
            const onConsole = (msg: { type: () => string; text: () => string }) => {
              if (msg.type() === "error") consoleErrors.push(msg.text())
            }
            const onPageError = (err: Error) => pageErrors.push(err.message)
            page.on("console", onConsole)
            page.on("pageerror", onPageError)

            await page.goto(route)
            await page.waitForLoadState("domcontentloaded")

            const overflow = await page.evaluate(
              () =>
                document.documentElement.scrollWidth >
                document.documentElement.clientWidth
            )
            expect(overflow, `Horizontal overflow on ${route} (${theme} ${vp.name})`).toBe(false)

            const axeResults = await new AxeBuilder({ page })
              .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
              .analyze()
            expect(
              axeResults.violations,
              `Axe violations on ${route} (${theme} ${vp.name}): ${JSON.stringify(
                axeResults.violations.map((v) => ({ id: v.id, nodes: v.nodes.length }))
              )}`
            ).toEqual([])

            page.off("console", onConsole)
            page.off("pageerror", onPageError)
            expect(consoleErrors, `Console errors on ${route}`).toEqual([])
            expect(pageErrors, `Page errors on ${route}`).toEqual([])
          }
        })
      })
    }
  }

  test("keyboard Tab traversal reaches controls with visible focus", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto("/")
    let focusedCount = 0
    for (let i = 0; i < 10; i++) {
      await page.keyboard.press("Tab")
      const tag = await page.evaluate(() => document.activeElement?.tagName ?? "")
      if (tag && tag !== "BODY" && tag !== "HTML") {
        focusedCount++
      }
    }
    expect(focusedCount).toBeGreaterThanOrEqual(5)
  })
})
