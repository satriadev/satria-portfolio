import type { APIRequestContext } from "@playwright/test";
import { expect, test } from "@playwright/test";

async function resolveSiteUrl(request: APIRequestContext): Promise<string> {
  const response = await request.get("/");
  const html = await response.text();
  const canonicalTag = (html.match(/<link[^>]*>/g) ?? []).find((tag) =>
    tag.includes('rel="canonical"'),
  );
  const href = canonicalTag?.match(/href="([^"]+)"/)?.[1];

  if (!href) {
    throw new Error("Could not resolve the canonical site URL");
  }

  return new URL(href).origin;
}

test.describe("SEO metadata", () => {
  test("overview exposes canonical, social, and Person JSON-LD", async ({ page, request }) => {
    const siteUrl = await resolveSiteUrl(request);
    await page.goto("/");

    await expect(page).toHaveTitle("Satria Mahatama (@satriadev)");
    await expect(page.locator('html[lang="en"]')).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", siteUrl);
    await expect(page.locator('meta[property="og:type"]')).toHaveAttribute("content", "website");
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
      "content",
      "Satria Mahatama (@satriadev)",
    );
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
      "content",
      "summary_large_image",
    );

    const jsonLd = await page.locator('script[type="application/ld+json"]').first().textContent();
    expect(jsonLd).toBeTruthy();
    const data = JSON.parse(jsonLd ?? "{}") as { "@type"?: string; name?: string };
    expect(data["@type"]).toBe("Person");
    expect(data.name).toBe("Satria Mahatama");
  });

  test("project detail exposes article metadata and SoftwareSourceCode JSON-LD", async ({
    page,
    request,
  }) => {
    const siteUrl = await resolveSiteUrl(request);
    await page.goto("/repositories/rag-assistant");

    await expect(page).toHaveTitle("RAG Assistant · Satria Mahatama");
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      `${siteUrl}/repositories/rag-assistant`,
    );
    await expect(page.locator('meta[property="og:type"]')).toHaveAttribute("content", "article");
    await expect(page.locator('meta[property="article:published_time"]')).toHaveCount(1);

    const jsonLd = await page.locator('script[type="application/ld+json"]').first().textContent();
    const data = JSON.parse(jsonLd ?? "{}") as { "@type"?: string; name?: string };
    expect(data["@type"]).toBe("SoftwareSourceCode");
    expect(data.name).toBe("RAG Assistant");
  });

  test("every public page has exactly one h1", async ({ page }) => {
    for (const path of ["/", "/repositories", "/repositories/rag-assistant", "/experience"]) {
      await page.goto(path);
      await expect(page.locator("h1"), `h1 count on ${path}`).toHaveCount(1);
    }
  });
});

test.describe("Discovery routes", () => {
  test("sitemap lists static and project routes", async ({ request }) => {
    const siteUrl = await resolveSiteUrl(request);
    const response = await request.get("/sitemap.xml");
    expect(response.ok()).toBeTruthy();

    const body = await response.text();
    expect(body).toContain(`<loc>${siteUrl}/</loc>`);
    expect(body).toContain(`<loc>${siteUrl}/repositories</loc>`);
    expect(body).toContain(`<loc>${siteUrl}/experience</loc>`);
    expect(body).toContain(`<loc>${siteUrl}/repositories/rag-assistant</loc>`);
  });

  test("robots allows crawling and points to the sitemap", async ({ request }) => {
    const siteUrl = await resolveSiteUrl(request);
    const response = await request.get("/robots.txt");
    expect(response.ok()).toBeTruthy();

    const body = await response.text();
    expect(body).toContain("User-Agent: *");
    expect(body).toContain("Allow: /");
    expect(body).toContain(`Sitemap: ${siteUrl}/sitemap.xml`);
  });

  test("unknown routes render the custom 404 page", async ({ page }) => {
    const response = await page.goto("/this-route-does-not-exist");

    expect(response?.status()).toBe(404);
    await expect(
      page.getByRole("heading", { level: 1, name: "This page could not be found" }),
    ).toBeVisible();
    await expect(page.getByRole("link", { name: "Back to overview" })).toBeVisible();
  });
});

test.describe("Security headers", () => {
  test("responses include hardening headers", async ({ request }) => {
    const response = await request.get("/");
    const headers = response.headers();

    expect(headers["content-security-policy"]).toContain("default-src 'self'");
    expect(headers["content-security-policy"]).toContain("https://avatars.githubusercontent.com");
    expect(headers["x-content-type-options"]).toBe("nosniff");
    expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
    expect(headers["permissions-policy"]).toContain("camera=()");
    expect(headers["x-frame-options"]).toBe("DENY");
  });
});

test.describe("Accessibility basics", () => {
  test("skip link and landmarks are present", async ({ page }) => {
    await page.goto("/");

    await expect(page.getByRole("link", { name: "Skip to content" })).toBeAttached();
    await expect(page.getByRole("banner")).toHaveCount(1);
    await expect(page.getByRole("navigation", { name: "Primary" })).toBeVisible();
    await expect(page.locator("main#main-content")).toHaveCount(1);
    await expect(page.getByRole("contentinfo")).toHaveCount(1);
  });

  test("contribution graph exposes a screen-reader table and focus tooltip", async ({ page }) => {
    await page.goto("/");

    const table = page.locator("table.sr-only");
    await expect(table).toHaveCount(1);
    await expect(table.locator("caption")).toContainText("Contribution history");

    const cell = page.getByRole("gridcell").first();
    await cell.focus();
    await expect(page.getByText(/contributions? on/).first()).toBeVisible();
  });
});
