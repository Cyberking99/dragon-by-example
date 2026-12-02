import { Download, ExternalLink, Menu, Moon, Search, Sun } from 'lucide-react';

interface HeaderProps {
  dark: boolean;
  onToggleTheme: () => void;
  onOpenSearch: () => void;
  onOpenMenu: () => void;
  completedCount: number;
  totalCount: number;
}

export function Header({
  dark,
  onToggleTheme,
  onOpenSearch,
  onOpenMenu,
  completedCount,
  totalCount,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[var(--line)] bg-[var(--bg)]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-3 px-4 lg:px-6">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenMenu}
            aria-label="Open navigation menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--line)] text-[var(--ink)] hover:bg-[var(--surface)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ember)] lg:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>

          <a
            href="#/"
            className="group flex items-center gap-2.5 rounded-xl px-1 py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ember)]"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--ember)] font-mono text-sm font-bold text-white shadow-xs transition-transform group-hover:scale-105">
              D
            </span>
            <div className="flex flex-col">
              <span
                className="text-sm font-bold leading-tight text-[var(--ink)] sm:text-base"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Dragon by Example
              </span>
              <span className="hidden text-[11px] text-[var(--muted)] sm:inline">
                {completedCount}/{totalCount} examples completed
              </span>
            </div>
          </a>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex h-10 items-center gap-2.5 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 text-sm text-[var(--muted)] transition-colors hover:border-[var(--line-strong)] hover:text-[var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ember)] sm:min-w-[210px] sm:justify-between"
          >
            <span className="inline-flex items-center gap-2">
              <Search className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Search examples…</span>
            </span>
            <kbd className="hidden rounded border border-[var(--line-strong)] bg-[var(--bg)] px-1.5 py-0.5 font-mono text-[11px] text-[var(--muted)] sm:inline">
              /
            </kbd>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] transition-colors hover:bg-[var(--surface)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ember)]"
          >
            {dark ? (
              <Sun className="h-4 w-4 text-[var(--gold)]" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4 text-[var(--muted)]" aria-hidden="true" />
            )}
          </button>

          <a
            href="#/install"
            className="hidden h-10 items-center gap-1.5 rounded-xl border border-[var(--line)] px-3 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--ember)]/40 hover:text-[var(--ember)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ember)] md:inline-flex"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Install</span>
          </a>

          <a
            href="https://github.com/aaveshdev/dragon"
            target="_blank"
            rel="noreferrer"
            className="hidden h-10 items-center gap-1.5 rounded-xl border border-[var(--line)] px-3 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--ember)]/40 hover:text-[var(--ember)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ember)] md:inline-flex"
          >
            <span>Dragon Repo</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
}
