export type TokenKind =
  | 'plain'
  | 'comment'
  | 'keyword'
  | 'control'
  | 'exception'
  | 'operator'
  | 'string'
  | 'escape'
  | 'interp'
  | 'number'
  | 'boolean'
  | 'special'
  | 'constant'
  | 'builtin'
  | 'type'
  | 'function'
  | 'method'
  | 'property'
  | 'punctuation';

export interface Token {
  kind: TokenKind;
  text: string;
}

const KEYWORDS = new Set([
  'func', 'class', 'extends', 'augment', 'new', 'var', 'const',
  'return', 'import', 'as', 'async', 'await',
]);

const CONTROL = new Set([
  'if', 'elif', 'else', 'switch', 'case', 'default',
  'for', 'in', 'while', 'do', 'break', 'continue',
]);

const EXCEPTIONS = new Set(['try', 'catch', 'finally', 'raise']);
const WORD_OPS = new Set(['and', 'or', 'not']);
const BOOLEANS = new Set(['True', 'False', 'null']);
const SPECIAL = new Set(['this', 'super']);
const BUILTIN_CONSTS = new Set(['PI', 'E', 'argv']);

const BUILTINS = new Set([
  'show', 'showln', 'readln', 'format', 'typeof', 'len', 'str', 'int', 'float',
  'parse_int', 'parse_float', 'list', 'hashmap', 'bytes', 'regex', 'chr', 'ord',
  'sleep', 'exit', 'gc', 'abs', 'min', 'max', 'pow', 'sin', 'floor_int',
  'round_int', 'now_ms', 'class_name', 'is_a', 'has_attr', 'set_attr',
  'json_compact', 'same', 'runApp',
]);

const MULTI_OPS = ['...', '<<=', '>>=', '+=', '-=', '*=', '/=', '%=', '==', '!=', '<=', '>=', '=>', '??', '<<', '>>', '++', '--'];
const SINGLE_OPS = new Set(['=', '+', '-', '*', '/', '%', '<', '>', '!', '~', '&', '|', '^', '?', ':']);
const PUNCT = new Set(['(', ')', '[', ']', '{', '}', ',', '.', ';']);

function isIdentStart(ch: string): boolean {
  return (ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z') || ch === '_';
}

function isIdentPart(ch: string): boolean {
  return isIdentStart(ch) || (ch >= '0' && ch <= '9');
}

function isDigit(ch: string): boolean {
  return ch >= '0' && ch <= '9';
}

function pushToken(out: Token[], kind: TokenKind, text: string) {
  if (!text) return;
  const last = out[out.length - 1];
  if (last && last.kind === kind) {
    last.text += text;
  } else {
    out.push({ kind, text });
  }
}

export function tokenizeDragon(src: string): Token[] {
  const out: Token[] = [];
  const n = src.length;
  let i = 0;
  let prevNonWs = '';

  while (i < n) {
    const ch = src[i];

    // Whitespace
    if (ch === ' ' || ch === '\t' || ch === '\r' || ch === '\n') {
      let j = i + 1;
      while (j < n && (src[j] === ' ' || src[j] === '\t' || src[j] === '\r' || src[j] === '\n')) j++;
      pushToken(out, 'plain', src.slice(i, j));
      i = j;
      continue;
    }

    // Single-line comment
    if (ch === '/' && src[i + 1] === '/') {
      let j = i + 2;
      while (j < n && src[j] !== '\n') j++;
      pushToken(out, 'comment', src.slice(i, j));
      i = j;
      continue;
    }

    // Block comment
    if (ch === '/' && src[i + 1] === '*') {
      let j = i + 2;
      while (j + 1 < n && !(src[j] === '*' && src[j + 1] === '/')) j++;
      j = j + 1 < n ? j + 2 : n;
      pushToken(out, 'comment', src.slice(i, j));
      i = j;
      continue;
    }

    // Raw string r"..." or r'...'
    if (ch === 'r' && (src[i + 1] === '"' || src[i + 1] === "'")) {
      const q = src[i + 1];
      let j = i + 2;
      while (j < n && src[j] !== q) j++;
      if (j < n) j++;
      pushToken(out, 'string', src.slice(i, j));
      prevNonWs = 'string';
      i = j;
      continue;
    }

    // Standard quoted string "..." or '...'
    if (ch === '"' || ch === "'") {
      const q = ch;
      let j = i + 1;
      let segStart = i;
      while (j < n && src[j] !== q) {
        if (src[j] === '\\' && j + 1 < n) {
          pushToken(out, 'string', src.slice(segStart, j));
          pushToken(out, 'escape', src.slice(j, j + 2));
          j += 2;
          segStart = j;
        } else {
          j++;
        }
      }
      if (j < n) j++;
      pushToken(out, 'string', src.slice(segStart, j));
      prevNonWs = 'string';
      i = j;
      continue;
    }

    // Backtick template string with ${...} interpolation
    if (ch === '`') {
      pushToken(out, 'string', '`');
      i++;
      let segStart = i;
      while (i < n && src[i] !== '`') {
        if (src[i] === '\\' && i + 1 < n) {
          pushToken(out, 'string', src.slice(segStart, i));
          pushToken(out, 'escape', src.slice(i, i + 2));
          i += 2;
          segStart = i;
        } else if (src[i] === '$' && src[i + 1] === '{') {
          pushToken(out, 'string', src.slice(segStart, i));
          pushToken(out, 'interp', '${');
          i += 2;
          let depth = 1;
          const exprStart = i;
          while (i < n && depth > 0) {
            if (src[i] === '{') depth++;
            else if (src[i] === '}') depth--;
            if (depth > 0) i++;
          }
          const innerTokens = tokenizeDragon(src.slice(exprStart, i));
          for (const t of innerTokens) pushToken(out, t.kind, t.text);
          if (i < n && src[i] === '}') {
            pushToken(out, 'interp', '}');
            i++;
          }
          segStart = i;
        } else {
          i++;
        }
      }
      if (i < n && src[i] === '`') {
        pushToken(out, 'string', src.slice(segStart, i + 1));
        i++;
      } else {
        pushToken(out, 'string', src.slice(segStart, i));
      }
      prevNonWs = 'string';
      continue;
    }

    // Numbers (hex or decimal/float)
    if (isDigit(ch)) {
      let j = i;
      if (ch === '0' && (src[i + 1] === 'x' || src[i + 1] === 'X')) {
        j += 2;
        while (j < n && /[0-9a-fA-F_]/.test(src[j])) j++;
      } else {
        while (j < n && (isDigit(src[j]) || src[j] === '_')) j++;
        if (src[j] === '.' && j + 1 < n && isDigit(src[j + 1])) {
          j++;
          while (j < n && (isDigit(src[j]) || src[j] === '_')) j++;
        }
      }
      pushToken(out, 'number', src.slice(i, j));
      prevNonWs = 'number';
      i = j;
      continue;
    }

    // Identifiers & keywords
    if (isIdentStart(ch)) {
      let j = i + 1;
      while (j < n && isIdentPart(src[j])) j++;
      const word = src.slice(i, j);
      let k = j;
      while (k < n && (src[k] === ' ' || src[k] === '\t')) k++;
      const followedByParen = src[k] === '(';
      const isMember = prevNonWs === '.';

      let kind: TokenKind = 'plain';
      if (isMember) {
        kind = followedByParen ? 'method' : 'property';
      } else if (KEYWORDS.has(word)) {
        kind = 'keyword';
      } else if (CONTROL.has(word)) {
        kind = 'control';
      } else if (EXCEPTIONS.has(word)) {
        kind = 'exception';
      } else if (WORD_OPS.has(word)) {
        kind = 'operator';
      } else if (BOOLEANS.has(word)) {
        kind = 'boolean';
      } else if (SPECIAL.has(word)) {
        kind = 'special';
      } else if (BUILTIN_CONSTS.has(word) || /^[A-Z][A-Z0-9_]+$/.test(word)) {
        kind = 'constant';
      } else if (BUILTINS.has(word)) {
        kind = 'builtin';
      } else if (/^[A-Z][A-Za-z0-9_]*$/.test(word)) {
        kind = 'type';
      } else if (followedByParen) {
        kind = 'function';
      }

      pushToken(out, kind, word);
      prevNonWs = word;
      i = j;
      continue;
    }

    // Multi-char operators
    const multi = MULTI_OPS.find((op) => src.startsWith(op, i));
    if (multi) {
      pushToken(out, 'operator', multi);
      prevNonWs = multi;
      i += multi.length;
      continue;
    }

    if (SINGLE_OPS.has(ch)) {
      pushToken(out, 'operator', ch);
      prevNonWs = ch;
      i++;
      continue;
    }

    if (PUNCT.has(ch)) {
      pushToken(out, 'punctuation', ch);
      prevNonWs = ch;
      i++;
      continue;
    }

    pushToken(out, 'plain', ch);
    prevNonWs = ch;
    i++;
  }

  return out;
}

export function tokenizeJson(src: string): Token[] {
  const out: Token[] = [];
  const n = src.length;
  let i = 0;
  while (i < n) {
    const ch = src[i];
    if (/\s/.test(ch)) {
      let j = i + 1;
      while (j < n && /\s/.test(src[j])) j++;
      pushToken(out, 'plain', src.slice(i, j));
      i = j;
      continue;
    }
    if (ch === '"') {
      let j = i + 1;
      while (j < n && src[j] !== '"') {
        if (src[j] === '\\' && j + 1 < n) j += 2;
        else j++;
      }
      if (j < n) j++;
      let k = j;
      while (k < n && (src[k] === ' ' || src[k] === '\t')) k++;
      const isKey = src[k] === ':';
      pushToken(out, isKey ? 'property' : 'string', src.slice(i, j));
      i = j;
      continue;
    }
    if (ch === '-' || isDigit(ch)) {
      let j = i + 1;
      while (j < n && /[0-9.eE+-]/.test(src[j])) j++;
      pushToken(out, 'number', src.slice(i, j));
      i = j;
      continue;
    }
    if (src.startsWith('true', i) || src.startsWith('false', i) || src.startsWith('null', i)) {
      const len = src.startsWith('false', i) ? 5 : 4;
      pushToken(out, 'boolean', src.slice(i, i + len));
      i += len;
      continue;
    }
    pushToken(out, 'punctuation', ch);
    i++;
  }
  return out;
}

export function tokenizeBash(src: string): Token[] {
  const out: Token[] = [];
  const lines = src.split('\n');
  lines.forEach((line, li) => {
    if (li > 0) pushToken(out, 'plain', '\n');
    const commentIdx = line.indexOf('#');
    const codePart = commentIdx >= 0 ? line.slice(0, commentIdx) : line;
    const commentPart = commentIdx >= 0 ? line.slice(commentIdx) : '';

    const parts = codePart.split(/(\s+)/);
    let sawCmd = false;
    for (const part of parts) {
      if (!part) continue;
      if (/^\s+$/.test(part)) {
        pushToken(out, 'plain', part);
      } else if (!sawCmd) {
        pushToken(out, 'function', part);
        sawCmd = true;
      } else if (part.startsWith('--') || part.startsWith('-')) {
        pushToken(out, 'keyword', part);
      } else if (part.startsWith('"') || part.startsWith("'")) {
        pushToken(out, 'string', part);
      } else {
        pushToken(out, 'plain', part);
      }
    }
    if (commentPart) pushToken(out, 'comment', commentPart);
  });
  return out;
}

export function tokenizeCode(src: string, lang: string): Token[] {
  if (lang === 'dragon' || lang === 'dgn') return tokenizeDragon(src);
  if (lang === 'json') return tokenizeJson(src);
  if (lang === 'bash' || lang === 'sh') return tokenizeBash(src);
  return [{ kind: 'plain', text: src }];
}

export function splitTokensIntoLines(tokens: Token[]): Token[][] {
  const lines: Token[][] = [[]];
  for (const tok of tokens) {
    if (!tok.text.includes('\n')) {
      lines[lines.length - 1].push(tok);
      continue;
    }
    const parts = tok.text.split('\n');
    parts.forEach((part, idx) => {
      if (idx > 0) lines.push([]);
      if (part) lines[lines.length - 1].push({ kind: tok.kind, text: part });
    });
  }
  return lines;
}
