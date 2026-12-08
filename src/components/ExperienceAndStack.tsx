import { useState, type CSSProperties } from 'react';
import {
  Code2,
  Cpu,
  Database,
  Layers,
  Plus,
} from 'lucide-react';
import { FAQS, STACK_QUADRANTS } from '../data/portfolio';
import { useInView } from '../hooks/useInView';

const STACK_ICONS = {
  languages: Code2,
  frontend: Layers,
  backend: Cpu,
  infra: Database,
};

export function ExperienceAndStack() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const { ref: stackRef, inView: stackInView } = useInView<HTMLDivElement>({
    threshold: 0.12,
  });
  const { ref: faqRef, inView: faqInView } = useInView<HTMLDivElement>({
    threshold: 0.12,
  });

  return (
    <section
      id="stack"
      className="section-band section-engraving border-b border-[var(--rule-hairline)]"
    >
      <div className="editorial-container space-y-16 sm:space-y-20">
        {/* Technical Stack */}
        <div ref={stackRef}>
          <div
            data-visible={stackInView}
            className="reveal-up mb-6"
          >
            <h2 className="eyebrow text-[var(--ink-primary)]">
              TECHNICAL STACK
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {STACK_QUADRANTS.map((q, idx) => {
              const Icon = STACK_ICONS[q.iconKey];
              return (
                <div
                  key={q.category}
                  data-visible={stackInView}
                  style={{ '--reveal-delay': `${idx * 75}ms` } as CSSProperties}
                  className="reveal-up surface-card p-5"
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4 text-[var(--accent-secondary)] shrink-0" />
                    <h3 className="text-base font-semibold text-[var(--ink-primary)]">
                      {q.category}
                    </h3>
                  </div>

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
              );
            })}
          </div>
        </div>

        {/* Hermes Dashed-Border FAQ Accordion */}
        <div
          ref={faqRef}
          data-visible={faqInView}
          className="reveal-up"
        >
          <div className="mb-6">
            <h2 className="display-section">FAQs</h2>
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
                    <span className="text-base sm:text-[17px] font-medium text-[var(--accent)] group-hover:text-[var(--ink-primary)] transition-colors">
                      {faq.question}
                    </span>
                    <Plus
                      className={`w-4 h-4 shrink-0 text-[var(--ink-muted)] transition-transform duration-200 ${
                        isOpen ? 'rotate-45 text-[var(--ink-primary)]' : ''
                      }`}
                    />
                  </button>
                  <div className="faq-panel" data-open={isOpen}>
                    <div className="faq-panel-inner">
                      <p className="pb-5 pr-8 text-sm sm:text-[15px] leading-[1.65] text-[var(--ink-text)] max-w-[64ch]">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
