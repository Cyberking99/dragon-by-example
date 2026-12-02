export type InlineSpan =
  | { kind: 'text'; text: string }
  | { kind: 'code'; text: string }
  | { kind: 'strong'; text: string }
  | { kind: 'em'; text: string }
  | { kind: 'link'; text: string; href: string };

export type MdBlock =
  | { kind: 'heading'; level: 2 | 3; text: string }
  | { kind: 'paragraph'; spans: InlineSpan[] }
  | { kind: 'list'; ordered: boolean; items: InlineSpan[][] }
  | { kind: 'callout'; tone: 'note' | 'tip'; spans: InlineSpan[] }
  | { kind: 'table'; headers: InlineSpan[][]; rows: InlineSpan[][][] }
  | { kind: 'code'; lang: string; content: string };

export function parseInline(text: string): InlineSpan[] {
  const spans: InlineSpan[] = [];
  const pattern = /(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g;
  let last = 0;
  let m: RegExpExecArray | null;

  while ((m = pattern.exec(text)) !== null) {
    if (m.index > last) {
      spans.push({ kind: 'text', text: text.slice(last, m.index) });
    }
    const raw = m[0];
    if (raw.startsWith('`')) {
      spans.push({ kind: 'code', text: raw.slice(1, -1) });
    } else if (raw.startsWith('**')) {
      spans.push({ kind: 'strong', text: raw.slice(2, -2) });
    } else if (raw.startsWith('*')) {
      spans.push({ kind: 'em', text: raw.slice(1, -1) });
    } else if (raw.startsWith('[')) {
      const lm = raw.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (lm) spans.push({ kind: 'link', text: lm[1], href: lm[2] });
      else spans.push({ kind: 'text', text: raw });
    }
    last = m.index + raw.length;
  }
  if (last < text.length) {
    spans.push({ kind: 'text', text: text.slice(last) });
  }
  return spans;
}

export function parseMarkdown(md: string): MdBlock[] {
  const blocks: MdBlock[] = [];
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) {
      i++;
      continue;
    }

    // Fenced code block
    const fence = line.match(/^```(\w*)\s*$/);
    if (fence) {
      const lang = fence[1] || 'text';
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith('```')) {
        codeLines.push(lines[i]);
        i++;
      }
      if (i < lines.length) i++;
      blocks.push({ kind: 'code', lang, content: codeLines.join('\n') });
      continue;
    }

    // Heading
    const heading = line.match(/^(#{2,3})\s+(.*)$/);
    if (heading) {
      blocks.push({
        kind: 'heading',
        level: heading[1].length === 2 ? 2 : 3,
        text: heading[2].trim(),
      });
      i++;
      continue;
    }

    // Callout blockquote (> [!NOTE] / > [!TIP])
    if (line.startsWith('>')) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].startsWith('>')) {
        quoteLines.push(lines[i].replace(/^>\s?/, ''));
        i++;
      }
      let tone: 'note' | 'tip' = 'note';
      if (quoteLines[0]?.startsWith('[!TIP]')) {
        tone = 'tip';
        quoteLines.shift();
      } else if (quoteLines[0]?.startsWith('[!NOTE]')) {
        tone = 'note';
        quoteLines.shift();
      }
      blocks.push({ kind: 'callout', tone, spans: parseInline(quoteLines.join(' ').trim()) });
      continue;
    }

    // Markdown table
    if (line.includes('|') && i + 1 < lines.length && /^\|?[\s:-]+\|/.test(lines[i + 1])) {
      const splitRow = (r: string) =>
        r
          .trim()
          .replace(/^\|/, '')
          .replace(/\|$/, '')
          .split('|')
          .map((c) => parseInline(c.trim()));
      const headers = splitRow(line);
      i += 2; // skip header + separator
      const rows: InlineSpan[][][] = [];
      while (i < lines.length && lines[i].includes('|') && lines[i].trim()) {
        rows.push(splitRow(lines[i]));
        i++;
      }
      blocks.push({ kind: 'table', headers, rows });
      continue;
    }

    // Unordered or ordered list
    if (/^\s*[-*]\s+/.test(line) || /^\s*\d+\.\s+/.test(line)) {
      const ordered = /^\s*\d+\.\s+/.test(line);
      const items: InlineSpan[][] = [];
      while (
        i < lines.length &&
        (ordered ? /^\s*\d+\.\s+/.test(lines[i]) : /^\s*[-*]\s+/.test(lines[i]))
      ) {
        const text = lines[i].replace(ordered ? /^\s*\d+\.\s+/ : /^\s*[-*]\s+/, '').trim();
        items.push(parseInline(text));
        i++;
      }
      blocks.push({ kind: 'list', ordered, items });
      continue;
    }

    // Paragraph
    const para: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].startsWith('#') &&
      !lines[i].startsWith('>') &&
      !lines[i].startsWith('```') &&
      !/^\s*[-*]\s+/.test(lines[i]) &&
      !/^\s*\d+\.\s+/.test(lines[i])
    ) {
      para.push(lines[i].trim());
      i++;
    }
    blocks.push({ kind: 'paragraph', spans: parseInline(para.join(' ')) });
  }

  return blocks;
}
