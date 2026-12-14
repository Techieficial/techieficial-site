import { demoGate } from "@/content/interview";
/**
 * Limits on the live AI demo line (owner decision, Dec 9, 2026):
 * - one live demo per phone number and per email every 30 days,
 * - at most 3 live demos a day from one IP address,
 * - at most DEMO_DAILY_CAP live demos a day in total (default 25).
 *
 * Counts live in the Cloudflare KV namespace bound as DEMO_KV (wrangler.jsonc). Without it (local dev,
 * tests, or before the namespace is created) a per-Worker-instance memory store is used, which only
 * protects within one instance, so create the KV namespace before launch.
 */

export type KV = {
  get: (key: string) => Promise<string | null>;
  put: (key: string, value: string, opts?: { expirationTtl?: number }) => Promise<void>;
};

const DAY = 86400;
const memory = new Map<string, { v: string; exp: number }>();
const memKV: KV = {
  async get(key) {
    const hit = memory.get(key);
    if (!hit) return null;
    if (hit.exp < Date.now()) {
      memory.delete(key);
      return null;
    }
    return hit.v;
  },
  async put(key, value, opts) {
    if (memory.size > 20000) memory.clear();
    memory.set(key, { v: value, exp: Date.now() + (opts?.expirationTtl ?? DAY) * 1000 });
  },
};

export async function store(): Promise<KV> {
  try {
    const { getCloudflareContext } = await import("@opennextjs/cloudflare");
    const kv = (getCloudflareContext().env as unknown as Record<string, KV | undefined>).DEMO_KV;
    if (kv) return kv;
  } catch {}
  return memKV;
}

/** For tests only. */
export function resetDemoMemory() {
  memory.clear();
}

const dayKey = () => new Date().toISOString().slice(0, 10);

export type LimitResult = { ok: true } | { ok: false; reason: "used" | "full" };

/** Checks the limits and, when allowed, records this demo. */
export async function claimDemo(input: { phone?: string; email: string; ip?: string | null }): Promise<LimitResult> {
  const kv = await store();
  const digits = (input.phone ?? "").replace(/\D/g, "");
  // The owner's test numbers skip the limits (content/interview.ts demoGate.testPhones).
  if (digits && demoGate.testPhones.some((p) => p.replace(/\D/g, "") === digits)) return { ok: true };
  const keys = [digits && `demo:phone:${digits}`, `demo:email:${input.email.toLowerCase()}`].filter(Boolean) as string[];
  for (const k of keys) if (await kv.get(k)) return { ok: false, reason: "used" };

  const cap = Math.max(1, Number(process.env.DEMO_DAILY_CAP) || 25);
  const totalKey = `demo:day:${dayKey()}`;
  const total = Number(await kv.get(totalKey)) || 0;
  if (total >= cap) return { ok: false, reason: "full" };

  const ipKey = input.ip ? `demo:ip:${input.ip}:${dayKey()}` : "";
  const fromIp = ipKey ? Number(await kv.get(ipKey)) || 0 : 0;
  if (fromIp >= 3) return { ok: false, reason: "used" };

  await Promise.all([
    ...keys.map((k) => kv.put(k, "1", { expirationTtl: 30 * DAY })),
    kv.put(totalKey, String(total + 1), { expirationTtl: 2 * DAY }),
    ipKey ? kv.put(ipKey, String(fromIp + 1), { expirationTtl: 2 * DAY }) : Promise.resolve(),
  ]);
  return { ok: true };
}

/** The live demo number, server-side only so it never ships in the page code. */
export function demoLine() {
  const v = (process.env.DEMO_PHONE || process.env.NEXT_PUBLIC_DEMO_PHONE || "").trim();
  return v || undefined;
}
