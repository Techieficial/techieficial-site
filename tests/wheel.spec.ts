import { test, expect } from "@playwright/test";

const demo = (page: import("@playwright/test").Page) => page.getByRole("img", { name: /^Animation: your AI team/ });

test("hero demo shows the AI team at work and names itself an example", async ({ page }) => {
  await page.goto("/");
  await expect(demo(page)).toBeVisible();
  await expect(page.locator("#top").getByText(/^Example week\./)).toBeVisible();
});

test("hero message card appears after the demo's last scene and can be closed", async ({ page }) => {
  await page.goto("/");
  const cta = page.locator("#top").getByRole("link", { name: /Interview your AI team/ });
  await expect(cta).toBeHidden();
  await expect(cta).toBeVisible({ timeout: 40_000 });
  await expect(cta).toHaveAttribute("href", "/demo");
  await expect(page.locator("#top").getByRole("link", { name: /strategy call/ })).toHaveCount(0);
  await page.locator("#top").getByRole("button", { name: "Close" }).click();
  await expect(cta).toBeHidden();
});

test("hero shows the message card straight away with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("#top").getByRole("link", { name: /Interview your AI team/ })).toBeVisible();
});

test("hero demo holds a still picture with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const before = await demo(page).innerHTML();
  await page.waitForTimeout(2500);
  expect(await demo(page).innerHTML()).toBe(before);
});

test("homepage keeps the old one-page anchors", async ({ page }) => {
  await page.goto("/");
  for (const id of ["top", "services", "process", "problem", "academy", "faq", "start"]) {
    await expect(page.locator(`#${id}`)).toHaveCount(1);
  }
});

test("homepage has the 12 v3 sections in order", async ({ page }) => {
  await page.goto("/");
  const headings = await page.locator("main h1, main h2").allInnerTexts();
  const order = [
    "Hire an AI team that answers every lead.",
    "Follow one lead through your AI team.",
    "Most service businesses",
    "Meet your AI team.",
    "We run Techieficial on the same AI team we sell.",
    "Start where you are.",
    "Live in weeks, not months.",
    "Hear it with your own business.",
    "AI team vs the usual options.",
    "Want your people to work with AI too?",
    "Questions, answered.",
    "Your next lead is calling.",
  ];
  let last = -1;
  for (const h of order) {
    const at = headings.findIndex((x) => x.replace(/\s+/g, " ").startsWith(h));
    expect(at, h).toBeGreaterThan(last);
    last = at;
  }
});
