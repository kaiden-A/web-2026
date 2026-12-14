import { expect, test } from "@playwright/test";

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("the home page keeps every fact and the demo notice", async ({
    page,
  }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await expect(page.locator("h1")).toContainText("Far from home");
    await expect(page.locator("body")).toContainText("5,800");
    await expect(page.locator("body")).toContainText("Festival Rantau 2027");
    await expect(page.locator("body")).toContainText("Riverside Fields");
    await expect(page.locator("body")).toContainText(
      "Demo content — fictional organisation",
    );
  });

  test("the festival page keeps its programme and tickets", async ({ page }) => {
    await page.goto("/festival-rantau-2027", {
      waitUntil: "domcontentloaded",
    });
    await expect(page.locator("h1")).toContainText("13 states");
    await expect(page.locator("body")).toContainText("Saturday 12 June");
    await expect(page.locator("body")).toContainText("Sunday 13 June");
    await expect(page.locator("body")).toContainText("Early bird");
    await expect(page.locator("body")).toContainText("£30");
  });
});

test.describe("responsive layout", () => {
  const viewports = [
    { width: 320, height: 800 },
    { width: 390, height: 844 },
    { width: 768, height: 1024 },
    { width: 1280, height: 800 },
    { width: 1440, height: 900 },
    { width: 1920, height: 1080 },
  ];

  for (const viewport of viewports) {
    test(`no horizontal overflow at ${viewport.width}px`, async ({ page }) => {
      await page.setViewportSize(viewport);
      for (const path of [
        "/",
        "/history",
        "/festival-rantau-2027",
        "/tickets",
        "/committee",
        "/faq",
      ]) {
        await page.goto(path, { waitUntil: "networkidle" });
        const overflow = await page.evaluate(() => ({
          scrollWidth: document.documentElement.scrollWidth,
          clientWidth: document.documentElement.clientWidth,
        }));
        expect(
          overflow.scrollWidth,
          `${path} at ${viewport.width}px`,
        ).toBeLessThanOrEqual(overflow.clientWidth + 1);
      }
    });
  }
});
