"use client";

import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

const COLORS = ["#00ff88", "#7c3aed", "#a78bfa", "#ffffff", "#ffcc4d"];

export function Confetti({ fire }: { fire: boolean }) {
  const [burst, setBurst] = useState(0);

  useEffect(() => {
    if (fire) setBurst((b) => b + 1);
  }, [fire]);

  const particles = useMemo(() => {
    if (burst === 0) return [];
    return Array.from({ length: 70 }, (_, i) => ({
      id: `${burst}-${i}`,
      x: (Math.random() - 0.5) * 700,
      y: 200 + Math.random() * 500,
      rotate: Math.random() * 720 - 360,
      color: COLORS[i % COLORS.length],
      size: 6 + Math.random() * 8,
      delay: Math.random() * 0.25,
      duration: 1.4 + Math.random() * 1.2,
      drift: (Math.random() - 0.5) * 120,
    }));
  }, [burst]);

  if (burst === 0) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[60] flex justify-center overflow-hidden">
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute top-[22%] rounded-[2px]"
          style={{ width: p.size, height: p.size * 0.5, background: p.color }}
          initial={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
          animate={{ x: p.x + p.drift, y: p.y, rotate: p.rotate, opacity: 0 }}
          transition={{ duration: p.duration, delay: p.delay, ease: [0.2, 0.6, 0.4, 1] }}
        />
      ))}
    </div>
  );
}
