import { expect, test } from "@playwright/test";

test.describe("Repositories list", () => {
  test("lists projects and syncs search, type, language, and sort to the URL", async ({ page }) => {
    await page.goto("/repositories");

    await expect(page.getByRole("heading", { level: 1, name: "Repositories" })).toBeVisible();

    const rows = page.locator("main article");
    await expect(rows).toHaveCount(10);
    await expect(page.getByRole("link", { name: "Tanera" })).toBeVisible();

    const search = page.getByRole("searchbox", { name: "Find a project" });
    await search.fill("kraepelin");
    await expect(page).toHaveURL(/q=kraepelin/);
    await expect(rows).toHaveCount(1);
    await expect(page.getByRole("link", { name: "Kraepelin Test" })).toBeVisible();

    await page.getByRole("button", { name: "Clear filters" }).first().click();
    await expect(page).toHaveURL(/\/repositories$/);
    await expect(rows).toHaveCount(10);

    await page.getByLabel("Type").selectOption("web");
    await expect(page).toHaveURL(/type=web/);
    await expect(rows).toHaveCount(6);
    await expect(page.getByRole("link", { name: "Orris Bloom" })).toBeVisible();

    await page.getByRole("button", { name: "Clear filters" }).first().click();
    await page.getByLabel("Language").selectOption("PHP");
    await expect(page).toHaveURL(/lang=PHP/);
    await expect(rows).toHaveCount(1);
    await expect(page.getByRole("link", { name: "Orris Bloom" })).toBeVisible();

    await page.getByRole("button", { name: "Clear filters" }).first().click();
    await page.getByLabel("Sort").selectOption("name");
    await expect(page).toHaveURL(/sort=name/);
    await expect(rows.first()).toContainText("Balinese VP-Trans Validator");
  });

  test("shows an empty state and restores results when filters are cleared", async ({ page }) => {
    await page.goto("/repositories?q=does-not-exist");

    await expect(page.getByText("No projects matched your search")).toBeVisible();
    await expect(page.locator("main article")).toHaveCount(0);

    await page.getByRole("link", { name: "Clear filters" }).click();
    await expect(page).toHaveURL(/\/repositories$/);
    await expect(page.locator("main article")).toHaveCount(10);
  });
});

test.describe("Project detail", () => {
  test("renders the README, about sidebar, MDX components, and project navigation", async ({
    page,
    context,
  }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.goto("/repositories/kraepelin-test");

    const h1s = page.locator("h1");
    await expect(h1s).toHaveCount(1);
    await expect(h1s).toHaveText("Kraepelin Test");

    await expect(page.getByRole("navigation", { name: "Breadcrumb" })).toContainText("satriadev");
    await expect(page.getByText("Public", { exact: true })).toBeVisible();
    await expect(page.getByRole("link", { name: "Live demo" }).first()).toHaveAttribute(
      "href",
      "https://kraepelin-stis.vercel.app",
    );
    await expect(page.getByRole("link", { name: "View source" })).toHaveAttribute(
      "href",
      "https://github.com/satriadev/kraepelin-test",
    );

    const about = page.locator('aside[aria-label="Project details"]');
    await expect(about.getByText("About", { exact: true })).toBeVisible();
    await expect(about.getByRole("heading", { name: "Languages" })).toBeVisible();
    await expect(about.getByText("JavaScript").first()).toBeVisible();

    await expect(page.getByText("One screen, one task")).toBeVisible();
    await expect(page.getByText("session length")).toBeVisible();

    const copyButton = page.getByRole("button", { name: "Copy code" });
    await expect(copyButton).toBeVisible();
    await copyButton.click();
    await expect(page.getByRole("button", { name: "Copied" })).toBeVisible();
    expect(await page.evaluate(() => navigator.clipboard.readText())).toContain("deadline");

    const navigation = page.getByRole("navigation", { name: "Project navigation" });
    await expect(navigation).toBeVisible();
    await expect(navigation.getByRole("link", { name: /Next.*Tanera/ })).toBeVisible();
  });
});
