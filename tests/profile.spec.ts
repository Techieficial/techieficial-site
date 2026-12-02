import { expect, test } from "@playwright/test";

// AI employee pages (docs/design/PAGE_SYSTEM_V4.md): the story stage, the rule switches and the page parts.

test("AI employee page: the story stage follows the chapter on screen", async ({ page, isMobile }) => {
  test.skip(isMobile, "the pinned stage is for wide screens; small screens show each chapter's piece inline");
  await page.goto("/ai-team/lead-responder");
  const story = page.locator(".story");
  await expect(story).toHaveAttribute("data-s0", "");

  await page.locator('[data-chapter="3"]').evaluate((el) => {
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo(0, top - window.innerHeight / 2 + 30);
  });
  await expect(page.locator('[data-chapter="3"]')).toHaveAttribute("data-on", "true");
  await expect(story).toHaveAttribute("data-s3", "");
  await expect.poll(() => story.evaluate((el) => el.hasAttribute("data-s4"))).toBe(false);
  await expect(page.locator(".story-stage").getByText("Booked", { exact: true })).toBeVisible();
});

test("AI employee page: the take-over switch says who is replying", async ({ page }) => {
  await page.goto("/ai-team/lead-responder");
  const takeOver = page.getByRole("switch", { name: "Take over this conversation" });
  await takeOver.scrollIntoViewIfNeeded();
  await expect(takeOver).toHaveAttribute("aria-checked", "false");
  await expect(page.getByText("The AI is replying.")).toBeVisible();
  await takeOver.click();
  await expect(takeOver).toHaveAttribute("aria-checked", "true");
  await expect(page.getByText("You're replying. The AI has stepped back.")).toBeVisible();
});

test("AI employee page: every profile has its phone, its story, onboarding steps and a price", async ({ page }) => {
  for (const slug of ["receptionist", "lead-responder", "follow-up-agent", "reviews-agent"]) {
    await page.goto(`/ai-team/${slug}`);
    await expect(page.getByRole("heading", { level: 1 }), slug).toHaveCount(1);
    await expect(page.locator(".lock-note"), slug).toHaveCount(3);
    // The story: two lanes of four moments, five chapters, the stage and five rules with one working switch.
    await expect(page.locator(".endings ol"), slug).toHaveCount(2);
    await expect(page.locator(".endings ol > li"), slug).toHaveCount(8);
    await expect(page.locator("[data-chapter]"), slug).toHaveCount(5);
    await expect(page.locator(".story-stage"), slug).toHaveCount(1);
    await expect(page.locator("#rules-title"), slug).toBeVisible();
    await expect(page.getByRole("switch"), slug).toHaveCount(1);
    await expect(page.locator(".onb li"), slug).toHaveCount(4);
    await expect(page.locator("#hire-title"), slug).toBeVisible();
    await expect(page.locator("#faq-title"), slug).toBeVisible();
  }
});

test("AI employee page: each rule switch flips and says what changed", async ({ page }) => {
  for (const slug of ["receptionist", "follow-up-agent", "reviews-agent"]) {
    await page.goto(`/ai-team/${slug}`);
    const rule = page.getByRole("switch");
    await rule.scrollIntoViewIfNeeded();
    await expect(rule, slug).toHaveAttribute("aria-checked", "false");
    const status = rule.locator("xpath=following-sibling::p");
    const before = await status.innerText();
    await rule.click();
    await expect(rule, slug).toHaveAttribute("aria-checked", "true");
    await expect(status, slug).not.toHaveText(before);
  }
});
