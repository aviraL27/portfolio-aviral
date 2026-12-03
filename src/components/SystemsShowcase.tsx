import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { SYSTEMS } from '../data/portfolio';
import { LazyVideo } from './LazyVideo';

export function SystemsShowcase() {
  return (
    <section
      id="systems"
      className="section-band bg-[var(--bg-surface)]/55 border-b border-[var(--rule-hairline)]"
    >
      <div className="shell-container">
        <div className="max-w-[680px] mb-12 sm:mb-16">
          <div className="flex items-center gap-2.5 eyebrow text-[var(--accent-cobalt-soft)] mb-3">
            <span>02 // PRODUCTS &amp; SYSTEMS</span>
          </div>
          <h2 className="display-section">Systems I&apos;ve Built</h2>
          <p className="mt-3 text-base text-[var(--ink-muted)]">
            Production backends, multi-tenant gateways, database pipelines, and
            developer software engineered for reliability and throughput.
          </p>
        </div>

        {/* 3x2 Grid with Clean Unique Video Frames */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {SYSTEMS.map((sys) => (
            <article
              key={sys.index}
              className="group flex flex-col justify-between surface-card p-5 sm:p-6"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h3 className="font-display text-3xl sm:text-[2.15rem] font-medium leading-[1.05] text-[var(--ink-primary)]">
                    {sys.name}
                  </h3>
                  <div className="flex items-center gap-2 shrink-0">
                    {sys.liveUrl && (
                      <a
                        href={sys.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${sys.name} live deployment`}
                        className="h-8 w-8 inline-flex items-center justify-center rounded-[var(--radius-sm)] border border-[var(--rule-hairline)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:border-[var(--accent-cobalt-soft)] transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                    <a
                      href={sys.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${sys.name} GitHub repository`}
                      className="h-8 w-8 inline-flex items-center justify-center rounded-[var(--radius-sm)] border border-[var(--rule-hairline)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:border-[var(--accent-cobalt-soft)] transition-colors"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                <p className="mt-2 text-sm leading-[1.6] text-[var(--ink-text)]">
                  {sys.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {sys.metrics.map((metric) => (
                    <span
                      key={metric}
                      className="px-2 py-0.5 rounded-[2px] bg-[var(--accent-cobalt)]/15 border border-[var(--accent-cobalt)]/35 font-mono-tech text-[10px] tracking-[0.06em] text-[var(--ink-cream)]"
                    >
                      {metric}
                    </span>
                  ))}
                </div>

                <p className="mt-3 font-mono-tech text-[11px] text-[var(--ink-muted)] truncate">
                  {sys.stack.slice(0, 4).join(' · ')}
                </p>
              </div>

              {/* Clean Video Viewport with Zero Overlay Text */}
              <div className="mt-5">
                <div className="relative rounded-[var(--radius-sm)] overflow-hidden border border-[var(--rule-hairline)] bg-[#050712] aspect-square">
                  <LazyVideo
                    src={sys.videoSrc}
                    title={sys.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
