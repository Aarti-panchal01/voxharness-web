export type Language = "hindi" | "kannada" | "telugu" | "tamil" | "english";

export const LANGUAGES: { id: Language; label: string; native: string }[] = [
  { id: "hindi", label: "Hindi", native: "हिन्दी" },
  { id: "kannada", label: "Kannada", native: "ಕನ್ನಡ" },
  { id: "telugu", label: "Telugu", native: "తెలుగు" },
  { id: "tamil", label: "Tamil", native: "தமிழ்" },
  { id: "english", label: "English", native: "English" },
];

export type RunStatus = "pass" | "fail" | "running";
export type Verdict = "pass" | "warn" | "fail";

export interface Turn {
  index: number;
  userText: string;
  agentText: string;
  latencyMs: number;
  budgetMs: number;
  latencyPass: boolean;
  repeatedWith: number | null;
  naturalness: number; // 0-100
  responded: boolean;
}

export interface TestRun {
  id: string;
  name: string;
  language: Language;
  status: RunStatus;
  createdAtISO: string;
  avgLatencyMs: number;
  naturalness: number; // 0-100
  repetitionClean: boolean;
  turns: Turn[];
  latencyTrend: number[]; // last N runs incl. this one
  naturalnessTrend: number[];
}
