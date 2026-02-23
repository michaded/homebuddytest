import { test, expect } from "@playwright/test";

test.describe("E2E-02: ZIP validation (negative)", () => {
  test("should not proceed with empty ZIP", async ({ page }) => {
    await page.goto("/");

    // Real locator from codegen
    const zipInput = page.locator("#zipCode");
    await expect(zipInput).toBeVisible();

    // ZIP is empty
    await zipInput.fill("");

    // Get estimate click
    const cta = page.locator("#zip_header").getByRole("button", { name: "Get estimate" });
    await expect(cta).toBeVisible();
    await cta.click();

    //checkint that user didn't move to next wizard step
    await expect(page.locator("label", { hasText: "Kitchen cabinets" })).not.toBeVisible();

  });
});
