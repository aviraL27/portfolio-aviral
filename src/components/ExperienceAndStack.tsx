import { useState } from 'react';
import {
  ArrowUpRight,
  Calendar,
  Code2,
  Cpu,
  Database,
  Layers,
  Plus,
} from 'lucide-react';
import { ARENA_CARDS, FAQS, STACK_QUADRANTS } from '../data/portfolio';

const STACK_ICONS = {
  languages: Code2,
  frontend: Layers,
  backend: Cpu,
  infra: Database,
};

export function ExperienceAndStack() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section
      id="stack"
      className="section-band border-b border-[var(--rule-hairline)]"
    >
      <div className="editorial-container space-y-16 sm:space-y-20">
        {/* Experience & Competitive Arena (piyushgarg.dev 2-column Cohorts layout) */}
        <div>
          <h2 className="eyebrow text-[var(--ink-primary)]">
            EXPERIENCE &amp; COMPETITIVE ARENA
          </h2>
          <p className="mt-2 text-sm sm:text-[15px] text-[var(--ink-muted)]">
            Leadership roles, algorithmic problem-solving, and hackathon builds.
          </p>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            {ARENA_CARDS.map((card) => (
              <div
                key={card.title}
                className="surface-card p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="inline-flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[var(--ink-primary)]">
                      <span className="relative inline-block w-2 h-2 rounded-full bg-[var(--accent-cobalt-soft)] live-dot" />
                      {card.status}
                    </span>
                    {card.url && (
                      <a
                        href={card.url}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={card.title}
                        className="text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    )}
                  </div>

                  <h3 className="text-base sm:text-[17px] font-semibold text-[var(--ink-primary)] leading-snug">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-[1.6] text-[var(--ink-muted)]">
                    {card.description}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-[var(--rule-hairline)] flex items-center gap-2 font-mono-tech text-[11px] text-[var(--ink-muted)]">
                  <Calendar className="w-3.5 h-3.5 shrink-0" />
                  <span>{card.meta}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Technical Stack (piyushgarg.dev 2x2 Courses grid) */}
        <div>
          <div className="flex items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="eyebrow text-[var(--ink-primary)]">
                TECHNICAL STACK
              </h2>
              <p className="mt-2 text-sm sm:text-[15px] text-[var(--ink-muted)]">
                Core languages, frameworks, queues, and infrastructure I build with daily.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {STACK_QUADRANTS.map((q) => {
              const Icon = STACK_ICONS[q.iconKey];
              return (
                <div key={q.category} className="surface-card p-5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <Icon className="w-4 h-4 text-[var(--accent-cobalt-soft)] shrink-0" />
                        <h3 className="text-base font-semibold text-[var(--ink-primary)]">
                          {q.category}
                        </h3>
                      </div>
                    </div>

                    <p className="mt-2.5 text-sm leading-[1.6] text-[var(--ink-muted)]">
                      {q.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {q.items.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded-[2px] border border-[var(--rule-hairline)] bg-[var(--bg-obsidian)]/60 font-mono-tech text-[11px] text-[var(--ink-text)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <p className="mt-4 font-mono-tech text-[11px] text-[var(--ink-faint)]">
                    {q.footerLabel}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Hermes Dashed-Border FAQ Accordion */}
        <div>
          <div className="flex items-baseline justify-between gap-4 mb-6">
            <h2 className="display-section">FAQs</h2>
            <span className="eyebrow text-[var(--ink-muted)]">
              ARCHITECTURE &amp; CONTACT
            </span>
          </div>

          <div className="border-t border-dashed border-[var(--rule-edge)]">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.question}
                  className="border-b border-dashed border-[var(--rule-edge)]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                  >
                    <span className="text-base sm:text-[17px] font-medium text-[var(--accent-cobalt-soft)] group-hover:text-[var(--ink-primary)] transition-colors">
                      {faq.question}
                    </span>
                    <Plus
                      className={`w-4 h-4 shrink-0 text-[var(--ink-muted)] transition-transform duration-200 ${
                        isOpen ? 'rotate-45 text-[var(--ink-primary)]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-5 pr-8 text-sm sm:text-[15px] leading-[1.65] text-[var(--ink-text)] max-w-[64ch]">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
