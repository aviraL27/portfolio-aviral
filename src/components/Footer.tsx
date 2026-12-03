import { Github, Linkedin, Mail, MessageSquare } from 'lucide-react';
import { HashScrambleText } from './HashScrambleText';
import { PROFILE } from '../data/portfolio';

interface FooterProps {
  onScrollTo: (id: string) => void;
}

export function Footer({ onScrollTo }: FooterProps) {
  return (
    <footer className="relative isolate overflow-hidden bg-[var(--accent-cobalt)] text-white pt-16 sm:pt-24 pb-12">
      {/* Translucent Halftone / Engraving Backdrop derived from landing.webp */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
      >
        <img
          src="/media/landing.webp"
          alt=""
          className="w-full h-full object-cover object-center grayscale contrast-125"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B24FB]/35 via-[#0B24FB]/70 to-[#0B24FB]" />
      </div>

      {/* Massive Low-Opacity Watermark (Hermes Agent "Nous Research" treatment) */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 top-14 sm:top-10 flex justify-center overflow-hidden"
      >
        <span className="font-display font-bold uppercase leading-none text-white/[0.11] text-[22vw] sm:text-[18vw] whitespace-nowrap tracking-tight">
          APOCALYPSE
        </span>
      </div>

      <div className="relative z-10 shell-container">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-10 pb-16 sm:pb-24">
          {/* Brand Crest Column */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <div className="inline-flex flex-col items-start border border-white/60 bg-black/20 px-3 py-2.5 rounded-[var(--radius-sm)]">
              <HashScrambleText
                primary={PROFILE.handlePrimary}
                secondary={PROFILE.handleSecondary}
                className="text-sm font-semibold text-white"
              />
              <span className="mt-1 font-mono-tech text-[9px] tracking-[0.16em] uppercase text-white/80">
                AVIRAL JOSHI
              </span>
            </div>
            <p className="mt-4 font-mono-tech text-[10px] tracking-[0.14em] uppercase text-white/85">
              SYSTEMS · AI · FULL-STACK
            </p>
          </div>

          {/* Column 1 */}
          <div>
            <p className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-white/70 mb-2">
              PORTFOLIO
            </p>
            <h3 className="font-display text-3xl font-medium mb-4">Index</h3>
            <ul className="space-y-2 font-mono-tech text-[11px] tracking-[0.1em] uppercase">
              <li>
                <button
                  type="button"
                  onClick={() => onScrollTo('top')}
                  className="hover:underline cursor-pointer"
                >
                  LANDING
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onScrollTo('about')}
                  className="hover:underline cursor-pointer"
                >
                  IDENTITY &amp; ASCII
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onScrollTo('activity')}
                  className="hover:underline cursor-pointer"
                >
                  GITHUB HEATMAP
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onScrollTo('systems')}
                  className="hover:underline cursor-pointer"
                >
                  SYSTEMS
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onScrollTo('archive')}
                  className="hover:underline cursor-pointer"
                >
                  MOTION ARCHIVE
                </button>
              </li>
            </ul>
          </div>

          {/* Column 2 */}
          <div>
            <p className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-white/70 mb-2">
              BUILDS
            </p>
            <h3 className="font-display text-3xl font-medium mb-4">Systems</h3>
            <ul className="space-y-2 font-mono-tech text-[11px] tracking-[0.1em] uppercase">
              <li>
                <a
                  href="https://github.com/aviraL27/llm-gateway"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:underline"
                >
                  LLM GATEWAY
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/aviraL27/analysis-platform"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:underline"
                >
                  ANALYTIQ
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/aviraL27/SatyaPramaan"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:underline"
                >
                  SATYAPRAMAAN
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/aviraL27/ReadEasy"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:underline"
                >
                  READEASY
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/aviraL27/FleetTrack"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:underline"
                >
                  FLEETTRACK
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <p className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-white/70 mb-2">
              CHANNELS
            </p>
            <h3 className="font-display text-3xl font-medium mb-4">Connect</h3>
            <ul className="space-y-2 font-mono-tech text-[11px] tracking-[0.1em] uppercase">
              <li>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:underline"
                >
                  GO TO GITHUB
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:underline"
                >
                  GO TO LINKEDIN
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.discordUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:underline"
                >
                  GO TO DISCORD
                </a>
              </li>
              <li>
                <a href={`mailto:${PROFILE.email}`} className="hover:underline">
                  SEND EMAIL
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4 */}
          <div>
            <p className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-white/70 mb-2">
              CAMPUS
            </p>
            <h3 className="font-display text-3xl font-medium mb-4">
              IIIT Nagpur
            </h3>
            <ul className="space-y-2 font-mono-tech text-[11px] tracking-[0.1em] uppercase text-white/90">
              <li>B.TECH CSE (2025–)</li>
              <li>ELEVATE TECH OPS</li>
              <li>CGPA 8.2 / 10</li>
              <li>NAGPUR, INDIA</li>
            </ul>
          </div>
        </div>

        {/* Bottom Meta Row */}
        <div className="pt-8 border-t border-white/25 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="hover:opacity-75 transition-opacity"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="hover:opacity-75 transition-opacity"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={PROFILE.discordUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Discord"
              className="hover:opacity-75 transition-opacity"
            >
              <MessageSquare className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email"
              className="hover:opacity-75 transition-opacity"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-x-8 gap-y-2 font-mono-tech text-[10px] tracking-[0.14em] uppercase text-white/85">
            <span>© 2026 AVIRAL JOSHI</span>
            <span>HANDLE: APOCALYPSE</span>
            <span>BUILT WITH REACT + LENIS</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
