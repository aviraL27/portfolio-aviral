import { useEffect, useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import { ARCHIVE_CLIPS, type ArchiveClip } from '../data/portfolio';
import { LazyVideo } from './LazyVideo';

const FILTERS: Array<'All' | ArchiveClip['category']> = [
  'All',
  'Systems',
  'ASCII / Dither',
  'Editorial',
];

export function MotionArchive() {
  const [filter, setFilter] = useState<'All' | ArchiveClip['category']>('All');
  const [activeClip, setActiveClip] = useState<ArchiveClip | null>(null);

  const visibleClips =
    filter === 'All'
      ? ARCHIVE_CLIPS
      : ARCHIVE_CLIPS.filter((c) => c.category === filter);

  useEffect(() => {
    if (!activeClip) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveClip(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeClip]);

  return (
    <section
      id="archive"
      className="section-band bg-[var(--bg-surface)]/45 border-b border-[var(--rule-hairline)]"
    >
      <div className="shell-container">
        {/* Header + recent.design-inspired filter pills */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="eyebrow text-[var(--accent-cobalt-soft)]">
              03 // VISUAL LAB &amp; MOTION ARCHIVE
            </span>
            <h2 className="display-section mt-2">
              Motion, Shaders &amp; Artifacts
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[var(--ink-muted)] max-w-[52ch]">
              Curated visual studies, HUD telemetry loops, ASCII dither experiments,
              and printmaking motion artifacts.
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter visual archive"
          >
            {FILTERS.map((f) => {
              const active = f === filter;
              return (
                <button
                  key={f}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(f)}
                  className={`min-h-[36px] px-3.5 rounded-full font-mono-tech text-[11px] tracking-[0.06em] transition-colors cursor-pointer ${
                    active
                      ? 'bg-[var(--ink-primary)] text-[var(--bg-obsidian)] font-semibold'
                      : 'bg-[var(--bg-well)] border border-[var(--rule-hairline)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:border-[var(--rule-edge)]'
                  }`}
                >
                  {f}
                </button>
              );
            })}
          </div>
        </div>

        {/* recent.design-inspired 3-Column Bento Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {visibleClips.map((clip) => (
            <div
              key={clip.id}
              className="break-inside-avoid group relative surface-card overflow-hidden"
            >
              <div
                className={`relative bg-[#050712] overflow-hidden ${
                  clip.aspect === 'portrait' ? 'aspect-[3/4]' : 'aspect-square'
                }`}
              >
                <LazyVideo
                  src={clip.src}
                  title={clip.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />

                {/* Top-right recent.design pill badge */}
                <button
                  type="button"
                  onClick={() => setActiveClip(clip)}
                  aria-label={`Inspect ${clip.title}`}
                  className="absolute top-3 right-3 h-8 px-2.5 rounded-full bg-black/70 backdrop-blur-sm border border-white/15 text-white font-mono-tech text-[10px] tracking-[0.1em] inline-flex items-center gap-1.5 hover:bg-[var(--accent-cobalt)] transition-colors cursor-pointer"
                >
                  <span>{clip.code}</span>
                  <Maximize2 className="w-3 h-3" />
                </button>

                {/* Bottom info bar */}
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/85 via-black/45 to-transparent">
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--ink-cream)]">
                    {clip.category}
                  </span>
                  <h3 className="text-sm sm:text-[15px] font-semibold text-white mt-0.5">
                    {clip.title}
                  </h3>
                  <p className="text-xs text-white/70 line-clamp-1 mt-0.5">
                    {clip.subtitle}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeClip && (
        <div
          className="fixed inset-0 z-[80] bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setActiveClip(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeClip.title}
        >
          <div
            className="relative w-full max-w-xl rounded-[var(--radius-md)] overflow-hidden border border-[var(--accent-cobalt)] bg-[#060918]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between gap-4">
              <div>
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--ink-cream)]">
                  {activeClip.code} · {activeClip.category}
                </span>
                <h3 className="text-base font-semibold text-white">
                  {activeClip.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveClip(null)}
                aria-label="Close modal"
                className="h-9 w-9 inline-flex items-center justify-center rounded-[var(--radius-sm)] border border-white/15 text-white hover:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-black max-h-[72vh] flex items-center justify-center">
              <video
                src={activeClip.src}
                controls
                autoPlay
                loop
                muted
                playsInline
                className="max-h-[72vh] w-auto object-contain"
              />
            </div>

            <div className="px-4 py-3 border-t border-white/10 text-xs font-mono-tech text-white/75">
              {activeClip.subtitle}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
