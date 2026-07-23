"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  PhoneOutgoing,
  PhoneIncoming,
  Copy,
  Check,
  Play,
  Phone,
} from "lucide-react";

import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Waveform } from "@/components/waveform";
import { cn } from "@/lib/utils";
import { DEFAULT_SCENARIO } from "@/lib/mock";
import { LANGUAGES, type Language } from "@/lib/types";

/* ------------------------------------------------------------------ *
 * Shared building blocks                                             *
 * ------------------------------------------------------------------ */

/** Shared focus-ring input for phone numbers. */
function PhoneInput({
  id,
  label,
  value,
  onChange,
  placeholder,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <div className="space-y-2">
      <label
        htmlFor={id}
        className="block text-xs font-medium uppercase tracking-wide text-muted"
      >
        {label}
      </label>
      <div className="relative">
        <Phone className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
        <input
          id={id}
          type="tel"
          inputMode="tel"
          autoComplete="off"
          spellCheck={false}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          className={cn(
            "w-full rounded-lg border border-border bg-surface-2 py-2.5 pl-9 pr-3 font-mono text-sm text-fg",
            "placeholder:text-muted/60",
            "transition-colors focus:border-neon focus:outline-none focus:ring-2 focus:ring-neon/50",
          )}
        />
      </div>
    </div>
  );
}

/** A row of pill buttons for picking the call language. */
function LanguageSelector({
  value,
  onChange,
}: {
  value: Language;
  onChange: (l: Language) => void;
}) {
  return (
    <div className="space-y-2">
      <span className="block text-xs font-medium uppercase tracking-wide text-muted">
        Language
      </span>
      <div className="flex flex-wrap gap-2">
        {LANGUAGES.map((lang) => {
          const selected = lang.id === value;
          return (
            <button
              key={lang.id}
              type="button"
              onClick={() => onChange(lang.id)}
              aria-pressed={selected}
              className={cn(
                "group flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm transition-all",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon/50",
                selected
                  ? "border-neon bg-neon/10 text-neon"
                  : "border-border bg-surface-2 text-muted hover:border-border-bright hover:text-fg",
              )}
            >
              <span className="font-medium tracking-tight">{lang.label}</span>
              <span
                className={cn(
                  "text-xs",
                  selected ? "text-neon/70" : "text-muted/60",
                )}
              >
                {lang.native}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/** A faux code editor for the scenario YAML. */
function ScenarioEditor({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  // line-count for the gutter feel
  const lineCount = React.useMemo(() => value.split("\n").length, [value]);

  return (
    <div className="space-y-2">
      <span className="block text-xs font-medium uppercase tracking-wide text-muted">
        Scenario
      </span>
      <div className="overflow-hidden rounded-xl border border-border bg-surface-2">
        {/* editor chrome bar */}
        <div className="flex items-center gap-2 border-b border-border bg-elevated/60 px-3 py-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-danger/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-warn/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-neon/70" />
          </div>
          <span className="ml-1 font-mono text-xs text-muted">scenario.yaml</span>
          <span className="ml-auto font-mono text-[10px] uppercase tracking-wider text-muted/60">
            YAML
          </span>
        </div>

        {/* editor body: gutter + textarea */}
        <div className="relative flex">
          <div
            aria-hidden
            className="select-none border-r border-border bg-surface/60 px-2.5 py-3 text-right font-mono text-xs leading-6 text-muted/40"
          >
            {Array.from({ length: lineCount }).map((_, i) => (
              <div key={i}>{i + 1}</div>
            ))}
          </div>
          <textarea
            value={value}
            spellCheck={false}
            onChange={(e) => onChange(e.target.value)}
            className={cn(
              "min-h-[260px] w-full resize-y bg-transparent px-3 py-3 font-mono text-xs leading-6 text-neon-dim",
              "caret-neon placeholder:text-muted/50",
              "focus:outline-none focus:ring-2 focus:ring-inset focus:ring-neon/40",
            )}
          />
        </div>
      </div>
    </div>
  );
}

/** Animated three-dot "waiting" indicator. */
function WaitingDots() {
  return (
    <span className="inline-flex items-center gap-1">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="h-1.5 w-1.5 rounded-full bg-neon"
          animate={{ opacity: [0.25, 1, 0.25], scale: [0.85, 1, 0.85] }}
          transition={{
            duration: 1.2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.2,
          }}
        />
      ))}
    </span>
  );
}

/* ------------------------------------------------------------------ *
 * Cards                                                              *
 * ------------------------------------------------------------------ */

function OutboundCard() {
  const router = useRouter();
  const [agentPhone, setAgentPhone] = React.useState("");
  const [language, setLanguage] = React.useState<Language>("hindi");
  const [scenario, setScenario] = React.useState(DEFAULT_SCENARIO);

  return (
    <Card className="flex h-full flex-col">
      <CardHeader className="pb-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-neon/30 bg-neon/10 text-neon">
              <PhoneOutgoing className="h-4 w-4" />
            </span>
            <CardTitle className="text-base font-semibold tracking-tight text-fg">
              Outbound
            </CardTitle>
          </div>
          <Badge variant="live">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-neon opacity-75 animate-pulse-live" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-neon" />
            </span>
            voxharness calls
          </Badge>
        </div>
        <p className="mt-3 text-sm text-muted">
          I want voxharness to call my agent.
        </p>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-5">
        <PhoneInput
          id="agent-phone"
          label="Agent phone number"
          value={agentPhone}
          onChange={setAgentPhone}
          placeholder="+91 98XXXX XXXX"
        />
        <LanguageSelector value={language} onChange={setLanguage} />
        <ScenarioEditor value={scenario} onChange={setScenario} />

        <div className="mt-auto pt-2">
          <Button
            variant="primary"
            size="lg"
            className="w-full"
            onClick={() => router.push("/test/run_live")}
          >
            <Play className="h-4 w-4" fill="currentColor" />
            Run test
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

const INBOUND_NUMBER = "+1 (555) 019-8847";

function InboundCard() {
  const [language, setLanguage] = React.useState<Language>("hindi");
  const [scenario, setScenario] = React.useState(DEFAULT_SCENARIO);
  const [copied, setCopied] = React.useState(false);

  const copyNumber = React.useCallback(async () => {
    try {
      await navigator.clipboard.writeText(INBOUND_NUMBER);
    } catch {
      /* clipboard may be unavailable — still show feedback */
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }, []);

  return (
    <Card className="flex h-full flex-col">
      <CardHeader className="pb-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-purple/40 bg-purple/10 text-purple-light">
              <PhoneIncoming className="h-4 w-4" />
            </span>
            <CardTitle className="text-base font-semibold tracking-tight text-fg">
              Inbound
            </CardTitle>
          </div>
          <Badge variant="purple">your agent calls</Badge>
        </div>
        <p className="mt-3 text-sm text-muted">
          I want my agent to call voxharness.
        </p>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-5">
        {/* Call-this-number block */}
        <div className="rounded-xl border border-purple/30 bg-purple/5 p-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-purple-light/80">
                Call this number
              </p>
              <p className="mt-1.5 font-mono text-xl font-semibold tracking-tight text-fg sm:text-2xl">
                {INBOUND_NUMBER}
              </p>
            </div>
            <button
              type="button"
              onClick={copyNumber}
              aria-label="Copy phone number"
              className={cn(
                "flex items-center gap-1.5 rounded-lg border px-3 py-2 text-sm transition-all",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple/50",
                copied
                  ? "border-neon/50 bg-neon/10 text-neon"
                  : "border-border-bright bg-surface-2 text-muted hover:border-purple hover:text-purple-light",
              )}
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  Copy
                </>
              )}
            </button>
          </div>
        </div>

        <LanguageSelector value={language} onChange={setLanguage} />
        <ScenarioEditor value={scenario} onChange={setScenario} />

        {/* Status strip */}
        <div className="mt-auto space-y-2 pt-2">
          <div className="flex items-center gap-3 rounded-xl border border-border bg-surface-2 px-4 py-3">
            <Waveform active={false} bars={20} height={28} className="w-24 shrink-0" />
            <span className="flex items-center gap-2 text-sm text-muted">
              Waiting for your agent to call
              <WaitingDots />
            </span>
          </div>
          <p className="text-xs text-muted/70">
            The live feed appears here once the call connects.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

/* ------------------------------------------------------------------ *
 * Page                                                               *
 * ------------------------------------------------------------------ */

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export default function NewTestPage() {
  return (
    <div className="flex min-h-screen flex-col bg-bg">
      <SiteNav />

      <main className="relative flex-1">
        {/* grid backdrop */}
        <div className="pointer-events-none absolute inset-0 bg-grid bg-grid-fade" aria-hidden />

        <div className="relative mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
          {/* heading */}
          <motion.div
            custom={0}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="mb-8"
          >
            <h1 className="text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
              New test
            </h1>
            <p className="mt-2 max-w-2xl text-muted">
              Run a scenario against your voice agent — outbound or inbound.
            </p>
          </motion.div>

          {/* two big cards */}
          <div className="grid gap-6 md:grid-cols-2">
            <motion.div custom={1} initial="hidden" animate="show" variants={fadeUp}>
              <OutboundCard />
            </motion.div>
            <motion.div custom={2} initial="hidden" animate="show" variants={fadeUp}>
              <InboundCard />
            </motion.div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
