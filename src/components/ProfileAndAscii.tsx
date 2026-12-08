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
const INK_TRAIL_MS = 300;
const MAX_INK_SAMPLES = 12;

interface InkSample {
  x: number;
  y: number;
  time: number;
}

export function ProfileAndAscii({
  followers,
  publicRepos,
}: ProfileAndAsciiProps) {
  const [mode, setMode] = useState<RenderMode>('ascii');
  const [portrait, setPortrait] = useState<HTMLImageElement | null>(null);
  const { ref: sectionRef, inView } = useInView<HTMLElement>({ threshold: 0.12 });
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const inkTrailRef = useRef<InkSample[]>([]);
  const pointerRef = useRef({ x: -1, y: -1, active: false });

  useEffect(() => {
    const img = new Image();
    img.onload = () => setPortrait(img);
    img.src = '/media/my-pic.jpg';

    return () => {
      img.onload = null;
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (mode === 'original' || !canvas || !portrait) return;

    const ctx = canvas.getContext('2d');
    const offscreen = document.createElement('canvas');
    const offCtx = offscreen.getContext('2d', { willReadFrequently: true });
    if (!ctx || !offCtx) return;

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let rafId = 0;
    let visible = false;
    let luminance: Float32Array;

    const renderFrame = (time: number) => {
      rafId = 0;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cssW = canvas.clientWidth || 320;
      const cssH = canvas.clientHeight || 320;
      const width = Math.floor(cssW * dpr);
      const height = Math.floor(cssH * dpr);

      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.fillStyle = '#1F171A';
      ctx.fillRect(0, 0, cssW, cssH);

      const cell = cssW < 300 ? 7 : 8;
      const cols = Math.max(1, Math.floor(cssW / cell));
      const rows = Math.max(1, Math.floor(cssH / cell));

      if (!luminance || offscreen.width !== cols || offscreen.height !== rows) {
        offscreen.width = cols;
        offscreen.height = rows;
        const side = Math.min(portrait.width, portrait.height);
        const sx = (portrait.width - side) / 2;
        const sy = (portrait.height - side) / 2;
        offCtx.drawImage(portrait, sx, sy, side, side, 0, 0, cols, rows);

        const { data } = offCtx.getImageData(0, 0, cols, rows);
        luminance = new Float32Array(cols * rows);
        for (let i = 0; i < luminance.length; i++) {
          const offset = i * 4;
          const light =
            (0.299 * data[offset] + 0.587 * data[offset + 1] + 0.114 * data[offset + 2]) / 255;
          luminance[i] = Math.pow(light, 0.82);
        }
      }

      ctx.font = `600 ${cell + 1}px "JetBrains Mono", monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      const animate = !motion.matches;
      const { x: px, y: py, active } = pointerRef.current;
      const trail = inkTrailRef.current;
      while (trail.length && time - trail[0].time >= INK_TRAIL_MS) trail.shift();
      const wetInk = animate
        ? trail.map((sample) => ({
            ...sample,
            strength: Math.min(1, 1 - (time - sample.time) / INK_TRAIL_MS) ** 2,
          }))
        : [];

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const cx = c * cell + cell / 2;
          const cy = r * cell + cell / 2;
          let boost = 0;
          if (animate && active) {
            const distance = Math.hypot(cx - px, cy - py);
            boost = Math.max(0, 1 - distance / 76) * 0.42;
          }

          let ink = 0;
          for (const sample of wetInk) {
            const dx = cx - sample.x;
            const dy = cy - sample.y;
            const distance = dx * dx + dy * dy;
            const weight = Math.max(0, 1 - distance / (38 * 38)) * sample.strength;
            ink = Math.max(ink, weight);
          }

          const wave = animate ? Math.sin(time * 0.0014 + c * 0.15 + r * 0.12) * 0.03 : 0;
          const light = luminance[r * cols + c] + boost + wave + ink * 0.14;
          const lum = Math.max(0, Math.min(1, light));
          if (lum < 0.07) continue;

          if (mode === 'ascii') {
            const ch = ASCII_RAMP[Math.floor(lum * (ASCII_RAMP.length - 1))];
            if (boost > 0.14 || lum > 0.68) {
              ctx.fillStyle = `rgba(244, 237, 232, ${0.74 + lum * 0.26})`;
            } else if (lum > 0.38) {
              ctx.fillStyle = `rgba(214, 188, 170, ${0.6 + lum * 0.4})`;
            } else {
              ctx.fillStyle = `rgba(200, 114, 120, ${0.42 + lum * 0.55})`;
            }
            ctx.fillText(ch, cx, cy);
            if (ink > 0.2) {
              ctx.strokeStyle = `rgba(194, 112, 123, ${ink * 0.9})`;
              ctx.lineWidth = ink * 1.45;
              ctx.strokeText(ch, cx, cy);
            }
          } else {
            const radius = cell * (lum * 0.46 + ink * 0.11);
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
      if (animate && visible) rafId = requestAnimationFrame(renderFrame);
    };

    const requestFrame = () => {
      if (!rafId) rafId = requestAnimationFrame(renderFrame);
    };
    const clearInk = () => {
      inkTrailRef.current = [];
      pointerRef.current.active = false;
    };
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) {
        requestFrame();
      } else {
        cancelAnimationFrame(rafId);
        rafId = 0;
        clearInk();
      }
    });
    const resizeObserver = new ResizeObserver(requestFrame);
    const onMotionChange = () => {
      clearInk();
      if (visible) requestFrame();
    };

    visibilityObserver.observe(canvas);
    resizeObserver.observe(canvas);
    motion.addEventListener('change', onMotionChange);
    requestFrame();

    return () => {
      cancelAnimationFrame(rafId);
      visibilityObserver.disconnect();
      resizeObserver.disconnect();
      motion.removeEventListener('change', onMotionChange);
      clearInk();
    };
  }, [mode, portrait]);

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    pointerRef.current = { x, y, active: true };

    const trail = inkTrailRef.current;
    const previous = trail[trail.length - 1];
    const time = performance.now();
    if (previous && time - previous.time < 45 && Math.hypot(x - previous.x, y - previous.y) < 10) {
      return;
    }

    trail.push({ x, y, time });
    if (trail.length > MAX_INK_SAMPLES) trail.shift();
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
                  onPointerUp={(event) => {
                    if (event.pointerType !== 'mouse') handlePointerLeave();
                  }}
                  onPointerCancel={() => {
                    handlePointerLeave();
                    inkTrailRef.current = [];
                  }}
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
