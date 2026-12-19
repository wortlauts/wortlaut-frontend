import { defineConfig, devices } from "@playwright/test";
import { FAKE_API_URL, SITE_URL } from "./e2e/support/addresses";

const isCi = Boolean(process.env.CI);

export default defineConfig({
  testDir: "e2e/tests",
  globalSetup: "./e2e/support/globalSetup.ts",
  fullyParallel: true,
  forbidOnly: isCi,
  retries: isCi ? 1 : 0,
  reporter: isCi ? "github" : "list",
  use: {
    baseURL: SITE_URL,
    locale: "de-DE",
    trace: "retain-on-failure",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    command: `npm run build && npm run start -- --port ${new URL(SITE_URL).port}`,
    url: SITE_URL,
    env: { API_URL: FAKE_API_URL },
    reuseExistingServer: false,
    timeout: 180_000,
  },
});
