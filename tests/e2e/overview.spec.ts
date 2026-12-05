import { expect, test } from "@playwright/test";

test.describe("Overview Page (Phase 3)", () => {
  test("renders profile sidebar, readme, pinned projects, and contribution calendar", async ({
    page,
  }) => {
    await page.goto("/");

    // Exactly one h1 (Satria Mahatama)
    const h1s = page.locator("h1");
    await expect(h1s).toHaveCount(1);
    await expect(h1s).toHaveText("Satria Mahatama");

    // Profile metadata (desktop sidebar)
    await expect(page.getByText("@satriadev").last()).toBeVisible();
    await expect(page.getByText("Building intelligent tools").last()).toBeVisible();
    await expect(page.getByRole("link", { name: "Hire me" })).toHaveAttribute(
      "href",
      /mailto:.*@.*\?subject=Project%20Inquiry/,
    );

    // CV Download link
    const cvLink = page.getByRole("link", { name: /Download CV/i });
    await expect(cvLink).toBeVisible();
    await expect(cvLink).toHaveAttribute("href", "/resume.pdf");
    await expect(cvLink).toHaveAttribute("download", "resume.pdf");

    // Pinned repositories (max 6)
    const pinnedSection = page.locator("section[aria-labelledby='pinned-heading']");
    await expect(pinnedSection).toBeVisible();
    const repoCards = pinnedSection.locator("article");
    await expect(repoCards).toHaveCount(3);
    await expect(pinnedSection.getByText("RAG Assistant")).toBeVisible();
    await expect(pinnedSection.getByText("DevPulse CLI")).toBeVisible();
    await expect(pinnedSection.getByText("Fintech Fraud Engine")).toBeVisible();

    // Contribution Graph with screen reader accessibility
    const contribHeading = page.locator("#contributions-heading");
    await expect(contribHeading).toBeVisible();
    await expect(contribHeading).toContainText("contributions in the last year");

    const srTable = page.locator("table caption");
    await expect(srTable).toHaveText("Contribution history for the past year, grouped by month");

    // README box
    await expect(page.getByText("satriadev / README.md")).toBeVisible();
    await expect(page.getByRole("heading", { name: "About Me" })).toBeVisible();
  });
});
