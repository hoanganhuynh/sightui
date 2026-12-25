import { expect, test } from "@playwright/test"

test.describe.configure({ mode: "serial" })

test("slow 4G renders home main content within 2.5s", async ({
  page,
  context,
}) => {
  const cdp = await context.newCDPSession(page)
  await cdp.send("Network.enable")
  await cdp.send("Network.emulateNetworkConditions", {
    offline: false,
    downloadThroughput: (1.6 * 1024 * 1024) / 8,
    uploadThroughput: (0.75 * 1024 * 1024) / 8,
    latency: 150,
  })

  const start = Date.now()
  await page.goto("/", { waitUntil: "domcontentloaded" })
  await expect(page.locator("h1")).toBeVisible()
  const elapsed = Date.now() - start
  expect(elapsed).toBeLessThan(2500)
})

test("50-box overlay stays under 20ms per frame across 95% of frames", async ({
  page,
}) => {
  await page.goto("/components/detection-overlay")
  await page.getByLabel("Boxes").selectOption("50")
  await expect(page.getByText(/Showing 50 boxes/)).toBeVisible()

  const deltas = await page.evaluate(
    () =>
      new Promise<number[]>((resolve) => {
        const times: number[] = []
        let last = performance.now()
        let count = 0
        const step = () => {
          const now = performance.now()
          times.push(now - last)
          last = now
          count++
          if (count >= 30) {
            resolve(times)
            return
          }
          requestAnimationFrame(step)
        }
        requestAnimationFrame(step)
      })
  )

  const fastFrames = deltas.filter((d) => d <= 20).length
  expect(fastFrames / deltas.length).toBeGreaterThanOrEqual(0.95)
})
