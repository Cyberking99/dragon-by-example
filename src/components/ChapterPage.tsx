import { ArrowLeft, ArrowRight, Check, CheckCircle2, Sparkles } from 'lucide-react';
import { CHAPTERS, type Chapter } from '../generated/chapters';
import { CodeBlock } from './CodeBlock';
import { OutputPanel } from './OutputPanel';
import { Prose } from './Prose';
import { parseInline } from '../lib/markdown';

interface ChapterPageProps {
  chapter: Chapter;
  isCompleted: boolean;
  onToggleComplete: (slug: string) => void;
}

export function ChapterPage({
  chapter,
  isCompleted,
  onToggleComplete,
}: ChapterPageProps) {
  const index = CHAPTERS.findIndex((c) => c.slug === chapter.slug);
  const prev = index > 0 ? CHAPTERS[index - 1] : null;
  const next = index >= 0 && index < CHAPTERS.length - 1 ? CHAPTERS[index + 1] : null;

  return (
    <article className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-10 lg:py-10">
      {/* Breadcrumb & completion action */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 font-mono text-xs text-[var(--muted)]">
          <a
            href="#/"
            className="hover:text-[var(--ember)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ember)]"
          >
            Index
          </a>
          <span aria-hidden="true">/</span>
          <span className="text-[var(--ember)]">
            0{chapter.sectionNumber}. {chapter.sectionTitle}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onToggleComplete(chapter.slug)}
          aria-pressed={isCompleted}
          className={`inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ember)] ${
            isCompleted
              ? 'border-[var(--ok)]/40 bg-[var(--ok-soft)] text-[var(--ok)]'
              : 'border-[var(--line-strong)] bg-[var(--bg)] text-[var(--muted)] hover:border-[var(--ok)]/50 hover:text-[var(--ink)]'
          }`}
        >
          {isCompleted ? (
            <>
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Completed</span>
            </>
          ) : (
            <>
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Mark complete</span>
            </>
          )}
        </button>
      </div>

      {/* Title & summary */}
      <header className="mt-4 border-b border-[var(--line)] pb-6">
        <div className="flex items-baseline gap-3">
          <span className="font-mono text-sm font-semibold text-[var(--ember)]">
            {String(chapter.order).padStart(2, '0')}
          </span>
          <h1 className="text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl">
            {chapter.title}
          </h1>
        </div>
        <p className="mt-2.5 text-base leading-relaxed text-[var(--muted)]">
          {chapter.summary}
        </p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {chapter.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-[var(--line)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[11px] text-[var(--muted)]"
            >
              #{tag}
            </span>
          ))}
        </div>
      </header>

      {/* Explanation prose */}
      <div className="mt-7">
        <Prose markdown={chapter.prose} />
      </div>

      {/* Syntax-highlighted Dragon code card */}
      <div className="mt-8">
        <CodeBlock
          key={chapter.slug}
          files={chapter.files}
          runCommand={chapter.runCommand}
        />
      </div>

      {/* Verified terminal output */}
      <div className="mt-5">
        <OutputPanel output={chapter.expectedOut} verify={chapter.verify} />
      </div>

      {/* Try It Yourself exercises */}
      {chapter.tryIt.length > 0 && (
        <section
          aria-label="Try it yourself"
          className="mt-8 rounded-2xl border border-[var(--gold)]/30 bg-[var(--gold-soft)] p-5"
        >
          <div className="flex items-center gap-2 text-sm font-semibold text-[var(--ink)]">
            <Sparkles className="h-4 w-4 text-[var(--gold)]" aria-hidden="true" />
            <span>Try It Yourself</span>
          </div>
          <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[var(--ink)]/90 marker:text-[var(--gold)]">
            {chapter.tryIt.map((item, idx) => (
              <li key={idx}>
                {parseInline(item).map((sp, si) =>
                  sp.kind === 'code' ? (
                    <code
                      key={si}
                      className="rounded border border-[var(--code-border)] bg-[var(--bg)]/80 px-1.5 py-0.5 font-mono text-[0.88em] text-[var(--ember)]"
                    >
                      {sp.text}
                    </code>
                  ) : (
                    <span key={si}>{sp.text}</span>
                  )
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Prev / Next footer navigation */}
      <nav
        aria-label="Chapter pagination"
        className="mt-10 grid gap-3 border-t border-[var(--line)] pt-7 sm:grid-cols-2"
      >
        {prev ? (
          <a
            href={`#/examples/${prev.slug}`}
            className="group flex flex-col rounded-xl border border-[var(--line)] bg-[var(--surface-elevated)] p-4 transition-colors hover:border-[var(--ember)]/50 hover:bg-[var(--surface)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ember)]"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--muted)]">
              <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />
              <span>Previous · {String(prev.order).padStart(2, '0')}</span>
            </span>
            <span className="mt-1 text-sm font-semibold text-[var(--ink)] group-hover:text-[var(--ember)]">
              {prev.title}
            </span>
          </a>
        ) : (
          <a
            href="#/"
            className="group flex flex-col rounded-xl border border-[var(--line)] bg-[var(--surface-elevated)] p-4 transition-colors hover:border-[var(--ember)]/50 hover:bg-[var(--surface)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ember)]"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--muted)]">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to</span>
            </span>
            <span className="mt-1 text-sm font-semibold text-[var(--ink)] group-hover:text-[var(--ember)]">
              Overview & Index
            </span>
          </a>
        )}

        {next ? (
          <a
            href={`#/examples/${next.slug}`}
            className="group flex flex-col items-end rounded-xl border border-[var(--line)] bg-[var(--surface-elevated)] p-4 text-right transition-colors hover:border-[var(--ember)]/50 hover:bg-[var(--surface)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ember)]"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--muted)]">
              <span>Next · {String(next.order).padStart(2, '0')}</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
            <span className="mt-1 text-sm font-semibold text-[var(--ink)] group-hover:text-[var(--ember)]">
              {next.title}
            </span>
          </a>
        ) : (
          <a
            href="#/"
            className="group flex flex-col items-end rounded-xl border border-[var(--line)] bg-[var(--surface-elevated)] p-4 text-right transition-colors hover:border-[var(--ember)]/50 hover:bg-[var(--surface)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ember)]"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--ok)]">
              <span>Finished all {CHAPTERS.length} examples!</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span className="mt-1 text-sm font-semibold text-[var(--ink)] group-hover:text-[var(--ember)]">
              Return to Overview
            </span>
          </a>
        )}
      </nav>

      <p className="mt-5 text-center font-mono text-[11px] text-[var(--muted)]">
        Shortcuts: <kbd className="rounded border border-[var(--line)] px-1">/</kbd> search ·{' '}
        <kbd className="rounded border border-[var(--line)] px-1">[</kbd> /{' '}
        <kbd className="rounded border border-[var(--line)] px-1">]</kbd> previous / next chapter
      </p>
    </article>
  );
}
