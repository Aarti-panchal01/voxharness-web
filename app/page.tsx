"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useInView,
  useMotionValue,
  useTransform,
  animate,
  type Variants,
} from "framer-motion";
import {
  Github,
  Phone,
  PhoneCall,
  BarChart3,
  ArrowRight,
  Zap,
  Repeat,
  Sparkles,
  Terminal,
} from "lucide-react";

import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Gauge } from "@/components/gauge";
import { Waveform } from "@/components/waveform";
import { Typewriter } from "@/components/typewriter";
import { Confetti } from "@/components/confetti";
import { useTestStream } from "@/lib/use-test-stream";
import { LINKS } from "@/lib/links";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ *
 * shared motion presets                                              *
 * ------------------------------------------------------------------ */
const EASE = [0.16, 1, 0.3, 1] as const;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.09, ease: EASE },
  }),
};

/* ================================================================== *
 * PAGE                                                               *
 * ================================================================== */
export default function LandingPage() {
  return (
    <div className="relative min-h-screen bg-bg text-fg">
      <SiteNav />
      <main>
        <Hero />
        <LiveDemo />
        <HowItWorks />
        <StatsBar />
        <FinalCTA />
      </main>
      <SiteFooter />
    </div>
  );
}

/* ================================================================== *
 * 1) HERO                                                            *
 * ================================================================== */
function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* grid backdrop */}
      <div className="pointer-events-none absolute inset-0 bg-grid bg-grid-fade" />
      {/* soft neon aura */}
      <div className="pointer-events-none absolute left-1/2 top-[-10%] h-[420px] w-[720px] max-w-[95vw] -translate-x-1/2 rounded-full bg-neon/10 blur-[120px]" />
      <div className="pointer-events-none absolute right-[8%] top-[30%] hidden h-[300px] w-[300px] rounded-full bg-purple/10 blur-[110px] lg:block" />

      <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-20 sm:px-6 sm:pb-28 sm:pt-28">
        <motion.div
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.09 } } }}
          className="flex flex-col items-center text-center"
        >
          <motion.div variants={fadeUp} custom={0}>
            <Badge variant="live" className="px-3 py-1 text-[11px]">
              <span className="relative mr-0.5 flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-neon opacity-75 animate-pulse-live" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-neon" />
              </span>
              v0.1 · open source
            </Badge>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            custom={1}
            className="mt-6 max-w-4xl text-balance text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl"
          >
            Stop manually picking up{" "}
            <span className="text-neon text-glow-neon">your own test calls</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            custom={2}
            className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted sm:text-lg"
          >
            voxharness automatically tests your voice AI agent over real phone
            calls. Measures{" "}
            <span className="text-fg">latency</span>,{" "}
            <span className="text-fg">repetition</span>, and{" "}
            <span className="text-fg">naturalness</span> — so you ship with
            proof, not vibes.
          </motion.p>

          <motion.div
            variants={fadeUp}
            custom={3}
            className="mt-9 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row"
          >
            <Link
              href="/new"
              className={cn(
                buttonVariants("primary", "lg"),
                "group w-full sm:w-auto",
              )}
            >
              Start testing free
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <a
              href={LINKS.github}
              target="_blank"
              rel="noreferrer"
              className={cn(buttonVariants("outline", "lg"), "w-full sm:w-auto")}
            >
              <Github className="h-4 w-4" />
              View on GitHub
            </a>
          </motion.div>

          <motion.p
            variants={fadeUp}
            custom={4}
            className="mt-6 font-mono text-xs text-muted"
          >
            <span className="text-neon">$</span> 5 languages · 64 tests passing ·
            sub-1.4s latency budget
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}

/* ================================================================== *
 * 2) LIVE DEMO — the centerpiece                                     *
 * ================================================================== */
function LiveDemo() {
  const s = useTestStream({ auto: true, loop: true });
  const {
    phase,
    turns,
    activeSpeaker,
    liveLatencyMs,
    repetitionCount,
    naturalness,
    progress,
    passed,
  } = s;

  const connecting = phase === "connecting" || phase === "ringing";
  const isLive = phase === "live";
  const isDone = phase === "done";

  const phaseLabel =
    phase === "connecting"
      ? "connecting…"
      : phase === "ringing"
        ? "ringing…"
        : phase === "live"
          ? "in call"
          : phase === "done"
            ? passed
              ? "call complete · passed"
              : "call complete · failed"
            : "idle";

  const dotColor = isDone
    ? passed
      ? "bg-neon"
      : "bg-danger"
    : "bg-neon";

  return (
    <section
      id="demo"
      className="relative mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24"
    >
      <Confetti fire={isDone && passed === true} />

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: EASE }}
        className="mb-10 text-center"
      >
        <span className="font-mono text-xs uppercase tracking-widest text-purple-light">
          Live simulator
        </span>
        <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
          Watch a real test run{" "}
          <span className="text-neon text-glow-neon">end to end</span>
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-muted sm:text-base">
          This is exactly what happens when voxharness dials your agent — dialed,
          scored, and verdicted. No hands.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.985 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.8, ease: EASE }}
      >
        <Card className="overflow-hidden border-border-bright/70 bg-surface/90 shadow-2xl shadow-black/40">
          {/* terminal / browser chrome */}
          <div className="flex items-center gap-3 border-b border-border bg-surface-2/80 px-4 py-3">
            <div className="flex gap-1.5">
              <span className="h-3 w-3 rounded-full bg-danger/70" />
              <span className="h-3 w-3 rounded-full bg-warn/70" />
              <span className="h-3 w-3 rounded-full bg-neon/70" />
            </div>
            <div className="flex items-center gap-2 font-mono text-xs text-muted">
              <Terminal className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">live call ·</span>
              <span className="text-fg">basic-hindi-kyc</span>
            </div>
            <div className="ml-auto flex items-center gap-2">
              <span
                className={cn(
                  "h-2 w-2 rounded-full ring-dot",
                  dotColor,
                  !isDone && "animate-pulse-live",
                )}
              />
              <span
                className={cn(
                  "font-mono text-xs",
                  isDone
                    ? passed
                      ? "text-neon"
                      : "text-danger"
                    : "text-neon",
                )}
              >
                {phaseLabel}
              </span>
            </div>
          </div>

          <CardContent className="p-0">
            <div className="grid gap-0 lg:grid-cols-[1.5fr_1fr]">
              {/* LEFT — waveform + transcript */}
              <div className="border-b border-border p-5 lg:border-b-0 lg:border-r">
                {/* waveform / connecting state */}
                <div className="relative flex h-24 items-center justify-center overflow-hidden rounded-xl border border-border bg-bg/60">
                  <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" />
                  {connecting ? (
                    <div className="relative flex flex-col items-center gap-2">
                      <div className="flex items-center gap-2 font-mono text-sm text-muted">
                        <span className="h-2 w-2 rounded-full bg-neon ring-dot animate-pulse-live" />
                        {phase === "connecting"
                          ? "dialing agent"
                          : "waiting for pickup"}
                        <span className="animate-blink">_</span>
                      </div>
                    </div>
                  ) : (
                    <Waveform
                      active={activeSpeaker !== null}
                      bars={40}
                      height={72}
                      color={activeSpeaker === "agent" ? "#a78bfa" : "#00ff88"}
                      className="relative w-full px-4"
                    />
                  )}
                  {/* active speaker tag */}
                  {isLive && activeSpeaker && (
                    <span
                      className={cn(
                        "absolute bottom-2 right-3 font-mono text-[10px] uppercase tracking-widest",
                        activeSpeaker === "agent"
                          ? "text-purple-light"
                          : "text-neon",
                      )}
                    >
                      {activeSpeaker === "agent" ? "agent speaking" : "caller"}
                    </span>
                  )}
                </div>

                {/* transcript */}
                <div className="mt-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] uppercase tracking-widest text-muted">
                      transcript
                    </span>
                    <span className="font-mono text-[11px] text-muted">
                      {turns.length}/3 turns
                    </span>
                  </div>

                  <div className="min-h-[184px] space-y-3">
                    {turns.length === 0 && (
                      <p className="font-mono text-xs text-muted/60">
                        awaiting first exchange…
                      </p>
                    )}
                    {turns.map((t) => (
                      <div key={t.index} className="space-y-1.5">
                        {/* user line */}
                        <div className="flex items-start gap-2">
                          <span className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-muted">
                            you
                          </span>
                          <p className="text-sm leading-snug text-fg/90">
                            {t.userText}
                          </p>
                        </div>

                        {/* agent line */}
                        <div className="flex items-start gap-2">
                          <span className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-purple-light">
                            bot
                          </span>
                          {t.agentText === null ? (
                            <span className="inline-flex items-center gap-1 pt-0.5">
                              <span className="h-1.5 w-1.5 animate-pulse-live rounded-full bg-purple-light" />
                              <span className="h-1.5 w-1.5 animate-pulse-live rounded-full bg-purple-light [animation-delay:150ms]" />
                              <span className="h-1.5 w-1.5 animate-pulse-live rounded-full bg-purple-light [animation-delay:300ms]" />
                            </span>
                          ) : (
                            <p className="flex flex-1 flex-wrap items-baseline gap-x-2 text-sm leading-snug text-purple-light">
                              <Typewriter
                                key={`tw-${t.index}`}
                                text={t.agentText}
                                speed={20}
                                cursor
                              />
                              {t.latencyMs !== null && (
                                <Badge
                                  variant={t.latencyPass ? "pass" : "fail"}
                                  className="shrink-0 px-1.5 py-0 text-[10px]"
                                >
                                  {t.latencyMs}ms
                                </Badge>
                              )}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* RIGHT — live metrics */}
              <div className="flex flex-col gap-4 p-5">
                {/* verdict / gauge */}
                {isDone ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 15 }}
                    className={cn(
                      "flex flex-col items-center justify-center rounded-xl border p-6",
                      passed
                        ? "border-neon/40 bg-neon/5 glow-neon"
                        : "border-danger/40 bg-danger/5",
                    )}
                  >
                    <span
                      className={cn(
                        "font-mono text-5xl font-bold tracking-tight",
                        passed ? "text-neon text-glow-neon" : "text-danger",
                      )}
                    >
                      {passed ? "PASS" : "FAIL"}
                    </span>
                    <span className="mt-1 text-xs text-muted">
                      {passed
                        ? "all turns within budget · 0 repeats"
                        : "budget or repetition violation"}
                    </span>
                  </motion.div>
                ) : (
                  <div className="flex flex-col items-center justify-center rounded-xl border border-border bg-bg/40 p-4">
                    <span className="mb-2 font-mono text-[11px] uppercase tracking-widest text-muted">
                      live latency
                    </span>
                    <Gauge
                      value={liveLatencyMs}
                      min={0}
                      max={2000}
                      budget={1400}
                      unit="ms"
                      label="budget 1400ms"
                      size={190}
                    />
                  </div>
                )}

                {/* metric mini-strip */}
                <div className="grid grid-cols-3 gap-3">
                  <LiveStat
                    icon={Zap}
                    label="latency"
                    value={liveLatencyMs > 0 ? liveLatencyMs : "—"}
                    unit={liveLatencyMs > 0 ? "ms" : undefined}
                    color={
                      liveLatencyMs > 0 && liveLatencyMs > 1400
                        ? "#ff4d6d"
                        : "#00ff88"
                    }
                  />
                  <LiveStat
                    icon={Sparkles}
                    label="natural"
                    value={naturalness > 0 ? naturalness : "—"}
                    unit={naturalness > 0 ? "%" : undefined}
                    color="#a78bfa"
                  />
                  <LiveStat
                    icon={Repeat}
                    label="repeats"
                    value={repetitionCount}
                    color={repetitionCount > 0 ? "#ffcc4d" : "#00ff88"}
                  />
                </div>

                {/* progress */}
                <div className="mt-auto">
                  <div className="mb-1.5 flex items-center justify-between font-mono text-[11px] text-muted">
                    <span>progress</span>
                    <span>{Math.round(progress * 100)}%</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-2">
                    <motion.div
                      className={cn(
                        "h-full rounded-full",
                        isDone && !passed ? "bg-danger" : "bg-neon",
                      )}
                      animate={{ width: `${progress * 100}%` }}
                      transition={{ ease: EASE, duration: 0.5 }}
                      style={{
                        boxShadow:
                          isDone && !passed
                            ? "0 0 10px #ff4d6d"
                            : "0 0 10px #00ff88",
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </section>
  );
}

function LiveStat({
  icon: Icon,
  label,
  value,
  unit,
  color,
}: {
  icon: typeof Zap;
  label: string;
  value: string | number;
  unit?: string;
  color: string;
}) {
  return (
    <div className="rounded-lg border border-border bg-bg/40 p-3">
      <div className="flex items-center gap-1.5 text-muted">
        <Icon className="h-3 w-3" />
        <span className="text-[10px] uppercase tracking-wider">{label}</span>
      </div>
      <div className="mt-1.5 flex items-baseline gap-0.5">
        <span
          className="font-mono text-lg font-bold tracking-tight"
          style={{ color }}
        >
          {value}
        </span>
        {unit && <span className="font-mono text-[11px] text-muted">{unit}</span>}
      </div>
    </div>
  );
}

/* ================================================================== *
 * 3) HOW IT WORKS                                                    *
 * ================================================================== */
const STEPS = [
  {
    icon: Phone,
    step: "01",
    title: "Give us your agent's number",
    body: "voxharness calls your voice AI agent (or your agent calls voxharness). Pick a scenario and language — Hindi, Kannada, Telugu, Tamil, or English.",
  },
  {
    icon: PhoneCall,
    step: "02",
    title: "voxharness plays the customer",
    body: "It speaks each customer line with TTS, listens to your agent's reply with STT, and drives the whole conversation turn by turn. No human ever picks up.",
  },
  {
    icon: BarChart3,
    step: "03",
    title: "See your scorecard instantly",
    body: "Per-turn latency vs. budget, repetition detection, and a naturalness score — rolled into one PASS/FAIL verdict you can trust.",
  },
];

function HowItWorks() {
  return (
    <section
      id="how"
      className="relative mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: EASE }}
        className="mb-12 text-center"
      >
        <span className="font-mono text-xs uppercase tracking-widest text-purple-light">
          How it works
        </span>
        <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
          Three steps to a{" "}
          <span className="text-neon text-glow-neon">green build</span>
        </h2>
      </motion.div>

      <div className="grid gap-5 md:grid-cols-3">
        {STEPS.map((s, i) => (
          <motion.div
            key={s.step}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: i * 0.12, ease: EASE }}
          >
            <Card className="group h-full transition-colors hover:border-border-bright">
              <CardContent className="flex h-full flex-col p-6">
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface-2 text-neon transition-all group-hover:border-neon/50 group-hover:glow-neon">
                    <s.icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-2xl font-bold text-border-bright">
                    {s.step}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-semibold tracking-tight">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {s.body}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ================================================================== *
 * 4) STATS BAR                                                       *
 * ================================================================== */
const STATS = [
  { value: 655, suffix: "ms", label: "fastest latency measured", color: "neon" },
  { value: 5, suffix: "", label: "languages (4 Indian + English)", color: "purple" },
  { value: 64, suffix: "", label: "tests passing", color: "neon" },
  { value: 1.4, suffix: "s", label: "latency budget", prefix: "sub-", decimals: 1, color: "purple" },
] as const;

function StatsBar() {
  return (
    <section className="relative overflow-hidden border-y border-border bg-surface/40">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-30" />
      <div className="relative mx-auto grid max-w-6xl grid-cols-2 gap-px px-4 py-14 sm:px-6 md:grid-cols-4">
        {STATS.map((s, i) => (
          <StatTile key={s.label} {...s} index={i} />
        ))}
      </div>
    </section>
  );
}

function StatTile({
  value,
  suffix,
  prefix,
  label,
  color,
  decimals = 0,
  index,
}: {
  value: number;
  suffix: string;
  prefix?: string;
  label: string;
  color: "neon" | "purple";
  decimals?: number;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => v.toFixed(decimals));
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    const unsub = rounded.on("change", (v) => setDisplay(v));
    return () => unsub();
  }, [rounded]);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(count, value, {
      duration: 1.4,
      delay: index * 0.1,
      ease: EASE,
    });
    return () => controls.stop();
  }, [inView, value, count, index]);

  const textColor = color === "neon" ? "text-neon" : "text-purple-light";

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: EASE }}
      className="flex flex-col items-center px-4 py-4 text-center"
    >
      <span
        className={cn(
          "font-mono text-4xl font-bold tracking-tight sm:text-5xl",
          textColor,
          color === "neon" && "text-glow-neon",
        )}
      >
        {prefix}
        {display}
        {suffix}
      </span>
      <span className="mt-2 text-xs leading-snug text-muted sm:text-sm">
        {label}
      </span>
    </motion.div>
  );
}

/* ================================================================== *
 * 5) FINAL CTA                                                       *
 * ================================================================== */
function FinalCTA() {
  return (
    <section className="relative overflow-hidden px-4 py-20 sm:px-6 sm:py-28">
      <div className="pointer-events-none absolute inset-0 bg-grid bg-grid-fade opacity-60" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[320px] w-[640px] max-w-[95vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-neon/10 blur-[120px]" />

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: EASE }}
        className="relative mx-auto max-w-3xl text-center"
      >
        <Badge variant="live" className="px-3 py-1 text-[11px]">
          ● ship with proof
        </Badge>
        <h2 className="mt-6 text-balance text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
          Your voice agent deserves{" "}
          <span className="text-neon text-glow-neon">real tests</span>
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-base text-muted">
          Free, open source, and running in minutes. Stop dialing your own agent
          at midnight — let voxharness do it.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/new"
            className={cn(buttonVariants("primary", "lg"), "group w-full sm:w-auto")}
          >
            Start testing free
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <a
            href={LINKS.github}
            target="_blank"
            rel="noreferrer"
            className={cn(buttonVariants("outline", "lg"), "w-full sm:w-auto")}
          >
            <Github className="h-4 w-4" />
            View on GitHub
          </a>
        </div>
      </motion.div>
    </section>
  );
}
