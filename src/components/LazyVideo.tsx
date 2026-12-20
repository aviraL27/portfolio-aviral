import { useEffect, useRef } from 'react';

interface LazyVideoProps {
  src: string;
  className?: string;
  title?: string;
  eager?: boolean;
  poster?: string;
}

export function LazyVideo({
  src,
  className = '',
  title,
  eager = false,
  poster,
}: LazyVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    if (eager) {
      el.play().catch(() => {
        // Autoplay fallback ignored cleanly on restricted browsers
      });
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.play().catch(() => {
              // Autoplay fallback ignored cleanly on restricted browsers
            });
          } else {
            el.pause();
          }
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [eager]);

  return (
    <video
      ref={videoRef}
      src={src}
      poster={poster}
      title={title}
      aria-hidden="true"
      autoPlay={eager}
      muted
      loop
      playsInline
      preload={eager ? 'auto' : 'metadata'}
      className={className}
    />
  );
}
