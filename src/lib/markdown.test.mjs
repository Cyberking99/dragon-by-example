import assert from 'node:assert/strict';
import test from 'node:test';
import { parseMarkdown, parseInline } from './markdown.ts';
import { CHAPTERS, SECTIONS } from '../generated/chapters.ts';

test('parses headings, lists, callouts, tables, and inline spans', () => {
  const md = [
    '## Section',
    '',
    'Intro with `code`, **bold**, *em*, and [Dragon](https://www.dragon-lang.org/).',
    '',
    '| Col A | Col B |',
    '| --- | --- |',
    '| `x` | 1 |',
    '',
    '> [!TIP]',
    '> Run `dragon main.dgn` locally.',
    '',
    '- First item',
    '- Second item',
  ].join('\n');

  const blocks = parseMarkdown(md);
  assert.equal(blocks[0].kind, 'heading');
  assert.equal(blocks[1].kind, 'paragraph');
  assert.equal(blocks[2].kind, 'table');
  assert.equal(blocks[3].kind, 'callout');
  assert.equal(blocks[3].tone, 'tip');
  assert.equal(blocks[4].kind, 'list');
  assert.equal(blocks[4].items.length, 2);

  const inline = parseInline('Use `showln` in **Dragon**');
  assert.ok(inline.some((s) => s.kind === 'code' && s.text === 'showln'));
  assert.ok(inline.some((s) => s.kind === 'strong' && s.text === 'Dragon'));
});

test('all 40 generated chapters across 9 sections have valid prose, files, and outputs', () => {
  assert.equal(SECTIONS.length, 9);
  assert.equal(CHAPTERS.length, 40);
  const seen = new Set();

  for (let i = 0; i < CHAPTERS.length; i++) {
    const ch = CHAPTERS[i];
    assert.equal(ch.order, i + 1, `contiguous order for ${ch.slug}`);
    assert.ok(!seen.has(ch.slug), `unique slug ${ch.slug}`);
    seen.add(ch.slug);
    assert.ok(ch.files.length >= 1, `at least 1 source file in ${ch.slug}`);
    assert.ok(ch.expectedOut.trim().length > 0, `non-empty verified output in ${ch.slug}`);
    const parsed = parseMarkdown(ch.prose);
    assert.ok(parsed.length >= 1, `non-empty prose in ${ch.slug}`);
  }
});
