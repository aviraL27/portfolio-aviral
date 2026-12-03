import { useEffect, useRef, useState } from 'react';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const spriteRef = useRef<HTMLDivElement | null>(null);
  const arrowRef = useRef<HTMLImageElement | null>(null);
  const pointerRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

    const updateEnabled = () => {
      const active = finePointer.matches;
      setEnabled(active);
      document.body.classList.toggle('custom-cursor-active', active);
    };

    updateEnabled();
    finePointer.addEventListener('change', updateEnabled);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      finePointer.removeEventListener('change', updateEnabled);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let mouseX = -100;
    let mouseY = -100;
    let visible = false;
    let isPointer = false;
    let pressed = false;
    let rafId = 0;

    const isInteractive = (target: EventTarget | null): boolean => {
      if (!(target instanceof Element)) return false;
      return Boolean(
        target.closest(
          'a, button, [role="tab"], [role="button"], .cursor-pointer, label, select, summary, input[type="submit"], input[type="button"]'
        )
      );
    };

    const syncState = () => {
      const wrap = spriteRef.current;
      const arrow = arrowRef.current;
      const hand = pointerRef.current;
      if (!wrap || !arrow || !hand) return;

      wrap.style.opacity = visible ? '1' : '0';
      arrow.style.opacity = isPointer ? '0' : '1';
      hand.style.opacity = isPointer ? '1' : '0';
    };

    const renderPosition = () => {
      rafId = 0;
      const wrap = spriteRef.current;
      if (!wrap) return;
      const offsetX = isPointer ? -6 : -3;
      const offsetY = -2;
      const scale = pressed ? 0.88 : 1;
      wrap.style.transform = `translate3d(${mouseX + offsetX}px, ${mouseY + offsetY}px, 0) scale(${scale})`;
    };

    const scheduleRender = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(renderPosition);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      mouseX = e.clientX;
      mouseY = e.clientY;
      visible = true;
      isPointer = isInteractive(e.target);
      syncState();
      scheduleRender();
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pressed = true;
      scheduleRender();
    };

    const onPointerUp = () => {
      pressed = false;
      scheduleRender();
    };

    const onMouseLeave = () => {
      visible = false;
      syncState();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    document.documentElement.addEventListener('mouseleave', onMouseLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      document.documentElement.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[95]" aria-hidden="true">
      <div
        ref={spriteRef}
        style={{ opacity: 0 }}
        className="custom-cursor-sprite fixed top-0 left-0 w-[30px] h-[30px] origin-top-left will-change-transform select-none"
      >
        <img
          ref={arrowRef}
          src="/media/cursor-arrow.png"
          alt=""
          draggable={false}
          className="absolute inset-0 w-[28px] h-[28px] object-contain transition-opacity duration-75"
        />
        <img
          ref={pointerRef}
          src="/media/cursor-pointer.png"
          alt=""
          draggable={false}
          style={{ opacity: 0 }}
          className="absolute inset-0 w-[30px] h-[30px] object-contain transition-opacity duration-75"
        />
      </div>
    </div>
  );
}
