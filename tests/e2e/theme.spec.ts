import { expect, test } from "@playwright/test";

test("theme selection applies and persists", async ({ page }) => {
  await page.goto("/");

  await page.getByRole("button", { name: "Change theme" }).click();
  await page.getByRole("button", { name: "Dark" }).click();

  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

  await page.reload();

  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});
