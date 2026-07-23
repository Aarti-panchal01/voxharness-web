import type { NextRequest } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const SERVER = (
  process.env.VOXHARNESS_SERVER ||
  process.env.NEXT_PUBLIC_VOXHARNESS_SERVER ||
  "https://voxharness.onrender.com"
).replace(/\/$/, "");

// Server-only secret (NOT NEXT_PUBLIC): set this in Vercel to match the token
// on the voxharness server, and the browser can stream real calls without ever
// seeing the secret. Without it, upstream returns 403 and the client falls back
// to the built-in simulator.
const TOKEN = process.env.VOXHARNESS_STREAM_TOKEN || "";

/**
 * Same-origin SSE proxy. The browser's EventSource hits /api/events/{id}; we
 * attach the secret token server-side and pipe the upstream event-stream back.
 */
export async function GET(_req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const url = `${SERVER}/events/${encodeURIComponent(id)}${
    TOKEN ? `?token=${encodeURIComponent(TOKEN)}` : ""
  }`;

  const sseHeaders = {
    "Content-Type": "text/event-stream",
    "Cache-Control": "no-cache, no-transform",
    Connection: "keep-alive",
  };

  let upstream: Response;
  try {
    upstream = await fetch(url, { headers: { Accept: "text/event-stream" }, cache: "no-store" });
  } catch {
    return new Response(`data: {"type":"unknown"}\n\n`, { headers: sseHeaders });
  }

  if (!upstream.ok || !upstream.body) {
    // 403 (missing/wrong token), 404, cold start, etc. — tell the client to fall back.
    return new Response(`data: {"type":"unknown"}\n\n`, { headers: sseHeaders });
  }

  return new Response(upstream.body, { headers: sseHeaders });
}
