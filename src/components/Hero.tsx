import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Check, Copy, Download, ExternalLink, Mail, Terminal } from 'lucide-react';
import {
  HERO_FIGURE_VIDEO,
  PROFILE,
  TERMINAL_TABS,
  type TerminalTab,
} from '../data/portfolio';
import { LazyVideo } from './LazyVideo';

function HeroEngraving() {
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    const motion = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
    );
    let visible = true;
    let pointer: PointerEvent | null = null;
    let rafId = 0;

    const paint = () => {
      rafId = 0;
      const { left, top, width, height } = frame.getBoundingClientRect();
      const clamp = (value: number) => Math.max(-1, Math.min(1, value));
      const x = pointer ? clamp(((pointer.clientX - left) / width) * 2 - 1) : 0;
      const y = pointer ? clamp(((pointer.clientY - top) / height) * 2 - 1) : 0;
      const scroll = clamp(-top / height);
      frame.style.setProperty('--engraving-x', `${x * 6}px`);
      frame.style.setProperty('--engraving-y', `${y * 4 + scroll * 5}px`);
    };

    const schedule = () => {
      if (motion.matches && visible && !rafId) rafId = requestAnimationFrame(paint);
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType === 'touch' || !motion.matches) return;
      pointer = event;
      schedule();
    };
    const leave = () => {
      pointer = null;
      schedule();
    };
    const resetMotion = () => {
      cancelAnimationFrame(rafId);
      rafId = 0;
      pointer = null;
      frame.style.removeProperty('--engraving-x');
      frame.style.removeProperty('--engraving-y');
      schedule();
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) schedule();
    });
    observer.observe(frame);
    frame.addEventListener('pointermove', move, { passive: true });
    frame.addEventListener('pointerleave', leave);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    motion.addEventListener('change', resetMotion);
    schedule();

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      frame.removeEventListener('pointermove', move);
      frame.removeEventListener('pointerleave', leave);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      motion.removeEventListener('change', resetMotion);
    };
  }, []);

  return (
    <div ref={frameRef} className="hero-engraving lg:col-span-7">
      <div className="hero-art-enter hero-engraving-frame">
        <div className="hero-engraving-print landing-artwork">
          <img
            src="/media/landing.webp"
            alt="Warm sepia stippled engraving of horsemen riding across an expansive starburst horizon"
            className="hero-engraving-sky"
            width={1200}
            height={675}
            fetchPriority="high"
            decoding="async"
          />
          <div className="hero-engraving-horizon" aria-hidden="true" />
          <div className="hero-engraving-riders" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  const [activeTabId, setActiveTabId] = useState<TerminalTab['id']>('email');
  const [copied, setCopied] = useState(false);

  const activeTab =
    TERMINAL_TABS.find((t) => t.id === activeTabId) ?? TERMINAL_TABS[0];

  const handleCopy = async () => {
    if (!activeTab.copyValue) return;
    try {
      await navigator.clipboard.writeText(activeTab.copyValue);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="top"
      className="relative pt-8 pb-16 sm:pt-14 sm:pb-24 border-b border-[var(--rule-hairline)]"
    >
      <div className="shell-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Column: Crimson Halftone Figure + Intro + Terminal Box */}
        <div className="lg:col-span-5 flex flex-col items-start">
          <div
            className="hero-enter flex items-center gap-4 mb-6"
            style={{ '--hero-delay': '0ms' } as CSSProperties}
          >
            <div className="w-24 h-24 sm:w-28 sm:h-28 shrink-0 rounded-[var(--radius-sm)] overflow-hidden border border-[var(--rule-edge)] bg-[#1F171A]">
              <LazyVideo
                src={HERO_FIGURE_VIDEO}
                poster="/media/crimson-mask-poster.jpg"
                title="Crimson halftone motion figure"
                eager
                className="w-full h-full object-cover"
              />
            </div>

            <div>
              <h1 className="display-section uppercase tracking-tight">
                {PROFILE.name}
              </h1>
              <p className="mt-1 font-mono-tech text-xs text-[var(--ink-muted)]">
                Software Engineer · IIIT Nagpur
              </p>
            </div>
          </div>

          <p
            className="hero-enter max-w-[46ch] text-base sm:text-[1.0625rem] leading-[1.65] text-[var(--ink-text)]"
            style={{ '--hero-delay': '85ms' } as CSSProperties}
          >
            I build fault-tolerant AI infrastructure, backend &amp; database
            systems, and software engineering products. Computer Science
            undergrad at{' '}
            <span className="text-[var(--ink-primary)] font-medium">
              IIIT Nagpur
            </span>{' '}
            and Head of Technical Operations at{' '}
            <span className="text-[var(--ink-primary)] font-medium">Elevate</span>.
          </p>

          {/* Hermes Terminal Connect Box */}
          <div
            className="hero-enter mt-8 w-full max-w-[520px]"
            style={{ '--hero-delay': '160ms' } as CSSProperties}
          >
            <div className="flex items-center gap-2 eyebrow mb-2.5">
              <Terminal className="w-3.5 h-3.5 text-[var(--accent-soft)]" />
              <span>QUICK CONNECT</span>
            </div>

            <div className="rounded-[var(--radius-sm)] overflow-hidden border border-[var(--rule-edge)] bg-[var(--bg-well)] shadow-[0_14px_34px_rgba(38,26,30,0.09)]">
              <div className="grid grid-cols-4 border-b border-[var(--rule-hairline)]">
                {TERMINAL_TABS.map((tab) => {
                  const active = tab.id === activeTabId;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => {
                        setActiveTabId(tab.id);
                        setCopied(false);
                      }}
                      className={`min-h-[40px] px-1.5 font-mono-tech text-[11px] sm:text-xs tracking-[0.04em] transition-colors cursor-pointer ${
                        active
                          ? 'bg-[var(--accent)] text-[var(--accent-ink)] font-semibold'
                          : 'bg-[var(--bg-surface)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="px-3.5 sm:px-4 py-3 flex items-center justify-between gap-2.5 bg-[#261A1E]">
                <a
                  href={activeTab.href}
                  target={activeTab.external ? '_blank' : undefined}
                  rel={activeTab.external ? 'noreferrer' : undefined}
                  className="min-w-0 flex items-center gap-2 font-mono-tech text-xs sm:text-[13px] text-[#F4EDE8] hover:text-[#D6BCAA] transition-colors"
                >
                  <span className="text-[#D47E84] select-none shrink-0">
                    &gt;
                  </span>
                  <span className="break-all">{activeTab.display}</span>
                </a>

                <div className="shrink-0 flex items-center gap-1">
                  {activeTab.copyValue && (
                    <button
                      type="button"
                      onClick={handleCopy}
                      title={`Copy ${activeTab.label}`}
                      aria-label={`Copy ${activeTab.label}`}
                      className="h-8 w-8 inline-flex items-center justify-center rounded-[var(--radius-sm)] text-[#D6BCAA] hover:text-[#FCF8F5] hover:bg-white/10 transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <Check className="w-4 h-4 text-[#D47E84]" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  )}

                  {activeTab.download && (
                    <a
                      href={activeTab.href}
                      download={activeTab.download}
                      title="Download Resume PDF"
                      aria-label="Download Resume PDF"
                      className="h-8 w-8 inline-flex items-center justify-center rounded-[var(--radius-sm)] text-[#D6BCAA] hover:text-[#FCF8F5] hover:bg-white/10 transition-colors"
                    >
                      <Download className="w-4 h-4" />
                    </a>
                  )}

                  <a
                    href={activeTab.href}
                    target={activeTab.external ? '_blank' : undefined}
                    rel={activeTab.external ? 'noreferrer' : undefined}
                    title={activeTab.actionLabel}
                    aria-label={activeTab.actionLabel}
                    className="h-8 w-8 inline-flex items-center justify-center rounded-[var(--radius-sm)] text-[#D6BCAA] hover:text-[#FCF8F5] hover:bg-white/10 transition-colors"
                  >
                    {activeTab.id === 'email' ? (
                      <Mail className="w-4 h-4" />
                    ) : (
                      <ExternalLink className="w-4 h-4" />
                    )}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <HeroEngraving />
      </div>
    </section>
  );
}
