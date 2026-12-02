import { Info, Lightbulb } from 'lucide-react';
import { parseMarkdown, type InlineSpan } from '../lib/markdown';
import { tokenizeCode } from '../lib/dragonHighlight';

function InlineSpans({ spans }: { spans: InlineSpan[] }) {
  return (
    <>
      {spans.map((sp, i) => {
        if (sp.kind === 'text') return <span key={i}>{sp.text}</span>;
        if (sp.kind === 'code') {
          return (
            <code
              key={i}
              className="rounded border border-[var(--code-border)] bg-[var(--code-bg)] px-1.5 py-0.5 text-[0.86em] font-medium text-[var(--ember)]"
            >
              {sp.text}
            </code>
          );
        }
        if (sp.kind === 'strong') {
          return (
            <strong key={i} className="font-semibold text-[var(--ink)]">
              {sp.text}
            </strong>
          );
        }
        if (sp.kind === 'em') {
          return (
            <em key={i} className="italic">
              {sp.text}
            </em>
          );
        }
        return (
          <a
            key={i}
            href={sp.href}
            target={sp.href.startsWith('http') ? '_blank' : undefined}
            rel={sp.href.startsWith('http') ? 'noreferrer' : undefined}
            className="font-medium text-[var(--ember)] underline decoration-[var(--line-strong)] underline-offset-4 hover:decoration-[var(--ember)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ember)]"
          >
            {sp.text}
          </a>
        );
      })}
    </>
  );
}

export function Prose({ markdown }: { markdown: string }) {
  const blocks = parseMarkdown(markdown);
  return (
    <div className="space-y-4 text-[15.5px] leading-[1.7] text-[var(--ink)]">
      {blocks.map((block, idx) => {
        if (block.kind === 'heading') {
          if (block.level === 2) {
            return (
              <h2
                key={idx}
                className="pt-3 text-lg font-semibold text-[var(--ink)]"
              >
                {block.text}
              </h2>
            );
          }
          return (
            <h3
              key={idx}
              className="pt-2 text-base font-semibold text-[var(--ink)]"
            >
              {block.text}
            </h3>
          );
        }

        if (block.kind === 'paragraph') {
          return (
            <p key={idx} className="text-[var(--ink)]/90">
              <InlineSpans spans={block.spans} />
            </p>
          );
        }

        if (block.kind === 'list') {
          const Tag = block.ordered ? 'ol' : 'ul';
          return (
            <Tag
              key={idx}
              className={`space-y-1.5 pl-5 text-[var(--ink)]/90 ${
                block.ordered ? 'list-decimal' : 'list-disc'
              } marker:text-[var(--ember)]`}
            >
              {block.items.map((item, ii) => (
                <li key={ii}>
                  <InlineSpans spans={item} />
                </li>
              ))}
            </Tag>
          );
        }

        if (block.kind === 'callout') {
          const isTip = block.tone === 'tip';
          return (
            <div
              key={idx}
              role="note"
              className={`flex gap-3 rounded-xl border px-4 py-3 text-sm leading-relaxed ${
                isTip
                  ? 'border-[var(--gold)]/30 bg-[var(--gold-soft)] text-[var(--ink)]'
                  : 'border-[var(--ember)]/25 bg-[var(--ember-soft)] text-[var(--ink)]'
              }`}
            >
              {isTip ? (
                <Lightbulb
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--gold)]"
                  aria-hidden="true"
                />
              ) : (
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ember)]"
                  aria-hidden="true"
                />
              )}
              <div>
                <span className="mr-1.5 font-semibold uppercase tracking-wide text-xs">
                  {isTip ? 'Tip:' : 'Note:'}
                </span>
                <InlineSpans spans={block.spans} />
              </div>
            </div>
          );
        }

        if (block.kind === 'table') {
          return (
            <div
              key={idx}
              className="overflow-x-auto rounded-xl border border-[var(--line)]"
            >
              <table className="w-full border-collapse text-left text-sm">
                <thead className="bg-[var(--surface)] text-xs uppercase tracking-wider text-[var(--muted)]">
                  <tr>
                    {block.headers.map((h, hi) => (
                      <th
                        key={hi}
                        className="border-b border-[var(--line)] px-3.5 py-2.5 font-semibold"
                      >
                        <InlineSpans spans={h} />
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--line)]">
                  {block.rows.map((row, ri) => (
                    <tr key={ri} className="bg-[var(--bg)]">
                      {row.map((cell, ci) => (
                        <td key={ci} className="px-3.5 py-2.5">
                          <InlineSpans spans={cell} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }

        const toks = tokenizeCode(block.content, block.lang);
        return (
          <pre
            key={idx}
            className="overflow-x-auto rounded-xl border border-[var(--code-border)] bg-[var(--code-bg)] p-4 text-[13.5px] leading-relaxed"
          >
            <code>
              {toks.map((t, ti) => (
                <span key={ti} className={`tok-${t.kind}`}>
                  {t.text}
                </span>
              ))}
            </code>
          </pre>
        );
      })}
    </div>
  );
}
