import { useEffect, useRef, useState } from 'react';
import { Github, Linkedin, Mail, MessageSquare } from 'lucide-react';
import { HashScrambleText } from './HashScrambleText';
import { PROFILE } from '../data/portfolio';
import { useInView } from '../hooks/useInView';

interface ProfileAndAsciiProps {
  followers: number;
  publicRepos: number;
}

type RenderMode = 'ascii' | 'halftone' | 'original';

const ASCII_RAMP = ' .:-=+*#%@';

export function ProfileAndAscii({
  followers,
  publicRepos,
}: ProfileAndAsciiProps) {
  const [mode, setMode] = useState<RenderMode>('ascii');
  const { ref: sectionRef, inView } = useInView<HTMLElement>({ threshold: 0.12 });
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -1,
    y: -1,
    active: false,
  });

  useEffect(() => {
    const img = new Image();
    img.src = '/media/my-pic.jpg';
    img.onload = () => {
      imgRef.current = img;
    };
  }, []);

  useEffect(() => {
    if (mode === 'original') return;

    let rafId = 0;
    const offscreen = document.createElement('canvas');
    const offCtx = offscreen.getContext('2d', { willReadFrequently: true });

    const renderFrame = (time: number) => {
      const canvas = canvasRef.current;
      const img = imgRef.current;
      if (!canvas || !img || !offCtx) {
        rafId = requestAnimationFrame(renderFrame);
        return;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cssW = canvas.clientWidth || 320;
      const cssH = canvas.clientHeight || 320;

      if (
        canvas.width !== Math.floor(cssW * dpr) ||
        canvas.height !== Math.floor(cssH * dpr)
      ) {
        canvas.width = Math.floor(cssW * dpr);
        canvas.height = Math.floor(cssH * dpr);
      }

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.fillStyle = '#1F171A';
      ctx.fillRect(0, 0, cssW, cssH);

      const cell = cssW < 300 ? 7 : 8;
      const cols = Math.floor(cssW / cell);
      const rows = Math.floor(cssH / cell);

      offscreen.width = cols;
      offscreen.height = rows;

      // Center-crop square sample of my-pic.jpg
      const side = Math.min(img.width, img.height);
      const sx = (img.width - side) / 2;
      const sy = (img.height - side) / 2;
      offCtx.drawImage(img, sx, sy, side, side, 0, 0, cols, rows);

      const { data } = offCtx.getImageData(0, 0, cols, rows);

      ctx.font = `600 ${cell + 1}px "JetBrains Mono", monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      const px = pointerRef.current.x;
      const py = pointerRef.current.y;
      const hasPointer = pointerRef.current.active;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const idx = (r * cols + c) * 4;
          const R = data[idx];
          const G = data[idx + 1];
          const B = data[idx + 2];
          let lum = (0.299 * R + 0.587 * G + 0.114 * B) / 255;
          lum = Math.pow(lum, 0.82);

          const cx = c * cell + cell / 2;
          const cy = r * cell + cell / 2;

          let boost = 0;
          if (hasPointer) {
            const dx = cx - px;
            const dy = cy - py;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 76) {
              boost = (1 - dist / 76) * 0.42;
            }
          }

          // Subtle ambient breath wave
          const wave = Math.sin(time * 0.0014 + c * 0.15 + r * 0.12) * 0.03;
          lum = Math.max(0, Math.min(1, lum + boost + wave));

          if (lum < 0.07) continue;

          if (mode === 'ascii') {
            const charIdx = Math.min(
              ASCII_RAMP.length - 1,
              Math.floor(lum * (ASCII_RAMP.length - 1))
            );
            const ch = ASCII_RAMP[charIdx];
            if (boost > 0.14 || lum > 0.68) {
              ctx.fillStyle = `rgba(244, 237, 232, ${0.74 + lum * 0.26})`;
            } else if (lum > 0.38) {
              ctx.fillStyle = `rgba(214, 188, 170, ${0.6 + lum * 0.4})`;
            } else {
              ctx.fillStyle = `rgba(200, 114, 120, ${0.42 + lum * 0.55})`;
            }
            ctx.fillText(ch, cx, cy);
          } else {
            // Halftone dither mode (Cashmere, Champagne & Dusty Rose engraving)
            const radius = (lum * cell) * 0.46;
            ctx.beginPath();
            ctx.arc(cx, cy, Math.max(0.7, radius), 0, Math.PI * 2);
            ctx.fillStyle =
              lum > 0.68
                ? '#F4EDE8'
                : lum > 0.38
                ? '#D6BCAA'
                : '#B35C63';
            ctx.fill();
          }
        }
      }

      ctx.restore();
      rafId = requestAnimationFrame(renderFrame);
    };

    rafId = requestAnimationFrame(renderFrame);
    return () => cancelAnimationFrame(rafId);
  }, [mode]);

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    };
  };

  const handlePointerLeave = () => {
    pointerRef.current.active = false;
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      className="section-band border-b border-[var(--rule-hairline)]"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-8 md:gap-10 items-start">
          {/* Interactive ASCII Texture Portrait */}
          <div
            className="w-full max-w-[260px] mx-auto md:mx-0 reveal-up"
            data-visible={inView}
          >
            <div
              data-cursor="inspect"
              className="relative rounded-[var(--radius-sm)] overflow-hidden border border-[var(--rule-edge)] bg-[#1F171A] aspect-square"
            >
              {mode === 'original' ? (
                <img
                  src="/media/my-pic.jpg"
                  alt="Aviral Joshi portrait"
                  className="w-full h-full object-cover"
                />
              ) : (
                <canvas
                  ref={canvasRef}
                  onPointerMove={handlePointerMove}
                  onPointerDown={handlePointerMove}
                  onPointerLeave={handlePointerLeave}
                  className="w-full h-full block touch-none cursor-crosshair"
                  aria-label="Interactive ASCII texture portrait of Aviral Joshi"
                />
              )}
            </div>

            {/* Mode Switcher */}
            <div
              className="mt-2.5 grid grid-cols-3 gap-1 p-1 rounded-[var(--radius-sm)] bg-[var(--bg-well)] border border-[var(--rule-hairline)]"
              role="group"
              aria-label="Portrait texture mode"
            >
              {(['ascii', 'halftone', 'original'] as const).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setMode(item)}
                  className={`min-h-[30px] font-mono-tech text-[10px] tracking-[0.12em] uppercase rounded-[2px] transition-colors cursor-pointer ${
                    mode === item
                      ? 'bg-[var(--accent)] text-[var(--accent-ink)] font-semibold'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Personal Identity & GitHub Stats */}
          <div
            className="reveal-up"
            data-visible={inView}
            style={{ '--reveal-delay': '110ms' } as React.CSSProperties}
          >
            <div className="flex flex-wrap items-center gap-3 mb-2">
              <span className="eyebrow text-[var(--accent-soft)]">
                01 // IDENTITY
              </span>
              <span className="text-[var(--ink-faint)]">/</span>
              <HashScrambleText
                primary={PROFILE.handlePrimary}
                secondary={PROFILE.handleSecondary}
                className="text-xs text-[var(--accent-soft)] font-medium"
              />
            </div>

            <h2 className="display-section">{PROFILE.name}</h2>

            <p className="mt-1.5 text-sm sm:text-[15px] font-medium text-[var(--ink-muted)]">
              {PROFILE.role}
            </p>

            <p className="mt-4 text-[15px] sm:text-base leading-[1.65] text-[var(--ink-text)] max-w-[54ch]">
              {PROFILE.bio}
            </p>

            {/* Monochrome Social Row */}
            <div className="mt-5 flex items-center gap-4">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="h-9 w-9 inline-flex items-center justify-center rounded-[var(--radius-sm)] border border-[var(--rule-hairline)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:border-[var(--rule-edge)] transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="h-9 w-9 inline-flex items-center justify-center rounded-[var(--radius-sm)] border border-[var(--rule-hairline)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:border-[var(--rule-edge)] transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={PROFILE.discordUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Discord"
                className="h-9 w-9 inline-flex items-center justify-center rounded-[var(--radius-sm)] border border-[var(--rule-hairline)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:border-[var(--rule-edge)] transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Email"
                className="h-9 w-9 inline-flex items-center justify-center rounded-[var(--radius-sm)] border border-[var(--rule-hairline)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:border-[var(--rule-edge)] transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>

            {/* GitHub Stat Line */}
            <div className="mt-5 pt-4 border-t border-[var(--rule-hairline)] font-mono-tech text-xs text-[var(--ink-muted)]">
              <div className="flex items-center gap-2">
                <Github className="w-3.5 h-3.5 text-[var(--accent-soft)] shrink-0" />
                <span>
                  {followers} followers · {publicRepos} public repos · {PROFILE.education}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
