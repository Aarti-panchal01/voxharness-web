import type { Language, TestRun } from "./types";

/**
 * A minimal starter scenario for the editor. It is a TEMPLATE the user fills
 * in with their own agent's conversation — not demo data.
 */
export const DEFAULT_SCENARIO = `# Describe the call you want to test. Replace the placeholders below.
version: 1
name: my-first-test
language: english          # english | hindi | kannada | telugu | tamil
naturalness_min: 70
wait_for_greeting: true    # true if your agent greets before the caller speaks
turns:
  - speak: "<what the caller says first>"
    expect_response_within_ms: 1400
    expect_no_repetition: true
`;

/**
 * Real test runs only. There is intentionally no seeded/demo data — the
 * dashboard shows an empty state until real runs exist. Wire this to the
 * voxharness server's results once run history is persisted.
 */
export const TEST_RUNS: TestRun[] = [];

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
