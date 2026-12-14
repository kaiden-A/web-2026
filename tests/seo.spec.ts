import { expect, test } from "@playwright/test";
import { chapters } from "../src/data/chapters";

const routes = [
  "/",
  "/history",
  "/festival-rantau-2027",
  "/tickets",
  "/chapters",
  ...chapters.map((chapter) => `/chapters/${chapter.slug}`),
  "/committee",
  "/faq",
  "/glossary",
  "/contact",
  "/privacy",
  "/terms",
  "/accessibility",
];

test("titles and descriptions are unique and within sensible lengths", async ({
  page,
}) => {
  const titles = new Set<string>();
  const descriptions = new Set<string>();

  for (const route of routes) {
    await page.goto(route, { waitUntil: "domcontentloaded" });
    const title = await page.title();
    const description = await page
      .locator('meta[name="description"]')
      .getAttribute("content");

    expect(title.length, `${route} title`).toBeGreaterThan(10);
    expect(title.length, `${route} title`).toBeLessThan(60);
    expect(description?.length ?? 0, `${route} description`).toBeGreaterThan(
      60,
    );
    expect(description?.length ?? 0, `${route} description`).toBeLessThan(155);
    await expect(
      page.locator('meta[name="keywords"]'),
      `${route} keywords tag`,
    ).toHaveCount(0);

    expect(titles.has(title), `duplicate title on ${route}`).toBeFalsy();
    expect(
      descriptions.has(description ?? ""),
      `duplicate description on ${route}`,
    ).toBeFalsy();
    titles.add(title);
    descriptions.add(description ?? "");
  }
});

test("each page self-canonicalises and has one H1", async ({ page }) => {
  for (const route of routes) {
    await page.goto(route, { waitUntil: "domcontentloaded" });
    const canonical = await page
      .locator('link[rel="canonical"]')
      .getAttribute("href");
    const expected = route === "/" ? "" : route;
    expect(canonical, route).toContain(expected);
    await expect(page.locator("h1"), route).toHaveCount(1);
  }
});

test("structured data covers the site's entities", async ({ page }) => {
  const typesFor = async (route: string) => {
    await page.goto(route, { waitUntil: "domcontentloaded" });
    const blocks = await page
      .locator('script[type="application/ld+json"]')
      .allTextContents();
    return blocks
      .flatMap((block) => {
        const json = JSON.parse(block) as {
          "@graph"?: Array<Record<string, unknown>>;
        };
        return json["@graph"] ?? [json];
      })
      .map((node) => node["@type"])
      .flat()
      .filter(Boolean) as string[];
  };

  const home = await typesFor("/");
  expect(home).toContain("Organization");
  expect(home).toContain("WebSite");
  expect(home).toContain("Event");
  expect(home).toContain("Person");
  expect(home).toContain("ItemList");

  const festival = await typesFor("/festival-rantau-2027");
  expect(festival).toContain("Event");
  expect(festival).toContain("FAQPage");
  expect(festival).toContain("BreadcrumbList");

  const faq = await typesFor("/faq");
  expect(faq).toContain("FAQPage");

  const glossary = await typesFor("/glossary");
  expect(glossary).toContain("DefinedTermSet");

  const chapter = await typesFor("/chapters/midlands");
  expect(chapter).toContain("Place");
  expect(chapter).toContain("Person");
  expect(chapter).toContain("BreadcrumbList");

  const history = await typesFor("/history");
  expect(history).toContain("BreadcrumbList");

  const committee = await typesFor("/committee");
  expect(committee).toContain("Person");
  expect(committee).toContain("ItemList");
  expect(committee).toContain("BreadcrumbList");

  const tickets = await typesFor("/tickets");
  expect(tickets).toContain("Event");
  expect(tickets).toContain("BreadcrumbList");
});

test("the FAQ schema matches visible answers", async ({ page }) => {
  await page.goto("/faq", { waitUntil: "domcontentloaded" });
  const blocks = await page
    .locator('script[type="application/ld+json"]')
    .allTextContents();
  const faqNodes = blocks
    .flatMap((block) => {
      const json = JSON.parse(block) as {
        "@graph"?: Array<Record<string, unknown>>;
      };
      return json["@graph"] ?? [json];
    })
    .filter((node) => node["@type"] === "FAQPage");

  expect(faqNodes.length).toBe(1);
  const node = faqNodes[0] as {
    mainEntity: Array<{
      name: string;
      acceptedAnswer: { text: string };
    }>;
  };
  expect(node.mainEntity.length).toBeGreaterThan(10);

  for (const question of node.mainEntity.slice(0, 5)) {
    const item = page
      .locator(".faq-item")
      .filter({ hasText: question.name })
      .first();
    await expect(item).toHaveCount(1);
    await item.locator("summary").click();
    await expect(item).toContainText(question.acceptedAnswer.text);
  }
});

test("the event schema carries the fictional dates and venue", async ({
  page,
}) => {
  await page.goto("/festival-rantau-2027", { waitUntil: "domcontentloaded" });
  const blocks = await page
    .locator('script[type="application/ld+json"]')
    .allTextContents();
  const event = blocks
    .flatMap((block) => {
      const json = JSON.parse(block) as {
        "@graph"?: Array<Record<string, unknown>>;
      };
      return json["@graph"] ?? [json];
    })
    .find((node) => node["@type"] === "Event") as {
    startDate: string;
    endDate: string;
    location: { name: string };
    offers: unknown[];
  };

  expect(event.startDate).toBe("2027-06-12T11:00:00+01:00");
  expect(event.endDate).toBe("2027-06-13T21:00:00+01:00");
  expect(event.location.name).toContain("fictional");
  expect(event.offers.length).toBe(4);
});

test("freshness and demo honesty are visible", async ({ page }) => {
  for (const route of ["/", "/festival-rantau-2027", "/faq", "/glossary"]) {
    await page.goto(route, { waitUntil: "domcontentloaded" });
    await expect(page.locator("footer")).toContainText("fictional");
    await expect(page.locator("footer")).toContainText("Last updated");
  }
  await page.goto("/faq", { waitUntil: "domcontentloaded" });
  await expect(page.locator("time")).toHaveAttribute("datetime", "2026-12-14");
});
