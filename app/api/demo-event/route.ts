import { getSession, nextStatus, saveSession, sessionIdForPhone } from "@/lib/demoCall";

/**
 * Called by CRM workflows (Dec 14, 2026):
 * - "Website | Demo call ended" (Mira's call-end workflow): ?event=ended
 * - "Website | Demo booked to site" (strategy call booked): ?event=booked
 * The CRM webhook sends the contact's details; the phone number finds the visitor's demo session.
 * When DEMO_EVENT_KEY is set (Cloudflare secret), the request must carry it as ?key=.
 */
type Body = Record<string, unknown> & { customData?: Record<string, unknown>; contact?: Record<string, unknown> };

const pick = (b: Body, k: string) => {
  const v = b.customData?.[k] ?? b[k] ?? b.contact?.[k];
  return typeof v === "string" ? v : "";
};

export async function POST(request: Request) {
  const url = new URL(request.url);
  const key = process.env.DEMO_EVENT_KEY;
  if (key && url.searchParams.get("key") !== key) return Response.json({ error: "forbidden" }, { status: 403 });

  let body: Body = {};
  try {
    const text = await request.text();
    if (text.length > 64 * 1024) return Response.json({ error: "too_large" }, { status: 413 });
    body = text ? (JSON.parse(text) as Body) : {};
  } catch {
    return Response.json({ error: "invalid_json" }, { status: 400 });
  }

  const raw = url.searchParams.get("event") ?? pick(body, "event");
  const outcome = pick(body, "outcome") || pick(body, "last_call_outcome");
  // A call that ended with the outcome "Booked" counts as booked too.
  const event: "ended" | "booked" | null = raw === "booked" || /^booked$/i.test(outcome.trim()) ? "booked" : raw === "ended" ? "ended" : null;
  if (!event) return Response.json({ error: "unknown_event" }, { status: 400 });

  const phone = pick(body, "phone");
  const id = phone ? await sessionIdForPhone(phone) : null;
  const session = id ? await getSession(id) : null;
  // Nothing to update (no live demo for this number): answer 200 so the CRM does not retry.
  if (!id || !session) return Response.json({ ok: true, matched: false });

  await saveSession(id, { ...session, status: nextStatus(session.status, event), outcome: outcome || session.outcome });
  return Response.json({ ok: true, matched: true });
}
