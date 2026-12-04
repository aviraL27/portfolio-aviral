import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { HashScrambleText } from './HashScrambleText';
import { PROFILE } from '../data/portfolio';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onScrollTo: (id: string) => void;
}

const NAV_LEFT = [
  { label: 'ABOUT', id: 'about' },
  { label: 'ACTIVITY', id: 'activity' },
];

const NAV_RIGHT = [
  { label: 'SYSTEMS', id: 'systems' },
  { label: 'STACK', id: 'stack' },
];

export function Navbar({ theme, onToggleTheme, onScrollTo }: NavbarProps) {
  const [pinned, setPinned] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const progressRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let rafId = 0;
    const updateScroll = () => {
      rafId = 0;
      const y = window.scrollY;
      setPinned(y > 64);
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress})`;
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const handleNav = (id: string) => {
    setMenuOpen(false);
    onScrollTo(id);
  };

  return (
    <header
      className={`sticky top-[var(--frame-size)] z-50 transition-all duration-300 ${
        pinned
          ? 'bg-[var(--bg-obsidian)]/88 backdrop-blur-md border-b border-[var(--rule-hairline)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="shell-container h-16 flex items-center justify-between gap-4">
        {/* Left Navigation (Desktop) */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Primary left">
          {NAV_LEFT.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              className="eyebrow hover:text-[var(--ink-primary)] transition-colors cursor-pointer py-2"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Centered Morphing Brand (Hermes winged emblem + hashing identity) */}
        <div className="flex items-center gap-2.5 md:mx-auto">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleNav('top');
            }}
            className={`inline-flex items-center justify-center transition-all duration-300 ${
              pinned ? 'w-7 opacity-100 scale-100' : 'w-0 opacity-0 scale-75 overflow-hidden'
            }`}
            aria-label="Scroll to top"
          >
            {/* Hermes-inspired winged cipher crest */}
            <svg
              viewBox="0 0 36 24"
              className="w-7 h-5 text-[var(--accent-cobalt-soft)]"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M2 14C8 14 13 10 18 4C18 10 15 15 10 18L2 14Z"
                fill="currentColor"
                fillOpacity="0.9"
              />
              <path
                d="M34 14C28 14 23 10 18 4C18 10 21 15 26 18L34 14Z"
                fill="currentColor"
                fillOpacity="0.55"
              />
              <circle cx="18" cy="17" r="2.2" fill="var(--ink-primary)" />
            </svg>
          </a>
          <div className="flex flex-col items-start md:items-center leading-none">
            <HashScrambleText
              primary={PROFILE.handlePrimary}
              secondary={PROFILE.handleSecondary}
              showIndicator
              className="text-xs sm:text-sm font-medium text-[var(--ink-primary)]"
            />
            {!pinned && (
              <span className="text-[10px] font-mono-tech tracking-[0.18em] uppercase text-[var(--ink-faint)] mt-1 hidden sm:inline">
                AVIRAL JOSHI
              </span>
            )}
          </div>
        </div>

        {/* Right Navigation & Actions */}
        <div className="flex items-center gap-3 sm:gap-6">
          <nav className="hidden md:flex items-center gap-8" aria-label="Primary right">
            {NAV_RIGHT.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className="eyebrow hover:text-[var(--ink-primary)] transition-colors cursor-pointer py-2"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
            }
            title={
              theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
            }
            className="h-9 w-9 inline-flex items-center justify-center rounded-[var(--radius-sm)] border border-[var(--rule-hairline)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:border-[var(--rule-edge)] transition-colors cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <a
            href={`mailto:${PROFILE.email}`}
            className={`hidden sm:inline-flex items-center gap-1.5 h-9 px-4 rounded-[var(--radius-sm)] font-mono-tech text-[11px] font-medium tracking-[0.12em] uppercase transition-all duration-200 ${
              pinned
                ? 'bg-[var(--accent-cobalt)] text-white hover:bg-[var(--accent-cobalt-hover)]'
                : 'bg-[var(--ink-primary)] text-[var(--bg-obsidian)] hover:opacity-90'
            }`}
          >
            CONNECT
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="md:hidden h-10 w-10 inline-flex items-center justify-center rounded-[var(--radius-sm)] border border-[var(--rule-hairline)] text-[var(--ink-primary)] cursor-pointer"
          >
            {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div className="md:hidden border-t border-[var(--rule-hairline)] bg-[var(--bg-obsidian)]/96 backdrop-blur-md">
          <div className="shell-container py-4 flex flex-col gap-1">
            {[...NAV_LEFT, ...NAV_RIGHT].map(
              (item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className="min-h-[44px] px-2 text-left eyebrow text-[var(--ink-text)] hover:text-[var(--ink-primary)] border-b border-[var(--rule-hairline)] last:border-b-0 flex items-center justify-between cursor-pointer"
                >
                  <span>{item.label}</span>
                  <span className="text-[var(--accent-cobalt-soft)]">→</span>
                </button>
              )
            )}
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-3 min-h-[44px] inline-flex items-center justify-center gap-2 rounded-[var(--radius-sm)] bg-[var(--accent-cobalt)] text-white font-mono-tech text-xs tracking-[0.12em] uppercase"
            >
              GITHUB @AVIRAL27
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
      {/* Scroll Progress Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] overflow-hidden"
      >
        <div
          ref={progressRef}
          className="h-full w-full origin-left bg-[var(--accent-cobalt-soft)] opacity-80"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>
    </header>
  );
}
