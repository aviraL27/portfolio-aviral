import { useState } from 'react';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { SYSTEMS } from '../data/portfolio';
import { LazyVideo } from './LazyVideo';

type DetailMode = 'simple' | 'tech';

export function SystemsShowcase() {
  const [detailMode, setDetailMode] = useState<DetailMode>('simple');

  return (
    <section
      id="systems"
      className="section-band bg-[var(--bg-surface)]/55 border-b border-[var(--rule-hairline)]"
    >
      <div className="shell-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="max-w-[640px]">
            <div className="flex items-center gap-2.5 eyebrow text-[var(--accent-cobalt-soft)] mb-3">
              <span>02 // SELECTED WORK</span>
            </div>
            <h2 className="display-section">Products &amp; Systems Built</h2>
            <p className="mt-3 text-base text-[var(--ink-muted)]">
              Real applications and tools I&apos;ve designed, built, and shipped —
              explained plainly, with technical specs one click away.
            </p>
          </div>

          {/* Simple / Tech Readability Toggle */}
          <div
            className="inline-flex items-center p-1 rounded-[var(--radius-sm)] bg-[var(--bg-well)] border border-[var(--rule-edge)] self-start md:self-auto"
            role="group"
            aria-label="Project explanation level"
          >
            {(['simple', 'tech'] as const).map((mode) => {
              const active = detailMode === mode;
              return (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setDetailMode(mode)}
                  aria-pressed={active}
                  className={`min-h-[34px] px-3.5 rounded-[2px] font-mono-tech text-[11px] tracking-[0.12em] uppercase transition-colors cursor-pointer ${
                    active
                      ? 'bg-[var(--accent-cobalt)] text-white font-semibold'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {mode}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3x2 Grid with Plain-English Clarity + Explicit Live/Code Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {SYSTEMS.map((sys) => {
            const copy =
              detailMode === 'simple' ? sys.description : sys.techDescription;
            const badges =
              detailMode === 'simple' ? sys.metrics : sys.techMetrics;

            return (
              <article
                key={sys.index}
                className="group flex flex-col justify-between surface-card p-5 sm:p-6"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-3xl sm:text-[2.15rem] font-medium leading-[1.05] text-[var(--ink-primary)]">
                      {sys.name}
                    </h3>
                    <div className="flex items-center gap-2 shrink-0">
                      {sys.liveUrl && (
                        <a
                          href={sys.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          title={`Open ${sys.name} live app`}
                          aria-label={`${sys.name} live app`}
                          className="h-8 w-8 inline-flex items-center justify-center rounded-[var(--radius-sm)] border border-[var(--rule-hairline)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:border-[var(--accent-cobalt-soft)] transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                      <a
                        href={sys.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        title={`Open ${sys.name} source code`}
                        aria-label={`${sys.name} source repository`}
                        className="h-8 w-8 inline-flex items-center justify-center rounded-[var(--radius-sm)] border border-[var(--rule-hairline)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:border-[var(--accent-cobalt-soft)] transition-colors"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    </div>
                  </div>

                  <p className="mt-2.5 text-sm leading-[1.6] text-[var(--ink-text)]">
                    {copy}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {badges.map((metric) => (
                      <span
                        key={metric}
                        className="px-2 py-0.5 rounded-[2px] bg-[var(--accent-cobalt)]/15 border border-[var(--accent-cobalt)]/35 font-mono-tech text-[10px] tracking-[0.06em] text-[var(--ink-cream)]"
                      >
                        {metric}
                      </span>
                    ))}
                  </div>

                  {detailMode === 'tech' && (
                    <p className="mt-3 font-mono-tech text-[11px] text-[var(--ink-muted)] truncate">
                      {sys.stack.slice(0, 4).join(' · ')}
                    </p>
                  )}
                </div>

                {/* Clean Visual Viewport (Supports real screenshots later + current videos) */}
                <div className="mt-5">
                  <div
                    data-cursor="inspect"
                    className="relative rounded-[var(--radius-sm)] overflow-hidden border border-[var(--rule-hairline)] bg-[#050712] aspect-square"
                  >
                    {sys.screenshotSrc ? (
                      <img
                        src={sys.screenshotSrc}
                        alt={`${sys.name} preview`}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <LazyVideo
                        src={sys.videoSrc}
                        title={sys.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
