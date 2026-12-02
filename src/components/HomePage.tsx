import { ArrowRight, Check, CheckCircle2, Download, Flame, Terminal } from 'lucide-react';
import { CHAPTERS, SECTIONS } from '../generated/chapters';

interface HomePageProps {
  completed: Set<string>;
}

export function HomePage({ completed }: HomePageProps) {
  const firstIncomplete =
    CHAPTERS.find((c) => !completed.has(c.slug)) ?? CHAPTERS[0];
  const pct = Math.round((completed.size / CHAPTERS.length) * 100);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-10 lg:py-12">
      {/* Editorial Hero */}
      <section className="border-b border-[var(--line)] pb-10">
        <div className="inline-flex items-center gap-2 rounded-full border border-[var(--ember)]/25 bg-[var(--ember-soft)] px-3 py-1 font-mono text-xs font-medium text-[var(--ember)]">
          <Flame className="h-3.5 w-3.5" aria-hidden="true" />
          <span>40 CLI-verified examples · Dragon 2.0</span>
        </div>

        <h1 className="mt-4 text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-5xl">
          Dragon by Example
        </h1>

        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">
          A hands-on introduction to the{' '}
          <strong className="font-semibold text-[var(--ink)]">
            Dragon programming language
          </strong>{' '}
          through bite-sized, annotated programs — from variables and closures to
          the 18-module standard library, native{' '}
          <code className="rounded bg-[var(--code-bg)] px-1.5 py-0.5 text-[0.9em] text-[var(--ember)]">
            dragon/ui
          </code>{' '}
          desktop apps, C FFI, and bare-metal kernels.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={`#/examples/${firstIncomplete.slug}`}
            className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[var(--ember)] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[var(--ember-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ember)]"
          >
            <span>
              {completed.size > 0
                ? `Continue: ${String(firstIncomplete.order).padStart(2, '0')} ${firstIncomplete.title}`
                : 'Start with 01 Hello World'}
            </span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href="#/install"
            className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[var(--line-strong)] bg-[var(--bg)] px-4 py-2.5 text-sm font-semibold text-[var(--ink)] transition-colors hover:border-[var(--ember)]/50 hover:text-[var(--ember)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ember)]"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Install Dragon</span>
          </a>

          <div className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 font-mono text-xs text-[var(--muted)]">
            <Terminal className="h-3.5 w-3.5 text-[var(--gold)]" aria-hidden="true" />
            <span>$ dragon main.dgn</span>
          </div>
        </div>

        {/* Compact Verification & Progress Strip */}
        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-3">
            <div className="text-xs font-medium text-[var(--muted)]">Curriculum</div>
            <div className="mt-1 font-mono text-lg font-semibold text-[var(--ink)]">
              {CHAPTERS.length} chapters · {SECTIONS.length} sections
            </div>
          </div>

          <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-3">
            <div className="text-xs font-medium text-[var(--muted)]">Output Accuracy</div>
            <div className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-[var(--ok)]">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>Tested against real dragon CLI</span>
            </div>
          </div>

          <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-3">
            <div className="flex items-center justify-between text-xs font-medium text-[var(--muted)]">
              <span>Your Progress</span>
              <span className="font-mono text-[var(--ink)]">{pct}%</span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[var(--line)]">
              <div
                className="h-full rounded-full bg-[var(--ember)] transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section Quick-Jump Pills */}
      <nav aria-label="Jump to section" className="mt-8 flex flex-wrap gap-2">
        {SECTIONS.map((sec) => (
          <a
            key={sec.id}
            href={`#section-${sec.id}`}
            onClick={(e) => {
              e.preventDefault();
              document
                .getElementById(`section-${sec.id}`)
                ?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--bg)] px-3 py-1 text-xs font-medium text-[var(--muted)] transition-colors hover:border-[var(--ember)]/40 hover:text-[var(--ember)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ember)]"
          >
            <span className="font-mono text-[11px] text-[var(--ember)]">
              0{sec.number}
            </span>
            <span>{sec.title}</span>
          </a>
        ))}
      </nav>

      {/* Complete 9-Section Index */}
      <div className="mt-10 space-y-12">
        {SECTIONS.map((sec) => {
          const items = CHAPTERS.filter((c) => c.sectionId === sec.id);
          const doneInSec = items.filter((c) => completed.has(c.slug)).length;

          return (
            <section
              key={sec.id}
              id={`section-${sec.id}`}
              className="scroll-mt-20"
            >
              <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--line)] pb-2.5">
                <div>
                  <h2 className="text-xl font-bold text-[var(--ink)]">
                    <span className="mr-2 font-mono text-sm font-semibold text-[var(--ember)]">
                      0{sec.number}
                    </span>
                    {sec.title}
                  </h2>
                  <p className="mt-1 text-sm text-[var(--muted)]">
                    {sec.subtitle}
                  </p>
                </div>
                <span className="font-mono text-xs text-[var(--muted)]">
                  {doneInSec}/{items.length} done
                </span>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {items.map((ch) => {
                  const isDone = completed.has(ch.slug);
                  return (
                    <a
                      key={ch.slug}
                      href={`#/examples/${ch.slug}`}
                      className="group flex flex-col justify-between rounded-xl border border-[var(--line)] bg-[var(--surface-elevated)] p-4 transition-colors hover:border-[var(--ember)]/50 hover:bg-[var(--surface)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ember)]"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-xs font-semibold text-[var(--ember)]">
                            {String(ch.order).padStart(2, '0')}
                          </span>
                          {isDone ? (
                            <span className="inline-flex items-center gap-1 rounded-full bg-[var(--ok-soft)] px-2 py-0.5 text-[11px] font-medium text-[var(--ok)]">
                              <Check className="h-3 w-3" aria-hidden="true" />
                              Done
                            </span>
                          ) : (
                            <ArrowRight
                              className="h-4 w-4 text-[var(--muted)]/50 transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--ember)]"
                              aria-hidden="true"
                            />
                          )}
                        </div>
                        <h3 className="mt-1.5 text-[15px] font-semibold text-[var(--ink)] group-hover:text-[var(--ember)]">
                          {ch.title}
                        </h3>
                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[var(--muted)]">
                          {ch.summary}
                        </p>
                      </div>

                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {ch.tags.slice(0, 4).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-[var(--line)] bg-[var(--bg)] px-1.5 py-0.5 font-mono text-[10.5px] text-[var(--muted)]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </a>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
