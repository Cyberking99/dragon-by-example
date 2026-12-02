import fs from 'node:fs';
import path from 'node:path';

export const SECTIONS_META = [
  {
    id: '01-fundamentals',
    number: 1,
    title: 'Fundamentals',
    subtitle: 'Hello World, variables, types, strings, operators, and CLI I/O',
  },
  {
    id: '02-control-flow',
    number: 2,
    title: 'Control Flow',
    subtitle: 'Branching, loops, switch/case, and short-circuit guard patterns',
  },
  {
    id: '03-functions',
    number: 3,
    title: 'Functions & Closures',
    subtitle: 'Named args, variadics, arrow lambdas, higher-order pipelines, and recursion',
  },
  {
    id: '04-collections',
    number: 4,
    title: 'Collections & Text',
    subtitle: 'Lists, functional transforms, maps, raw bytes, Base64, and regex',
  },
  {
    id: '05-oop-and-runtime',
    number: 5,
    title: 'OOP & Runtime',
    subtitle: 'Classes, inheritance, augment blocks, reflection, and mark-and-sweep GC',
  },
  {
    id: '06-modules-and-errors',
    number: 6,
    title: 'Modules & Errors',
    subtitle: 'try/catch/finally, multi-file imports, package.json projects, and tests',
  },
  {
    id: '07-concurrency',
    number: 7,
    title: 'Concurrency',
    subtitle: 'Async functions, promises, and OS threads',
  },
  {
    id: '08-stdlib',
    number: 8,
    title: 'Standard Library',
    subtitle: 'Math, time, JSON, XML, files, paths, OS, crypto, UUIDs, and networking',
  },
  {
    id: '09-apps-and-systems',
    number: 9,
    title: 'UI, Native & Bare-Metal',
    subtitle: 'dragon/ui apps, Linux/Windows desktop targets, native C/FFI, and bare-metal',
  },
];

function parseScalar(raw) {
  const s = raw.trim();
  if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
    try {
      return s.startsWith('"') ? JSON.parse(s) : s.slice(1, -1);
    } catch {
      return s.slice(1, -1);
    }
  }
  if (s === 'true') return true;
  if (s === 'false') return false;
  if (/^-?\d+(\.\d+)?$/.test(s)) return Number(s);
  if (s.startsWith('[') && s.endsWith(']')) {
    const inner = s.slice(1, -1).trim();
    if (!inner) return [];
    const items = [];
    let cur = '';
    let quote = null;
    for (let i = 0; i < inner.length; i++) {
      const ch = inner[i];
      if (quote) {
        if (ch === '\\' && i + 1 < inner.length) {
          cur += ch + inner[++i];
        } else if (ch === quote) {
          cur += ch;
          quote = null;
        } else {
          cur += ch;
        }
      } else if (ch === '"' || ch === "'") {
        quote = ch;
        cur += ch;
      } else if (ch === ',') {
        items.push(parseScalar(cur));
        cur = '';
      } else {
        cur += ch;
      }
    }
    if (cur.trim()) items.push(parseScalar(cur));
    return items;
  }
  return s;
}

export function parseFrontmatter(mdText) {
  const normalized = mdText.replace(/\r\n/g, '\n');
  if (!normalized.startsWith('---\n')) {
    return { data: {}, body: normalized.trim() };
  }
  const end = normalized.indexOf('\n---\n', 4);
  if (end === -1) {
    return { data: {}, body: normalized.trim() };
  }
  const rawYaml = normalized.slice(4, end);
  const body = normalized.slice(end + 5).trim();
  const data = {};
  let currentListKey = null;

  for (const line of rawYaml.split('\n')) {
    if (!line.trim() || line.trim().startsWith('#')) continue;
    const listMatch = line.match(/^\s+-\s+(.*)$/);
    if (listMatch && currentListKey) {
      data[currentListKey].push(parseScalar(listMatch[1]));
      continue;
    }
    const kv = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/);
    if (!kv) continue;
    const [, key, rest] = kv;
    if (rest.trim() === '') {
      data[key] = [];
      currentListKey = key;
    } else {
      data[key] = parseScalar(rest);
      currentListKey = null;
    }
  }
  return { data, body };
}

function langForFile(relPath) {
  if (relPath.endsWith('.dgn')) return 'dragon';
  if (relPath.endsWith('.json')) return 'json';
  if (relPath.endsWith('.sh') || relPath.endsWith('.bash')) return 'bash';
  return 'text';
}

function collectFilesRecursive(dir, baseDir, out) {
  const entries = fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name));
  for (const ent of entries) {
    const full = path.join(dir, ent.name);
    const rel = path.relative(baseDir, full).replace(/\\/g, '/');
    if (ent.isDirectory()) {
      collectFilesRecursive(full, baseDir, out);
    } else if (rel !== 'index.md' && rel !== 'expected.out') {
      out.push({
        name: rel,
        lang: langForFile(rel),
        content: fs.readFileSync(full, 'utf8').replace(/\r\n/g, '\n').trimEnd(),
      });
    }
  }
}

export function discoverChapters(rootDir) {
  const contentDir = path.join(rootDir, 'content');
  if (!fs.existsSync(contentDir)) return [];

  const sectionIndex = new Map(SECTIONS_META.map((s) => [s.id, s]));
  const chapters = [];

  for (const secMeta of SECTIONS_META) {
    const secDir = path.join(contentDir, secMeta.id);
    if (!fs.existsSync(secDir)) continue;
    const dirs = fs
      .readdirSync(secDir, { withFileTypes: true })
      .filter((d) => d.isDirectory())
      .map((d) => d.name)
      .sort();

    for (const dirName of dirs) {
      const chDir = path.join(secDir, dirName);
      const mdPath = path.join(chDir, 'index.md');
      if (!fs.existsSync(mdPath)) {
        throw new Error(`Missing index.md in ${chDir}`);
      }
      const { data, body } = parseFrontmatter(fs.readFileSync(mdPath, 'utf8'));
      const outPath = path.join(chDir, 'expected.out');
      const expectedOut = fs.existsSync(outPath)
        ? fs.readFileSync(outPath, 'utf8').replace(/\r\n/g, '\n').trimEnd()
        : '';

      const files = [];
      collectFilesRecursive(chDir, chDir, files);
      // Place main.dgn or lib/main.dgn first so the primary source is always the default tab.
      files.sort((a, b) => {
        const score = (n) => (n === 'main.dgn' ? 0 : n === 'lib/main.dgn' ? 1 : n === 'package.json' ? 3 : 2);
        return score(a.name) - score(b.name) || a.name.localeCompare(b.name);
      });

      const slug = dirName.replace(/^\d+-/, '');
      const sec = sectionIndex.get(secMeta.id);

      chapters.push({
        order: Number(data.order ?? parseInt(dirName, 10)),
        slug,
        dirName,
        dirPath: chDir,
        sectionId: sec.id,
        sectionTitle: sec.title,
        sectionNumber: sec.number,
        title: String(data.title || slug),
        summary: String(data.summary || ''),
        tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
        verify: String(data.verify || 'stdout'),
        args: Array.isArray(data.args) ? data.args.map(String) : [],
        expectPatterns: Array.isArray(data.expectPatterns) ? data.expectPatterns.map(String) : [],
        runCommand: String(data.runCommand || (files[0]?.name === 'lib/main.dgn' ? 'dragon run' : 'dragon main.dgn')),
        tryIt: Array.isArray(data.tryIt) ? data.tryIt.map(String) : [],
        prose: body,
        files,
        expectedOut,
      });
    }
  }

  chapters.sort((a, b) => a.order - b.order);
  return chapters;
}
