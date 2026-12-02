import { useState } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  Cpu,
  Download,
  Monitor,
  Smartphone,
  Terminal,
} from 'lucide-react';
import { tokenizeCode } from '../lib/dragonHighlight';

function CopyCommandCard({
  title,
  command,
  lang = 'bash',
}: {
  title?: string;
  command: string;
  lang?: 'bash' | 'dragon';
}) {
  const [copied, setCopied] = useState(false);
  const tokens = tokenizeCode(command, lang);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="overflow-hidden rounded-xl border border-[var(--code-border)] bg-[var(--code-bg)]">
      <div className="flex items-center justify-between gap-2 border-b border-[var(--code-border)] bg-[var(--code-header)] px-3.5 py-2">
        <div className="flex items-center gap-2 font-mono text-xs text-[var(--muted)]">
          <Terminal className="h-3.5 w-3.5 text-[var(--gold)]" aria-hidden="true" />
          <span>{title || 'Shell'}</span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex min-h-8 items-center gap-1.5 rounded-lg border border-[var(--code-border)] bg-[var(--code-bg)] px-2.5 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--ember)]/50 hover:text-[var(--ember)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ember)]"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[var(--ok)]" aria-hidden="true" />
              <span className="text-[var(--ok)]">Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="m-0 overflow-x-auto p-4 font-mono text-[13px] leading-[1.68]">
        <code>
          {tokens.map((t, i) => (
            <span key={i} className={`tok-${t.kind}`}>
              {t.text}
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}

type LinuxDistro = 'ubuntu' | 'fedora' | 'arch';

const LINUX_COMMANDS: Record<LinuxDistro, { label: string; cmd: string }> = {
  ubuntu: {
    label: 'Ubuntu / Debian',
    cmd: 'sudo apt install build-essential pkg-config libgtk-3-dev libwebkit2gtk-4.1-dev',
  },
  fedora: {
    label: 'Fedora',
    cmd: 'sudo dnf install gcc pkgconf-pkg-config gtk3-devel webkit2gtk4.1-devel',
  },
  arch: {
    label: 'Arch Linux',
    cmd: 'sudo pacman -S base-devel pkgconf gtk3 webkit2gtk-4.1',
  },
};

export function InstallPage() {
  const [distro, setDistro] = useState<LinuxDistro>('ubuntu');

  return (
    <article className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-10 lg:py-10">
      <div className="flex items-center gap-2 font-mono text-xs text-[var(--muted)]">
        <a
          href="#/"
          className="hover:text-[var(--ember)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ember)]"
        >
          Index
        </a>
        <span aria-hidden="true">/</span>
        <span className="text-[var(--ember)]">Getting Started</span>
      </div>

      <header className="mt-4 border-b border-[var(--line)] pb-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-[var(--ember)]/25 bg-[var(--ember-soft)] px-3 py-1 font-mono text-xs font-medium text-[var(--ember)]">
          <Download className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Linux · macOS · Windows</span>
        </div>
        <h1 className="mt-3 text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl">
          Installing Dragon
        </h1>
        <p className="mt-2.5 text-base leading-relaxed text-[var(--muted)]">
          Build and install the Dragon compiler, VM, and UI tooling from source in
          minutes using Rust and Cargo.
        </p>
      </header>

      <div className="mt-8 space-y-10">
        {/* Step 1: Prerequisites */}
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-[var(--ink)]">
            1. Prerequisites
          </h2>
          <p className="text-[15px] leading-relaxed text-[var(--ink)]/90">
            Dragon is implemented in Rust (edition 2021). You need a recent stable{' '}
            <a
              href="https://www.rust-lang.org/tools/install"
              target="_blank"
              rel="noreferrer"
              className="font-medium text-[var(--ember)] underline decoration-[var(--line-strong)] underline-offset-4 hover:decoration-[var(--ember)]"
            >
              Rust toolchain
            </a>{' '}
            (<code className="rounded bg-[var(--code-bg)] px-1.5 py-0.5 text-[0.88em] text-[var(--ember)]">rustc</code> +{' '}
            <code className="rounded bg-[var(--code-bg)] px-1.5 py-0.5 text-[0.88em] text-[var(--ember)]">cargo</code>) and{' '}
            <code className="rounded bg-[var(--code-bg)] px-1.5 py-0.5 text-[0.88em] text-[var(--ember)]">git</code>.
          </p>
          <CopyCommandCard
            title="Install Rust (Linux / macOS)"
            command={`curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh\nrustc --version && cargo --version`}
          />
        </section>

        {/* Step 2: Build & Install Dragon CLI */}
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-[var(--ink)]">
            2. Build & Install the Dragon CLI
          </h2>
          <p className="text-[15px] leading-relaxed text-[var(--ink)]/90">
            Clone the official Dragon repository and install the{' '}
            <code className="rounded bg-[var(--code-bg)] px-1.5 py-0.5 text-[0.88em] text-[var(--ember)]">dragon</code>{' '}
            binary globally into <code className="rounded bg-[var(--code-bg)] px-1.5 py-0.5 text-[0.88em] text-[var(--ember)]">~/.cargo/bin</code>:
          </p>
          <CopyCommandCard
            title="Clone & install globally"
            command={`git clone https://github.com/aaveshdev/dragon.git\ncd dragon\ncargo install --path .\ndragon --version`}
          />
          <p className="text-sm text-[var(--muted)]">
            Prefer not to install globally? Build locally with{' '}
            <code className="rounded bg-[var(--code-bg)] px-1.5 py-0.5 text-[var(--ember)]">
              cargo build --release
            </code>{' '}
            and run <code className="rounded bg-[var(--code-bg)] px-1.5 py-0.5 text-[var(--ember)]">./target/release/dragon</code> directly.
          </p>
        </section>

        {/* Step 3: Verify installation */}
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-[var(--ink)]">
            3. Verify Your Installation
          </h2>
          <p className="text-[15px] leading-relaxed text-[var(--ink)]/90">
            Run a quick script, explore the interactive REPL, or launch the built-in TurboDragon terminal IDE:
          </p>
          <CopyCommandCard
            title="Quick check"
            command={`echo 'showln("Hello from Dragon!")' > hello.dgn\ndragon hello.dgn          # Run a script on the VM\ndragon --repl             # Start the interactive REPL\ndragon --ide              # Launch TurboDragon terminal IDE`}
          />
        </section>

        {/* Step 4: Optional target toolchains */}
        <section className="space-y-4">
          <h2 className="text-lg font-semibold text-[var(--ink)]">
            4. Optional Toolchains by Target
          </h2>
          <p className="text-[15px] leading-relaxed text-[var(--ink)]/90">
            Running standard scripts on the VM requires no extra packages. Install the optional tools below only when targeting native binaries, desktop/mobile UIs, or bare-metal hardware:
          </p>

          {/* Linux Desktop */}
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-[var(--ink)]">
              <Monitor className="h-4 w-4 text-[var(--ember)]" aria-hidden="true" />
              <span>
                Linux Desktop Apps (
                <code className="font-mono text-xs text-[var(--ember)]">
                  dragon run --platform linux
                </code>
                )
              </span>
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted)]">
              Install GTK3 + WebKitGTK headers for native desktop windows. If those headers aren&apos;t installed, Dragon automatically falls back to its zero-dependency POSIX{' '}
              <code className="font-mono text-[var(--ink)]">--backend browser</code> host (requires only{' '}
              <code className="font-mono text-[var(--ink)]">gcc</code> or <code className="font-mono text-[var(--ink)]">clang</code>).
            </p>

            <div className="mt-3 flex flex-wrap gap-1.5" role="tablist" aria-label="Linux distribution">
              {(Object.keys(LINUX_COMMANDS) as LinuxDistro[]).map((key) => {
                const active = distro === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setDistro(key)}
                    className={`min-h-9 rounded-lg border px-3 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ember)] ${
                      active
                        ? 'border-[var(--ember)]/40 bg-[var(--ember-soft)] text-[var(--ember)]'
                        : 'border-[var(--line)] bg-[var(--bg)] text-[var(--muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {LINUX_COMMANDS[key].label}
                  </button>
                );
              })}
            </div>
            <div className="mt-3">
              <CopyCommandCard
                title={LINUX_COMMANDS[distro].label}
                command={LINUX_COMMANDS[distro].cmd}
              />
            </div>
          </div>

          {/* Windows / Mobile / Bare-Metal grid */}
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-[var(--line)] bg-[var(--surface-elevated)] p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-[var(--ink)]">
                <Smartphone className="h-4 w-4 text-[var(--ember)]" aria-hidden="true" />
                <span>Windows, Android & iOS</span>
              </div>
              <ul className="mt-2 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-[var(--muted)] marker:text-[var(--ember)]">
                <li>
                  <strong className="text-[var(--ink)]">Windows:</strong> .NET 8 SDK + LLVM <code className="font-mono">clang</code> or MinGW-w64 (or <code className="font-mono">zig</code> to cross-compile the DLL from Linux/macOS).
                </li>
                <li>
                  <strong className="text-[var(--ink)]">Android:</strong> <code className="font-mono">ANDROID_NDK_HOME</code>, Gradle, and <code className="font-mono">adb</code>.
                </li>
                <li>
                  <strong className="text-[var(--ink)]">iOS:</strong> macOS with Xcode.
                </li>
              </ul>
            </div>

            <div className="rounded-xl border border-[var(--line)] bg-[var(--surface-elevated)] p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-[var(--ink)]">
                <Cpu className="h-4 w-4 text-[var(--gold)]" aria-hidden="true" />
                <span>
                  Native (
                  <code className="font-mono text-xs text-[var(--gold)]">--native</code>
                  ) &amp; Bare-Metal
                </span>
              </div>
              <ul className="mt-2 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-[var(--muted)] marker:text-[var(--gold)]">
                <li>
                  <strong className="text-[var(--ink)]">Native C compilation:</strong> <code className="font-mono">gcc</code>, <code className="font-mono">clang</code>, or MSVC <code className="font-mono">cl</code> on <code className="font-mono">PATH</code>.
                </li>
                <li>
                  <strong className="text-[var(--ink)]">Bare-metal images:</strong> <code className="font-mono">clang</code> + <code className="font-mono">ld.lld</code>, plus <code className="font-mono">qemu-system-x86_64</code> or <code className="font-mono">qemu-system-riscv64</code> to boot images.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Step 5: Running Dragon by Example locally */}
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-[var(--ink)]">
            5. Run Dragon by Example Locally
          </h2>
          <p className="text-[15px] leading-relaxed text-[var(--ink)]/90">
            Want to experiment with the 40 example programs locally and run the verification suite against your installed <code className="rounded bg-[var(--code-bg)] px-1.5 py-0.5 text-[0.88em] text-[var(--ember)]">dragon</code> binary?
          </p>
          <CopyCommandCard
            title="Clone & run locally"
            command={`git clone https://github.com/Cyberking99/dragon-by-example.git\ncd dragon-by-example\nnpm install\nnpm run verify:examples   # Run all 40 .dgn files against dragon CLI\nnpm run dev               # Start local web docs`}
          />
        </section>
      </div>

      {/* CTA into Chapter 01 */}
      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5">
        <div>
          <p className="text-sm font-semibold text-[var(--ink)]">
            Dragon installed and ready?
          </p>
          <p className="mt-0.5 text-xs text-[var(--muted)]">
            Jump straight into your first verified Dragon program.
          </p>
        </div>
        <a
          href="#/examples/hello-world"
          className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-[var(--ember)] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--ember-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ember)]"
        >
          <span>01. Hello World</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
