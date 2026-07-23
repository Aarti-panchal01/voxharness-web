"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ScoreRingProps {
  /** 0-100 fill; ignored when `status` is set (ring fills fully). */
  value?: number;
  status?: "pass" | "fail" | "running";
  size?: number;
  stroke?: number;
  label?: string;
  sublabel?: string;
  className?: string;
}

const COLORS = {
  pass: "#00ff88",
  fail: "#ff4d6d",
  running: "#7c3aed",
} as const;

export function ScoreRing({
  value,
  status,
  size = 220,
  stroke = 14,
  label,
  sublabel,
  className,
}: ScoreRingProps) {
  const color = status ? COLORS[status] : COLORS.running;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const frac = status ? (status === "running" ? 0.75 : 1) : Math.max(0, Math.min(100, value ?? 0)) / 100;

  return (
    <div className={cn("relative", className)} style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} stroke="#1e1e22" strokeWidth={stroke} fill="none" />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          fill="none"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          animate={{ strokeDashoffset: c * (1 - frac) }}
          transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
          style={{ filter: `drop-shadow(0 0 10px ${color}aa)` }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        {label && (
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, type: "spring", stiffness: 200, damping: 14 }}
            className="font-mono text-4xl font-bold tracking-tight"
            style={{ color }}
          >
            {label}
          </motion.span>
        )}
        {sublabel && <span className="mt-1 text-xs font-medium text-muted">{sublabel}</span>}
      </div>
    </div>
  );
}
