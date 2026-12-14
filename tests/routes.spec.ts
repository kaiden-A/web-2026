import { expect, test } from "@playwright/test";
import { chapters } from "../src/data/chapters";

const routes = [
  { path: "/", name: "home" },
  { path: "/history", name: "history" },
  { path: "/festival-rantau-2027", name: "festival" },
  { path: "/tickets", name: "tickets" },
  { path: "/chapters", name: "chapters index" },
  ...chapters.map((chapter) => ({
    path: `/chapters/${chapter.slug}`,
    name: `${chapter.name} chapter`,
  })),
  { path: "/committee", name: "committee" },
  { path: "/faq", name: "faq" },
  { path: "/glossary", name: "glossary" },
  { path: "/contact", name: "contact" },
  { path: "/privacy", name: "privacy" },
  { path: "/terms", name: "terms" },
  { path: "/accessibility", name: "accessibility" },
];

test.describe("routes and document basics", () => {
  for (const route of routes) {
    test(`${route.name} renders a complete document`, async ({ page }) => {
      const response = await page.goto(route.path, {
        waitUntil: "domcontentloaded",
      });
      expect(response?.status()).toBe(200);

      await expect(page.locator("main#main")).toHaveCount(1);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.locator("header.site-header")).toHaveCount(1);
      await expect(page.locator("footer.site-footer")).toHaveCount(1);

      const title = await page.title();
      expect(title.length).toBeGreaterThan(10);

      const description = await page
        .locator('meta[name="description"]')
        .getAttribute("content");
      expect(description?.length ?? 0).toBeGreaterThan(50);

      const canonical = await page
        .locator('link[rel="canonical"]')
        .getAttribute("href");
      expect(canonical).toBeTruthy();
      expect(canonical).toContain(route.path === "/" ? "" : route.path);

      const robots = await page
        .locator('meta[name="robots"]')
        .getAttribute("content");
      expect(robots).toContain("index");

      const blocks = await page
        .locator('script[type="application/ld+json"]')
        .allTextContents();
      expect(blocks.length).toBeGreaterThan(0);
      for (const block of blocks) {
        expect(() => JSON.parse(block)).not.toThrow();
        expect(block).toContain("@context");
      }
    });
  }

  test("unknown routes return a real 404", async ({ page }) => {
    const response = await page.goto("/this-page-does-not-exist", {
      waitUntil: "domcontentloaded",
    });
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Far from home?",
    );
  });

  test("internal links resolve", async ({ page, request }) => {
    const seen = new Set<string>();
    for (const route of routes) {
      await page.goto(route.path, { waitUntil: "domcontentloaded" });
      const hrefs = await page
        .locator('a[href^="/"]')
        .evaluateAll((links) =>
          links.map((link) => link.getAttribute("href") ?? ""),
        );
      for (const href of hrefs) {
        const path = new URL(href, "http://localhost").pathname;
        if (seen.has(path)) continue;
        seen.add(path);
        const response = await request.get(path);
        expect(response.status(), `${route.path} links to ${path}`).toBe(200);
      }
    }
  });
});

test.describe("discovery files", () => {
  test("robots.txt states the crawler policy and sitemap", async ({
    request,
  }) => {
    const response = await request.get("/robots.txt");
    expect(response.status()).toBe(200);
    const text = await response.text();
    expect(text).toContain("OAI-SearchBot");
    expect(text).toContain("PerplexityBot");
    expect(text).toContain("Claude-SearchBot");
    expect(text).toContain("Applebot-Extended");
    expect(text).toContain("Bytespider");
    expect(text).toContain("GPTBot");
    expect(text).toContain("Disallow: /");
    expect(text).toContain("Sitemap:");
    expect(text).not.toContain("rantau-uk.example");
  });

  test("sitemap.xml lists every indexable route", async ({ request }) => {
    const response = await request.get("/sitemap.xml");
    expect(response.status()).toBe(200);
    const text = await response.text();
    for (const route of routes) {
      expect(text).toContain(route.path);
    }
  });

  test("llms.txt and llms-full.txt are readable", async ({ request }) => {
    for (const path of ["/llms.txt", "/llms-full.txt"]) {
      const response = await request.get(path);
      expect(response.status()).toBe(200);
      expect(response.headers()["content-type"]).toContain("text/plain");
      const text = await response.text();
      expect(text).toContain("# Rantau UK");
      expect(text.toLowerCase()).toContain("fictional");
    }
  });

  test("markdown mirrors return text/markdown", async ({ request }) => {
    for (const path of [
      "/about.md",
      "/history.md",
      "/festival-rantau-2027.md",
      "/tickets.md",
      "/committee.md",
      "/chapters.md",
      "/faq.md",
      "/glossary.md",
    ]) {
      const response = await request.get(path);
      expect(response.status()).toBe(200);
      expect(response.headers()["content-type"]).toContain("text/markdown");
    }
  });

  test("manifest and ai catalog parse as JSON", async ({ request }) => {
    for (const path of ["/manifest.webmanifest", "/.well-known/ai-catalog.json"]) {
      const response = await request.get(path);
      expect(response.status()).toBe(200);
      const json = await response.json();
      expect(json).toBeTruthy();
    }
  });
});
