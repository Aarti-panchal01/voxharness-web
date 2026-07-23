import type { Language, TestRun, Turn } from "./types";

/** A default scenario shown in the editors — matches the real voxharness YAML. */
export const DEFAULT_SCENARIO = `version: 1
name: basic-hindi-kyc
language: hindi
naturalness_min: 70
wait_for_greeting: true
turns:
  - speak: "Namaste, mera naam Aarti hai"
    expect_response_within_ms: 1400
    expect_no_repetition: true
  - speak: "Mujhe apna account band karna hai"
    expect_response_within_ms: 1400
`;

function turn(
  index: number,
  userText: string,
  agentText: string,
  latencyMs: number,
  naturalness: number,
  repeatedWith: number | null = null,
  budgetMs = 1400,
): Turn {
  return {
    index,
    userText,
    agentText,
    latencyMs,
    budgetMs,
    latencyPass: latencyMs <= budgetMs,
    repeatedWith,
    naturalness,
    responded: true,
  };
}

export const TEST_RUNS: TestRun[] = [
  {
    id: "run_9f2a",
    name: "basic-hindi-kyc",
    language: "hindi",
    status: "pass",
    createdAtISO: "2026-07-23T09:41:00Z",
    avgLatencyMs: 902,
    naturalness: 92,
    repetitionClean: true,
    latencyTrend: [1180, 1020, 970, 940, 902],
    naturalnessTrend: [78, 84, 88, 90, 92],
    turns: [
      turn(0, "Namaste, mera naam Aarti hai", "Namaste! Main aapki kaise madad kar sakti hoon?", 909, 92),
      turn(1, "Mujhe apna account band karna hai", "Zaroor, main aapka account detail dekh rahi hoon.", 895, 92),
    ],
  },
  {
    id: "run_7c11",
    name: "kannada-account-close",
    language: "kannada",
    status: "pass",
    createdAtISO: "2026-07-23T08:12:00Z",
    avgLatencyMs: 1105,
    naturalness: 86,
    repetitionClean: true,
    latencyTrend: [1320, 1240, 1190, 1150, 1105],
    naturalnessTrend: [70, 74, 80, 83, 86],
    turns: [
      turn(0, "Namaskara, nanna hesaru Aarti", "Namaskara! Naanu nimage hege sahaya maadli?", 1180, 86, null, 1200),
      turn(1, "Nanna account close maadabeku", "Sari, naanu adannu pariShiliputtiddene.", 1090, 86),
      turn(2, "Sari, munde enu maadabeku?", "Nimage ondu OTP kalisuttene, dayaviTTu verify maadi.", 1045, 86),
    ],
  },
  {
    id: "run_4d88",
    name: "telugu-support-triage",
    language: "telugu",
    status: "fail",
    createdAtISO: "2026-07-22T18:03:00Z",
    avgLatencyMs: 1660,
    naturalness: 61,
    repetitionClean: false,
    latencyTrend: [1420, 1510, 1580, 1610, 1660],
    naturalnessTrend: [72, 69, 66, 63, 61],
    turns: [
      turn(0, "Namaskaram, naa peru Aarti", "Namaskaram! Meeku ela sahayam cheyagalanu?", 1210, 74),
      turn(1, "Naa account block ayindi", "Meeku ela sahayam cheyagalanu?", 1880, 55, 0),
      turn(2, "Deenni pariShkarinchandi", "Please hold. Invalid input. Press 1.", 1890, 40),
    ],
  },
  {
    id: "run_2a05",
    name: "tamil-billing-query",
    language: "tamil",
    status: "pass",
    createdAtISO: "2026-07-22T14:47:00Z",
    avgLatencyMs: 980,
    naturalness: 88,
    repetitionClean: true,
    latencyTrend: [1120, 1060, 1010, 995, 980],
    naturalnessTrend: [80, 83, 85, 87, 88],
    turns: [
      turn(0, "Vanakkam, en peyar Aarti", "Vanakkam! Naan ungalukku eppadi udhava mudiyum?", 1010, 88),
      turn(1, "Enakku billing pathi oru kelvi", "Kandippaga, ungal account-ai paarkiren.", 950, 88),
    ],
  },
  {
    id: "run_1b30",
    name: "english-smoke",
    language: "english",
    status: "pass",
    createdAtISO: "2026-07-22T11:20:00Z",
    avgLatencyMs: 720,
    naturalness: 94,
    repetitionClean: true,
    latencyTrend: [900, 840, 800, 760, 720],
    naturalnessTrend: [86, 88, 90, 92, 94],
    turns: [
      turn(0, "Hi, my name is Aarti", "Hello! How can I help you today?", 740, 94),
      turn(1, "I want to close my account", "Sure, let me pull up your account details.", 700, 94),
    ],
  },
];

export function getRun(id: string): TestRun | undefined {
  return TEST_RUNS.find((r) => r.id === id);
}

export function fmtTime(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function langLabel(l: Language): string {
  return l.charAt(0).toUpperCase() + l.slice(1);
}
