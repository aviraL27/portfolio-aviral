import { useEffect, useRef } from 'react';

interface LazyVideoProps {
  src: string;
  className?: string;
  title?: string;
}

export function LazyVideo({ src, className = '', title }: LazyVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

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
  }, []);

  return (
    <video
      ref={videoRef}
      src={src}
      title={title}
      muted
      loop
      playsInline
      preload="metadata"
      className={className}
    />
  );
}
