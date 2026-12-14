import { getSession, saveSession } from "@/lib/demoCall";

/**
 * "Didn't get the call? Call me again": one retry per demo (every call costs money).
 * Sends the visitor to the CRM again with the tag demo-call-retry, which starts Mira's call workflow again.
 */
export async function POST(request: Request) {
  let id = "";
  try {
    id = String(((await request.json()) as { s?: unknown }).s ?? "");
  } catch {}
  const session = await getSession(id);
  if (!session) return Response.json({ error: "not_found" }, { status: 404 });
  if (session.status !== "calling" || session.retries >= 1) return Response.json({ error: "retry_used" }, { status: 409 });
  // Give the first call a fair chance before trying again.
  if (Date.now() - session.startedAt < 60_000) return Response.json({ error: "too_soon" }, { status: 425 });

  const webhook = process.env.CRM_WEBHOOK_URL;
  if (!webhook) return Response.json({ error: "not_configured" }, { status: 503 });
  const c = session.contact;
  const res = await fetch(webhook, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      first_name: c.first,
      last_name: c.last,
      email: c.email,
      phone: c.phone,
      source: "demo-interview",
      tag: "demo-call-retry",
      message: "Live demo: visitor asked Mira to call again (no call received)",
    }),
  });
  if (!res.ok) return Response.json({ error: "delivery_failed" }, { status: 502 });
  await saveSession(id, { ...session, retries: session.retries + 1, startedAt: Date.now() });
  return Response.json({ ok: true });
}
