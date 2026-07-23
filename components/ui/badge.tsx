import * as React from "react";
import { cn } from "@/lib/utils";

type BadgeVariant = "pass" | "fail" | "warn" | "neutral" | "live" | "purple";

const styles: Record<BadgeVariant, string> = {
  pass: "border-indigo/40 bg-indigo/10 text-indigo-light",
  fail: "border-danger/40 bg-danger/10 text-danger",
  warn: "border-warn/40 bg-warn/10 text-warn",
  neutral: "border-border-bright bg-surface-2 text-muted",
  live: "border-indigo/50 bg-indigo/10 text-indigo-light",
  purple: "border-indigo/50 bg-indigo/10 text-indigo-light",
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
