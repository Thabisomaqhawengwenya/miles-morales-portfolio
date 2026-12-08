import { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Pause, Play } from 'lucide-react';
import { profile, projects } from '../data/portfolioData';
import ComicFrameWeb from './ComicFrameWeb';
import HeroTensionWebs from './HeroTensionWebs';

interface CoverHeroProps {
  onSelectDimension: (projectId: string) => void;
  onEnterMultiverse: () => void;
}

export default function CoverHero({ onSelectDimension, onEnterMultiverse }: CoverHeroProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const previewStrip = projects.slice(0, 3);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    if (mq.matches) return;

    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      setParallax({ x: nx * 14, y: ny * 10 });
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  const togglePlayback = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      void vid.play();
      setIsPaused(false);
    } else {
      vid.pause();
      setIsPaused(true);
    }
  };

  return (
    /* Roxana Rodriguez Bold Spider-Red Outer Frame */
    <section id="cover" className="relative bg-[#E11428] p-2.5 sm:p-4">
      <div className="relative min-h-[calc(100dvh-1.25rem)] sm:min-h-[calc(100dvh-2rem)] overflow-hidden bg-[#07070A] border-2 border-black flex flex-col justify-between">
        {/* Full-Bleed Looping Miles Morales Cinema Backdrop */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {reducedMotion ? (
            <img
              src="/images/miles-hero-poster.jpg"
              alt="Miles Morales leaping across the city skyline"
              className="h-full w-full object-cover object-center opacity-85"
            />
          ) : (
            <video
              ref={videoRef}
              src="/video/miles-hero.mp4"
              poster="/images/miles-hero-poster.jpg"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              className="h-full w-full object-cover object-center opacity-85"
            />
          )}

          {/* Directional Left-Anchored Readability Scrim + Subtle Spider-Verse Color Wash */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(96deg, rgba(7,7,10,0.92) 0%, rgba(7,7,10,0.68) 44%, rgba(7,7,10,0.18) 100%)'
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(to top, rgba(7,7,10,0.86) 0%, rgba(7,7,10,0.12) 45%, rgba(7,7,10,0.35) 100%)'
            }}
          />
          <div className="ben-day-screen absolute inset-0 opacity-45" />
        </div>

        {/* Inked Comic-Book Corner Spiderweb */}
        <ComicFrameWeb
          corner="top-right"
          className="w-56 h-56 sm:w-80 sm:h-80 lg:w-[420px] lg:h-[420px] z-10"
        />

        {/* Mouse-Reactive Outer Hero Tension Strands */}
        <HeroTensionWebs
          offsetX={parallax.x}
          offsetY={parallax.y}
          reducedMotion={reducedMotion}
        />

        {/* Foreground Transparent Miles Morales Venom-Strike Cutout (Desktop lg+) */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:flex items-end justify-end absolute inset-y-0 right-0 w-[48%] z-10 pr-4 pb-2"
          style={{
            transform: reducedMotion
              ? 'none'
              : `translate3d(${parallax.x * -0.8}px, ${parallax.y * -0.6}px, 0)`,
            transitionProperty: 'transform',
            transitionDuration: '180ms',
            transitionTimingFunction: 'ease-out'
          }}
        >
          <img
            src="/images/miles-hero-figure.png"
            alt=""
            className="max-h-[82dvh] w-auto object-contain select-none"
            style={{
              filter:
                'drop-shadow(-6px 0 0 rgba(0, 229, 255, 0.45)) drop-shadow(8px 10px 24px rgba(0, 0, 0, 0.85))'
            }}
          />
        </div>

        {/* Main Hero Content */}
        <div className="comic-container relative z-20 flex-1 flex flex-col justify-between pt-24 sm:pt-28 pb-8 sm:pb-10 gap-10">
          <div className="max-w-3xl">
            <div className="hero-beat-1 inline-flex items-center gap-2 bg-[#101016]/90 border border-white/25 px-3 py-1 mb-5">
              <span className="h-2 w-2 bg-[#E11428]" />
              <span className="text-[11px] font-extrabold tracking-widest uppercase text-[#F6F4EE]">
                BULAWAYO, ZIMBABWE / SOFTWARE ENGINEER
              </span>
            </div>

            {/* Olga Bershel Condensed Display + Slanted Graffiti Script */}
            <div className="hero-beat-2 relative">
              <h1
                className="font-display uppercase text-[#F6F4EE] select-none"
                style={{
                  fontSize: 'var(--text-cover)',
                  textShadow: '6px 6px 0 #000'
                }}
              >
                MAQHAWE
              </h1>
              <p
                className="font-graffiti text-[#FF1E32] -rotate-3 -mt-3 sm:-mt-6 ml-4 sm:ml-24 select-none"
                style={{
                  fontSize: 'clamp(2.35rem, 5.2vw, 4.8rem)',
                  textShadow: '-2px -2px 0 #00E5FF, 4px 4px 0 #000'
                }}
              >
                Ngwenya
              </p>
            </div>

            <p className="hero-beat-3 mt-7 sm:mt-8 max-w-xl text-base sm:text-lg font-medium text-[#E5E3EC] text-pretty">
              {profile.headlineTag}
            </p>

            {/* Skewed Comic Buttons */}
            <div className="hero-beat-3 mt-7 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onEnterMultiverse}
                className="comic-btn bg-[#E11428] text-white"
              >
                <span>Enter Multiverse</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={profile.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="comic-btn bg-[#F6F4EE] text-[#07070A]"
              >
                <span>Download CV</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Bottom-Left Filmstrip Switcher + Video Playback Control */}
          <div className="hero-beat-4 flex flex-col sm:flex-row sm:items-end justify-between gap-6 pt-4">
            <div>
              <p className="text-[11px] font-extrabold tracking-widest uppercase text-[#CFCDD8] mb-2.5">
                JUMP TO DIMENSION
              </p>
              <div className="flex flex-wrap items-center gap-3">
                {previewStrip.map((proj) => (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => onSelectDimension(proj.id)}
                    className="group relative w-28 sm:w-32 aspect-[16/10] overflow-hidden border-2 border-black bg-[#101016] shadow-[4px_4px_0_#000] cursor-pointer text-left transition-transform duration-150 hover:-translate-y-1"
                    aria-label={`Jump to ${proj.title}`}
                  >
                    <img
                      src={proj.image}
                      alt={proj.title}
                      className="h-full w-full object-cover opacity-85 group-hover:opacity-100 transition-opacity duration-150"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent flex items-end justify-between p-1.5">
                      <span className="text-[10px] font-bold text-white truncate pr-1">
                        {proj.title}
                      </span>
                      <Play className="h-3 w-3 shrink-0 text-[#FFD60A]" aria-hidden="true" />
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {!reducedMotion && (
              <button
                type="button"
                onClick={togglePlayback}
                aria-label={isPaused ? 'Play background video' : 'Pause background video'}
                className="self-start sm:self-end inline-flex items-center gap-1.5 bg-[#07070A]/85 border-2 border-black px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#F6F4EE] shadow-[3px_3px_0_#000] cursor-pointer hover:bg-[#E11428]"
              >
                {isPaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
                <span>{isPaused ? 'Play Reel' : 'Pause Reel'}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
