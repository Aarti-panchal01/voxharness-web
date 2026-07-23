"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BarChart3, Github, Phone, PhoneCall } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { ScoreRing } from "@/components/score-ring";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { LINKS } from "@/lib/links";
import { cn } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function LandingPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-bg text-fg">
      <div className="noise-overlay pointer-events-none fixed inset-0 z-0" />
      <div className="relative z-10">
        <SiteNav />
        <Hero />
        <ProductShot />
        <StatsBar />
        <HowItWorks />
        <SiteFooter />
        <p className="pb-8 text-center text-xs text-muted/70">
          Made in Bengaluru. Tested on production voice AI.
        </p>
      </div>
    </div>
  );
}

const fade = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

/* ================================================================== *
 * HERO — copy left, terminal right                                   *
 * ================================================================== */
function Hero() {
  return (
    <section className="relative overflow-hidden px-4 py-16 sm:py-20 lg:py-24">
      <div className="stars-bg pointer-events-none absolute inset-0 opacity-70" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[820px] max-w-[95vw] -translate-x-1/2 rounded-full bg-indigo/10 blur-[150px]" />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-14">
        {/* left: copy */}
        <motion.div
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.09 } } }}
          className="flex flex-col items-center text-center lg:items-start lg:text-left"
        >
          <motion.span
            variants={fade}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 font-mono text-[11px] text-muted"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-indigo" />
            v0.1 · open source
          </motion.span>

          <motion.h1
            variants={fade}
            className="mt-6 text-balance text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl"
          >
            Test your voice agent.
            <br />
            Automatically.
          </motion.h1>

          <motion.p
            variants={fade}
            className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted sm:text-lg"
          >
            voxharness calls your agent, plays the customer in Hindi, Kannada,
            Telugu, and Tamil, and scores every response.{" "}
            <span className="text-fg">No human ever picks up the phone.</span>
          </motion.p>

          <motion.div
            variants={fade}
            className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row lg:justify-start"
          >
            <Link href="/new" className={cn(buttonVariants("primary", "lg"), "group w-full rounded-lg sm:w-auto")}>
              Get Started
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <a
              href={LINKS.github}
              target="_blank"
              rel="noreferrer"
              className={cn(buttonVariants("outline", "lg"), "w-full rounded-lg sm:w-auto")}
            >
              <Github className="h-4 w-4" />
              View on GitHub
            </a>
          </motion.div>
        </motion.div>

        {/* right: terminal */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
        >
          <Terminal />
        </motion.div>
      </div>
    </section>
  );
}

/* Realistic macOS terminal window. Restrained color per the spec. */
function Terminal() {
  const G = "text-[#22c55e]"; // ✓ checkmarks
  const I = "text-[#6366f1]"; // $ prompt
  const gray = "text-[#888]";
  const line = "text-[#333]";
  const RULE = "──────────────────────────────────";

  return (
    <div className="overflow-hidden rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] shadow-2xl shadow-black/60">
      {/* title bar */}
      <div className="relative flex items-center border-b border-[#2a2a2a] bg-[#232323] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-[#ff5f56]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        </div>
        <span className="absolute left-1/2 -translate-x-1/2 font-mono text-xs text-[#888]">
          voxharness — zsh
        </span>
      </div>

      {/* content */}
      <div className="overflow-x-auto p-4 font-mono text-[12px] leading-relaxed text-[#dddddd] sm:p-5 sm:text-[13px]">
        <pre className="whitespace-pre-wrap break-words">
          <span className={I}>$</span> voxharness dial --number +91XXXXXXXXXX --scenario raya-exit.yaml
        </pre>
        <div className="h-3" />
        <div className={gray}>Connecting to agent...</div>
        <div>
          <span className={G}>✓</span> Call connected
        </div>
        <div className="h-3" />

        <div className={gray}>[Turn 1/3] Speaking: &quot;Namaste, mera naam Priya hai...&quot;</div>
        <div>
          <span className={gray}>[Turn 1/3] Agent responded in </span>
          <span className="text-white">642ms</span> <span className={G}>✓</span>
        </div>
        <div className="h-3" />

        <div className={gray}>[Turn 2/3] Speaking: &quot;Mujhe apna account band karna tha...&quot;</div>
        <div>
          <span className={gray}>[Turn 2/3] Agent responded in </span>
          <span className="text-white">891ms</span> <span className={G}>✓</span>
        </div>
        <div className="h-3" />

        <div className={gray}>[Turn 3/3] Speaking: &quot;Kitne time mein process hoga?&quot;</div>
        <div>
          <span className={gray}>[Turn 3/3] Agent responded in </span>
          <span className="text-white">734ms</span> <span className={G}>✓</span>
        </div>
        <div className="h-3" />

        <div className={line}>{RULE}</div>
        <div className="font-bold text-white">RESULT: PASS</div>
        <div className={line}>{RULE}</div>
        <div>
          <span className={gray}>Latency:&nbsp;&nbsp;&nbsp;&nbsp; </span>
          <span className="text-white">755ms avg</span>
          <span className={gray}> (budget: </span>
          <span className="text-white">1400ms</span>
          <span className={gray}>) </span>
          <span className={G}>✓</span>
        </div>
        <div>
          <span className={gray}>Repetition:&nbsp; </span>
          <span className="text-white">0 repeats</span> <span className={G}>✓</span>
        </div>
        <div>
          <span className={gray}>Naturalness: </span>
          <span className="text-white">89/100</span> <span className={G}>✓</span>
        </div>
        <div className={line}>{RULE}</div>
        <div className="mt-1">
          <span className={I}>$</span> <span className="animate-blink text-white">▋</span>
        </div>
      </div>
    </div>
  );
}

/* ================================================================== *
 * PRODUCT SHOT — dashboard scorecard in a browser frame              *
 * ================================================================== */
function ProductShot() {
  return (
    <section className="relative px-4 pb-24 sm:pb-28">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8, ease: EASE }}
        className="mx-auto w-full max-w-4xl"
      >
        <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-2xl shadow-black/60">
          <div className="flex items-center gap-2 border-b border-border bg-surface-2 px-4 py-3">
            <span className="h-3 w-3 rounded-full bg-border-bright" />
            <span className="h-3 w-3 rounded-full bg-border-bright" />
            <span className="h-3 w-3 rounded-full bg-border-bright" />
            <div className="ml-3 flex-1 truncate rounded-md bg-bg/60 px-3 py-1 text-center font-mono text-xs text-muted">
              voxharness.app/dashboard
            </div>
          </div>

          <div className="p-6 sm:p-8">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <div className="font-mono text-lg font-semibold text-fg">basic-hindi-kyc</div>
                <div className="mt-0.5 text-xs text-muted">hindi · 2 turns · just now</div>
              </div>
              <span className="rounded-full border border-indigo/40 bg-indigo/10 px-2.5 py-0.5 font-mono text-xs text-indigo-light">
                PASS
              </span>
            </div>

            <div className="flex flex-col items-center gap-7 md:flex-row md:items-center">
              <ScoreRing status="pass" label="PASS" sublabel="overall" size={150} stroke={12} />
              <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-3">
                <ShotTile label="Latency" value="902" unit="ms" ok />
                <ShotTile label="Repetition" value="0" unit="repeats" ok />
                <ShotTile label="Naturalness" value="92" unit="/100" ok />
              </div>
            </div>

            <div className="mt-7 space-y-3 border-t border-border pt-6">
              <ShotTurn who="caller" text="Namaste, mera naam Aarti hai" ms="909ms" />
              <ShotTurn who="agent" text="Namaste! Main aapki kaise madad kar sakti hoon?" ms="895ms" />
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function ShotTile({ label, value, unit, ok }: { label: string; value: string; unit: string; ok?: boolean }) {
  return (
    <div className="rounded-xl border border-border bg-surface-2 p-4">
      <div className="text-[11px] uppercase tracking-wider text-muted">{label}</div>
      <div className="mt-2 flex items-baseline gap-1">
        <span className={cn("font-mono text-2xl font-bold", ok ? "text-indigo-light" : "text-fg")}>{value}</span>
        <span className="font-mono text-xs text-muted">{unit}</span>
      </div>
    </div>
  );
}

function ShotTurn({ who, text, ms }: { who: "caller" | "agent"; text: string; ms: string }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="min-w-0">
        <span className="mr-2 font-mono text-[10px] uppercase tracking-wider text-muted">{who}</span>
        <span className="text-sm text-fg">{text}</span>
      </div>
      <span className="shrink-0 font-mono text-xs text-indigo-light">{ms}</span>
    </div>
  );
}

/* ================================================================== *
 * STATS BAR                                                          *
 * ================================================================== */
const STATS = [
  { num: "655ms", label: "fastest response" },
  { num: "5", label: "languages" },
  { num: "69", label: "tests passing" },
  { num: "sub-1.4s", label: "latency budget" },
];

function StatsBar() {
  return (
    <section className="border-y border-border bg-surface/30">
      <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-x-5 gap-y-4 px-4 py-10 sm:gap-x-8">
        {STATS.map((s, i) => (
          <div key={s.num} className="flex items-center gap-5 sm:gap-8">
            <div className="text-center">
              <div className="font-mono text-2xl font-bold text-white sm:text-3xl">{s.num}</div>
              <div className="mt-1 text-xs text-muted">{s.label}</div>
            </div>
            {i < STATS.length - 1 && <span className="hidden text-border-bright sm:inline">·</span>}
          </div>
        ))}
      </div>
    </section>
  );
}

/* ================================================================== *
 * HOW IT WORKS                                                       *
 * ================================================================== */
const STEPS = [
  {
    icon: Phone,
    step: "01",
    title: "Point voxharness at your agent's number",
    body: "Pick a scenario and a language — Hindi, Kannada, Telugu, Tamil, or English.",
  },
  {
    icon: PhoneCall,
    step: "02",
    title: "It plays the customer. Your agent responds.",
    body: "TTS speaks each line, STT hears the reply, turn by turn. No human ever picks up.",
  },
  {
    icon: BarChart3,
    step: "03",
    title: "You get a scorecard. Latency. Repeats. Naturalness.",
    body: "One PASS/FAIL verdict, plus a non-zero exit code the moment something regresses.",
  },
];

function HowItWorks() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-24 sm:py-28">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6, ease: EASE }}
        className="mb-12 text-center text-3xl font-bold tracking-tight text-white sm:text-4xl"
      >
        How it works
      </motion.h2>

      <div className="grid gap-5 md:grid-cols-3">
        {STEPS.map((s, i) => (
          <motion.div
            key={s.step}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: i * 0.12, ease: EASE }}
            className="rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-border-bright"
          >
            <div className="flex items-center justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-indigo/30 bg-indigo/10 text-indigo-light">
                <s.icon className="h-5 w-5" />
              </div>
              <span className="font-mono text-2xl font-bold text-border-bright">{s.step}</span>
            </div>
            <h3 className="mt-5 text-lg font-semibold leading-snug tracking-tight text-fg">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{s.body}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
