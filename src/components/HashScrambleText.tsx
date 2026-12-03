import { useEffect, useRef, useState } from 'react';

interface HashScrambleTextProps {
  primary?: string;
  secondary?: string;
  intervalMs?: number;
  className?: string;
  showIndicator?: boolean;
}

const HASH_GLYPHS = '0123456789abcdef#$%&*_<>/[]';

export function HashScrambleText({
  primary = 'apocalypse',
  secondary = 'aviral',
  intervalMs = 4200,
  className = '',
  showIndicator = false,
}: HashScrambleTextProps) {
  const [targetIndex, setTargetIndex] = useState<0 | 1>(0);
  const [display, setDisplay] = useState(primary);
  const [scrambling, setScrambling] = useState(false);
  const rafRef = useRef<number | null>(null);
  const reducedMotion = useRef(false);

  useEffect(() => {
    reducedMotion.current =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  const triggerNext = () => {
    setTargetIndex((prev) => (prev === 0 ? 1 : 0));
  };

  useEffect(() => {
    const id = window.setInterval(() => {
      setTargetIndex((prev) => (prev === 0 ? 1 : 0));
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [intervalMs]);

  useEffect(() => {
    const target = targetIndex === 0 ? primary : secondary;
    if (reducedMotion.current) {
      setDisplay(target);
      return;
    }

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    setScrambling(true);

    const maxLen = Math.max(primary.length, secondary.length);
    const startTime = performance.now();
    const duration = 680;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const lockedCount = Math.floor(progress * maxLen);

      let out = '';
      for (let i = 0; i < target.length; i++) {
        if (i < lockedCount) {
          out += target[i];
        } else {
          const glyphIndex = Math.floor(
            Math.random() * HASH_GLYPHS.length
          );
          out += HASH_GLYPHS[glyphIndex];
        }
      }

      setDisplay(out);

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setDisplay(target);
        setScrambling(false);
      }
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [targetIndex, primary, secondary]);

  const maxChars = Math.max(primary.length, secondary.length);

  return (
    <button
      type="button"
      onClick={triggerNext}
      onMouseEnter={triggerNext}
      aria-label={`Identity handle toggling between ${primary} and ${secondary}`}
      className={`group inline-flex items-center gap-2 font-mono-tech text-left cursor-pointer select-none focus-visible:outline-2 ${className}`}
      title="Click or hover to hash identity"
    >
      {showIndicator && (
        <span
          className={`inline-block h-1.5 w-1.5 rounded-full transition-colors duration-200 ${
            scrambling
              ? 'bg-[var(--ink-cream)]'
              : 'bg-[var(--accent-cobalt-soft)]'
          }`}
        />
      )}
      <span
        className="inline-block tabular-nums tracking-[0.04em]"
        style={{ minWidth: `${maxChars}ch` }}
      >
        {display}
      </span>
    </button>
  );
}
