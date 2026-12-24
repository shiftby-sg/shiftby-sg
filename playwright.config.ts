import { defineConfig, devices } from "@playwright/test";

const port = Number(process.env.PLAYWRIGHT_PORT ?? 3005);
const fixtureMode = process.env.SHIFTBY_TEST_FIXTURE === "1";
const paginationMode = process.env.SHIFTBY_TEST_PAGINATION === "1";

export default defineConfig({
  testDir: "./tests",
  testMatch: fixtureMode ? "**/resource-taxonomy.spec.ts" : paginationMode ? "**/resources-pagination.spec.ts" : "**/*.spec.ts",
  testIgnore: fixtureMode || paginationMode ? undefined : ["**/resource-taxonomy.spec.ts", "**/resources-pagination.spec.ts"],
  fullyParallel: true,
  reporter: "list",
  use: {
    baseURL: `http://127.0.0.1:${port}`,
    trace: "on-first-retry"
  },
  webServer: {
    command: `npm run dev -- --hostname 127.0.0.1 --port ${port}`,
    url: `http://127.0.0.1:${port}`,
    reuseExistingServer: false,
    env: fixtureMode ? {
      SHIFTBY_TEST_RESOURCES_DIRECTORY: `${process.cwd()}/tests/fixtures/resources`,
      SHIFTBY_TEST_TAXONOMY_FILE: `${process.cwd()}/tests/fixtures/article-labels.json`
    } : paginationMode ? { SHIFTBY_TEST_PAGE_SIZE: "2" } : undefined,
    timeout: 120_000
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] }
    },
    {
      name: "webkit",
      use: { ...devices["Desktop Safari"] }
    },
    {
      name: "firefox",
      use: { ...devices["Desktop Firefox"] }
    }
  ]
});
