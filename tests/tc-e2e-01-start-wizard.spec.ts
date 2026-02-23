import { test, expect } from "@playwright/test";

test.describe("TC-E2E-01: Start wizard (smoke)", () => {
  test("should start wizard with valid ZIP", async ({ page }) => {
    await page.goto("/");

    const zipInput =
      page.getByLabel(/zip/i).first()
        .or(page.getByPlaceholder(/zip/i).first())
        .or(page.locator('input[name*="zip" i]').first());

    await expect(zipInput).toBeVisible();
    await zipInput.fill("10001");

    const cta =
      page.getByRole("button", { name: /get estimate|get started|continue|next/i }).first();

    await expect(cta).toBeVisible();
    await cta.click();

    const wizardIndicator =
      page.getByRole("button", { name: /next|continue/i }).first()
        .or(page.getByText(/step\s*\d+|choose|select|tell us/i).first());

    await expect(wizardIndicator).toBeVisible();
  });
});
