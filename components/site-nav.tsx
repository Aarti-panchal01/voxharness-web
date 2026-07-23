"use client";

import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { LINKS } from "@/lib/links";
import { cn } from "@/lib/utils";

const NAV = [
  { label: "Docs", href: `${LINKS.github}#readme`, external: true },
  { label: "GitHub", href: LINKS.github, external: true },
  { label: "Dashboard", href: "/dashboard", external: false },
];

export function SiteNav() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-bg/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="font-mono text-[15px] font-bold tracking-tight text-white"
        >
          voxharness
        </Link>

        <nav className="hidden items-center gap-6 sm:flex">
          {NAV.map((n) =>
            n.external ? (
              <a
                key={n.label}
                href={n.href}
                target="_blank"
                rel="noreferrer"
                className="text-sm text-white/80 transition-colors hover:text-white"
              >
                {n.label}
              </a>
            ) : (
              <Link
                key={n.label}
                href={n.href}
                className="text-sm text-white/80 transition-colors hover:text-white"
              >
                {n.label}
              </Link>
            ),
          )}
        </nav>

        <Link href="/new" className={cn(buttonVariants("primary", "sm"), "rounded-lg")}>
          Get Started
        </Link>
      </div>
    </header>
  );
}
