import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import ComicShellNav, { type ActId } from './components/ComicShellNav';
import CoverHero from './components/CoverHero';
import MultiverseWork from './components/MultiverseWork';
import OriginDossier from './components/OriginDossier';
import SignalFinale from './components/SignalFinale';
import SpiderVerseLoader from './components/SpiderVerseLoader';
import SpiderWebShooter from './components/SpiderWebShooter';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [loaderDone, setLoaderDone] = useState(false);
  const [activeAct, setActiveAct] = useState<ActId>('cover');
  const [activeDimensionId, setActiveDimensionId] = useState<string>('air-zimbabwe');

  const scrollToAct = (id: ActId) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSelectFromHero = (projectId: string) => {
    setActiveDimensionId(projectId);
    scrollToAct('work');
  };

  // Lenis + Scroll Act Observer
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const actIds: ActId[] = ['cover', 'work', 'origin', 'signal'];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveAct(entry.target.id as ActId);
          }
        }
      },
      { threshold: 0.35 }
    );

    actIds.forEach((id) => {
      const node = document.getElementById(id);
      if (node) observer.observe(node);
    });

    if (prefersReducedMotion) {
      return () => observer.disconnect();
    }

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true
    });

    const onScroll = () => ScrollTrigger.update();
    lenis.on('scroll', onScroll);

    const tickerFn = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);

    return () => {
      observer.disconnect();
      gsap.ticker.remove(tickerFn);
      lenis.off('scroll', onScroll);
      lenis.destroy();
    };
  }, []);

  // GSAP 4-Beat Hero Entrance synced with SpiderVerseLoader completion
  useEffect(() => {
    if (!loaderDone) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.from('.hero-beat-1', { opacity: 0, y: 14, duration: 0.4 })
        .from('.hero-beat-2', { opacity: 0, y: 22, duration: 0.5 }, '-=0.2')
        .from('.hero-beat-3', { opacity: 0, y: 16, duration: 0.45 }, '-=0.25')
        .from('.hero-beat-4', { opacity: 0, y: 12, duration: 0.4 }, '-=0.25');
    });

    return () => ctx.revert();
  }, [loaderDone]);

  return (
    <div className="min-h-[100dvh] flex flex-col bg-[#07070A] text-[#F6F4EE]">
      {!loaderDone && <SpiderVerseLoader onComplete={() => setLoaderDone(true)} />}
      <SpiderWebShooter />
      <ComicShellNav activeAct={activeAct} onJump={scrollToAct} />
      <main>
        <CoverHero
          onSelectDimension={handleSelectFromHero}
          onEnterMultiverse={() => scrollToAct('work')}
        />
        <MultiverseWork
          activeDimensionId={activeDimensionId}
          onSelectDimension={setActiveDimensionId}
        />
        <OriginDossier />
      </main>
      <SignalFinale />
    </div>
  );
}
