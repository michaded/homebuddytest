import { test, expect } from "@playwright/test";

test.describe("TC-E2E-02: ZIP validation (negative)", () => {
  test("should not proceed with empty ZIP", async ({ page }) => {
    await page.goto("/");

    const zipInput =
      page.getByLabel(/zip/i).first()
        .or(page.getByPlaceholder(/zip/i).first())
        .or(page.locator('input[name*="zip" i]').first());

    await expect(zipInput).toBeVisible();

    const cta =
      page.getByRole("button", { name: /get estimate|get started|continue|next/i }).first();

    await expect(cta).toBeVisible();
    await cta.click();

    const validation = page.getByText(/required|enter zip|zip code/i).first();

    // Either show validation or stay on landing page
    if (await validation.isVisible().catch(() => false)) {
      await expect(validation).toBeVisible();
    } else {
      await expect(page).toHaveURL(/\/$/);
    }
  });
});
