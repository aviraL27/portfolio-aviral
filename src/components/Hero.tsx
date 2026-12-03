import { useState } from 'react';
import { ArrowDown, ArrowUpRight, Check, Copy, Terminal } from 'lucide-react';
import { HERO_FIGURE_VIDEO, PROFILE, TERMINAL_TABS } from '../data/portfolio';
import { LazyVideo } from './LazyVideo';

interface HeroProps {
  onExploreSystems: () => void;
}

export function Hero({ onExploreSystems }: HeroProps) {
  const [activeTabId, setActiveTabId] =
    useState<(typeof TERMINAL_TABS)[number]['id']>('cli');
  const [copied, setCopied] = useState(false);

  const activeTab =
    TERMINAL_TABS.find((t) => t.id === activeTabId) ?? TERMINAL_TABS[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeTab.command);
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
          <div className="flex items-center gap-4 mb-6">
            <div className="w-24 h-24 sm:w-28 sm:h-28 shrink-0 rounded-[var(--radius-sm)] overflow-hidden border border-[var(--accent-cobalt)]/60 bg-[#050712]">
              <LazyVideo
                src={HERO_FIGURE_VIDEO}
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

          <p className="max-w-[46ch] text-base sm:text-[1.0625rem] leading-[1.65] text-[var(--ink-text)]">
            I build fault-tolerant AI infrastructure, backend &amp; database
            systems, and software engineering products. Computer Science
            undergrad at{' '}
            <span className="text-[var(--ink-primary)] font-medium">
              IIIT Nagpur
            </span>{' '}
            and Head of Technical Operations at{' '}
            <span className="text-[var(--ink-primary)] font-medium">Elevate</span>.
          </p>

          {/* Primary Action Row */}
          <div className="mt-8 flex flex-wrap items-center gap-3 w-full sm:w-auto">
            <button
              type="button"
              onClick={onExploreSystems}
              className="min-h-[44px] px-5 inline-flex items-center justify-center gap-2 rounded-[var(--radius-sm)] bg-[var(--ink-primary)] text-[var(--bg-obsidian)] font-mono-tech text-xs font-semibold tracking-[0.12em] uppercase hover:opacity-90 transition-opacity cursor-pointer"
            >
              EXPLORE SYSTEMS
              <ArrowDown className="w-3.5 h-3.5" />
            </button>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="min-h-[44px] px-5 inline-flex items-center justify-center gap-2 rounded-[var(--radius-sm)] bg-[var(--bg-elevated)] border border-[var(--rule-edge)] text-[var(--ink-primary)] font-mono-tech text-xs font-medium tracking-[0.12em] uppercase hover:border-[var(--accent-cobalt-soft)] transition-colors"
            >
              GITHUB / AVIRAL27
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Hermes Terminal Connect Box */}
          <div className="mt-10 w-full max-w-[520px]">
            <div className="flex items-center gap-2 eyebrow mb-2.5">
              <Terminal className="w-3.5 h-3.5 text-[var(--accent-cobalt-soft)]" />
              <span>INSPECT VIA TERMINAL</span>
            </div>

            <div className="rounded-[var(--radius-sm)] overflow-hidden border border-[var(--accent-cobalt)]/70 bg-[#08104B]">
              <div className="grid grid-cols-3 border-b border-white/10">
                {TERMINAL_TABS.map((tab) => {
                  const active = tab.id === activeTabId;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTabId(tab.id)}
                      className={`min-h-[40px] font-mono-tech text-xs tracking-[0.06em] transition-colors cursor-pointer ${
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

              <div className="px-4 py-3.5 flex items-center justify-between gap-3 bg-[#060C3B]">
                <code className="font-mono-tech text-xs sm:text-[13px] text-white/95 truncate">
                  {activeTab.command}
                </code>
                <button
                  type="button"
                  onClick={handleCopy}
                  aria-label="Copy command"
                  className="shrink-0 h-8 w-8 inline-flex items-center justify-center rounded-[var(--radius-sm)] text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-[var(--ink-cream)]" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Artwork Column (Larger landing.webp with no bottom caption bar) */}
        <div className="lg:col-span-7">
          <div className="relative rounded-[var(--radius-sm)] overflow-hidden border border-[var(--accent-cobalt)]/50 bg-[var(--bg-well)] shadow-[0_24px_64px_rgba(11,36,251,0.18)]">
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
