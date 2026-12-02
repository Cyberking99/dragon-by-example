import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { CHAPTERS, type Chapter } from '../generated/chapters';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onSelect: (slug: string) => void;
}

export function SearchModal({ open, onClose, onSelect }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const results: Chapter[] = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return CHAPTERS.slice(0, 10);
    const terms = q.split(/\s+/).filter(Boolean);
    return CHAPTERS.filter((ch) =>
      terms.every((t) => ch.searchText.includes(t))
    ).sort((a, b) => {
      const score = (c: Chapter) => {
        const title = c.title.toLowerCase();
        if (title.startsWith(q)) return 0;
        if (title.includes(q)) return 1;
        if (c.tags.some((t) => t.toLowerCase().includes(q))) return 2;
        return 3;
      };
      return score(a) - score(b) || a.order - b.order;
    });
  }, [query]);

  useEffect(() => {
    if (open) {
      setSelectedIdx(0);
      window.setTimeout(() => inputRef.current?.focus(), 10);
    } else {
      setQuery('');
    }
  }, [open]);

  useEffect(() => {
    setSelectedIdx(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIdx((i) => Math.min(i + 1, Math.max(0, results.length - 1)));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIdx((i) => Math.max(i - 1, 0));
      } else if (e.key === 'Enter' && results[selectedIdx]) {
        e.preventDefault();
        onSelect(results[selectedIdx].slug);
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, results, selectedIdx, onSelect, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[10vh]"
      role="dialog"
      aria-modal="true"
      aria-label="Search Dragon by Example"
    >
      <div
        className="fixed inset-0 bg-black/55 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-2xl overflow-hidden rounded-2xl border border-[var(--line-strong)] bg-[var(--bg)] shadow-2xl">
        <div className="flex items-center gap-3 border-b border-[var(--line)] px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-[var(--muted)]" aria-hidden="true" />
          <label htmlFor="dbe-search-input" className="sr-only">
            Search examples, syntax, and standard library modules
          </label>
          <input
            ref={inputRef}
            id="dbe-search-input"
            type="search"
            autoComplete="off"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search chapters, keywords, modules (e.g. augment, crypto, linux, regex)…"
            className="h-10 flex-1 bg-transparent text-sm text-[var(--ink)] placeholder:text-[var(--muted)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[var(--muted)] hover:bg-[var(--surface)] hover:text-[var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ember)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[58vh] overflow-y-auto p-2">
          {results.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-3 px-4 py-12 text-center">
              <p className="text-sm font-medium text-[var(--ink)]">
                No examples matched “{query}”.
              </p>
              <p className="text-xs text-[var(--muted)]">
                Try searching for a keyword like <code className="font-mono">closures</code>,{' '}
                <code className="font-mono">augment</code>, <code className="font-mono">crypto</code>, or{' '}
                <code className="font-mono">dragon/ui</code>.
              </p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="inline-flex min-h-9 items-center rounded-lg border border-[var(--line-strong)] px-3 text-xs font-medium text-[var(--ink)] hover:bg-[var(--surface)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ember)]"
              >
                Clear search
              </button>
            </div>
          ) : (
            <ul className="space-y-0.5" role="listbox">
              {results.map((ch, idx) => {
                const active = idx === selectedIdx;
                return (
                  <li key={ch.slug} role="option" aria-selected={active}>
                    <button
                      type="button"
                      onMouseEnter={() => setSelectedIdx(idx)}
                      onClick={() => {
                        onSelect(ch.slug);
                        onClose();
                      }}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ember)] ${
                        active
                          ? 'bg-[var(--ember-soft)] text-[var(--ember)]'
                          : 'text-[var(--ink)] hover:bg-[var(--surface)]'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs text-[var(--muted)]">
                            {String(ch.order).padStart(2, '0')}
                          </span>
                          <span className="truncate text-sm font-semibold">
                            {ch.title}
                          </span>
                          <span className="hidden rounded-md bg-[var(--surface)] px-1.5 py-0.5 text-[11px] text-[var(--muted)] sm:inline">
                            {ch.sectionTitle}
                          </span>
                        </div>
                        <p className="mt-0.5 truncate text-xs text-[var(--muted)]">
                          {ch.summary}
                        </p>
                      </div>
                      <ArrowRight
                        className={`h-4 w-4 shrink-0 ${
                          active ? 'text-[var(--ember)]' : 'text-[var(--muted)]/50'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--line)] bg-[var(--surface)] px-4 py-2 text-[11px] text-[var(--muted)]">
          <span>
            {query.trim()
              ? `${results.length} matching example${results.length === 1 ? '' : 's'}`
              : `Showing first 10 of ${CHAPTERS.length} examples`}
          </span>
          <span className="hidden font-mono sm:inline">
            ↑↓ navigate · Enter open · Esc close
          </span>
        </div>
      </div>
    </div>
  );
}
