import { defineConfig } from "@playwright/test"

export default defineConfig({
  testDir: "./tests/site",
  fullyParallel: true,
  workers: 2,
  retries: 0,
  use: {
    baseURL: "http://127.0.0.1:4322",
  },
  projects: [
    {
      name: "site",
      testIgnore: /perf\.spec\.ts/,
    },
    {
      name: "perf",
      testMatch: /perf\.spec\.ts/,
      dependencies: ["site"],
      fullyParallel: false,
    },
  ],
  webServer: {
    command: "./node_modules/.bin/serve out -l tcp://127.0.0.1:4322",
    url: "http://127.0.0.1:4322",
    reuseExistingServer: !process.env.CI,
    timeout: 30000,
  },
})
