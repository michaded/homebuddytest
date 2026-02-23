import { defineConfig } from "@playwright/test";

export default defineConfig({
  use: {
    baseURL: "https://hb-test.stage.sirenltd.dev",
    headless: true,
    screenshot: "only-on-failure",
    video: "retain-on-failure",
    trace: "retain-on-failure",
  },
  timeout: 60_000,
});
