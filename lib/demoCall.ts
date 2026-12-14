import { store } from "./demoLimits";

/**
 * Live demo call state (owner decision, Dec 14, 2026): an approved visitor gets a call from Mira, the CRM's
 * demo voice agent, and the demo page follows the call. The page polls /api/demo-status with its session id;
 * the CRM tells /api/demo-event when the call ends or a strategy call is booked.
 *
 * Kept in DEMO_KV for a day. The session id is random and holds no personal details in the URL.
 */

export type CallStatus = "calling" | "ended" | "booked";
export type DemoSession = {
  status: CallStatus;
  tier: "Hot" | "Warm";
  retries: number;
  /** Who to send to the CRM again on a retry (never returned to the browser). */
  contact: { first: string; last: string; email: string; phone: string };
  outcome?: string;
  startedAt: number;
};

const TTL = 86400;
const sKey = (id: string) => `demo:s:${id}`;
const pKey = (digits: string) => `demo:p:${digits}`;
export const phoneDigits = (phone = "") => phone.replace(/\D/g, "");

export function newSessionId() {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

export async function startSession(id: string, session: Omit<DemoSession, "status" | "retries" | "startedAt">) {
  const kv = await store();
  const full: DemoSession = { ...session, status: "calling", retries: 0, startedAt: Date.now() };
  await kv.put(sKey(id), JSON.stringify(full), { expirationTtl: TTL });
  const digits = phoneDigits(session.contact.phone);
  if (digits) await kv.put(pKey(digits), id, { expirationTtl: TTL });
}

export async function getSession(id: string): Promise<DemoSession | null> {
  if (!/^[a-f0-9]{32}$/.test(id)) return null;
  const raw = await (await store()).get(sKey(id));
  if (!raw) return null;
  try {
    return JSON.parse(raw) as DemoSession;
  } catch {
    return null;
  }
}

export async function saveSession(id: string, session: DemoSession) {
  await (await store()).put(sKey(id), JSON.stringify(session), { expirationTtl: TTL });
}

/**
 * Finds the session by phone number. The CRM may store the number with or without the country code,
 * so the last 10 digits are tried as well.
 */
export async function sessionIdForPhone(phone: string) {
  const kv = await store();
  const digits = phoneDigits(phone);
  if (!digits) return null;
  return (await kv.get(pKey(digits))) ?? (digits.length === 10 ? await kv.get(pKey(`1${digits}`)) : null) ?? (digits.length === 11 && digits.startsWith("1") ? await kv.get(pKey(digits.slice(1))) : null);
}

/** Booked wins over ended: once booked, a later "ended" event never moves the page back. */
export function nextStatus(current: CallStatus, event: "ended" | "booked"): CallStatus {
  if (current === "booked" || event === "booked") return "booked";
  return "ended";
}
