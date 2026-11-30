import { expect, test } from "@playwright/test";

test.describe("Experience page", () => {
  test("renders the commit history grouped by year", async ({ page }) => {
    await page.goto("/experience");

    await expect(page).toHaveTitle(/Experience/);
    await expect(page.getByRole("heading", { level: 1, name: "Experience" })).toBeVisible();

    await expect(page.getByRole("heading", { name: "Commits on 2024" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Commits on 2022" })).toBeVisible();

    await expect(
      page.getByRole("heading", { name: "Software & AI Engineer", level: 3 }),
    ).toBeVisible();
    await expect(page.getByText("at Independent")).toBeVisible();
    await expect(page.getByText("Jan 2024 – Present")).toBeVisible();
  });

  test("expands highlights and technology tags", async ({ page }) => {
    await page.goto("/experience");

    const button = page.getByRole("button", { name: /details for Software & AI Engineer/i });
    await expect(button).toHaveAttribute("aria-expanded", "false");

    await button.click();

    await expect(button).toHaveAttribute("aria-expanded", "true");
    await expect(
      page.getByText(
        "Designed RAG architectures with pgvector achieving sub-50ms query turnaround times.",
      ),
    ).toBeVisible();
    await expect(page.getByText("PostgreSQL", { exact: true })).toBeVisible();

    await button.click();
    await expect(button).toHaveAttribute("aria-expanded", "false");
  });

  test("shows deterministic 7-character commit hashes", async ({ page }) => {
    await page.goto("/experience");

    const hashes = page.getByTestId("commit-hash");
    await expect(hashes).toHaveCount(2);

    for (const hash of await hashes.allTextContents()) {
      expect(hash).toMatch(/^[0-9a-f]{7}$/);
    }
  });
});
