"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { Sparkline } from "@/components/sparkline";
import { cn } from "@/lib/utils";

export type Verdict = "pass" | "warn" | "fail";

const VERDICT = {
  pass: { color: "#6366f1", label: "PASS" },
  warn: { color: "#ffcc4d", label: "WARN" },
  fail: { color: "#ff4d6d", label: "FAIL" },
} as const;

interface MetricCardProps {
  label: string;
  value: string | number;
  unit?: string;
  verdict: Verdict;
  trend?: number[];
  sub?: string;
  icon?: LucideIcon;
  delay?: number;
  className?: string;
}

export function MetricCard({
  label,
  value,
  unit,
  verdict,
  trend,
  sub,
  icon: Icon,
  delay = 0,
  className,
}: MetricCardProps) {
  const v = VERDICT[verdict];
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-border bg-surface/80 p-5 backdrop-blur-sm transition-colors hover:border-border-bright",
        className,
      )}
    >
      <div
        className="absolute inset-x-0 top-0 h-px opacity-60"
        style={{ background: `linear-gradient(90deg, transparent, ${v.color}, transparent)` }}
      />
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-muted">
          {Icon && <Icon className="h-4 w-4" />}
          <span className="text-xs font-medium uppercase tracking-wider">{label}</span>
        </div>
        <span className="flex items-center gap-1.5 font-mono text-[10px] font-semibold tracking-wider" style={{ color: v.color }}>
          <span className="h-1.5 w-1.5 rounded-full ring-dot" style={{ background: v.color, color: v.color }} />
          {v.label}
        </span>
      </div>

      <div className="mt-4 flex items-end gap-1.5">
        <span className="font-mono text-4xl font-bold tracking-tight" style={{ color: v.color }}>
          {value}
        </span>
        {unit && <span className="mb-1 font-mono text-sm text-muted">{unit}</span>}
      </div>

      {sub && <p className="mt-1 text-xs text-muted">{sub}</p>}

      {trend && trend.length > 1 && (
        <div className="mt-3">
          <Sparkline data={trend} color={v.color} width={220} height={38} className="w-full" />
        </div>
      )}
    </motion.div>
  );
}
