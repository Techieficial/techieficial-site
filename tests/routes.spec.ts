import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { allRoutes, ownViolations } from "./helpers";

test("every route: 200, one H1, title, description, canonical, no serious a11y issues", async ({ page, request }) => {
  test.setTimeout(240_000);
  const routes = await allRoutes(request);
  expect(routes.length).toBeGreaterThan(20);
  // Fade-in animations would make axe measure half-faded text; reduced motion shows the final state at once.
  await page.emulateMedia({ reducedMotion: "reduce" });
  const failures: string[] = [];

  for (const path of routes) {
    const res = await page.goto(path, { waitUntil: "load" });
    if (res?.status() !== 200) failures.push(`${path}: status ${res?.status()}`);
    const h1 = await page.locator("h1").count();
    if (h1 !== 1) failures.push(`${path}: ${h1} h1 elements`);
    const title = await page.title();
    if (!title || title.length > 60) failures.push(`${path}: bad title "${title}"`);
    const desc = await page.locator('meta[name="description"]').getAttribute("content");
    if (!desc || desc.length > 160) failures.push(`${path}: bad description`);
    if (!path.startsWith("/thank-you")) {
      const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
      if (!canonical) failures.push(`${path}: no canonical`);
    }
    const axe = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
    for (const v of ownViolations(axe.violations).filter((v) => v.impact === "serious" || v.impact === "critical")) {
      failures.push(`${path}: axe ${v.id} (${v.impact}) x${v.nodes.length}: ${v.nodes[0]?.target.join(" ")}`);
    }
  }
  expect(failures, failures.join("\n")).toEqual([]);
});

test("unknown URL shows the custom 404", async ({ page }) => {
  const res = await page.goto("/this-page-does-not-exist");
  expect(res?.status()).toBe(404);
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.getByRole("link", { name: "Pricing" }).last()).toBeVisible();
});

test("robots, sitemap, llms.txt and manifest are served", async ({ request }) => {
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain("Disallow: /api/");
  expect(robots).toContain("sitemap.xml");
  expect((await request.get("/llms.txt")).status()).toBe(200);
  expect((await request.get("/manifest.webmanifest")).status()).toBe(200);
});

test("W-T2 1.4: case-study and tradies URLs redirect; dental and med spa is unpublished", async ({ request }) => {
  for (const [from, to] of [
    ["/case-studies", /\/work$/],
    ["/case-studies/arc-london", /\/work\/arc-london$/],
    ["/industries/tradies", /\/industries\/trades$/],
  ] as const) {
    const res = await request.get(from, { maxRedirects: 0 });
    expect(res.status(), from).toBe(301);
    expect(res.headers()["location"], from).toMatch(to);
  }
  expect((await request.get("/industries/dental-medspa", { maxRedirects: 0 })).status()).toBe(404);
  for (const path of ["/sitemap.xml", "/llms.txt"]) {
    expect((await (await request.get(path)).text()).toLowerCase(), path).not.toMatch(/dental|med spa|medspa/);
  }
});

test("industry pages: answer-first summary, AI disclosure and the 2 shared FAQs", async ({ page }) => {
  for (const slug of ["home-services", "trades", "rental-agents", "gyms", "legal"]) {
    await page.goto(`/industries/${slug}`);
    // The answer-first summary is the hero's lead line (Page System v4).
    await expect(page.locator("main p").filter({ hasText: /^Techieficial gives/ }).first(), slug).toBeVisible();
    await expect(page.getByText("tells every caller it's an AI assistant at the start of the call"), slug).toBeVisible();
    await expect(page.getByText("Do I have to switch software?"), slug).toBeVisible();
    await expect(page.getByText("What if it can't help?"), slug).toBeVisible();
  }
});

test("founding page is noindex and left out of the sitemap", async ({ page, request }) => {
  const res = await page.goto("/founding");
  expect((await (await request.get("/sitemap.xml")).text())).not.toContain("/founding");
  test.skip(res?.status() === 404, "Founding offer not approved yet (siteConfig.founding)");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
});

test("the old AI Agents service page permanently redirects to the AI Team", async ({ request }) => {
  const res = await request.get("/services/ai-agents", { maxRedirects: 0 });
  expect(res.status()).toBe(301);
  expect(res.headers()["location"]).toMatch(/\/ai-team$/);
});

test("AI Team page lists 4 AI employees that each have a profile", async ({ page }) => {
  await page.goto("/ai-team");
  const links = page.getByRole("link", { name: /View profile/ });
  await expect(links).toHaveCount(4);
  for (const slug of ["receptionist", "lead-responder", "follow-up-agent", "reviews-agent"]) {
    const res = await page.request.get(`/ai-team/${slug}`);
    expect(res.status(), slug).toBe(200);
  }
});

test("Pricing permanently redirects to Offers, and every product page exists", async ({ request }) => {
  const res = await request.get("/pricing", { maxRedirects: 0 });
  expect(res.status()).toBe(301);
  expect(res.headers()["location"]).toMatch(/\/offers$/);
  for (const slug of ["ai-front-office", "ai-growth-team", "ai-receptionist-starter", "crm-workspace", "missed-call-text-back", "ai-receptionist-playbook"]) {
    expect((await request.get(`/offers/${slug}`)).status(), slug).toBe(200);
  }
});

test("checkout products link to their own payment link; $3,000+ products only offer a call", async ({ page }) => {
  const links: Record<string, string> = {
    "ai-receptionist-starter": "6b05af0a21a48a3872d28e4b",
    "crm-workspace": "6b05aee6906a8b62055d9462",
    "missed-call-text-back": "6b05aec4906a8b62055d9461",
    "ai-receptionist-playbook": "6b05ae96906a8b62055d945e",
  };
  for (const [slug, id] of Object.entries(links)) {
    await page.goto(`/offers/${slug}`);
    await expect(page.getByText("Checkout opens soon"), slug).toHaveCount(0);
    await expect(page.locator(`a[href$="/payment-link/${id}"]`).first(), slug).toBeVisible();
  }
  await page.goto("/offers/ai-front-office");
  await expect(page.getByRole("link", { name: /Interview the AI team/ }).first()).toBeVisible();
  await expect(page.getByText("Checkout opens soon")).toHaveCount(0);
});
