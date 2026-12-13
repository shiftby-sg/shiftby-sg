import { defineConfig, devices } from "@playwright/test";

const port = Number(process.env.PLAYWRIGHT_PORT ?? 3001);
const fixtureMode = process.env.SHIFTBY_TEST_FIXTURE === "1";

export default defineConfig({
  testDir: "./tests",
  testMatch: fixtureMode ? "**/resource-taxonomy.spec.ts" : "**/*.spec.ts",
  testIgnore: fixtureMode ? undefined : "**/resource-taxonomy.spec.ts",
  fullyParallel: true,
  reporter: "list",
  use: {
    baseURL: `http://127.0.0.1:${port}`,
    trace: "on-first-retry"
  },
  webServer: {
    command: `npm run dev -- --hostname 127.0.0.1 --port ${port}`,
    url: `http://127.0.0.1:${port}`,
    reuseExistingServer: !process.env.PLAYWRIGHT_PORT,
    env: fixtureMode ? {
      SHIFTBY_TEST_RESOURCES_DIRECTORY: `${process.cwd()}/tests/fixtures/resources`,
      SHIFTBY_TEST_TAXONOMY_FILE: `${process.cwd()}/tests/fixtures/article-labels.json`
    } : undefined,
    timeout: 120_000
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] }
    }
  ]
});
