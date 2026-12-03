import { ArrowUpRight } from 'lucide-react';
import { HIGHLIGHTS, PROFILE } from '../data/portfolio';

export function HighlightsList() {
  return (
    <section className="section-band border-b border-[var(--rule-hairline)]">
      <div className="editorial-container">
        <div className="flex items-center justify-between gap-4 mb-5">
          <h2 className="eyebrow text-[var(--ink-primary)]">LATEST SHIPPED</h2>
          <a
            href={`${PROFILE.githubUrl}?tab=repositories`}
            target="_blank"
            rel="noreferrer"
            className="font-mono-tech text-xs text-[var(--ink-muted)] hover:text-[var(--ink-primary)] transition-colors"
          >
            all repos →
          </a>
        </div>

        <div className="border-t border-[var(--rule-hairline)]">
          {HIGHLIGHTS.map((item) => (
            <a
              key={item.title}
              href={item.url}
              target="_blank"
              rel="noreferrer"
              className="group py-4 border-b border-[var(--rule-hairline)] flex items-start justify-between gap-4 hover:bg-[var(--bg-well)]/60 -mx-3 px-3 rounded-[var(--radius-sm)] transition-colors"
            >
              <div>
                <h3 className="text-[15px] sm:text-base font-medium text-[var(--ink-primary)] group-hover:text-[var(--ink-cream)] transition-colors">
                  {item.title}
                </h3>
                <p className="mt-1 font-mono-tech text-xs text-[var(--ink-muted)]">
                  {item.date} · {item.detail}
                </p>
              </div>
              <ArrowUpRight className="w-4 h-4 shrink-0 mt-1 text-[var(--ink-muted)] group-hover:text-[var(--ink-primary)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
