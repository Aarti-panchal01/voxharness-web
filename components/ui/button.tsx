import * as React from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "purple" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary:
    "bg-neon text-black font-semibold hover:bg-[#4dffae] hover:glow-neon transition-all",
  purple:
    "bg-purple text-white font-semibold hover:bg-[#8b52f0] hover:glow-purple transition-all",
  outline:
    "border border-border-bright bg-transparent text-fg hover:border-neon hover:text-neon transition-colors",
  ghost: "bg-transparent text-muted hover:text-fg transition-colors",
};

const sizes: Record<Size, string> = {
  sm: "h-8 px-3 text-sm gap-1.5",
  md: "h-10 px-4 text-sm gap-2",
  lg: "h-12 px-6 text-base gap-2",
};

export function buttonVariants(variant: Variant = "primary", size: Size = "md") {
  return cn(
    "inline-flex items-center justify-center rounded-lg font-medium tracking-tight whitespace-nowrap",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon/60 disabled:opacity-50 disabled:pointer-events-none",
    variants[variant],
    sizes[size],
  );
}

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => (
    <button ref={ref} className={cn(buttonVariants(variant, size), className)} {...props} />
  ),
);
Button.displayName = "Button";
