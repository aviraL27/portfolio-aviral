import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import type { ContributionDay, HeatmapPayload } from '../../api/github-heatmap';
import { PROFILE } from '../data/portfolio';
import { useInView } from '../hooks/useInView';

interface ActivityHeatmapProps {
  data: HeatmapPayload | null;
  loading: boolean;
}

const MONTH_NAMES = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

const LEVEL_CLASSES: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: 'bg-[#141830] border border-white/[0.04]',
  1: 'bg-[#17286E]',
  2: 'bg-[#183BC8]',
  3: 'bg-[#0B24FB]',
  4: 'bg-[#E8DCC4]',
};

const LIGHT_LEVEL_CLASSES: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: 'bg-[#E5E2D8]',
  1: 'bg-[#B4C0FA]',
  2: 'bg-[#6F84FF]',
  3: 'bg-[#2944FA]',
  4: 'bg-[#0B24FB]',
};

export function ActivityHeatmap({ data, loading }: ActivityHeatmapProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [hovered, setHovered] = useState<ContributionDay | null>(null);
  const [isLight, setIsLight] = useState(false);
  const { ref: sectionRef, inView } = useInView<HTMLElement>({ threshold: 0.12 });

  useEffect(() => {
    const checkTheme = () => {
      setIsLight(document.documentElement.getAttribute('data-theme') === 'light');
    };
    checkTheme();
    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    // On mobile, auto-scroll horizontally so the most recent contributions are visible immediately
    if (scrollRef.current) {
      scrollRef.current.scrollLeft = scrollRef.current.scrollWidth;
    }
  }, [data]);

  const monthHeaders = useMemo(() => {
    if (!data?.weeks.length) return [];
    const labels: Array<{ weekIndex: number; label: string }> = [];
    let lastMonth = -1;

    data.weeks.forEach((week, idx) => {
      const firstDay = week.days[0];
      if (!firstDay) return;
      const month = new Date(`${firstDay.date}T00:00:00Z`).getUTCMonth();
      if (month !== lastMonth) {
        // Avoid clipped partial month labels at the far-left edge (e.g. "Dec" -> "c")
        if (idx === 0) {
          const nextWeekDay = data.weeks[2]?.days[0];
          if (
            nextWeekDay &&
            new Date(`${nextWeekDay.date}T00:00:00Z`).getUTCMonth() !== month
          ) {
            lastMonth = month;
            return;
          }
        }
        labels.push({ weekIndex: idx, label: MONTH_NAMES[month] });
        lastMonth = month;
      }
    });

    return labels;
  }, [data]);

  const palette = isLight ? LIGHT_LEVEL_CLASSES : LEVEL_CLASSES;

  return (
    <section
      id="activity"
      ref={sectionRef}
      className="section-band border-b border-[var(--rule-hairline)]"
    >
      <div className="editorial-container">
        <div
          data-visible={inView}
          className="reveal-up flex flex-wrap items-baseline justify-between gap-4"
        >
          <div>
            <h2 className="eyebrow text-[var(--ink-primary)]">ACTIVITY</h2>
            <p className="mt-2 text-sm sm:text-[15px] text-[var(--ink-muted)]">
              Days I wrote and shipped code over the past year on{' '}
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="font-mono-tech text-[var(--ink-primary)] underline decoration-[var(--rule-edge)] underline-offset-4 hover:decoration-[var(--accent-cobalt-soft)]"
              >
                @{PROFILE.githubUsername}
              </a>
              .
            </p>
          </div>

          <div className="font-mono-tech text-xs text-[var(--ink-muted)] tabular-nums">
            {loading
              ? 'syncing contributions…'
              : data
              ? `${data.totalContributions.toLocaleString()} contributions`
              : 'unavailable'}
          </div>
        </div>

        {/* Heatmap Container */}
        <div
          data-visible={inView}
          style={{ '--reveal-delay': '110ms' } as CSSProperties}
          className="reveal-up mt-6 surface-card p-4 sm:p-5"
        >
          {loading && !data ? (
            <div className="h-[138px] flex items-center justify-center font-mono-tech text-xs text-[var(--ink-muted)]">
              Querying GitHub contribution graph…
            </div>
          ) : data && data.weeks.length > 0 ? (
            <>
              <div
                ref={scrollRef}
                className="overflow-x-auto pb-2"
                aria-label="GitHub contribution heatmap"
              >
                <div className="inline-block min-w-full">
                  {/* Month Labels */}
                  <div
                    className="relative h-5 mb-1.5 font-mono-tech text-[10px] text-[var(--ink-muted)] [--cell-step:14px] sm:[--cell-step:13px]"
                    style={{
                      width: `calc(${data.weeks.length} * var(--cell-step) - 3px)`,
                    }}
                  >
                    {monthHeaders.map((m) => (
                      <span
                        key={`${m.label}-${m.weekIndex}`}
                        className="absolute top-0 whitespace-nowrap"
                        style={{ left: `calc(${m.weekIndex} * var(--cell-step))` }}
                      >
                        {m.label}
                      </span>
                    ))}
                  </div>

                  {/* 52-week × 7-day Grid */}
                  <div className="flex gap-[3px]">
                    {data.weeks.map((week, wIdx) => (
                      <div key={wIdx} className="flex flex-col gap-[3px]">
                        {week.days.map((day) => (
                          <button
                            key={day.date}
                            type="button"
                            onMouseEnter={() => setHovered(day)}
                            onFocus={() => setHovered(day)}
                            onClick={() => setHovered(day)}
                            aria-label={`${day.count} contributions on ${day.date}`}
                            className={`w-[11px] h-[11px] sm:w-[10px] sm:h-[10px] rounded-[2px] transition-transform duration-100 hover:scale-125 focus:scale-125 cursor-pointer ${palette[day.level]}`}
                          />
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer: Active Cell Tooltip + Legend */}
              <div className="mt-3 pt-3 border-t border-[var(--rule-hairline)] flex flex-wrap items-center justify-between gap-3 font-mono-tech text-[11px] text-[var(--ink-muted)]">
                <span className="min-h-[18px]">
                  {hovered
                    ? `${hovered.date} — ${hovered.count} contribution${
                        hovered.count === 1 ? '' : 's'
                      }`
                    : 'Hover or tap any cell to inspect daily commits'}
                </span>

                <div className="flex items-center gap-1.5">
                  <span>less</span>
                  {([0, 1, 2, 3, 4] as const).map((lvl) => (
                    <span
                      key={lvl}
                      className={`inline-block w-[11px] h-[11px] rounded-[2px] ${palette[lvl]}`}
                    />
                  ))}
                  <span>more</span>
                </div>
              </div>
            </>
          ) : (
            <div className="h-[110px] flex items-center justify-center font-mono-tech text-xs text-[var(--ink-muted)]">
              Unable to load live heatmap right now.{' '}
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="ml-2 underline text-[var(--ink-primary)]"
              >
                View on GitHub ↗
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
