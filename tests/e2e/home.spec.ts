import { expect, test } from "@playwright/test";

test("overview page renders", async ({ page }) => {
  await page.goto("/");

  await expect(page).toHaveTitle(/Satria Mahatama/);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});
