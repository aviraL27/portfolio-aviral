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
  const [inkOffset, setInkOffset] = useState(false);
  const rafRef = useRef(0);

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
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finish = () => {
      cancelAnimationFrame(rafRef.current);
      setDisplay(target);
      setScrambling(false);
      setInkOffset(false);
    };

    if (motion.matches) {
      finish();
      return;
    }

    setScrambling(true);
    setInkOffset(false);

    const maxLen = Math.max(primary.length, secondary.length);
    const startTime = performance.now();
    const duration = 680;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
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
        if (elapsed >= duration - 120) setInkOffset(true);
        rafRef.current = requestAnimationFrame(tick);
      } else {
        finish();
      }
    };

    const onMotionChange = () => {
      if (motion.matches) finish();
    };
    motion.addEventListener('change', onMotionChange);
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafRef.current);
      motion.removeEventListener('change', onMotionChange);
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
              ? 'bg-[var(--accent)]'
              : 'bg-[var(--accent-secondary)]'
          }`}
        />
      )}
      <span
        className="relative inline-block tabular-nums tracking-[0.04em]"
        style={{ minWidth: `${maxChars}ch` }}
      >
        {display}
        {inkOffset && (
          <span className="handle-ink-offset" aria-hidden="true">{display}</span>
        )}
      </span>
    </button>
  );
}
