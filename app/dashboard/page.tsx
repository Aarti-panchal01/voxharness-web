"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Timer,
  Repeat,
  Sparkles,
  FileDown,
  Share2,
  Check,
  CheckCircle2,
  XCircle,
  Inbox,
} from "lucide-react";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { ScoreRing } from "@/components/score-ring";
import { MetricCard } from "@/components/metric-card";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { TEST_RUNS, fmtTime, langLabel } from "@/lib/mock";
import { type TestRun, type Turn } from "@/lib/types";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ *
 * status dot — neon pass / danger fail / purple running               *
 * ------------------------------------------------------------------ */
const DOT_COLOR: Record<TestRun["status"], string> = {
  pass: "bg-neon",
  fail: "bg-danger",
  running: "bg-purple",
};

function StatusDot({ status }: { status: TestRun["status"] }) {
  return (
    <span className="relative flex h-2.5 w-2.5 shrink-0">
      {status === "running" && (
        <span
          className={cn(
            "absolute inline-flex h-full w-full rounded-full opacity-75 animate-pulse-live",
            DOT_COLOR[status],
          )}
        />
      )}
      <span
        className={cn(
          "relative inline-flex h-2.5 w-2.5 rounded-full ring-dot",
          DOT_COLOR[status],
        )}
      />
    </span>
  );
}

/* ------------------------------------------------------------------ *
 * run list item (sidebar button)                                      *
 * ------------------------------------------------------------------ */
function RunItem({
  run,
  selected,
  onSelect,
}: {
  run: TestRun;
  selected: boolean;
  onSelect: (id: string) => void;
}) {
  return (
    <button
      onClick={() => onSelect(run.id)}
      className={cn(
        "group w-full rounded-xl border p-3 text-left transition-colors",
        selected
          ? "border-neon/40 bg-neon/5"
          : "border-transparent hover:border-border hover:bg-surface-2/60",
      )}
    >
      <div className="flex items-center gap-2.5">
        <StatusDot status={run.status} />
        <span
          className={cn(
            "truncate font-mono text-sm",
            selected ? "text-fg" : "text-fg/90 group-hover:text-fg",
          )}
        >
          {run.name}
        </span>
      </div>
      <div className="mt-2 flex items-center gap-2 pl-[18px]">
        <Badge
          variant={
            run.status === "fail"
              ? "fail"
              : run.status === "running"
                ? "purple"
                : "neutral"
          }
          className="px-2 py-0"
        >
          {langLabel(run.language)}
        </Badge>
        <span className="truncate font-mono text-[11px] text-muted">
          {fmtTime(run.createdAtISO)}
        </span>
      </div>
    </button>
  );
}

/* ------------------------------------------------------------------ *
 * mobile chip (horizontal scroll row)                                 *
 * ------------------------------------------------------------------ */
function RunChip({
  run,
  selected,
  onSelect,
}: {
  run: TestRun;
  selected: boolean;
  onSelect: (id: string) => void;
}) {
  return (
    <button
      onClick={() => onSelect(run.id)}
      className={cn(
        "flex shrink-0 items-center gap-2 rounded-full border px-3 py-1.5 transition-colors",
        selected
          ? "border-neon/40 bg-neon/5"
          : "border-border bg-surface-2/60 hover:border-border-bright",
      )}
    >
      <StatusDot status={run.status} />
      <span className="whitespace-nowrap font-mono text-xs text-fg">
        {run.name}
      </span>
    </button>
  );
}

/* ------------------------------------------------------------------ *
 * transcript turn row                                                 *
 * ------------------------------------------------------------------ */
function TurnRow({ turn, delay }: { turn: Turn; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay, ease: [0.16, 1, 0.3, 1] }}
      className="relative rounded-xl border border-border bg-surface-2/40 p-4"
    >
      {/* right-side timing / verdict */}
      <div className="absolute right-4 top-4 flex items-center gap-2">
        <span
          className={cn(
            "rounded-md border px-2 py-0.5 font-mono text-[11px] font-semibold",
            turn.latencyPass
              ? "border-neon/40 bg-neon/10 text-neon"
              : "border-danger/40 bg-danger/10 text-danger",
          )}
        >
          {turn.latencyMs}ms
        </span>
        {turn.latencyPass && turn.repeatedWith === null ? (
          <CheckCircle2 className="h-4 w-4 text-neon" />
        ) : (
          <XCircle className="h-4 w-4 text-danger" />
        )}
      </div>

      {/* caller */}
      <div className="pr-24">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-purple-light">
            caller
          </span>
          <span className="font-mono text-[10px] text-muted">
            turn {turn.index}
          </span>
        </div>
        <p className="mt-1 text-sm text-fg">{turn.userText}</p>
      </div>

      {/* agent */}
      <div className="mt-3 border-l-2 border-border pl-3">
        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-neon">
          agent
        </span>
        <p className="mt-1 text-sm text-fg/90">{turn.agentText}</p>
      </div>

      {turn.repeatedWith !== null && (
        <div className="mt-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-danger/40 bg-danger/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-danger">
            <Repeat className="h-3 w-3" />
            echoes turn {turn.repeatedWith}
          </span>
        </div>
      )}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ *
 * detail pane                                                         *
 * ------------------------------------------------------------------ */
function RunDetail({ run }: { run: TestRun }) {
  const [copied, setCopied] = useState(false);

  const onShare = () => {
    const url = `${window.location.origin}/test/${run.id}`;
    void navigator.clipboard?.writeText(url).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const latencyVerdict = run.avgLatencyMs <= 1400 ? "pass" : "fail";
  const naturalnessVerdict = run.naturalness >= 70 ? "pass" : "warn";
  const passed = run.status === "pass";

  return (
    <motion.div
      key={run.id}
      initial={{ opacity: 0, x: 16 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -16 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="min-w-0 flex-1"
    >
      {/* header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h1 className="truncate font-mono text-2xl font-bold tracking-tight text-fg sm:text-3xl">
            {run.name}
          </h1>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <Badge variant="neutral">{langLabel(run.language)}</Badge>
            <Badge variant={passed ? "pass" : "fail"}>
              {passed ? (
                <CheckCircle2 className="h-3 w-3" />
              ) : (
                <XCircle className="h-3 w-3" />
              )}
              {passed ? "PASS" : "FAIL"}
            </Badge>
            <span className="font-mono text-xs text-muted">
              {run.id} · {fmtTime(run.createdAtISO)}
            </span>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2 print:hidden">
          <Button variant="outline" size="sm" onClick={() => window.print()}>
            <FileDown className="h-4 w-4" />
            Export PDF
          </Button>
          <Button variant="outline" size="sm" onClick={onShare}>
            {copied ? (
              <>
                <Check className="h-4 w-4 text-neon" />
                Copied
              </>
            ) : (
              <>
                <Share2 className="h-4 w-4" />
                Share
              </>
            )}
          </Button>
        </div>
      </div>

      {/* score ring + summary */}
      <div className="mt-8 flex flex-col items-center gap-8 sm:flex-row sm:items-center">
        <ScoreRing
          status={run.status}
          size={200}
          label={passed ? "PASS" : "FAIL"}
          sublabel="overall"
        />
        <div className="grid w-full grid-cols-3 gap-4 sm:max-w-sm">
          <SummaryStat label="Turns" value={String(run.turns.length)} />
          <SummaryStat
            label="Avg latency"
            value={run.avgLatencyMs}
            unit="ms"
          />
          <SummaryStat label="Naturalness" value={run.naturalness} unit="/100" />
        </div>
      </div>

      {/* metric cards */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <MetricCard
          label="Latency"
          value={run.avgLatencyMs}
          unit="ms"
          verdict={latencyVerdict}
          trend={run.latencyTrend}
          icon={Timer}
          sub="target <1400ms"
          delay={0.05}
        />
        <MetricCard
          label="Repetition"
          value={run.repetitionClean ? "0" : "1+"}
          unit="repeats"
          verdict={run.repetitionClean ? "pass" : "fail"}
          icon={Repeat}
          sub="same question twice"
          delay={0.12}
        />
        <MetricCard
          label="Naturalness"
          value={run.naturalness}
          unit="/100"
          verdict={naturalnessVerdict}
          trend={run.naturalnessTrend}
          icon={Sparkles}
          sub="human vs robotic"
          delay={0.19}
        />
      </div>

      {/* transcript */}
      <Card className="mt-8 p-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-sm font-medium tracking-tight text-muted">
            Transcript
          </h2>
          <span className="font-mono text-xs text-muted">
            {run.turns.length} turns
          </span>
        </div>
        <div className="flex flex-col gap-3">
          {run.turns.map((t, i) => (
            <TurnRow key={t.index} turn={t} delay={0.05 + i * 0.06} />
          ))}
        </div>
      </Card>
    </motion.div>
  );
}

function SummaryStat({
  label,
  value,
  unit,
}: {
  label: string;
  value: string | number;
  unit?: string;
}) {
  return (
    <div className="rounded-xl border border-border bg-surface-2/40 p-3">
      <p className="text-[11px] font-medium uppercase tracking-wider text-muted">
        {label}
      </p>
      <p className="mt-1 flex items-end gap-0.5">
        <span className="font-mono text-xl font-bold tracking-tight text-fg">
          {value}
        </span>
        {unit && <span className="mb-0.5 font-mono text-xs text-muted">{unit}</span>}
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ *
 * page                                                               *
 * ------------------------------------------------------------------ */
export default function DashboardPage() {
  const [selectedId, setSelectedId] = useState<string>(TEST_RUNS[0]?.id ?? "");
  const selected = TEST_RUNS.find((r) => r.id === selectedId) ?? TEST_RUNS[0];

  return (
    <div className="relative min-h-screen bg-bg">
      <SiteNav />

      <main className="relative">
        {/* subtle grid backdrop */}
        <div className="pointer-events-none absolute inset-0 bg-grid bg-grid-fade opacity-60" />

        {TEST_RUNS.length === 0 || !selected ? (
          <EmptyRuns />
        ) : (
        <div className="relative mx-auto flex max-w-6xl flex-col px-4 py-8 sm:px-6 lg:flex-row lg:gap-8 lg:py-10">
          {/* ---------- MOBILE: horizontal chip row ---------- */}
          <div className="lg:hidden">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-medium tracking-tight text-fg">
                Test runs
              </h2>
              <span className="font-mono text-xs text-muted">
                {TEST_RUNS.length}
              </span>
            </div>
            <div className="-mx-4 mt-3 flex gap-2 overflow-x-auto px-4 pb-2">
              {TEST_RUNS.map((run) => (
                <RunChip
                  key={run.id}
                  run={run}
                  selected={run.id === selectedId}
                  onSelect={setSelectedId}
                />
              ))}
            </div>
          </div>

          {/* ---------- DESKTOP: sidebar ---------- */}
          <aside className="hidden shrink-0 lg:block lg:w-72 lg:border-r lg:border-border lg:pr-8">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-medium tracking-tight text-fg">
                Test runs
              </h2>
              <span className="rounded-full border border-border bg-surface-2 px-2 py-0.5 font-mono text-xs text-muted">
                {TEST_RUNS.length}
              </span>
            </div>
            <nav className="mt-4 flex flex-col gap-1.5">
              {TEST_RUNS.map((run) => (
                <RunItem
                  key={run.id}
                  run={run}
                  selected={run.id === selectedId}
                  onSelect={setSelectedId}
                />
              ))}
            </nav>
          </aside>

          {/* ---------- DETAIL ---------- */}
          <section className="mt-6 min-w-0 flex-1 lg:mt-0">
            <AnimatePresence mode="wait">
              <RunDetail key={selected.id} run={selected} />
            </AnimatePresence>
          </section>
        </div>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}

function EmptyRuns() {
  return (
    <div className="relative mx-auto flex max-w-2xl flex-col items-center px-6 py-24 text-center sm:py-32">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col items-center"
      >
        <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-border bg-surface glow-neon">
          <Inbox className="h-8 w-8 text-neon" />
        </div>
        <h1 className="mt-8 text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
          No test runs yet
        </h1>
        <p className="mt-3 max-w-sm text-muted">
          Run your first test to see results here.
        </p>
        <Link href="/new" className={cn(buttonVariants("primary", "lg"), "mt-8")}>
          Run a test
        </Link>
      </motion.div>
    </div>
  );
}
