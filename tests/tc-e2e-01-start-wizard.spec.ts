import { test, expect } from "@playwright/test";

test.describe("E2E-01: Complete full core flow", () => {
  test("should complete wizard steps and reach final page", async ({ page }) => {
    await page.goto("/");

    // ZIP
    await page.locator("#zipCode").fill("10001");
    await page.locator("#zip_header").getByRole("button", { name: "Get estimate" }).click();

    // wizard steps
    await page.locator("label").filter({ hasText: "Kitchen cabinets" }).click();
    await page.getByRole("button", { name: "Next" }).click();

    await page.locator("label").filter({ hasText: "Replace all or most cabinets" }).click();
    await page.getByRole("button", { name: "Next" }).click(); 

    await page.locator("label").filter({ hasText: "Single family home" }).click();
    await page.getByRole("button", { name: "Next" }).click();

    await page.locator("label").filter({ hasText: "No" }).click();
    await page.getByRole("button", { name: "Next" }).click();

    // yes
    await page.locator("label").filter({ hasText: "Yes" }).locator("img").click();
    await page.getByRole("button", { name: "Next" }).click();

    // Kitchen size
    await page.getByRole("textbox", { name: "Kitchen size in sq. ft." }).fill("1");
    await page.getByRole("button", { name: "Next" }).click();

    // Budget
    await page.locator("label").filter({ hasText: "$5K to $10K" }).click();
    await page.getByRole("button", { name: "Next" }).click();

    // name + mail
    await page.getByRole("textbox", { name: "Full name" }).fill("michaa ded");
    await page.getByRole("textbox", { name: "Email address" }).fill("gg@gmail.com");
    await page.getByRole("button", { name: "Next" }).click();

    // Phone + submit
    await page.getByRole("textbox", { name: "Phone number" }).fill("2345647899");
    await page.getByRole("button", { name: "Submit my request" }).click();

    // Final step
    await expect(page.getByRole("heading", { name: /Thank you Andrew/i })).toBeVisible();
  });
});