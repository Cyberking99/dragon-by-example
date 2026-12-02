import { useState } from 'react';
import { Check, CheckCircle2, Copy, TerminalSquare } from 'lucide-react';
import type { Chapter } from '../generated/chapters';

interface OutputPanelProps {
  output: string;
  verify: Chapter['verify'];
}

const VERIFY_LABELS: Record<Chapter['verify'], string> = {
  stdout: 'Verified with Dragon CLI',
  pattern: 'Verified with Dragon CLI (live values)',
  'ui-dump': 'Verified with dragon ui-dump',
  static: 'Bare-metal QEMU sample',
};

export function OutputPanel({ output, verify }: OutputPanelProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section
      aria-label="Verified program output"
      className="overflow-hidden rounded-2xl border border-[var(--term-border)] bg-[var(--term-bg)] text-[var(--term-ink)] shadow-xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--term-border)] bg-[var(--term-header)] px-4 py-2.5">
        <div className="flex items-center gap-2 text-xs font-medium">
          <TerminalSquare
            className="h-4 w-4 text-[#fbbf24]"
            aria-hidden="true"
          />
          <span className="font-mono uppercase tracking-wider text-[#e8e4dc]">
            Output
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#142a1e] px-2.5 py-0.5 text-[11px] font-medium text-[#4ade80] ring-1 ring-[#4ade80]/25">
            <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
            {VERIFY_LABELS[verify]}
          </span>

          <button
            type="button"
            onClick={handleCopy}
            aria-label="Copy program output"
            className="inline-flex min-h-8 items-center gap-1 rounded-md border border-[var(--term-border)] px-2 text-xs text-[var(--term-muted)] transition-colors hover:border-[#fbbf24]/50 hover:text-[var(--term-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fbbf24]"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#4ade80]" aria-hidden="true" />
                <span className="text-[#4ade80]">Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      <pre className="m-0 overflow-x-auto p-4 font-mono text-[13px] leading-[1.65] text-[var(--term-ink)]">
        <code>{output || '(no output)'}</code>
      </pre>
    </section>
  );
}
