import { useCallback, useEffect, useState } from 'react';
import { CHAPTERS, CHAPTER_BY_SLUG } from './generated/chapters';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { HomePage } from './components/HomePage';
import { ChapterPage } from './components/ChapterPage';
import { InstallPage } from './components/InstallPage';
import { SearchModal } from './components/SearchModal';

const THEME_KEY = 'dragon-by-example-theme';
const PROGRESS_KEY = 'dragon-by-example-completed';

type Route =
  | { kind: 'home' }
  | { kind: 'install' }
  | { kind: 'chapter'; slug: string };

function parseRouteFromHash(): Route {
  const raw = window.location.hash.replace(/^#\/?/, '');
  if (raw === 'install' || raw === 'install/') {
    return { kind: 'install' };
  }
  const match = raw.match(/^examples\/([a-z0-9-]+)\/?$/);
  if (match && CHAPTER_BY_SLUG[match[1]]) {
    return { kind: 'chapter', slug: match[1] };
  }
  return { kind: 'home' };
}

function loadCompleted(): Set<string> {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return new Set(parsed.filter((s): s is string => typeof s === 'string'));
    }
  } catch {
    // ignore storage errors
  }
  return new Set();
}

export default function App() {
  const [route, setRoute] = useState<Route>(() => parseRouteFromHash());
  const [dark, setDark] = useState<boolean>(() =>
    document.documentElement.classList.contains('dark')
  );
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [completed, setCompleted] = useState<Set<string>>(() => loadCompleted());

  const slug = route.kind === 'chapter' ? route.slug : null;

  // Sync route on hash change
  useEffect(() => {
    const onHash = () => {
      setRoute(parseRouteFromHash());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // Update document title
  useEffect(() => {
    if (route.kind === 'install') {
      document.title = 'Installing Dragon — Dragon by Example';
    } else if (route.kind === 'chapter') {
      const ch = CHAPTER_BY_SLUG[route.slug];
      document.title = ch
        ? `${String(ch.order).padStart(2, '0')} ${ch.title} — Dragon by Example`
        : 'Dragon by Example';
    } else {
      document.title = 'Dragon by Example';
    }
  }, [route]);

  const toggleTheme = useCallback(() => {
    setDark((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle('dark', next);
      try {
        localStorage.setItem(THEME_KEY, next ? 'dark' : 'light');
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const toggleComplete = useCallback((targetSlug: string) => {
    setCompleted((prev) => {
      const next = new Set(prev);
      if (next.has(targetSlug)) next.delete(targetSlug);
      else next.add(targetSlug);
      try {
        localStorage.setItem(PROGRESS_KEY, JSON.stringify([...next]));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const navigateTo = useCallback((targetSlug: string) => {
    window.location.hash = `#/examples/${targetSlug}`;
  }, []);

  // Global keyboard shortcuts: Cmd/Ctrl+K or `/` for search, `[` / `]` for prev/next
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      const inInput = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
        return;
      }
      if (inInput || searchOpen) return;

      if (e.key === '/') {
        e.preventDefault();
        setSearchOpen(true);
      } else if ((e.key === '[' || e.key === ']') && slug) {
        const idx = CHAPTERS.findIndex((c) => c.slug === slug);
        if (e.key === '[' && idx > 0) {
          navigateTo(CHAPTERS[idx - 1].slug);
        } else if (e.key === ']' && idx >= 0 && idx < CHAPTERS.length - 1) {
          navigateTo(CHAPTERS[idx + 1].slug);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [slug, searchOpen, navigateTo]);

  const activeChapter = slug ? CHAPTER_BY_SLUG[slug] : null;

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <Header
        dark={dark}
        onToggleTheme={toggleTheme}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenMenu={() => setMobileMenuOpen(true)}
        completedCount={completed.size}
        totalCount={CHAPTERS.length}
      />

      <div className="mx-auto flex max-w-[1440px]">
        <Sidebar
          activeView={route.kind === 'install' ? 'install' : route.kind === 'chapter' ? route.slug : 'home'}
          completed={completed}
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
        />

        <main className="min-w-0 flex-1 pb-16">
          {route.kind === 'install' ? (
            <InstallPage />
          ) : activeChapter ? (
            <ChapterPage
              chapter={activeChapter}
              isCompleted={completed.has(activeChapter.slug)}
              onToggleComplete={toggleComplete}
            />
          ) : (
            <HomePage completed={completed} />
          )}
        </main>
      </div>

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelect={navigateTo}
      />
    </div>
  );
}
