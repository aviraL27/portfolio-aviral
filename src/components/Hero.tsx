import { useState } from 'react';
import { ArrowDown, ArrowUpRight, Check, Copy, Terminal } from 'lucide-react';
import { HashScrambleText } from './HashScrambleText';
import { PROFILE, TERMINAL_TABS } from '../data/portfolio';

interface HeroProps {
  onExploreSystems: () => void;
}

export function Hero({ onExploreSystems }: HeroProps) {
  const [activeTabId, setActiveTabId] = useState<(typeof TERMINAL_TABS)[number]['id']>('cli');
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
        {/* Left Editorial Column (Hermes Hero rhythm + piyushgarg.dev voice) */}
        <div className="lg:col-span-6 flex flex-col items-start">
          <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-[var(--radius-sm)] border border-[var(--rule-edge)] bg-[var(--bg-well)] mb-6">
            <span className="eyebrow text-[var(--ink-muted)]">HANDLE //</span>
            <HashScrambleText
              primary={PROFILE.handlePrimary}
              secondary={PROFILE.handleSecondary}
              showIndicator
              className="text-xs font-medium text-[var(--ink-primary)]"
            />
          </div>

          <h1 className="display-hero uppercase tracking-tight">
            The Engineer
            <br />
            Who Ships
            <br />
            At Scale.
          </h1>

          <p className="mt-6 max-w-[48ch] text-base sm:text-[1.0625rem] leading-[1.65] text-[var(--ink-text)]">
            I build resilient backend systems, multi-tenant LLM infrastructure, and
            fast developer software. Computer Science undergrad at{' '}
            <span className="text-[var(--ink-primary)] font-medium">
              IIIT Nagpur
            </span>{' '}
            and Head of Technical Operations at{' '}
            <span className="text-[var(--ink-primary)] font-medium">Elevate</span>.
          </p>

          {/* Hermes-style Primary Action Row */}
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

          {/* Hermes "INSTALL VIA TERMINAL" Tabbed Command Box */}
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

        {/* Right Artwork Column (landing.webp) */}
        <div className="lg:col-span-6">
          <div className="relative rounded-[var(--radius-sm)] overflow-hidden border border-[var(--accent-cobalt)]/50 bg-[var(--bg-well)] shadow-[0_24px_64px_rgba(11,36,251,0.16)]">
            <img
              src="/media/landing.webp"
              alt="Cobalt stippled engraving of horsemen riding across an expansive starburst horizon"
              className="w-full h-auto block object-cover aspect-[16/10] sm:aspect-[16/11]"
            />

            {/* Subtle engraving HUD bar */}
            <div className="px-4 py-2.5 bg-[var(--bg-obsidian)]/90 border-t border-[var(--rule-hairline)] flex items-center justify-between gap-4">
              <span className="eyebrow text-[var(--ink-cream)]">
                FIG. 00 // APOCALYPSE — HORIZON
              </span>
              <span className="eyebrow text-[var(--ink-muted)] hidden sm:inline">
                21.1458° N · NAGPUR
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
