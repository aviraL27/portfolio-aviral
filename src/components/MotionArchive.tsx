import { GALLERY_CLIPS } from '../data/portfolio';
import { LazyVideo } from './LazyVideo';

export function MotionArchive() {
  return (
    <section
      id="archive"
      className="section-band bg-[var(--bg-surface)]/45 border-b border-[var(--rule-hairline)]"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {GALLERY_CLIPS.map((clip) => (
            <div
              key={clip.id}
              className="surface-card overflow-hidden bg-[#050712] aspect-square"
            >
              <LazyVideo
                src={clip.src}
                title={clip.alt}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
