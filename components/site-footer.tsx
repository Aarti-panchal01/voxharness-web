import { Github, Linkedin } from "lucide-react";
import { LINKS } from "@/lib/links";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/70 bg-bg">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-10 sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="text-sm text-fg">
            Built by{" "}
            <a
              href={LINKS.portfolio}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-neon underline-offset-4 transition-colors hover:text-indigo-light hover:underline"
            >
              Aarti Panchal
            </a>
          </p>
          <p className="mt-0.5 text-xs text-muted">
            19 · AI/ML engineer · production voice AI, LLM agents, India Stack
          </p>
        </div>
        <div className="flex items-center gap-3">
          <a
            href={LINKS.linkedin}
            target="_blank"
            rel="noreferrer"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted transition-colors hover:border-neon hover:text-neon"
            aria-label="LinkedIn"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={LINKS.github}
            target="_blank"
            rel="noreferrer"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted transition-colors hover:border-neon hover:text-neon"
            aria-label="GitHub"
          >
            <Github className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
