import { mayMeasure } from "@/lib/analytics-region";

export const runtime = "edge";
export const dynamic = "force-dynamic";

export function GET(request: Request) {
  const headers = { "Cache-Control": "private, no-store" };
  // Only the proxied production host should enable the public RUM beacon.
  if (new URL(request.url).hostname !== "www.shiftby.sg" ||
      !request.headers.has("cf-ray") || !mayMeasure(request.headers.get("cf-ipcountry"))) {
    return new Response(null, { status: 204, headers });
  }
  return Response.json({ token: "8a7f5625e9a4491783b63ae4ada07c0c", spa: 2 }, { headers });
}
