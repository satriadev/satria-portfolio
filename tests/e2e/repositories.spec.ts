import { expect, test } from "@playwright/test";

test.describe("Repositories list", () => {
  test("lists projects and syncs search, type, language, and sort to the URL", async ({ page }) => {
    await page.goto("/repositories");

    await expect(page.getByRole("heading", { level: 1, name: "Repositories" })).toBeVisible();

    const rows = page.locator("main article");
    await expect(rows).toHaveCount(3);
    await expect(page.getByRole("link", { name: "RAG Assistant" })).toBeVisible();

    const search = page.getByRole("searchbox", { name: "Find a project" });
    await search.fill("devpulse");
    await expect(page).toHaveURL(/q=devpulse/);
    await expect(rows).toHaveCount(1);
    await expect(page.getByRole("link", { name: "DevPulse CLI" })).toBeVisible();

    await page.getByRole("button", { name: "Clear filters" }).first().click();
    await expect(page).toHaveURL(/\/repositories$/);
    await expect(rows).toHaveCount(3);

    await page.getByLabel("Type").selectOption("client");
    await expect(page).toHaveURL(/type=client/);
    await expect(rows).toHaveCount(1);
    await expect(page.getByRole("link", { name: "Fintech Fraud Engine" })).toBeVisible();

    await page.getByRole("button", { name: "Clear filters" }).first().click();
    await page.getByLabel("Language").selectOption("Go");
    await expect(page).toHaveURL(/lang=Go/);
    await expect(rows).toHaveCount(1);
    await expect(page.getByRole("link", { name: "DevPulse CLI" })).toBeVisible();

    await page.getByRole("button", { name: "Clear filters" }).first().click();
    await page.getByLabel("Sort").selectOption("name");
    await expect(page).toHaveURL(/sort=name/);
    await expect(rows.first()).toContainText("DevPulse CLI");
  });

  test("shows an empty state and restores results when filters are cleared", async ({ page }) => {
    await page.goto("/repositories?q=does-not-exist");

    await expect(page.getByText("No projects matched your search")).toBeVisible();
    await expect(page.locator("main article")).toHaveCount(0);

    await page.getByRole("link", { name: "Clear filters" }).click();
    await expect(page).toHaveURL(/\/repositories$/);
    await expect(page.locator("main article")).toHaveCount(3);
  });
});

test.describe("Project detail", () => {
  test("renders the README, about sidebar, MDX components, and project navigation", async ({
    page,
    context,
  }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.goto("/repositories/rag-assistant");

    const h1s = page.locator("h1");
    await expect(h1s).toHaveCount(1);
    await expect(h1s).toHaveText("RAG Assistant");

    await expect(page.getByRole("navigation", { name: "Breadcrumb" })).toContainText("satriadev");
    await expect(page.getByText("Public", { exact: true })).toBeVisible();
    await expect(page.getByRole("link", { name: "Live demo" }).first()).toHaveAttribute(
      "href",
      "https://rag-demo.example.com",
    );
    await expect(page.getByRole("link", { name: "View source" })).toHaveAttribute(
      "href",
      "https://github.com/satriadev/rag-assistant",
    );

    const about = page.locator('aside[aria-label="Project details"]');
    await expect(about.getByText("About", { exact: true })).toBeVisible();
    await expect(about.getByRole("heading", { name: "Languages" })).toBeVisible();
    await expect(about.getByText("TypeScript")).toBeVisible();

    await expect(page.getByText("Design principle")).toBeVisible();
    await expect(page.getByText("p95 retrieval latency")).toBeVisible();

    const copyButton = page.getByRole("button", { name: "Copy code" });
    await expect(copyButton).toBeVisible();
    await copyButton.click();
    await expect(page.getByRole("button", { name: "Copied" })).toBeVisible();
    expect(await page.evaluate(() => navigator.clipboard.readText())).toContain("hybridSearch");

    const navigation = page.getByRole("navigation", { name: "Project navigation" });
    await expect(navigation).toBeVisible();
    await expect(navigation.getByRole("link", { name: /Next.*DevPulse CLI/ })).toBeVisible();
  });

  test("hides the source link for private projects", async ({ page }) => {
    await page.goto("/repositories/fintech-fraud-engine");

    await expect(
      page.getByRole("heading", { level: 1, name: "Fintech Fraud Engine" }),
    ).toBeVisible();
    await expect(page.getByText("Private", { exact: true })).toBeVisible();
    await expect(page.getByRole("link", { name: "View source" })).toHaveCount(0);
    await expect(page.getByText("Confidentiality")).toBeVisible();
  });
});
