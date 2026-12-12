import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
});

test("chapter explorer updates the readout", async ({ page }) => {
  await page.getByRole("button", { name: "Midlands", exact: true }).first().click();
  await expect(page.locator("#chapter-name")).toHaveText("Midlands");
  await expect(page.locator("#chapter-body")).toContainText("family programme");
  await expect(
    page.getByRole("button", { name: "Midlands", exact: true }).first(),
  ).toHaveAttribute("aria-pressed", "true");
});

test("committee filter hides other chapters and updates the count", async ({
  page,
}) => {
  const committee = page.locator("#committee");
  await committee.scrollIntoViewIfNeeded();
  await committee.getByRole("button", { name: "Midlands", exact: true }).click();
  await expect(page.locator("#committee-count")).toContainText("1 member");
  await expect(page.locator(".member:visible")).toHaveCount(1);
  await committee.getByRole("button", { name: "All 8", exact: true }).click();
  await expect(page.locator(".member:visible")).toHaveCount(8);
});

test("countdown can be paused and resumed", async ({ page }) => {
  const countdown = page.locator(".countdown-card");
  await countdown.scrollIntoViewIfNeeded();
  await expect(countdown.locator("[data-cd='secs']")).toHaveText(/^\d{2}$/);
  const toggle = countdown.locator(".countdown-card__pause");
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-pressed", "true");
  await expect(toggle).toContainText("Resume");
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-pressed", "false");
});

test("venue zones change the detail and the night preview", async ({ page }) => {
  const venue = page.locator("#venue");
  await venue.scrollIntoViewIfNeeded();
  await venue.locator(".zone").filter({ hasText: "Pasar Malam" }).click();
  await expect(page.locator("#zone-title")).toHaveText("Pasar Malam");
  await expect(venue).toHaveAttribute("data-light", "night");
  await expect(venue.locator(".venue__light-note")).toContainText(
    "Pasar Malam preview",
  );
  await venue.getByRole("button", { name: "11:00" }).click();
  await expect(venue).toHaveAttribute("data-light", "day");
});

test("programme tabs support click and arrow keys", async ({ page }) => {
  const programme = page.locator("#programme");
  await programme.scrollIntoViewIfNeeded();
  await programme.getByRole("tab", { name: "Sunday 13 June" }).click();
  await expect(programme.locator("#festival-panel-1")).toBeVisible();
  await expect(
    programme.getByRole("tab", { name: "Sunday 13 June" }),
  ).toHaveAttribute("aria-selected", "true");

  await programme.getByRole("tab", { name: "Sunday 13 June" }).press("ArrowRight");
  await expect(
    programme.getByRole("tab", { name: "Saturday 12 June" }),
  ).toHaveAttribute("aria-selected", "true");
});

test("a programme event can be saved, viewed and removed", async ({ page }) => {
  const programme = page.locator("#programme");
  await programme.scrollIntoViewIfNeeded();
  await programme.getByRole("button", { name: "Save" }).first().click();
  await expect(page.locator("#plan-bar")).toBeVisible();
  await expect(page.locator("[data-plan-count]")).toHaveText("1");

  await page.getByRole("button", { name: "View plan" }).click();
  const planDialog = page.locator("#plan-dialog");
  await expect(planDialog).toHaveJSProperty("open", true);
  await expect(planDialog.locator(".plan-row")).toHaveCount(1);
  await planDialog.getByRole("button", { name: /Remove/ }).click();
  await expect(planDialog.locator(".plan-row")).toHaveCount(0);
  await expect(planDialog.locator(".plan-empty")).toBeVisible();
  await planDialog.getByRole("button", { name: "Done" }).click();
  await expect(page.locator("#plan-bar")).toBeHidden();
});

test("the join dialog validates and shows a demo success state", async ({
  page,
}) => {
  await page.locator(".header-join").click();
  const dialog = page.locator("#action-dialog");
  await expect(dialog).toHaveJSProperty("open", true);
  await expect(dialog.locator("[data-panel='join']")).toBeVisible();
  await page.locator("#join-name").fill("Aina Rahman");
  await expect(page.locator("#join-name")).toHaveValue("Aina Rahman");
  await page.locator("#join-email").fill("aina@example.com");
  await expect(page.locator("#join-email")).toHaveValue("aina@example.com");
  await dialog.locator("[data-panel='join'] button[type='submit']").click();
  await expect(dialog.locator("[data-panel='join'] .form-success")).toBeVisible();
  await expect(
    dialog.locator("[data-panel='join'] .form-success p"),
  ).toContainText("No details were sent or stored");
  await dialog.locator("[data-panel='join'] .form-success button").click();
  await expect(dialog).toHaveJSProperty("open", false);
});

test("the ticket dialog calculates a family total and issues no ticket", async ({
  page,
}) => {
  await page.locator(".header-actions .btn--primary").click();
  const dialog = page.locator("#action-dialog");
  await expect(dialog).toHaveJSProperty("open", true);
  await dialog
    .locator("label.tier-option")
    .filter({ hasText: "Family pass" })
    .click();
  await dialog.getByRole("button", { name: "Remove one pass" }).click();
  await expect(dialog.locator(".modal__total strong")).toHaveText("£30");
  await dialog.getByRole("button", { name: "Generate demo pass" }).click();
  await expect(dialog.locator("[data-panel='tickets'] .form-success")).toBeVisible();
  await expect(
    dialog.locator("[data-panel='tickets'] .form-success p"),
  ).toContainText("No ticket was issued and no payment was taken");
});

test("the newsletter validates and confirms nothing was sent", async ({
  page,
}) => {
  const newsletter = page.locator(".newsletter");
  await newsletter.scrollIntoViewIfNeeded();
  await page.locator("#newsletter-name").fill("Aina");
  await page.locator("#newsletter-email").fill("aina@example.com");
  await newsletter.getByRole("button", { name: "Keep me posted" }).click();
  await expect(page.locator(".newsletter__status")).toContainText(
    "nothing was sent or stored",
  );
});

test("the glossary popover opens and returns focus", async ({ page }) => {
  const gloss = page.locator(".hero .gloss").first();
  await gloss.click();
  const popover = page.locator("#glossary-pop");
  await expect(popover).toBeVisible();
  await expect(popover.locator(".glossary-pop__term")).toHaveText("merantau");
  await popover.getByRole("button", { name: "Close definition" }).click();
  await expect(popover).toBeHidden();
  await expect(gloss).toBeFocused();
});

test("the photo viewer opens and returns focus to the photo", async ({
  page,
}) => {
  const photo = page.locator(".hero .photo-open").first();
  await photo.click();
  const dialog = page.locator("#photo-dialog");
  await expect(dialog).toHaveJSProperty("open", true);
  await expect(dialog.locator(".photo-dialog__caption")).toContainText(
    "Malaysian community",
  );
  await dialog.getByRole("button", { name: "Close image" }).click();
  await expect(dialog).toHaveJSProperty("open", false);
  await expect(photo).toBeFocused();
});

test("demo social links show a toast and do not navigate", async ({ page }) => {
  await page.locator("footer .footer__social a").first().click();
  await expect(page.locator("#toast")).toContainText("fictional");
  await expect(page).toHaveURL(/\/$/);
});

test("the mobile menu opens, lists six links and closes", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/", { waitUntil: "networkidle" });
  const toggle = page.locator(".menu-toggle");
  await toggle.click();
  const menu = page.locator("#mobile-menu");
  await expect(menu).toHaveJSProperty("open", true);
  await expect(menu.locator(".mobile-nav a:visible")).toHaveCount(6);
  await menu.getByRole("button", { name: "Close menu" }).click();
  await expect(menu).toHaveJSProperty("open", false);
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
});
