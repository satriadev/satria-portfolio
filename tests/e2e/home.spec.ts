import { expect, test } from "@playwright/test";

test("overview page renders", async ({ page }) => {
  await page.goto("/");

  await expect(page).toHaveTitle(/Portfolio/);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});
