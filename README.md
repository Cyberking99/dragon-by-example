# Dragon by Example

Learn the [Dragon programming language](https://www.dragon-lang.org/) through **40 concise, annotated, CLI-verified examples** — covering core syntax, functional collections, classes and `augment`, error handling, concurrency, the 18-module standard library, `dragon/ui` desktop/mobile apps, native C compilation, FFI, and bare-metal programming.

## Quick Start

```bash
npm install
npm run dev
```

## Verifying Examples

Every chapter lives in `content/<section>/<NN-slug>/` with `index.md`, `main.dgn`, and `expected.out`. Run the automated verification suite against the real `dragon` CLI:

```bash
# Uses DRAGON_BIN if set, otherwise ../Language/dragon-lang/target/debug/dragon or `dragon` in PATH
npm run verify:examples

# Regenerate expected.out files after updating examples
npm run verify:update
```

## Production Build

```bash
npm run build
```

Builds a 100% static site in `dist/` (ready for GitHub Pages, Cloudflare Pages, Netlify, or Vercel).
