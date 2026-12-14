import { getSession } from "@/lib/demoCall";

/** The demo page polls this every few seconds while Mira is on the call. Returns only the call status. */
export async function GET(request: Request) {
  const id = new URL(request.url).searchParams.get("s") ?? "";
  const session = await getSession(id);
  if (!session) return Response.json({ error: "not_found" }, { status: 404, headers: { "Cache-Control": "no-store" } });
  return Response.json({ status: session.status, retries: session.retries }, { headers: { "Cache-Control": "no-store" } });
}
