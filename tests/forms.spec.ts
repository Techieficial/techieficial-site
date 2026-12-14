import { test, expect, type Page } from "@playwright/test";

type Lead = Record<string, unknown> & { email: string; tag: string; _path: string };

/** The lead the mock CRM webhook received for this email (tests run in parallel). */
async function leadFor(page: Page, email: string) {
  let lead: Lead | undefined;
  await expect
    .poll(async () => {
      const all = (await (await page.request.get("http://127.0.0.1:3999/received")).json()) as Lead[];
      lead = all.find((l) => l.email === email);
      return Boolean(lead);
    })
    .toBe(true);
  return lead!;
}

test("contact form validates, submits to the CRM webhook and thanks the visitor in place", async ({ page }) => {
  await page.goto("/contact?package=convert&services=ai-agents&size=2%20to%2010&goal=Stop%20missing%20leads");
  // No booking calendar on the contact page: calls are booked only after the interview.
  await expect(page.locator("iframe")).toHaveCount(0);
  const form = page.locator("form").filter({ has: page.getByLabel("Your name") }).first();
  await form.getByRole("button", { name: "Send message" }).click();
  await expect(form.getByLabel("Your name")).toHaveAttribute("aria-invalid", "true");
  await expect(form.getByLabel("Work email")).toHaveAttribute("aria-invalid", "true");

  const email = `test+${Date.now()}@techieficial.com`;
  await form.getByLabel("Your name").fill("Test Lead");
  await form.getByLabel("Work email").fill(email);
  await form.getByLabel(/How can we help/).fill("A question about pricing.");
  // Scoring questions are required (lib/scoring.ts).
  await form.getByRole("button", { name: "Send message" }).click();
  await expect(form.getByLabel(/When do you want this fixed/)).toHaveAttribute("aria-invalid", "true");
  await form.getByLabel(/I'm a/).selectOption("Business owner");
  await form.getByLabel(/Type of business/).selectOption("Home services");
  await form.getByLabel(/When do you want this fixed/).selectOption("In the next 3 months");
  await form.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByRole("status")).toBeVisible();
  await expect(page).toHaveURL(/\/contact/);

  const lead = await leadFor(page, email);
  expect(lead.tag).toBe("engine-builder");
  expect(lead.source).toBe("contact-form");
  expect(lead.first_name).toBe("Test");
  expect(lead.last_name).toBe("Lead");
  expect(lead.product_interest).toBe("convert");
  expect(lead.business_size).toBe("2 to 10");
  expect(lead.business_type).toBe("Home services");
  expect(lead.decision_maker).toBe("Yes");
  expect(lead.lead_timeline).toBe("Next 3 months");
  expect(lead._path).toBe("/hook");
  // Exactly the keys the CRM workflow maps (docs/CRM_SETUP.md section 3), nothing else.
  const keys = Object.keys(lead).filter((k) => k !== "_path").sort();
  expect(keys).toEqual(
    [
      "first_name", "last_name", "email", "phone", "company_name", "source", "tag",
      "business_type", "business_size", "main_goal", "budget_range", "message", "product_interest", "selected_services", "sms_consent",
      "lead_timeline", "decision_maker",
      "page_url", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term",
    ].sort(),
  );
});

test("footer newsletter signup is tagged newsletter", async ({ page }) => {
  await page.goto("/about");
  const email = `news+${Date.now()}@techieficial.com`;
  const footer = page.locator("footer");
  await footer.getByRole("textbox").first().fill(email);
  await footer.getByRole("button").filter({ hasText: /./ }).first().click();
  await expect(footer.getByRole("status")).toBeVisible();
  const lead = await leadFor(page, email);
  expect(lead.tag).toBe("newsletter");
});

test("academy waitlist is tagged academy-waitlist", async ({ page }) => {
  await page.goto("/academy#waitlist");
  const form = page.locator("#waitlist form");
  const email = `academy+${Date.now()}@techieficial.com`;
  await form.getByLabel("Your name").fill("Test Learner");
  await form.getByLabel("Work email").fill(email);
  await form.getByRole("button", { name: "Join the waitlist" }).click();
  await expect(page.locator("#waitlist").getByRole("status")).toBeVisible();
  const lead = await leadFor(page, email);
  expect(lead.tag).toBe("academy-waitlist");
});

const pick = (page: Page, question: string, answer: string) => page.getByRole("group", { name: question }).getByText(answer, { exact: true }).click();

/** Fills the interview's first step (details and screening questions). */
async function fillDetails(page: Page, email: string, screen: Record<string, string>) {
  const main = page.getByRole("main");
  await main.getByLabel("Your name").fill("Interview Test");
  await main.getByLabel("Work email").fill(email);
  await main.getByLabel("Mobile number").fill("+1 555 010 0155");
  await main.getByLabel("Business name").fill("Test Plumbing Co");
  for (const [q, a] of Object.entries(screen)) await pick(page, q, a);
  await main.getByRole("button", { name: "Start my interview" }).click();
}

const owner = {
  "What kind of business do you run?": "Home services",
  "What is your role in the business?": "Owner or partner",
  "Roughly how many calls and enquiries do you get a month?": "100 to 300",
  "When do you want this fixed?": "This month",
};

/** Runs the interview on /demo up to the questions and returns the email used. */
async function startInterview(page: Page, tag: string) {
  // Own test address, so these two form posts don't count against the other form tests' rate limit.
  await page.setExtraHTTPHeaders({ "cf-connecting-ip": `10.0.0.${tag === "hot" ? 1 : 2}` });
  await page.goto("/demo?package=AI%20Front%20Office");
  await expect(page.locator("iframe")).toHaveCount(0);
  const email = `${tag}+${Date.now()}@techieficial.com`;
  const main = page.getByRole("main");
  await main.getByRole("button", { name: "Start my interview" }).click();
  await expect(main.getByLabel("Mobile number")).toHaveAttribute("aria-invalid", "true");
  await expect(main.getByText("Please answer this question.").first()).toBeVisible();
  await fillDetails(page, email, owner);
  const lead = await leadFor(page, email);
  // Screened in: the live line is offered (or "opens soon" while no demo line is set up).
  expect(lead.tag).toBe("demo-approved");
  expect(lead.product_interest).toBe("AI Front Office");
  expect(lead.company_name).toBe("Test Plumbing Co");
  await page.getByRole("button", { name: /I've finished my call|Continue/ }).click();
  await expect(page.getByRole("heading", { name: "A few quick questions." })).toBeVisible();
  return email;
}

test("interview: a qualified lead gets the strategy-call calendar", async ({ page }) => {
  const email = await startInterview(page, "hot");
  await page.getByRole("button", { name: "See my next step" }).click();
  await expect(page.getByText("Please answer this question.").first()).toBeVisible();
  await pick(page, "Where are leads slipping away today? Pick all that apply.", "Calls go to voicemail");
  await pick(page, "Where are leads slipping away today? Pick all that apply.", "We rarely ask for reviews");
  await pick(page, "What could you invest each month to fix this?", "$1,300 to $2,500");
  await page.getByRole("button", { name: "See my next step" }).click();
  await expect(page.getByRole("heading", { name: "It looks like a fit. Let's talk." })).toBeVisible();
  const results = async () => ((await (await page.request.get("http://127.0.0.1:3999/received")).json()) as Lead[]).filter((l) => l.email === email);
  await expect.poll(async () => (await results()).map((l) => l.tag)).toContain("lead-qualified");
  const result = (await results()).find((l) => l.tag === "lead-qualified")!;
  expect(result.business_type).toBe("Home services");
  expect(String(result.message)).toContain("Qualification score: 10/10, qualified");
});

test("interview: a screened-in lead who is not a fit yet gets a thank-you and no calendar", async ({ page }) => {
  const email = await startInterview(page, "warm");
  await pick(page, "Where are leads slipping away today? Pick all that apply.", "None of these");
  await pick(page, "What could you invest each month to fix this?", "Not sure yet");
  await page.getByRole("button", { name: "See my next step" }).click();
  await expect(page.getByRole("heading", { name: "Thanks, that's everything we need." })).toBeVisible();
  await expect(page.locator("iframe")).toHaveCount(0);
  await expect
    .poll(async () => ((await (await page.request.get("http://127.0.0.1:3999/received")).json()) as Lead[]).filter((l) => l.email === email).map((l) => l.tag))
    .toContain("lead-nurture");
});

test("interview: someone just exploring never sees the live AI line", async ({ page }) => {
  await page.setExtraHTTPHeaders({ "cf-connecting-ip": "10.0.0.3" });
  await page.goto("/demo");
  const email = `explore+${Date.now()}@techieficial.com`;
  await fillDetails(page, email, { ...owner, "When do you want this fixed?": "Just exploring" });
  await expect(page.getByRole("heading", { name: "Thanks, here is your best next step." })).toBeVisible();
  await expect(page.getByRole("link", { name: /^\+?1|tel:/ })).toHaveCount(0);
  const lead = await leadFor(page, email);
  expect(lead.tag).toBe("demo-declined");
  expect(String(lead.message)).toContain("Live demo: not offered (exploring)");
});

test("free audit form is tagged audit and goes to its thank-you page", async ({ page }) => {
  await page.goto("/audit");
  const form = page.locator("form").filter({ has: page.getByLabel("Business name") });
  const email = `audit+${Date.now()}@techieficial.com`;
  await form.getByLabel("Your name").fill("Audit Test");
  await form.getByLabel("Work email").fill(email);
  await form.getByLabel("Mobile number").fill("+1 555 010 0177");
  await form.getByLabel("Business name").fill("Audit HVAC");
  await form.getByLabel(/Main city/).fill("Austin");
  await form.getByLabel(/I'm a/).selectOption("Employee");
  await form.getByLabel(/Type of business/).selectOption("Trades or contracting");
  await form.getByLabel(/When do you want this fixed/).selectOption("This month");
  await form.getByRole("button", { name: "Request my audit" }).click();
  await expect(page).toHaveURL(/\/thank-you\/audit$/);
  const lead = await leadFor(page, email);
  expect(lead.tag).toBe("audit");
  expect(lead.source).toBe("audit");
  expect(String(lead.message)).toContain("Main city: Austin");
});

test("missed-call calculator uses the v3 formula", async ({ page }) => {
  await page.goto("/tools/missed-call-calculator");
  await page.getByLabel("Calls per week").fill("50");
  await page.getByLabel(/Calls you miss/).fill("20");
  await page.getByLabel(/Answered callers who book/).fill("50");
  await page.getByLabel(/Average job value/).fill("400");
  // 50 x 4.3 x 0.2 x 0.5 x 400 = 8,600 a month, 103,200 a year.
  await expect(page.getByText("$8,600").first()).toBeVisible();
  await expect(page.getByText("$103,200")).toBeVisible();
  // "Email me this result" sends the estimate to the CRM, tagged calculator.
  const email = `calc+${Date.now()}@techieficial.com`;
  await page.locator("main").getByRole("textbox", { name: "Work email" }).fill(email);
  await page.locator("main").getByRole("button", { name: "Send it" }).click();
  await expect(page.getByText("Sent. Check your inbox.")).toBeVisible();
  const lead = await leadFor(page, email);
  expect(lead.tag).toBe("calculator");
  expect(String(lead.message)).toContain("$8,600");
});

test("call-me requests go to the call-me webhook only", async ({ request }) => {
  const email = `callme+${Date.now()}@techieficial.com`;
  const lead = { source: "demo-callme", name: "Call Me", email, phone: "+1 555 010 0100", smsConsent: true };
  expect((await request.post("/api/lead", { data: lead })).status()).toBe(400);
  expect((await request.post("/api/callme", { data: lead })).status()).toBe(200);
  const all = (await (await request.get("http://127.0.0.1:3999/received")).json()) as Lead[];
  const got = all.filter((l) => l.email === email);
  expect(got).toHaveLength(1);
  expect(got[0]._path).toBe("/callme");
  expect(got[0].tag).toBe("demo-callme");
  expect(got[0].sms_consent).toBe("Yes");
});

test("honeypot submissions are dropped silently", async ({ request }) => {
  const email = `bot+${Date.now()}@techieficial.com`;
  const res = await request.post("/api/lead", { data: { source: "newsletter", email, website: "spam" } });
  expect(res.status()).toBe(200);
  const all = (await (await request.get("http://127.0.0.1:3999/received")).json()) as Lead[];
  expect(all.some((l) => l.email === email)).toBe(false);
});

test("Team Builder recommends an offer by the v3 rules and passes the choices to booking", async ({ page }) => {
  await page.goto("/offers");
  const builder = page.locator("section").filter({ has: page.getByRole("heading", { name: "Team Builder" }) });
  const run = async (problems: string[]) => {
    for (const p of problems) await builder.getByRole("checkbox", { name: p }).click();
    await builder.getByRole("button", { name: "Next" }).click();
    await builder.getByRole("radio", { name: "2 to 10" }).click();
    await builder.getByRole("button", { name: "Next" }).click();
    await builder.getByRole("radio", { name: "No", exact: true }).click();
    await builder.getByRole("button", { name: "Next" }).click();
  };
  // Only missed calls: AI Receptionist Starter (checkout through its payment link).
  await run(["Missed calls"]);
  await expect(builder.getByRole("heading", { name: /Recommended for you: AI Receptionist Starter/ })).toBeVisible();
  await expect(builder.locator('a[href$="/payment-link/6b05af0a21a48a3872d28e4b"]')).toBeVisible();
  await builder.getByRole("button", { name: "Start again" }).click();
  // Not enough leads: AI Growth Team.
  await run(["Not enough leads"]);
  await expect(builder.getByRole("heading", { name: /Recommended for you: AI Growth Team/ })).toBeVisible();
  await builder.getByRole("button", { name: "Start again" }).click();
  // Two problems: AI Front Office, through the interview first.
  await run(["Missed calls", "No follow-up"]);
  await expect(builder.getByRole("heading", { name: /Recommended for you: AI Front Office/ })).toBeVisible();
  await builder.getByRole("link", { name: "Interview the AI team" }).click();
  await expect(page).toHaveURL(/\/demo\?package=AI(\+|%20)Front(\+|%20)Office/);
  await expect(page.getByRole("button", { name: "Start my interview" })).toBeVisible();
});

test("founding application is tagged founding-client", async ({ page }) => {
  // Its own client address, so the earlier form tests don't use up the per-address rate limit.
  await page.setExtraHTTPHeaders({ "x-forwarded-for": "203.0.113.9" });
  const res = await page.goto("/founding");
  test.skip(res?.status() === 404, "Founding offer not approved yet (siteConfig.founding)");
  const form = page.locator("#apply form");
  const email = `founding+${Date.now()}@techieficial.com`;
  await form.getByLabel("Your name").fill("Founding Test");
  await form.getByLabel("Work email").fill(email);
  await form.getByLabel(/Business name/).fill("Founding Plumbing");
  await form.getByLabel(/Staff/).selectOption("2 to 10");
  await form.getByLabel(/Calls or leads a month/).selectOption("100 to 300");
  await form.getByRole("button", { name: "Apply for a founding place" }).click();
  const lead = await leadFor(page, email);
  expect(lead.tag).toBe("founding-client");
  expect(String(lead.message)).toContain("Staff: 2 to 10");
});
