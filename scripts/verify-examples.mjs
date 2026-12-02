import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { discoverChapters } from './lib-frontmatter.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const updateSnapshots = process.argv.includes('--update');
const filterArg = process.argv.find((a) => a.startsWith('--only='))?.slice(7);

function resolveDragonBin() {
  if (process.env.DRAGON_BIN && fs.existsSync(process.env.DRAGON_BIN)) {
    return process.env.DRAGON_BIN;
  }
  const candidates = [
    path.resolve(rootDir, '../../Language/dragon-lang/target/release/dragon'),
    path.resolve(rootDir, '../../Language/dragon-lang/target/debug/dragon'),
    'dragon',
  ];
  for (const cand of candidates) {
    if (cand === 'dragon') {
      const probe = spawnSync('which', ['dragon'], { encoding: 'utf8' });
      if (probe.status === 0 && probe.stdout.trim()) return probe.stdout.trim();
    } else if (fs.existsSync(cand)) {
      return cand;
    }
  }
  throw new Error(
    'Could not find dragon CLI binary. Build dragon-lang or set DRAGON_BIN=/path/to/dragon.'
  );
}

function copyDirRecursive(src, dst) {
  fs.mkdirSync(dst, { recursive: true });
  for (const ent of fs.readdirSync(src, { withFileTypes: true })) {
    if (ent.name === 'index.md' || ent.name === 'expected.out') continue;
    const s = path.join(src, ent.name);
    const d = path.join(dst, ent.name);
    if (ent.isDirectory()) copyDirRecursive(s, d);
    else fs.copyFileSync(s, d);
  }
}

function normalizeOut(s) {
  return String(s || '')
    .replace(/\r\n/g, '\n')
    .trimEnd();
}

const dragonBin = resolveDragonBin();
const allChapters = discoverChapters(rootDir);
const chapters = filterArg
  ? allChapters.filter((c) => c.slug.includes(filterArg) || String(c.order) === filterArg)
  : allChapters;

if (chapters.length === 0) {
  console.error('No chapters found to verify.');
  process.exit(1);
}

console.log(`Verifying ${chapters.length} Dragon examples with: ${dragonBin}\n`);

let passed = 0;
let failed = 0;

for (const ch of chapters) {
  const num = String(ch.order).padStart(2, '0');
  const label = `[${num}] ${ch.slug} (${ch.verify})`;

  if (ch.verify === 'static') {
    if (ch.files.length === 0 || !ch.files[0].content.trim()) {
      console.error(`  FAIL ${label} — empty source file`);
      failed++;
    } else {
      console.log(`  PASS ${label}`);
      passed++;
    }
    continue;
  }

  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), `dbe-${num}-`));
  try {
    copyDirRecursive(ch.dirPath, tmp);

    let res;
    if (ch.verify === 'ui-dump') {
      res = spawnSync(dragonBin, ['ui-dump', '.'], {
        cwd: tmp,
        encoding: 'utf8',
        timeout: 15000,
      });
    } else {
      const hasPkg = fs.existsSync(path.join(tmp, 'package.json')) && !fs.existsSync(path.join(tmp, 'main.dgn'));
      const cliArgs = hasPkg ? ['run', ...ch.args] : ['main.dgn', ...ch.args];
      res = spawnSync(dragonBin, cliArgs, {
        cwd: tmp,
        encoding: 'utf8',
        timeout: 15000,
      });
    }

    if (res.error) {
      console.error(`  FAIL ${label} — spawn error: ${res.error.message}`);
      failed++;
      continue;
    }
    if (res.status !== 0) {
      console.error(`  FAIL ${label} — exited with code ${res.status}`);
      if (res.stdout) console.error(`       stdout:\n${res.stdout}`);
      if (res.stderr) console.error(`       stderr:\n${res.stderr}`);
      failed++;
      continue;
    }

    const actual = normalizeOut(res.stdout);

    if (ch.verify === 'ui-dump') {
      try {
        const frame = JSON.parse(actual);
        if (frame.v !== 1 || frame.error) {
          throw new Error(`unexpected frame: v=${frame.v}, error=${frame.error}`);
        }
        console.log(`  PASS ${label} (frame v1, ${actual.length} bytes)`);
        passed++;
      } catch (e) {
        console.error(`  FAIL ${label} — invalid ui-dump JSON: ${e.message}`);
        failed++;
      }
      continue;
    }

    if (ch.verify === 'pattern') {
      const missing = ch.expectPatterns.filter((pat) => !new RegExp(pat, 'm').test(actual));
      if (missing.length > 0) {
        console.error(`  FAIL ${label} — output did not match patterns: ${missing.join(', ')}`);
        console.error(`       actual stdout:\n${actual}`);
        failed++;
      } else {
        if (updateSnapshots && !fs.existsSync(path.join(ch.dirPath, 'expected.out'))) {
          fs.writeFileSync(path.join(ch.dirPath, 'expected.out'), actual + '\n', 'utf8');
        }
        console.log(`  PASS ${label}`);
        passed++;
      }
      continue;
    }

    // Default: exact stdout comparison
    if (updateSnapshots) {
      fs.writeFileSync(path.join(ch.dirPath, 'expected.out'), actual + '\n', 'utf8');
      console.log(`  UPDATED ${label}`);
      passed++;
    } else if (actual !== ch.expectedOut) {
      console.error(`  FAIL ${label} — stdout mismatch`);
      console.error(`  --- expected ---\n${ch.expectedOut}`);
      console.error(`  --- actual ---\n${actual}`);
      failed++;
    } else {
      console.log(`  PASS ${label}`);
      passed++;
    }
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}

console.log(`\nSummary: ${passed} passed, ${failed} failed (total ${chapters.length})`);
if (failed > 0) process.exit(1);
