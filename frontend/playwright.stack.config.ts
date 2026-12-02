import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e/stack",
  fullyParallel: false,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  reporter: "list",

  use: {
    baseURL: process.env.STACK_URL ?? "http://127.0.0.1",
    trace: "on-first-retry",
    ...devices["Desktop Chrome"],
  },
});