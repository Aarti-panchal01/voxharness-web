"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Github } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { LINKS } from "@/lib/links";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/new", label: "New Test" },
];

export function SiteNav() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-bg/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full rounded-full bg-neon opacity-75 animate-pulse-live" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-neon" />
          </span>
          <span className="font-mono text-[15px] font-semibold tracking-tight">voxharness</span>
        </Link>

        <nav className="flex items-center gap-1 sm:gap-2">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={cn(
                "hidden rounded-lg px-3 py-2 text-sm transition-colors sm:block",
                pathname.startsWith(n.href) ? "text-neon" : "text-muted hover:text-fg",
              )}
            >
              {n.label}
            </Link>
          ))}
          <a
            href={LINKS.github}
            target="_blank"
            rel="noreferrer"
            className="hidden rounded-lg px-3 py-2 text-sm text-muted transition-colors hover:text-fg sm:flex sm:items-center sm:gap-1.5"
          >
            <Github className="h-4 w-4" />
            GitHub
          </a>
          <Link href="/new" className={cn(buttonVariants("primary", "sm"), "ml-1")}>
            Start testing
          </Link>
        </nav>
      </div>
    </header>
  );
}
