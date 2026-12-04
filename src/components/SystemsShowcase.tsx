import { useState, type CSSProperties } from 'react';
import { ExternalLink, Github } from 'lucide-react';
import { SYSTEMS, type ProjectSystem } from '../data/portfolio';
import { useInView } from '../hooks/useInView';
import { LazyVideo } from './LazyVideo';

type DetailMode = 'simple' | 'tech';

interface ProjectCardProps {
  sys: ProjectSystem;
  index: number;
  detailMode: DetailMode;
}

function ProjectCard({ sys, index, detailMode }: ProjectCardProps) {
  const { ref, inView } = useInView<HTMLElement>({
    threshold: 0.12,
    rootMargin: '0px 0px -32px 0px',
  });

  const copy = detailMode === 'simple' ? sys.description : sys.techDescription;
  const badges = detailMode === 'simple' ? sys.metrics : sys.techMetrics;

  const colDelayMd = `${(index % 2) * 85}ms`;
  const colDelayLg = `${(index % 3) * 90}ms`;

  return (
    <article
      ref={ref}
      style={
        {
          '--col-delay-md': colDelayMd,
          '--col-delay-lg': colDelayLg,
        } as CSSProperties
      }
      className="project-card-shell group flex flex-col surface-card p-4 sm:p-5 md:hover:-translate-y-0.5"
    >
      {/* 1. Video Viewport Arrives First (Shutter Curtain + Cobalt Scanline Sweep) */}
      <div
        data-cursor="inspect"
        data-visible={inView}
        className="video-stage rounded-[var(--radius-sm)] overflow-hidden border bg-[#050712] aspect-square mb-5"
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

        {/* Luminous Cobalt Scanline Sweep */}
        <div className="video-scanline" aria-hidden="true" />

        {/* Subtle Corner Index Stamp */}
        <span className="video-index-badge pointer-events-none absolute top-2.5 left-2.5 px-2 py-0.5 rounded-[2px] bg-[#060917]/80 backdrop-blur-sm border border-white/15 font-mono-tech text-[10px] tracking-[0.12em] text-[var(--ink-cream)]">
          {sys.index}
        </span>
      </div>

      {/* 2. Card Title, Copy & Metrics Arrive Sequentially Below Video */}
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <div
            data-visible={inView}
            style={
              {
                '--reveal-delay': 'calc(var(--card-stagger, 0ms) + 160ms)',
              } as CSSProperties
            }
            className="reveal-up flex items-start justify-between gap-3"
          >
            <h3 className="font-display text-3xl sm:text-[2.15rem] font-medium leading-[1.05] text-[var(--ink-primary)]">
              {sys.name}
            </h3>
            <div className="flex items-center gap-2 shrink-0">
              <a
                href={sys.repoUrl}
                target="_blank"
                rel="noreferrer"
                title={`Open ${sys.name} source code on GitHub`}
                aria-label={`${sys.name} source repository`}
                className="h-8 w-8 inline-flex items-center justify-center rounded-[var(--radius-sm)] border border-[var(--rule-hairline)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:border-[var(--accent-cobalt-soft)] transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
              {sys.liveUrl && (
                <a
                  href={sys.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  title={`Open ${sys.name} live deployment`}
                  aria-label={`${sys.name} live deployment`}
                  className="h-8 w-8 inline-flex items-center justify-center rounded-[var(--radius-sm)] border border-[var(--rule-hairline)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:border-[var(--accent-cobalt-soft)] transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>

          <p
            data-visible={inView}
            style={
              {
                '--reveal-delay': 'calc(var(--card-stagger, 0ms) + 230ms)',
              } as CSSProperties
            }
            className="reveal-up mt-2.5 text-sm leading-[1.6] text-[var(--ink-text)]"
          >
            {copy}
          </p>
        </div>

        <div
          data-visible={inView}
          style={
            {
              '--reveal-delay': 'calc(var(--card-stagger, 0ms) + 300ms)',
            } as CSSProperties
          }
          className="reveal-up mt-4"
        >
          <div className="flex flex-wrap gap-1.5">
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
      </div>
    </article>
  );
}

export function SystemsShowcase() {
  const [detailMode, setDetailMode] = useState<DetailMode>('simple');
  const { ref: headerRef, inView: headerInView } = useInView<HTMLDivElement>({
    threshold: 0.15,
  });

  return (
    <section
      id="systems"
      className="section-band bg-[var(--bg-surface)]/55 border-b border-[var(--rule-hairline)]"
    >
      <div className="shell-container">
        <div
          ref={headerRef}
          data-visible={headerInView}
          className="reveal-up flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16"
        >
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

        {/* 3x2 Responsive Grid with Video-First Staggered Arrivals */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {SYSTEMS.map((sys, idx) => (
            <ProjectCard
              key={sys.name}
              sys={sys}
              index={idx}
              detailMode={detailMode}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
