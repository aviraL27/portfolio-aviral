import { useState, type CSSProperties } from 'react';
import { Check, Copy, Download, ExternalLink, Mail, Terminal } from 'lucide-react';
import {
  HERO_FIGURE_VIDEO,
  PROFILE,
  TERMINAL_TABS,
  type TerminalTab,
} from '../data/portfolio';
import { LazyVideo } from './LazyVideo';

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
            <div className="w-24 h-24 sm:w-28 sm:h-28 shrink-0 rounded-[var(--radius-sm)] overflow-hidden border border-[var(--accent-cobalt)]/60 bg-[#050712]">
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
              <Terminal className="w-3.5 h-3.5 text-[var(--accent-cobalt-soft)]" />
              <span>QUICK CONNECT</span>
            </div>

            <div className="rounded-[var(--radius-sm)] overflow-hidden border border-[var(--accent-cobalt)]/70 bg-[#08104B]">
              <div className="grid grid-cols-4 border-b border-white/10">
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
                          ? 'bg-[var(--accent-cobalt)] text-white font-semibold'
                          : 'bg-[#081152] text-white/70 hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="px-3.5 sm:px-4 py-3 flex items-center justify-between gap-2.5 bg-[#060C3B]">
                <a
                  href={activeTab.href}
                  target={activeTab.external ? '_blank' : undefined}
                  rel={activeTab.external ? 'noreferrer' : undefined}
                  className="min-w-0 flex items-center gap-2 font-mono-tech text-xs sm:text-[13px] text-white/95 hover:text-[var(--ink-cream)] transition-colors"
                >
                  <span className="text-[var(--accent-cobalt-soft)] select-none shrink-0">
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
                      className="h-8 w-8 inline-flex items-center justify-center rounded-[var(--radius-sm)] text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <Check className="w-4 h-4 text-[var(--ink-cream)]" />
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
                      className="h-8 w-8 inline-flex items-center justify-center rounded-[var(--radius-sm)] text-white/80 hover:text-white hover:bg-white/10 transition-colors"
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
                    className="h-8 w-8 inline-flex items-center justify-center rounded-[var(--radius-sm)] text-white/80 hover:text-white hover:bg-white/10 transition-colors"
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

        {/* Right Artwork Column (Larger landing.webp with no bottom caption bar) */}
        <div className="lg:col-span-7">
          <div className="hero-art-enter relative rounded-[var(--radius-sm)] overflow-hidden border border-[var(--accent-cobalt)]/50 bg-[var(--bg-well)] shadow-[0_24px_64px_rgba(11,36,251,0.18)]">
            <img
              src="/media/landing.webp"
              alt="Cobalt stippled engraving of horsemen riding across an expansive starburst horizon"
              className="w-full h-auto block object-cover aspect-[16/10]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
