"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { SERVER_BASE, STREAM_TOKEN } from "@/lib/links";
import { useTestStream, type LiveTurn, type StreamState } from "@/lib/use-test-stream";

export type Source = "connecting" | "live" | "simulated";

const BASE: StreamState = {
  phase: "connecting",
  status: "running",
  turns: [],
  activeSpeaker: null,
  liveLatencyMs: 0,
  repetitionCount: 0,
  naturalness: 0,
  progress: 0,
  passed: null,
};

/** Demo/placeholder ids never correspond to a real Twilio call SID. */
function isDemoId(id: string) {
  return !id || id.startsWith("run_") || id === "demo" || id === "example";
}

/**
 * Live test state for /test/[id].
 *
 * Connects to the voxharness media server's SSE stream (`/events/{id}`) and
 * renders real turn-by-turn data as the call happens. If the id is a demo id,
 * the server is unreachable, or the call is unknown, it falls back to the
 * built-in simulator so the page is always alive. Returns the same shape as
 * `useTestStream` plus a `source` flag.
 */
export function useLiveTest(id: string): StreamState & {
  source: Source;
  start: () => void;
  reset: () => void;
} {
  const sim = useTestStream({ auto: false });
  const [live, setLive] = useState<StreamState>(BASE);
  const [source, setSource] = useState<Source>(isDemoId(id) ? "simulated" : "connecting");
  const acc = useRef<StreamState>({ ...BASE });

  const runSimulator = useCallback(() => {
    setSource("simulated");
    sim.reset();
    sim.start();
  }, [sim]);

  useEffect(() => {
    if (isDemoId(id)) {
      runSimulator();
      return;
    }

    let gotData = false;
    acc.current = { ...BASE };
    const url = `${SERVER_BASE}/events/${encodeURIComponent(id)}${
      STREAM_TOKEN ? `?token=${encodeURIComponent(STREAM_TOKEN)}` : ""
    }`;

    let es: EventSource;
    try {
      es = new EventSource(url);
    } catch {
      runSimulator();
      return;
    }

    const fallbackToSim = () => {
      try {
        es.close();
      } catch {
        /* noop */
      }
      runSimulator();
    };
    const fallbackTimer = setTimeout(() => {
      if (!gotData) fallbackToSim();
    }, 6000);

    const patch = (p: Partial<StreamState>) => {
      acc.current = { ...acc.current, ...p };
      setLive({ ...acc.current });
    };

    es.onmessage = (e: MessageEvent) => {
      let ev: any;
      try {
        ev = JSON.parse(e.data);
      } catch {
        return;
      }
      if (ev.type === "unknown") {
        clearTimeout(fallbackTimer);
        fallbackToSim();
        return;
      }
      gotData = true;
      clearTimeout(fallbackTimer);
      setSource("live");

      switch (ev.type) {
        case "phase":
          patch({ phase: ev.phase === "live" ? "live" : "connecting", status: "running" });
          break;
        case "user": {
          const t: LiveTurn = {
            index: ev.index,
            userText: ev.text,
            agentText: null,
            latencyMs: null,
            latencyPass: null,
            naturalness: null,
          };
          patch({ turns: [...acc.current.turns, t], activeSpeaker: "user", phase: "live" });
          break;
        }
        case "agent": {
          const turns = acc.current.turns.map((t) =>
            t.index === ev.index
              ? { ...t, agentText: ev.text as string, latencyMs: ev.latencyMs, latencyPass: ev.latencyPass }
              : t,
          );
          patch({ turns, activeSpeaker: null, liveLatencyMs: ev.latencyMs ?? acc.current.liveLatencyMs });
          break;
        }
        case "metrics":
          patch({
            repetitionCount: ev.repetitions ?? acc.current.repetitionCount,
            progress: ev.progress ?? acc.current.progress,
          });
          break;
        case "done": {
          const passed = ev.passed === true;
          patch({
            phase: "done",
            status: passed ? "pass" : "fail",
            passed,
            progress: 1,
            activeSpeaker: null,
            naturalness: Math.round(ev.naturalness ?? acc.current.naturalness),
          });
          try {
            es.close();
          } catch {
            /* noop */
          }
          break;
        }
      }
    };

    es.onerror = () => {
      if (!gotData) {
        clearTimeout(fallbackTimer);
        fallbackToSim();
      }
      // if we already have data, an error usually means the stream ended
    };

    return () => {
      clearTimeout(fallbackTimer);
      try {
        es.close();
      } catch {
        /* noop */
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  if (source === "simulated") {
    return { ...sim, source, start: runSimulator, reset: sim.reset };
  }
  // In live mode, "Run again" replays the demo (a real call can't be re-triggered here).
  return { ...live, source, start: runSimulator, reset: () => setLive({ ...BASE }) };
}
