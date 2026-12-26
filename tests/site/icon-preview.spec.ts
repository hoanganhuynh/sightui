import { expect, test } from "@playwright/test"

test("icon and grid share a square above the caption on short screens", async ({ page }) => {
  await page.goto("/icons")
  const preview = page.locator("aside figure")
  for (const height of [600, 768, 1080]) {
    await page.setViewportSize({ width: 1280, height })
    await expect(preview).toBeVisible()
    const [grid, icon, caption] = await preview.locator("svg, figcaption").evaluateAll((nodes) =>
      nodes.map((node) => node.getBoundingClientRect().toJSON())
    )
    expect(icon.width).toBeGreaterThan(0)
    expect(icon.width).toBeCloseTo(icon.height, 0)
    expect(icon).toEqual(grid)
    expect(icon.bottom).toBeLessThanOrEqual(caption.top)
  }
})
