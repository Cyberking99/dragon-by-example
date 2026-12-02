import { useEffect } from 'react';
import { BookOpen, Check, Download, X } from 'lucide-react';
import { CHAPTERS, SECTIONS } from '../generated/chapters';

interface SidebarProps {
  activeView: string;
  completed: Set<string>;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function Sidebar({
  activeView,
  completed,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseMobile();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen, onCloseMobile]);

  const pct = Math.round((completed.size / CHAPTERS.length) * 100);

  const navContent = (
    <nav aria-label="Chapters" className="flex h-full flex-col">
      {/* Top navigation & progress card */}
      <div className="border-b border-[var(--line)] px-4 py-3.5">
        <div className="mb-3 space-y-0.5">
          <a
            href="#/"
            onClick={onCloseMobile}
            aria-current={activeView === 'home' ? 'page' : undefined}
            className={`flex min-h-9 items-center gap-2 rounded-lg px-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ember)] ${
              activeView === 'home'
                ? 'bg-[var(--ember-soft)] text-[var(--ember)]'
                : 'text-[var(--ink)] hover:bg-[var(--surface)]'
            }`}
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            <span>Overview & Index</span>
          </a>

          <a
            href="#/install"
            onClick={onCloseMobile}
            aria-current={activeView === 'install' ? 'page' : undefined}
            className={`flex min-h-9 items-center gap-2 rounded-lg px-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ember)] ${
              activeView === 'install'
                ? 'bg-[var(--ember-soft)] text-[var(--ember)]'
                : 'text-[var(--ink)] hover:bg-[var(--surface)]'
            }`}
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Installation Guide</span>
          </a>
        </div>

        <div className="flex items-center justify-between text-xs text-[var(--muted)]">
          <span>Your progress</span>
          <span className="font-mono font-medium text-[var(--ink)]">
            {completed.size}/{CHAPTERS.length} ({pct}%)
          </span>
        </div>
        <div
          className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--line)]"
          role="progressbar"
          aria-valuenow={completed.size}
          aria-valuemin={0}
          aria-valuemax={CHAPTERS.length}
        >
          <div
            className="h-full rounded-full bg-[var(--ember)] transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {/* Section groups */}
      <div className="flex-1 space-y-5 overflow-y-auto px-3 py-4">
        {SECTIONS.map((sec) => {
          const items = CHAPTERS.filter((c) => c.sectionId === sec.id);
          return (
            <div key={sec.id}>
              <h2 className="mb-1.5 px-2.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]">
                {sec.number}. {sec.title}
              </h2>
              <ul className="space-y-0.5">
                {items.map((ch) => {
                  const isActive = ch.slug === activeView;
                  const isDone = completed.has(ch.slug);
                  return (
                    <li key={ch.slug}>
                      <a
                        href={`#/examples/${ch.slug}`}
                        onClick={onCloseMobile}
                        aria-current={isActive ? 'page' : undefined}
                        className={`group flex min-h-9 items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-[13.5px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ember)] ${
                          isActive
                            ? 'bg-[var(--ember-soft)] font-semibold text-[var(--ember)]'
                            : 'text-[var(--ink)]/85 hover:bg-[var(--surface)] hover:text-[var(--ink)]'
                        }`}
                      >
                        <span className="flex min-w-0 items-baseline gap-2">
                          <span className="w-5 shrink-0 font-mono text-[11px] text-[var(--muted)]">
                            {String(ch.order).padStart(2, '0')}
                          </span>
                          <span className="truncate">{ch.title}</span>
                        </span>
                        {isDone && (
                          <Check
                            className="h-3.5 w-3.5 shrink-0 text-[var(--ok)]"
                            aria-label="Completed"
                          />
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
    </nav>
  );

  return (
    <>
      {/* Desktop rail */}
      <aside className="hidden w-[290px] shrink-0 border-r border-[var(--line)] bg-[var(--bg)] lg:block">
        <div className="sticky top-16 h-[calc(100vh-4rem)]">{navContent}</div>
      </aside>

      {/* Mobile slide-over drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Chapter navigation">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="fixed inset-y-0 left-0 flex w-[85vw] max-w-[320px] flex-col border-r border-[var(--line)] bg-[var(--bg)] shadow-2xl">
            <div className="flex h-16 items-center justify-between border-b border-[var(--line)] px-4">
              <span
                className="text-sm font-bold text-[var(--ink)]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Dragon by Example
              </span>
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--line)] text-[var(--ink)] hover:bg-[var(--surface)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ember)]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="min-h-0 flex-1">{navContent}</div>
          </div>
        </div>
      )}
    </>
  );
}
