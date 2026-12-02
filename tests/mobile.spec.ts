import { test, expect } from "@playwright/test";

test("mobile menu opens as a sheet with a AI Team accordion", async ({ page }) => {
  await page.goto("/");
  const open = page.getByRole("button", { name: "Open menu" });
  const sheet = page.locator(`#${await open.getAttribute("aria-controls")}`);
  await open.click();
  const acc = sheet.getByRole("button", { name: /AI Team/ });
  await acc.click();
  await expect(acc).toHaveAttribute("aria-expanded", "true");
  await sheet.getByRole("link", { name: /CRM automation/ }).click();
  await expect(page).toHaveURL(/marketing-automation$/);
});

test("mobile hero demo fits the screen", async ({ page }) => {
  await page.goto("/");
  const box = await page.getByRole("img", { name: /^Animation: your AI team/ }).boundingBox();
  expect(box).not.toBeNull();
  expect(box!.x).toBeGreaterThanOrEqual(0);
  expect(box!.x + box!.width).toBeLessThanOrEqual(page.viewportSize()!.width);
});

test("no horizontal scroll on key pages", async ({ page }) => {
  for (const path of ["/", "/offers", "/demo", "/ai-team/receptionist", "/contact"]) {
    await page.goto(path);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, path).toBeLessThanOrEqual(0);
    // The body clips overflow, so also check that headings and text actually fit on screen.
    const wide = await page.evaluate(() =>
      [...document.querySelectorAll("main h1, main h2, main p")]
        .filter((el) => el.getBoundingClientRect().right > window.innerWidth + 1 && !el.closest("[class*='overflow-x-auto']"))
        .map((el) => el.textContent?.slice(0, 40)),
    );
    expect(wide, path).toEqual([]);
  }
});
