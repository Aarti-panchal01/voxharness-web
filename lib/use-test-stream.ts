"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export interface ScriptTurn {
  userText: string;
  agentText: string;
  latencyMs: number;
  naturalness: number; // 0-100
  budgetMs?: number;
}

export interface LiveTurn {
  index: number;
  userText: string;
  agentText: string | null;
  latencyMs: number | null;
  latencyPass: boolean | null;
  naturalness: number | null;
}

export type Phase = "idle" | "connecting" | "ringing" | "live" | "done";

export interface StreamState {
  phase: Phase;
  status: "running" | "pass" | "fail";
  turns: LiveTurn[];
  activeSpeaker: "user" | "agent" | null;
  liveLatencyMs: number;
  repetitionCount: number;
  naturalness: number;
  progress: number; // 0..1
  passed: boolean | null;
}

const INITIAL: StreamState = {
  phase: "idle",
  status: "running",
  turns: [],
  activeSpeaker: null,
  liveLatencyMs: 0,
  repetitionCount: 0,
  naturalness: 0,
  progress: 0,
  passed: null,
};

/** The default "hello world" demo call — Hindi KYC, clean pass. */
export const DEMO_SCRIPT: ScriptTurn[] = [
  {
    userText: "Namaste, mera naam Aarti hai",
    agentText: "Namaste! Main aapki kaise madad kar sakti hoon?",
    latencyMs: 640,
    naturalness: 92,
  },
  {
    userText: "Mujhe apna account band karna hai",
    agentText: "Zaroor, iske liye mujhe aapse ek OTP verify karna hoga.",
    latencyMs: 910,
    naturalness: 90,
  },
  {
    userText: "Theek hai, OTP bhej dijiye",
    agentText: "OTP bhej diya gaya hai. Kripya use bataiye.",
    latencyMs: 780,
    naturalness: 94,
  },
];

function norm(s: string) {
  return s.toLowerCase().replace(/[^\w\s]/g, "").replace(/\s+/g, " ").trim();
}

function isRepeat(prev: string, cur: string) {
  const a = norm(prev);
  const b = norm(cur);
  if (!a || !b) return false;
  return a === b;
}

export function useTestStream(opts?: {
  auto?: boolean;
  loop?: boolean;
  script?: ScriptTurn[];
  speed?: number;
}) {
  const script = opts?.script ?? DEMO_SCRIPT;
  const speed = opts?.speed ?? 1;
  const auto = opts?.auto ?? false;
  const loop = opts?.loop ?? false;

  const [state, setState] = useState<StreamState>(INITIAL);
  const tokenRef = useRef(0);

  const start = useCallback(() => {
    const token = ++tokenRef.current;
    const alive = () => token === tokenRef.current;
    const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms / speed));

    (async () => {
      setState({ ...INITIAL, phase: "connecting" });
      await sleep(700);
      if (!alive()) return;
      setState((s) => ({ ...s, phase: "ringing" }));
      await sleep(1100);
      if (!alive()) return;
      setState((s) => ({ ...s, phase: "live", status: "running" }));

      const turns: LiveTurn[] = [];
      let natSum = 0;
      let natCount = 0;
      let reps = 0;

      for (let i = 0; i < script.length; i++) {
        if (!alive()) return;
        const st = script[i];
        turns.push({
          index: i,
          userText: st.userText,
          agentText: null,
          latencyMs: null,
          latencyPass: null,
          naturalness: null,
        });
        setState((s) => ({
          ...s,
          turns: turns.map((t) => ({ ...t })),
          activeSpeaker: "user",
          progress: i / script.length,
        }));
        await sleep(700 + st.userText.length * 14);
        if (!alive()) return;

        setState((s) => ({ ...s, activeSpeaker: "agent" }));
        await sleep(st.latencyMs);
        if (!alive()) return;

        const budget = st.budgetMs ?? 1400;
        const pass = st.latencyMs <= budget;
        const repeated = turns.slice(0, i).some((t) => t.agentText && isRepeat(t.agentText, st.agentText));
        if (repeated) reps++;
        turns[i] = {
          ...turns[i],
          agentText: st.agentText,
          latencyMs: st.latencyMs,
          latencyPass: pass,
          naturalness: st.naturalness,
        };
        natSum += st.naturalness;
        natCount++;
        setState((s) => ({
          ...s,
          turns: turns.map((t) => ({ ...t })),
          activeSpeaker: null,
          liveLatencyMs: st.latencyMs,
          naturalness: Math.round(natSum / Math.max(1, natCount)),
          repetitionCount: reps,
          progress: (i + 1) / script.length,
        }));
        await sleep(600);
      }

      if (!alive()) return;
      const anyLatencyFail = turns.some((t) => t.latencyPass === false);
      const passed = !anyLatencyFail && reps === 0;
      setState((s) => ({
        ...s,
        phase: "done",
        status: passed ? "pass" : "fail",
        passed,
        progress: 1,
        activeSpeaker: null,
      }));

      if (loop) {
        await sleep(4200);
        if (alive()) start();
      }
    })();
  }, [script, speed, loop]);

  const reset = useCallback(() => {
    tokenRef.current++;
    setState(INITIAL);
  }, []);

  useEffect(() => {
    if (auto) start();
    return () => {
      tokenRef.current++;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [auto]);

  return { ...state, start, reset };
}
