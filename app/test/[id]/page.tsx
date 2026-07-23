"use client";

import { useEffect, useMemo, useRef } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  Phone,
  PhoneCall,
  RotateCcw,
  Repeat,
  Sparkles,
  Zap,
} from "lucide-react";

import { Waveform } from "@/components/waveform";
import { Typewriter } from "@/components/typewriter";
import { Gauge } from "@/components/gauge";
import { Confetti } from "@/components/confetti";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useLiveTest } from "@/lib/use-live-test";
import { cn } from "@/lib/utils";

const SCENARIO = "basic-hindi-kyc";

const PHASE_LABEL: Record<string, string> = {
  idle: "Idle",
  connecting: "Connecting…",
  ringing: "Ringing…",
  live: "Live",
  done: "Complete",
};

export default function LiveTestPage() {
  const { id } = useParams<{ id: string }>();
  const s = useLiveTest(id);

  const isDone = s.phase === "done";
  const isLive = s.phase === "live";
  const isDialing = s.phase === "connecting" || s.phase === "ringing";

  // ---- derived summary numbers (locked at end) ----
  const answered = s.turns.filter((t) => t.latencyMs !== null);
  const avgLatency = answered.length
    ? Math.round(
        answered.reduce((a, t) => a + (t.latencyMs ?? 0), 0) / answered.length,
      )
    : 0;

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-bg text-fg">
      {/* grid backdrop */}
      <div className="pointer-events-none fixed inset-0 bg-grid bg-grid-fade opacity-60" />
      {/* ambient glow following the run */}
      <div
        className={cn(
          "pointer-events-none fixed inset-x-0 top-0 h-[420px] transition-opacity duration-1000",
          isLive ? "opacity-100" : "opacity-40",
        )}
        style={{
          background: isDone
            ? s.passed
              ? "radial-gradient(60% 100% at 50% 0%, rgba(99,102,241,0.16), transparent 70%)"
              : "radial-gradient(60% 100% at 50% 0%, rgba(255,77,109,0.16), transparent 70%)"
            : "radial-gradient(60% 100% at 50% 0%, rgba(124,58,237,0.14), transparent 70%)",
        }}
      />

      <TopBar id={id} phase={s.phase} isDone={isDone} source={s.source} />

      <main className="relative mx-auto max-w-[1400px] px-4 pb-28 pt-6 sm:px-6">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[280px_1fr_320px]">
          <LeftPanel
            active={s.activeSpeaker !== null && isLive}
            phase={s.phase}
            activeSpeaker={s.activeSpeaker}
            isDialing={isDialing}
            passed={s.passed}
            isDone={isDone}
          />
          <CenterTranscript
            turns={s.turns}
            activeSpeaker={s.activeSpeaker}
            phase={s.phase}
          />
          <RightMetrics
            liveLatencyMs={s.liveLatencyMs}
            repetitionCount={s.repetitionCount}
            naturalness={s.naturalness}
          />
        </div>

        <ProgressBar progress={s.progress} />
      </main>

      {/* END STATE OVERLAY */}
      <AnimatePresence>
        {isDone && (
          <ResultOverlay
            passed={s.passed === true}
            avgLatency={avgLatency}
            naturalness={s.naturalness}
            repetitionCount={s.repetitionCount}
            onRunAgain={() => {
              s.reset();
              s.start();
            }}
          />
        )}
      </AnimatePresence>

      <Confetti fire={isDone && s.passed === true} />
    </div>
  );
}

/* ------------------------------------------------------------------ *
 * TOP BAR — slim, not the site nav                                   *
 * ------------------------------------------------------------------ */
function TopBar({
  id,
  phase,
  isDone,
  source,
}: {
  id: string;
  phase: string;
  isDone: boolean;
  source: "connecting" | "live" | "simulated";
}) {
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-bg/70 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-[1400px] items-center justify-between gap-3 px-4 sm:px-6">
        <div className="flex items-center gap-2.5">
          <Link
            href="/dashboard"
            className="mr-1 flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-sm text-muted transition-colors hover:text-fg"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Dashboard</span>
          </Link>
          <span className="h-4 w-px bg-border" />
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full rounded-full bg-neon opacity-75 animate-pulse-live" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-neon" />
          </span>
          <span className="font-mono text-[15px] font-semibold tracking-tight">
            voxharness
          </span>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          {!isDone && (
            <Badge variant="live" className="animate-pulse-live">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-neon opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-neon" />
              </span>
              LIVE
            </Badge>
          )}
          {isDone && <Badge variant="neutral">ENDED</Badge>}
          <Badge variant={source === "live" ? "pass" : "purple"} title={source === "live" ? "Streaming from the voxharness server" : "Simulated demo run"}>
            {source === "live" ? "LIVE · server" : "DEMO"}
          </Badge>
          <span className="hidden items-center gap-1.5 font-mono text-xs text-muted sm:flex">
            <span className="text-purple-light">{SCENARIO}</span>
          </span>
          <span className="hidden h-4 w-px bg-border sm:block" />
          <span
            className="max-w-[120px] truncate font-mono text-xs text-muted sm:max-w-none"
            title={id}
          >
            #{id}
          </span>
        </div>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------ *
 * LEFT — big waveform + call state                                   *
 * ------------------------------------------------------------------ */
function LeftPanel({
  active,
  phase,
  activeSpeaker,
  isDialing,
  passed,
  isDone,
}: {
  active: boolean;
  phase: string;
  activeSpeaker: "user" | "agent" | null;
  isDialing: boolean;
  passed: boolean | null;
  isDone: boolean;
}) {
  const speakerLabel =
    activeSpeaker === "user"
      ? "caller"
      : activeSpeaker === "agent"
        ? "agent"
        : null;

  const waveColor = isDone
    ? passed
      ? "#6366f1"
      : "#ff4d6d"
    : activeSpeaker === "agent"
      ? "#818cf8"
      : "#6366f1";

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="relative flex flex-col overflow-hidden rounded-2xl border border-border bg-surface/80 p-5 lg:min-h-[520px]"
    >
      {/* scanline sweep while live */}
      {active && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-40">
          <div className="absolute inset-x-0 h-24 animate-scan bg-gradient-to-b from-transparent via-neon/10 to-transparent" />
        </div>
      )}

      <div className="flex items-center justify-between">
        <span className="font-mono text-xs uppercase tracking-widest text-muted">
          audio
        </span>
        <StatusChip phase={phase} />
      </div>

      {/* center stage */}
      <div className="relative flex flex-1 flex-col items-center justify-center py-10">
        {isDialing ? (
          <DialingAnimation phase={phase} />
        ) : (
          <div className="flex w-full flex-col items-center">
            <div className="relative w-full">
              <Waveform
                active={active}
                bars={40}
                color={waveColor}
                height={140}
                className="w-full"
              />
            </div>
          </div>
        )}
      </div>

      {/* caption */}
      <div className="mt-auto space-y-2 rounded-xl border border-border/70 bg-surface-2/60 p-3">
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted">state</span>
          <span
            className={cn(
              "font-mono text-sm font-medium",
              isDialing && "text-purple-light",
              isLive(phase) && "text-neon",
              phase === "done" && (passed ? "text-neon" : "text-danger"),
            )}
          >
            {PHASE_LABEL[phase] ?? phase}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted">speaking</span>
          {speakerLabel ? (
            <span className="flex items-center gap-1.5 font-mono text-sm">
              <span
                className={cn(
                  "inline-flex h-2 w-2 rounded-full ring-dot animate-pulse-live",
                  speakerLabel === "caller" ? "bg-neon text-neon" : "bg-purple-light text-purple-light",
                )}
              />
              <span
                className={
                  speakerLabel === "caller" ? "text-neon" : "text-purple-light"
                }
              >
                {speakerLabel}
              </span>
            </span>
          ) : (
            <span className="font-mono text-sm text-muted">—</span>
          )}
        </div>
      </div>
    </motion.section>
  );
}

function isLive(phase: string) {
  return phase === "live";
}

function StatusChip({ phase }: { phase: string }) {
  if (phase === "done") return <Badge variant="neutral">done</Badge>;
  if (phase === "live") return <Badge variant="live">on-air</Badge>;
  return <Badge variant="purple">dialing</Badge>;
}

function DialingAnimation({ phase }: { phase: string }) {
  const ringing = phase === "ringing";
  return (
    <div className="flex flex-col items-center gap-6">
      <div className="relative flex h-28 w-28 items-center justify-center">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="absolute rounded-full border border-purple/50"
            initial={{ width: 40, height: 40, opacity: 0.6 }}
            animate={{ width: 130, height: 130, opacity: 0 }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              delay: i * 0.6,
              ease: "easeOut",
            }}
          />
        ))}
        <motion.div
          className="relative flex h-16 w-16 items-center justify-center rounded-full bg-purple/15 text-purple-light glow-purple"
          animate={ringing ? { rotate: [0, -12, 12, -12, 12, 0] } : { scale: [1, 1.08, 1] }}
          transition={{
            duration: ringing ? 0.9 : 1.4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {ringing ? (
            <PhoneCall className="h-7 w-7" />
          ) : (
            <Phone className="h-7 w-7" />
          )}
        </motion.div>
      </div>
      <div className="text-center">
        <p className="font-mono text-sm text-purple-light">
          {ringing ? "Ringing…" : "Connecting…"}
        </p>
        <p className="mt-1 text-xs text-muted">
          {ringing ? "placing the call" : "opening media stream"}
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ *
 * CENTER — real-time transcript                                      *
 * ------------------------------------------------------------------ */
function CenterTranscript({
  turns,
  activeSpeaker,
  phase,
}: {
  turns: {
    index: number;
    userText: string;
    agentText: string | null;
    latencyMs: number | null;
    latencyPass: boolean | null;
    naturalness: number | null;
  }[];
  activeSpeaker: "user" | "agent" | null;
  phase: string;
}) {
  const endRef = useRef<HTMLDivElement | null>(null);
  const latest = turns[turns.length - 1];
  const agentThinking =
    activeSpeaker === "agent" && latest && latest.agentText === null;

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [turns, agentThinking]);

  const empty = turns.length === 0;

  return (
    <section className="relative flex flex-col overflow-hidden rounded-2xl border border-border bg-surface/60 lg:min-h-[520px]">
      <div className="flex items-center justify-between border-b border-border/70 px-5 py-3">
        <span className="font-mono text-xs uppercase tracking-widest text-muted">
          transcript
        </span>
        <span className="font-mono text-xs text-muted">
          {turns.length} turn{turns.length === 1 ? "" : "s"}
        </span>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto px-4 py-5 sm:px-6 lg:max-h-[440px]">
        {empty && (
          <div className="flex h-full min-h-[200px] flex-col items-center justify-center gap-2 text-center">
            <motion.div
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 1.6, repeat: Infinity }}
              className="font-mono text-sm text-muted"
            >
              waiting for call to connect…
            </motion.div>
          </div>
        )}

        {turns.map((t) => (
          <div key={t.index} className="space-y-3">
            {/* caller bubble — right aligned */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="flex justify-end"
            >
              <div className="max-w-[80%]">
                <div className="mb-1 flex items-center justify-end gap-1.5">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-neon/70">
                    caller
                  </span>
                </div>
                <div className="rounded-2xl rounded-tr-sm border border-neon/25 bg-neon/[0.07] px-4 py-2.5 text-sm text-fg">
                  {t.userText}
                </div>
              </div>
            </motion.div>

            {/* agent bubble — left aligned */}
            {(t.agentText !== null ||
              (activeSpeaker === "agent" && t.index === latest?.index)) && (
              <motion.div
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="flex justify-start"
              >
                <div className="max-w-[80%]">
                  <div className="mb-1 flex items-center gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-purple-light/80">
                      agent
                    </span>
                    {t.latencyMs !== null && (
                      <Badge
                        variant={t.latencyPass ? "pass" : "fail"}
                        className="px-1.5 py-0 text-[10px]"
                      >
                        {t.latencyMs}ms {t.latencyPass ? "✓" : "✕"}
                      </Badge>
                    )}
                  </div>
                  <div className="rounded-2xl rounded-tl-sm border border-purple/25 bg-purple/[0.08] px-4 py-2.5 text-sm text-fg">
                    {t.agentText === null ? (
                      <ThinkingDots />
                    ) : (
                      <Typewriter text={t.agentText} speed={20} />
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        ))}

        {/* caller-speaking indicator (agent slot not yet created) */}
        {activeSpeaker === "user" && latest && latest.agentText === null && (
          <div className="flex justify-start">
            <div className="rounded-2xl rounded-tl-sm border border-border bg-surface-2/60 px-4 py-2.5">
              <span className="font-mono text-xs text-muted">listening…</span>
            </div>
          </div>
        )}

        <div ref={endRef} />
      </div>
    </section>
  );
}

function ThinkingDots() {
  return (
    <span className="inline-flex items-center gap-1 py-0.5">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="inline-block h-1.5 w-1.5 rounded-full bg-purple-light"
          animate={{ opacity: [0.2, 1, 0.2], y: [0, -2, 0] }}
          transition={{
            duration: 0.9,
            repeat: Infinity,
            delay: i * 0.18,
            ease: "easeInOut",
          }}
        />
      ))}
    </span>
  );
}

/* ------------------------------------------------------------------ *
 * RIGHT — live metrics                                               *
 * ------------------------------------------------------------------ */
function RightMetrics({
  liveLatencyMs,
  repetitionCount,
  naturalness,
}: {
  liveLatencyMs: number;
  repetitionCount: number;
  naturalness: number;
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col gap-4 lg:min-h-[520px]"
    >
      {/* latency gauge */}
      <div className="rounded-2xl border border-border bg-surface/80 p-5">
        <div className="mb-2 flex items-center gap-2">
          <Zap className="h-4 w-4 text-neon" />
          <span className="font-mono text-xs uppercase tracking-widest text-muted">
            latency
          </span>
        </div>
        <div className="flex justify-center pt-1">
          <Gauge
            value={liveLatencyMs}
            min={0}
            max={2000}
            budget={1400}
            unit="ms"
            label="budget 1400ms"
            size={220}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-1">
        {/* repetition tile */}
        <MetricTile
          icon={<Repeat className="h-4 w-4" />}
          label="repeats"
          title="Repetition"
        >
          <AnimatedNumber
            value={repetitionCount}
            className={cn(
              "font-mono text-4xl font-bold tracking-tight",
              repetitionCount === 0 ? "text-neon" : "text-danger",
            )}
          />
        </MetricTile>

        {/* naturalness tile */}
        <MetricTile
          icon={<Sparkles className="h-4 w-4" />}
          label="score"
          title="Naturalness"
        >
          <div className="flex items-baseline gap-0.5">
            <AnimatedNumber
              value={naturalness}
              className={cn(
                "font-mono text-4xl font-bold tracking-tight",
                naturalness >= 70 ? "text-neon" : naturalness > 0 ? "text-warn" : "text-muted",
              )}
            />
            <span className="font-mono text-lg text-muted">/100</span>
          </div>
        </MetricTile>
      </div>
    </motion.section>
  );
}

function MetricTile({
  icon,
  label,
  title,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col justify-between rounded-2xl border border-border bg-surface/80 p-5">
      <div className="mb-3 flex items-center gap-2 text-muted">
        {icon}
        <span className="font-mono text-xs uppercase tracking-widest">
          {title}
        </span>
      </div>
      <div className="flex items-end justify-between">
        {children}
        <span className="font-mono text-xs text-muted">{label}</span>
      </div>
    </div>
  );
}

function AnimatedNumber({
  value,
  className,
}: {
  value: number;
  className?: string;
}) {
  return (
    <span className={cn("relative inline-block", className)}>
      <AnimatePresence mode="popLayout">
        <motion.span
          key={value}
          initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="inline-block"
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/* ------------------------------------------------------------------ *
 * BOTTOM — progress bar                                              *
 * ------------------------------------------------------------------ */
function ProgressBar({ progress }: { progress: number }) {
  const pct = Math.round(progress * 100);
  return (
    <div className="mt-4 rounded-2xl border border-border bg-surface/80 px-5 py-4">
      <div className="mb-2 flex items-center justify-between">
        <span className="font-mono text-xs uppercase tracking-widest text-muted">
          progress
        </span>
        <span className="font-mono text-sm font-semibold text-neon">{pct}%</span>
      </div>
      <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-surface-2">
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full bg-neon"
          style={{ boxShadow: "0 0 12px rgba(99,102,241,0.6)" }}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ type: "spring", stiffness: 80, damping: 18 }}
        >
          <div className="absolute inset-0 animate-shimmer" />
        </motion.div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ *
 * END STATE — result overlay                                         *
 * ------------------------------------------------------------------ */
function ResultOverlay({
  passed,
  avgLatency,
  naturalness,
  repetitionCount,
  onRunAgain,
}: {
  passed: boolean;
  avgLatency: number;
  naturalness: number;
  repetitionCount: number;
  onRunAgain: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div className="absolute inset-0 bg-bg/80 backdrop-blur-md" />
      <motion.div
        initial={{ scale: 0.85, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 220, damping: 18, delay: 0.1 }}
        className={cn(
          "relative flex w-full max-w-md flex-col items-center rounded-2xl border bg-surface/90 p-8 text-center",
          passed ? "border-neon/40 glow-neon" : "border-danger/40",
        )}
      >
        <motion.span
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 12, delay: 0.2 }}
        >
          <Badge variant={passed ? "pass" : "fail"} className="mb-5">
            {passed ? "verdict · pass" : "verdict · fail"}
          </Badge>
        </motion.span>

        <motion.h1
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 11, delay: 0.28 }}
          className={cn(
            "font-mono text-6xl font-black tracking-tighter sm:text-7xl",
            passed ? "text-neon text-glow-neon" : "text-danger",
          )}
          style={
            !passed
              ? { textShadow: "0 0 18px rgba(255,77,109,0.55)" }
              : undefined
          }
        >
          {passed ? "PASSED" : "FAILED"}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-3 text-sm text-muted"
        >
          {SCENARIO} · {passed ? "all checks within budget" : "one or more checks failed"}
        </motion.p>

        {/* locked summary numbers */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.58 }}
          className="mt-6 grid w-full grid-cols-3 gap-3"
        >
          <SummaryStat
            value={`${avgLatency}`}
            unit="ms"
            label="avg latency"
            good={avgLatency <= 1400}
          />
          <SummaryStat
            value={`${naturalness}`}
            unit="/100"
            label="naturalness"
            good={naturalness >= 70}
          />
          <SummaryStat
            value={`${repetitionCount}`}
            unit=""
            label="repeats"
            good={repetitionCount === 0}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.66 }}
          className="mt-7 flex w-full items-center gap-3"
        >
          <Button
            variant="primary"
            className="flex-1"
            onClick={onRunAgain}
          >
            <RotateCcw className="h-4 w-4" />
            Run again
          </Button>
          <Link href="/dashboard" className="flex-1">
            <Button variant="outline" className="w-full">
              Dashboard
            </Button>
          </Link>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

function SummaryStat({
  value,
  unit,
  label,
  good,
}: {
  value: string;
  unit: string;
  label: string;
  good: boolean;
}) {
  return (
    <div className="rounded-xl border border-border/70 bg-surface-2/60 p-3">
      <div
        className={cn(
          "font-mono text-2xl font-bold tracking-tight",
          good ? "text-neon" : "text-danger",
        )}
      >
        {value}
        <span className="text-sm text-muted">{unit}</span>
      </div>
      <div className="mt-0.5 text-[11px] text-muted">{label}</div>
    </div>
  );
}
