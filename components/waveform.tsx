"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface WaveformProps {
  active: boolean;
  bars?: number;
  color?: string;
  className?: string;
  height?: number;
}

export function Waveform({
  active,
  bars = 32,
  color = "#6366f1",
  className,
  height = 96,
}: WaveformProps) {
  return (
    <div
      className={cn("flex items-center justify-center gap-[3px]", className)}
      style={{ height }}
      aria-hidden
    >
      {Array.from({ length: bars }).map((_, i) => {
        // organic envelope: taller in the middle
        const env = Math.sin((i / (bars - 1)) * Math.PI);
        const peak = 0.25 + env * 0.75;
        return (
          <motion.span
            key={i}
            className="w-[3px] rounded-full"
            style={{ background: color, boxShadow: `0 0 6px ${color}88` }}
            animate={
              active
                ? { height: [`${8}%`, `${peak * 100}%`, `${12 + env * 30}%`, `${peak * 90}%`, `${8}%`] }
                : { height: "6%", opacity: 0.4 }
            }
            transition={
              active
                ? {
                    duration: 0.9 + (i % 5) * 0.12,
                    repeat: Infinity,
                    repeatType: "mirror",
                    ease: "easeInOut",
                    delay: i * 0.03,
                  }
                : { duration: 0.4 }
            }
          />
        );
      })}
    </div>
  );
}
