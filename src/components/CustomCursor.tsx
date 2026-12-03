import { useEffect, useRef, useState } from 'react';

type CursorVariant = 'default' | 'interactive' | 'inspect';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const reticleRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const updateEnabled = () => {
      const active = finePointer.matches && !reducedMotion.matches;
      setEnabled(active);
      document.body.classList.toggle('custom-cursor-active', active);
    };

    updateEnabled();
    finePointer.addEventListener('change', updateEnabled);
    reducedMotion.addEventListener('change', updateEnabled);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      finePointer.removeEventListener('change', updateEnabled);
      reducedMotion.removeEventListener('change', updateEnabled);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let mouseX = -100;
    let mouseY = -100;
    let reticleX = -100;
    let reticleY = -100;
    let visible = false;
    let pressed = false;
    let variant: CursorVariant = 'default';
    let rafId = 0;

    const applyVariantClasses = () => {
      const reticle = reticleRef.current;
      const dot = dotRef.current;
      if (!reticle || !dot) return;

      reticle.dataset.variant = variant;
      reticle.dataset.pressed = pressed ? 'true' : 'false';
      dot.dataset.variant = variant;

      const opacity = visible ? '1' : '0';
      reticle.style.opacity = opacity;
      dot.style.opacity = opacity;
    };

    const resolveVariant = (target: EventTarget | null): CursorVariant => {
      if (!(target instanceof Element)) return 'default';
      if (target.closest('a, button, [role="tab"], [role="button"], input, summary')) {
        return 'interactive';
      }
      if (target.closest('[data-cursor="inspect"]')) {
        return 'inspect';
      }
      return 'default';
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visible) {
        reticleX = mouseX;
        reticleY = mouseY;
        visible = true;
      }
      variant = resolveVariant(e.target);
      applyVariantClasses();
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pressed = true;
      applyVariantClasses();
    };

    const onPointerUp = () => {
      pressed = false;
      applyVariantClasses();
    };

    const onMouseLeave = () => {
      visible = false;
      applyVariantClasses();
    };

    const tick = () => {
      reticleX += (mouseX - reticleX) * 0.18;
      reticleY += (mouseY - reticleY) * 0.18;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }

      if (reticleRef.current) {
        const scale = pressed ? 0.84 : 1;
        reticleRef.current.style.transform = `translate3d(${reticleX}px, ${reticleY}px, 0) translate(-50%, -50%) scale(${scale})`;
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    document.documentElement.addEventListener('mouseleave', onMouseLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      document.documentElement.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[90]" aria-hidden="true">
      {/* Outer Spring-Lerped Architectural Reticle */}
      <div
        ref={reticleRef}
        data-variant="default"
        data-pressed="false"
        style={{ opacity: 0 }}
        className="hermes-cursor-reticle fixed top-0 left-0 will-change-transform"
      >
        <span className="hermes-cursor-cross-h" />
        <span className="hermes-cursor-cross-v" />
      </div>

      {/* Instant Center Precision Dot */}
      <div
        ref={dotRef}
        data-variant="default"
        style={{ opacity: 0 }}
        className="hermes-cursor-dot fixed top-0 left-0 will-change-transform"
      />
    </div>
  );
}
