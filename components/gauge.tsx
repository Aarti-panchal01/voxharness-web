"use client";

import { motion } from "framer-motion";
import { clamp } from "@/lib/utils";

interface GaugeProps {
  value: number;
  min?: number;
  max?: number;
  budget?: number;
  unit?: string;
  label?: string;
  size?: number;
}

export function Gauge({
  value,
  min = 0,
  max = 2000,
  budget = 1400,
  unit = "ms",
  label,
  size = 200,
}: GaugeProps) {
  const stroke = 12;
  const R = size / 2 - stroke;
  const cx = size / 2;
  const cy = size / 2;
  const frac = clamp((value - min) / (max - min), 0, 1);
  const semi = Math.PI * R;
  const over = value > budget;
  const color = over ? "#ff4d6d" : "#00ff88";
  const arc = `M ${cx - R} ${cy} A ${R} ${R} 0 0 1 ${cx + R} ${cy}`;
  const needleAngle = (frac - 0.5) * 180;

  return (
    <div className="flex flex-col items-center" style={{ width: size }}>
      <svg width={size} height={size / 2 + stroke} className="overflow-visible">
        <path d={arc} stroke="#1e1e22" strokeWidth={stroke} fill="none" strokeLinecap="round" />
        <motion.path
          d={arc}
          stroke={color}
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={semi}
          initial={{ strokeDashoffset: semi }}
          animate={{ strokeDashoffset: semi * (1 - frac) }}
          transition={{ type: "spring", stiffness: 60, damping: 14 }}
          style={{ filter: `drop-shadow(0 0 6px ${color}bb)` }}
        />
        {/* budget tick */}
        <line
          x1={cx + (R + stroke / 2 + 2) * Math.cos(Math.PI * (1 - (budget - min) / (max - min)))}
          y1={cy - (R + stroke / 2 + 2) * Math.sin(Math.PI * (1 - (budget - min) / (max - min)))}
          x2={cx + (R - stroke / 2 - 2) * Math.cos(Math.PI * (1 - (budget - min) / (max - min)))}
          y2={cy - (R - stroke / 2 - 2) * Math.sin(Math.PI * (1 - (budget - min) / (max - min)))}
          stroke="#8a8a94"
          strokeWidth={2}
        />
        <motion.line
          x1={cx}
          y1={cy}
          x2={cx}
          y2={cy - R + 6}
          stroke={color}
          strokeWidth={3}
          strokeLinecap="round"
          initial={{ rotate: -90 }}
          animate={{ rotate: needleAngle }}
          transition={{ type: "spring", stiffness: 70, damping: 12 }}
          style={{ transformOrigin: `${cx}px ${cy}px`, filter: `drop-shadow(0 0 4px ${color})` }}
        />
        <circle cx={cx} cy={cy} r={5} fill={color} />
      </svg>
      <div className="-mt-1 text-center">
        <div className="font-mono text-3xl font-bold tracking-tight" style={{ color }}>
          {Math.round(value)}
          <span className="ml-1 text-base text-muted">{unit}</span>
        </div>
        {label && <div className="mt-0.5 text-xs text-muted">{label}</div>}
      </div>
    </div>
  );
}
