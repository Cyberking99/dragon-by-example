# Dragon by Example

Learn the [Dragon programming language](https://www.dragon-lang.org/) through **40 concise, annotated, CLI-verified examples** — covering core syntax, functional collections, classes and `augment`, error handling, concurrency, the 18-module standard library, `dragon/ui` desktop/mobile apps, native C compilation, FFI, and bare-metal programming.

## Installing Dragon

Dragon builds with Cargo and requires a recent stable [Rust toolchain](https://www.rust-lang.org/tools/install) (edition 2021).

```bash
# 1. Clone and install the Dragon CLI globally
git clone https://github.com/aaveshdev/dragon.git
cd dragon
cargo install --path .

# 2. Verify installation
dragon --version
```

*(Prefer not to install globally? Run `cargo build --release` and invoke `./target/release/dragon` directly.)*

### Optional Platform Toolchains

- **Linux desktop apps (`dragon run --platform linux`):**
  - Ubuntu / Debian: `sudo apt install build-essential pkg-config libgtk-3-dev libwebkit2gtk-4.1-dev`
  - Fedora: `sudo dnf install gcc pkgconf-pkg-config gtk3-devel webkit2gtk4.1-devel`
  - Arch Linux: `sudo pacman -S base-devel pkgconf gtk3 webkit2gtk-4.1`
  - *(No GTK/WebKit headers? `--backend browser` works out of the box with only `gcc`/`clang`.)*
- **Windows desktop apps:** `.NET 8 SDK` + `clang`/`mingw-w64` (or `zig` when cross-compiling from Linux/macOS).
- **Android / iOS apps:** `ANDROID_NDK_HOME` + Gradle (Android); macOS + Xcode (iOS).
- **Native (`--native`) & Bare-Metal (`--baremetal`):** `gcc`/`clang`, plus `ld.lld` and `qemu-system-x86_64` / `qemu-system-riscv64`.

## Running Dragon by Example Locally

```bash
git clone https://github.com/Cyberking99/dragon-by-example.git
cd dragon-by-example
npm install
npm run dev
```

## Verifying Examples

Every chapter lives in `content/<section>/<NN-slug>/` with `index.md`, `main.dgn` (or multi-file sources), and `expected.out`. Run the automated verification suite against your `dragon` CLI:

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
