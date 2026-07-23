import { LINKS } from "@/lib/links";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-bg">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-10 sm:flex-row">
        <p className="text-sm text-muted">
          Built by{" "}
          <a
            href={LINKS.portfolio}
            target="_blank"
            rel="noreferrer"
            className="text-fg underline-offset-4 transition-colors hover:underline"
          >
            Aarti Panchal
          </a>{" "}
          · Bengaluru
        </p>
        <div className="flex items-center gap-6 text-sm">
          <a
            href={LINKS.github}
            target="_blank"
            rel="noreferrer"
            className="text-muted transition-colors hover:text-fg"
          >
            GitHub
          </a>
          <a
            href={LINKS.portfolio}
            target="_blank"
            rel="noreferrer"
            className="text-muted transition-colors hover:text-fg"
          >
            aarti-tech-portfolio.vercel.app
          </a>
        </div>
      </div>
    </footer>
  );
}
