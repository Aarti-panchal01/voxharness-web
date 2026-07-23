import * as React from "react";
import { cn } from "@/lib/utils";

type BadgeVariant = "pass" | "fail" | "warn" | "neutral" | "live" | "purple";

const styles: Record<BadgeVariant, string> = {
  pass: "border-neon/40 bg-neon/10 text-neon",
  fail: "border-danger/40 bg-danger/10 text-danger",
  warn: "border-warn/40 bg-warn/10 text-warn",
  neutral: "border-border-bright bg-surface-2 text-muted",
  live: "border-neon/50 bg-neon/10 text-neon",
  purple: "border-purple/50 bg-purple/10 text-purple-light",
};

export function Badge({
  variant = "neutral",
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & { variant?: BadgeVariant }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium tracking-tight font-mono",
        styles[variant],
        className,
      )}
      {...props}
    />
  );
}
