import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const pages = [
  { path: "/", name: "home" },
  { path: "/history", name: "history" },
  { path: "/festival-rantau-2027", name: "festival" },
  { path: "/tickets", name: "tickets" },
  { path: "/chapters", name: "chapters" },
  { path: "/chapters/midlands", name: "chapter" },
  { path: "/committee", name: "committee" },
  { path: "/faq", name: "faq" },
  { path: "/glossary", name: "glossary" },
  { path: "/contact", name: "contact" },
];

for (const entry of pages) {
  test(`${entry.name} has no serious or critical axe violations`, async ({
    page,
  }) => {
    await page.goto(entry.path, { waitUntil: "networkidle" });
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 600) {
        window.scrollTo(0, y);
        await new Promise((resolve) => setTimeout(resolve, 40));
      }
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(400);

    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();

    const serious = results.violations.filter(
      (violation) =>
        violation.impact === "serious" || violation.impact === "critical",
    );

    expect(
      serious,
      `${entry.path} serious axe violations:\n${JSON.stringify(serious, null, 2)}`,
    ).toEqual([]);
  });
}
