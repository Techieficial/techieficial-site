import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { gateDemo, screenTier } from "@/lib/demoGate";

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
const LEAD = { source: "interview", name: "Test Owner", email: "owner@shop.test", phone: "+14155550100", company: "Test Plumbing", answers: fit, callConsent: true, localHour: 10 };

describe("screenTier", () => {
  it("is Hot for a core niche that wants it soon with real volume, Warm otherwise", () => {
    expect(screenTier(fit)).toBe("Hot"); // 2 + 1 + 2
    expect(screenTier({ ...fit, "When do you want this fixed?": "In the next 3 months" })).toBe("Warm"); // 2 + 1 + 1
    expect(screenTier({ ...fit, "Roughly how many calls and enquiries do you get a month?": "100 to 300", "When do you want this fixed?": "In the next 3 months" })).toBe("Hot");
    expect(screenTier({ ...fit, "What kind of business do you run?": "Other local service business" })).toBe("Warm");
  });
});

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

  it("starts a Mira call only for a screened visitor, once per phone and email, and never sends the number", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch").mockImplementation(async () => new Response("ok"));
    const h = await handler();
    const first = await h(post(LEAD), "lead");
    const body = (await first.json()) as { demo: { call: { session: string } } };
    expect(body.demo.call.session).toMatch(/^[a-f0-9]{32}$/);
    expect(JSON.stringify(body)).not.toContain("6015550100");
    const sent = JSON.parse(String((fetchMock.mock.calls.at(-1)![1] as RequestInit).body));
    expect(sent).toMatchObject({ tag: "demo-call-hot", lead_tier: "Hot", call_consent: "true" });
    expect(sent.call_consent_date).not.toBe("");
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
  it("shows the demo line instead of calling at night or for a non-US number", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch").mockImplementation(async () => new Response("ok"));
    const h = await handler();
    const night = await h(post({ ...LEAD, localHour: 22 }), "lead");
    expect(await night.json()).toEqual({ ok: true, demo: { phone: "+16015550100", afterHours: true } });
    expect(sentTag(fetchMock)).toBe("demo-approved");
    const uk = await h(post({ ...LEAD, email: "uk@shop.test", phone: "+447700900123" }), "lead");
    expect(await uk.json()).toEqual({ ok: true, demo: { phone: "+16015550100", afterHours: true } });
  });
  it("stops at the daily cap", async () => {
    vi.spyOn(globalThis, "fetch").mockImplementation(async () => new Response("ok"));
    const h = await handler();
    for (const n of [1, 2]) await h(post({ ...LEAD, email: `o${n}@shop.test`, phone: `+1415555010${n}` }), "lead");
    const res = await h(post({ ...LEAD, email: "o3@shop.test", phone: "+14155550109" }), "lead");
    expect(await res.json()).toEqual({ ok: true, demo: { reason: "full" } });
  });
});

describe("demo call status", () => {
  beforeEach(() => {
    vi.stubEnv("CRM_WEBHOOK_URL", "https://crm.test/hook");
    vi.stubEnv("TURNSTILE_SECRET_KEY", "");
    vi.stubEnv("DEMO_PHONE", "+16015550100");
    vi.stubEnv("DEMO_EVENT_KEY", "k1");
  });
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  async function start(phone = "+14155550177") {
    vi.spyOn(globalThis, "fetch").mockImplementation(async () => new Response("ok"));
    vi.resetModules();
    (await import("@/lib/demoLimits")).resetDemoMemory();
    const { handleLead } = await import("@/lib/leadHandler");
    const res = await handleLead(post({ ...LEAD, email: `${phone.slice(-4)}@shop.test`, phone }), "lead");
    const { demo } = (await res.json()) as { demo: { call: { session: string } } };
    const status = (await import("@/app/api/demo-status/route")).GET;
    const event = (await import("@/app/api/demo-event/route")).POST;
    const read = async () => (await (await status(new Request(`http://localhost/api/demo-status?s=${demo.call.session}`))).json()) as { status: string };
    const send = (q: string, body: object) => event(new Request(`http://localhost/api/demo-event?${q}`, { method: "POST", body: JSON.stringify(body) }));
    return { read, send };
  }

  it("follows the call: calling, then ended when the CRM reports it (phone matched without the +1)", async () => {
    const { read, send } = await start();
    expect((await read()).status).toBe("calling");
    expect((await send("event=ended&key=wrong", { phone: "+14155550177" })).status).toBe(403);
    expect((await read()).status).toBe("calling");
    await send("event=ended&key=k1", { phone: "4155550177", customData: { outcome: "Qualified follow-up" } });
    expect((await read()).status).toBe("ended");
  });
  it("shows booked when the outcome is Booked, and a later ended event does not undo it", async () => {
    const { read, send } = await start("+14155550188");
    await send("event=ended&key=k1", { phone: "+14155550188", customData: { outcome: "Booked" } });
    expect((await read()).status).toBe("booked");
    await send("event=ended&key=k1", { phone: "+14155550188" });
    expect((await read()).status).toBe("booked");
  });
});
