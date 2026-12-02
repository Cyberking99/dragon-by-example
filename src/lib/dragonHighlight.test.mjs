import assert from 'node:assert/strict';
import test from 'node:test';
import { tokenizeDragon, splitTokensIntoLines } from './dragonHighlight.ts';

test('highlights Dragon keywords, comments, booleans, and built-ins', () => {
  const src = `// greeting\nconst NAME = "Dragon"\nasync func run() { showln(True, null) }`;
  const tokens = tokenizeDragon(src);

  assert.equal(tokens[0].kind, 'comment');
  assert.ok(tokens.some((t) => t.kind === 'keyword' && t.text === 'const'));
  assert.ok(tokens.some((t) => t.kind === 'constant' && t.text === 'NAME'));
  assert.ok(tokens.some((t) => t.kind === 'keyword' && t.text === 'async'));
  assert.ok(tokens.some((t) => t.kind === 'keyword' && t.text === 'func'));
  assert.ok(tokens.some((t) => t.kind === 'builtin' && t.text === 'showln'));
  assert.ok(tokens.some((t) => t.kind === 'boolean' && t.text === 'True'));
  assert.ok(tokens.some((t) => t.kind === 'boolean' && t.text === 'null'));
});

test('highlights template string interpolations recursively', () => {
  const src = 'showln(`hello ${name.upper()} + ${1 + 2}`)';
  const tokens = tokenizeDragon(src);

  assert.ok(tokens.some((t) => t.kind === 'interp' && t.text === '${'));
  assert.ok(tokens.some((t) => t.kind === 'method' && t.text === 'upper'));
  assert.ok(tokens.some((t) => t.kind === 'number' && t.text === '2'));
  assert.ok(tokens.some((t) => t.kind === 'interp' && t.text === '}'));
});

test('highlights augment, raw strings, operators, and splits into exact lines', () => {
  const src = `augment string {\n  re = r"\\d+"\n  x = a ?? b\n}`;
  const tokens = tokenizeDragon(src);

  assert.ok(tokens.some((t) => t.kind === 'keyword' && t.text === 'augment'));
  assert.ok(tokens.some((t) => t.kind === 'string' && t.text === 'r"\\d+"'));
  assert.ok(tokens.some((t) => t.kind === 'operator' && t.text === '??'));

  const lines = splitTokensIntoLines(tokens);
  assert.equal(lines.length, 4);
  assert.equal(
    lines.map((l) => l.map((t) => t.text).join('')).join('\n'),
    src
  );
});
