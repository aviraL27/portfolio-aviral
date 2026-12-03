import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import type { HeatmapPayload } from '../api/github-heatmap';
import { ActivityHeatmap } from './components/ActivityHeatmap';
import { ExperienceAndStack } from './components/ExperienceAndStack';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { HighlightsList } from './components/HighlightsList';
import { MotionArchive } from './components/MotionArchive';
import { Navbar } from './components/Navbar';
import { ProfileAndAscii } from './components/ProfileAndAscii';
import { SystemsShowcase } from './components/SystemsShowcase';

export function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [heatmap, setHeatmap] = useState<HeatmapPayload | null>(null);
  const [loadingHeatmap, setLoadingHeatmap] = useState(true);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      syncTouch: false,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    let active = true;
    fetch('/api/github-heatmap')
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('HTTP ' + res.status))))
      .then((json: HeatmapPayload) => {
        if (active) setHeatmap(json);
      })
      .catch(() => {
        if (active) setHeatmap(null);
      })
      .finally(() => {
        if (active) setLoadingHeatmap(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -72 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col">
      {/* Hermes Cobalt Perimeter Viewport Frame */}
      <div className="cobalt-frame-top" aria-hidden="true" />
      <div className="cobalt-frame-bottom" aria-hidden="true" />
      <div className="cobalt-frame-left" aria-hidden="true" />
      <div className="cobalt-frame-right" aria-hidden="true" />
      <div className="paper-grain" aria-hidden="true" />

      <Navbar
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        onScrollTo={scrollToSection}
      />

      <main className="flex-1">
        <Hero onExploreSystems={() => scrollToSection('systems')} />

        <ProfileAndAscii
          followers={heatmap?.followers ?? 12}
          publicRepos={heatmap?.publicRepos ?? 53}
        />

        <ActivityHeatmap data={heatmap} loading={loadingHeatmap} />

        <HighlightsList />

        <SystemsShowcase />

        <ExperienceAndStack />

        <MotionArchive />
      </main>

      <Footer onScrollTo={scrollToSection} />
    </div>
  );
}

export default App;
