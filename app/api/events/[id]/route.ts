import type { NextRequest } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 300; // allow a full multi-turn call to stream

const SERVER = (
  process.env.VOXHARNESS_SERVER ||
  process.env.NEXT_PUBLIC_VOXHARNESS_SERVER ||
  "https://voxharness.onrender.com"
).replace(/\/$/, "");

// Server-only secret (NOT NEXT_PUBLIC): set in Vercel to match the token on the
// voxharness server. Sent as an Authorization header, never in the URL.
const TOKEN = process.env.VOXHARNESS_STREAM_TOKEN || "";

// Twilio call SIDs are `CA` + 32 hex; the simulator uses ids like `run_…`.
// Anything else is rejected so the proxy can't be steered at other paths.
const ID_RE = /^(CA[0-9a-fA-F]{32}|[A-Za-z0-9_-]{1,64})$/;

const SSE_HEADERS = {
  "Content-Type": "text/event-stream",
  "Cache-Control": "no-cache, no-transform",
  Connection: "keep-alive",
};

/**
 * Same-origin SSE proxy. The browser's EventSource hits /api/events/{id}; we
 * attach the secret token server-side (as a header) and pipe the upstream
 * event-stream back. The token never reaches the client.
 */
export async function GET(req: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;

  if (!ID_RE.test(id)) {
    return new Response(`data: {"type":"unknown"}\n\n`, { headers: SSE_HEADERS });
  }

  // Token goes as a query param (what the server validates); this is a
  // server-to-server call on our own infra, so it never reaches the client.
  const url = `${SERVER}/events/${encodeURIComponent(id)}${
    TOKEN ? `?token=${encodeURIComponent(TOKEN)}` : ""
  }`;

  let upstream: Response;
  try {
    upstream = await fetch(url, {
      headers: { Accept: "text/event-stream" },
      cache: "no-store",
      signal: req.signal,
    });
  } catch {
    return new Response(`data: {"type":"unknown"}\n\n`, { headers: SSE_HEADERS });
  }

  if (!upstream.ok || !upstream.body) {
    return new Response(`data: {"type":"unknown"}\n\n`, { headers: SSE_HEADERS });
  }

  return new Response(upstream.body, { headers: SSE_HEADERS });
}
