import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { gateDemo } from "@/lib/demoGate";

const fit = {
  "What kind of business do you run?": "Home services",
  "What is your role in the business?": "Owner or partner",
  "Roughly how many calls and enquiries do you get a month?": "30 to 99",
  "When do you want this fixed?": "This month",
};

describe("gateDemo", () => {
  it("gives the live demo to an owner or manager of a fitting business who wants it fixed", () => {
    expect(gateDemo(fit)).toEqual({ pass: true });
    expect(gateDemo({ ...fit, "What is your role in the business?": "Manager", "When do you want this fixed?": "In the next 3 months" })).toEqual({ pass: true });
  });
  it("sends agencies to the partner program and students away from the live line", () => {
    expect(gateDemo({ ...fit, "What is your role in the business?": "Agency or freelancer" })).toEqual({ pass: false, reason: "agency" });
    expect(gateDemo({ ...fit, "What is your role in the business?": "Student or just curious about AI" })).toEqual({ pass: false, reason: "curious" });
  });
  it("holds back staff, non-service businesses, very low volume and people just exploring", () => {
    expect(gateDemo({ ...fit, "What is your role in the business?": "Staff member" })).toEqual({ pass: false, reason: "fit" });
    expect(gateDemo({ ...fit, "What kind of business do you run?": "Something else" })).toEqual({ pass: false, reason: "fit" });
    expect(gateDemo({ ...fit, "Roughly how many calls and enquiries do you get a month?": "Under 30" })).toEqual({ pass: false, reason: "fit" });
    expect(gateDemo({ ...fit, "When do you want this fixed?": "Just exploring" })).toEqual({ pass: false, reason: "exploring" });
    expect(gateDemo({})).toEqual({ pass: false, reason: "fit" });
  });
});

const post = (body: unknown) => new Request("http://localhost/api/lead", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
const LEAD = { source: "interview", name: "Test Owner", email: "owner@shop.test", phone: "+14155550100", company: "Test Plumbing", answers: fit };

async function handler() {
  vi.resetModules();
  return (await import("@/lib/leadHandler")).handleLead;
}
const sentTag = (fetchMock: ReturnType<typeof vi.spyOn>) => JSON.parse(String((fetchMock.mock.calls.at(-1)![1] as RequestInit).body)).tag;

describe("live demo on /api/lead", () => {
  beforeEach(() => {
    vi.stubEnv("CRM_WEBHOOK_URL", "https://crm.test/hook");
    vi.stubEnv("TURNSTILE_SECRET_KEY", "");
    vi.stubEnv("DEMO_PHONE", "+16015550100");
    vi.stubEnv("DEMO_DAILY_CAP", "2");
  });
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  it("returns the demo line only to a screened visitor, once per phone and email", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch").mockImplementation(async () => new Response("ok"));
    const h = await handler();
    const first = await h(post(LEAD), "lead");
    expect(await first.json()).toEqual({ ok: true, demo: { phone: "+16015550100" } });
    expect(sentTag(fetchMock)).toBe("demo-approved");
    const again = await h(post({ ...LEAD, email: "other@shop.test" }), "lead");
    expect(await again.json()).toEqual({ ok: true, demo: { reason: "used" } });
    expect(sentTag(fetchMock)).toBe("demo-used");
  });
  it("never sends the number to someone who is not a fit, and tags them for nurture", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch").mockImplementation(async () => new Response("ok"));
    const res = await (await handler())(post({ ...LEAD, answers: { ...fit, "When do you want this fixed?": "Just exploring" } }), "lead");
    const body = await res.json();
    expect(body).toEqual({ ok: true, demo: { reason: "exploring" } });
    expect(JSON.stringify(body)).not.toContain("6015550100");
    expect(sentTag(fetchMock)).toBe("demo-declined");
  });
  it("stops at the daily cap", async () => {
    vi.spyOn(globalThis, "fetch").mockImplementation(async () => new Response("ok"));
    const h = await handler();
    for (const n of [1, 2]) await h(post({ ...LEAD, email: `o${n}@shop.test`, phone: `+1415555010${n}` }), "lead");
    const res = await h(post({ ...LEAD, email: "o3@shop.test", phone: "+14155550109" }), "lead");
    expect(await res.json()).toEqual({ ok: true, demo: { reason: "full" } });
  });
});
