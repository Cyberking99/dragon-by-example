import { useState } from 'react';
import { Check, Copy, FileCode2, Hash, Terminal } from 'lucide-react';
import type { ChapterFile } from '../generated/chapters';
import { splitTokensIntoLines, tokenizeCode } from '../lib/dragonHighlight';

interface CodeBlockProps {
  files: ChapterFile[];
  runCommand: string;
}

export function CodeBlock({ files, runCommand }: CodeBlockProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [showLines, setShowLines] = useState(true);
  const [copied, setCopied] = useState(false);

  const safeIdx = activeIdx < files.length ? activeIdx : 0;
  const activeFile = files[safeIdx];
  const tokenLines = splitTokensIntoLines(
    tokenizeCode(activeFile.content, activeFile.lang)
  );

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(activeFile.content);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section
      aria-label="Dragon source code"
      className="overflow-hidden rounded-2xl border border-[var(--code-border)] bg-[var(--code-bg)] shadow-xs"
    >
      {/* Top tab & action bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--code-border)] bg-[var(--code-header)] px-3 py-2">
        <div
          className="flex flex-wrap items-center gap-1"
          role={files.length > 1 ? 'tablist' : undefined}
        >
          {files.map((f, idx) => {
            const isActive = idx === safeIdx;
            if (files.length === 1) {
              return (
                <div
                  key={f.name}
                  className="flex items-center gap-2 px-2 py-1 font-mono text-xs font-medium text-[var(--ink)]"
                >
                  <FileCode2
                    className="h-3.5 w-3.5 text-[var(--ember)]"
                    aria-hidden="true"
                  />
                  <span>{f.name}</span>
                </div>
              );
            }
            return (
              <button
                key={f.name}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIdx(idx)}
                className={`inline-flex min-h-9 items-center gap-1.5 rounded-lg px-2.5 py-1 font-mono text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ember)] ${
                  isActive
                    ? 'bg-[var(--code-bg)] text-[var(--ink)] shadow-2xs ring-1 ring-[var(--code-border)]'
                    : 'text-[var(--muted)] hover:text-[var(--ink)]'
                }`}
              >
                <FileCode2
                  className={`h-3.5 w-3.5 ${
                    isActive ? 'text-[var(--ember)]' : 'text-[var(--muted)]'
                  }`}
                  aria-hidden="true"
                />
                {f.name}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setShowLines((v) => !v)}
            aria-pressed={showLines}
            title={showLines ? 'Hide line numbers' : 'Show line numbers'}
            className={`inline-flex min-h-9 items-center gap-1 rounded-lg border px-2.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ember)] ${
              showLines
                ? 'border-[var(--code-border)] bg-[var(--code-bg)] text-[var(--ink)]'
                : 'border-transparent text-[var(--muted)] hover:bg-[var(--code-bg)] hover:text-[var(--ink)]'
            }`}
          >
            <Hash className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Lines</span>
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[var(--code-border)] bg-[var(--code-bg)] px-3 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--ember)]/50 hover:text-[var(--ember)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ember)]"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[var(--ok)]" aria-hidden="true" />
                <span className="text-[var(--ok)]">Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Code viewport */}
      <div className="overflow-x-auto py-4">
        <pre className="m-0 font-mono text-[13.5px] leading-[1.68]">
          <code>
            {tokenLines.map((lineTokens, li) => (
              <div
                key={li}
                className="flex px-4 hover:bg-[var(--code-header)]/45"
              >
                {showLines && (
                  <span
                    aria-hidden="true"
                    className="mr-5 w-7 shrink-0 select-none text-right text-xs leading-[1.95] text-[var(--code-gutter)]"
                  >
                    {li + 1}
                  </span>
                )}
                <span className="whitespace-pre">
                  {lineTokens.length === 0 ? (
                    '\u200b'
                  ) : (
                    lineTokens.map((tok, ti) => (
                      <span key={ti} className={`tok-${tok.kind}`}>
                        {tok.text}
                      </span>
                    ))
                  )}
                </span>
              </div>
            ))}
          </code>
        </pre>
      </div>

      {/* Run locally footer bar */}
      <div className="flex flex-wrap items-center gap-2 border-t border-[var(--code-border)] bg-[var(--code-header)]/60 px-4 py-2 font-mono text-xs text-[var(--muted)]">
        <Terminal className="h-3.5 w-3.5 shrink-0 text-[var(--gold)]" aria-hidden="true" />
        <span className="select-none text-[var(--muted)]">$</span>
        <span className="text-[var(--ink)]">{runCommand}</span>
      </div>
    </section>
  );
}
