import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { profile, projects } from '../data/portfolioData';
import ComicFrameWeb from './ComicFrameWeb';

interface SpiderVerseLoaderProps {
  onComplete: () => void;
}

const MIN_DWELL_MS = 950;
const MIN_DWELL_REDUCED_MS = 250;
const SAFETY_CAP_MS = 3600;
const SAFETY_CAP_REDUCED_MS = 1200;

export default function SpiderVerseLoader({ onComplete }: SpiderVerseLoaderProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);
  const swipeCyanRef = useRef<HTMLDivElement | null>(null);
  const swipeRedRef = useRef<HTMLDivElement | null>(null);
  const exitedRef = useRef(false);
  const targetProgressRef = useRef(0);
  const displayProgressRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const prevOverflowRef = useRef<string>('');

  const [displayProgress, setDisplayProgress] = useState(0);
  const [completedAssets, setCompletedAssets] = useState(0);
  const [totalAssets, setTotalAssets] = useState(12);
  const [stageLabel, setStageLabel] = useState('Loading comic display fonts');
  const [isReadyToExit, setIsReadyToExit] = useState(false);

  const finishImmediately = useCallback(() => {
    document.documentElement.style.overflow = prevOverflowRef.current;
    onComplete();
  }, [onComplete]);

  const triggerExit = useCallback(() => {
    if (exitedRef.current) return;
    exitedRef.current = true;
    setStageLabel('Earth-263 ready');
    targetProgressRef.current = 100;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const root = rootRef.current;

    if (prefersReducedMotion || !root) {
      gsap.to(root, {
        opacity: 0,
        duration: 0.15,
        ease: 'power1.out',
        onComplete: finishImmediately
      });
      return;
    }

    const tl = gsap.timeline({
      onComplete: finishImmediately
    });

    tl.to(innerRef.current, {
      yPercent: -104,
      duration: 0.56,
      ease: 'power4.inOut'
    })
      .to(
        swipeCyanRef.current,
        {
          yPercent: -104,
          duration: 0.48,
          ease: 'power4.inOut'
        },
        '-=0.48'
      )
      .to(
        swipeRedRef.current,
        {
          yPercent: -104,
          duration: 0.44,
          ease: 'power4.inOut'
        },
        '-=0.44'
      )
      .to(
        root,
        {
          yPercent: -104,
          duration: 0.46,
          ease: 'power4.inOut'
        },
        '-=0.42'
      );
  }, [finishImmediately]);

  // Smoothly interpolate percentage display toward real asset progress
  useEffect(() => {
    let active = true;

    const tick = () => {
      if (!active) return;
      const target = targetProgressRef.current;
      const current = displayProgressRef.current;
      const next = current + (target - current) * 0.16;
      const clamped = target === 100 && Math.abs(target - next) < 0.6 ? 100 : next;
      displayProgressRef.current = clamped;
      setDisplayProgress(Math.round(clamped));

      if (!exitedRef.current || clamped < 100) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
      }
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      active = false;
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, []);

  // Preload fonts, hero cover video, core cutouts, and flagship dimension previews
  useEffect(() => {
    let mounted = true;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const minDwell = prefersReducedMotion ? MIN_DWELL_REDUCED_MS : MIN_DWELL_MS;
    const safetyCap = prefersReducedMotion ? SAFETY_CAP_REDUCED_MS : SAFETY_CAP_MS;
    const mountTime = performance.now();

    prevOverflowRef.current = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';

    const coreImages = [
      '/images/miles-hero-poster.jpg',
      '/images/miles-hero-figure.png',
      profile.portraitImage,
      profile.logoLight
    ];
    const flagshipImages = projects.slice(0, 6).map((p) => p.image);

    const fontTaskCount = 1;
    const videoTaskCount = prefersReducedMotion ? 0 : 1;
    const total = fontTaskCount + videoTaskCount + coreImages.length + flagshipImages.length;
    setTotalAssets(total);

    let done = 0;
    let fontsDone = false;
    let videoDone = prefersReducedMotion;
    let coreDoneCount = 0;
    let dimDoneCount = 0;

    const updateStage = () => {
      if (!mounted) return;
      if (!fontsDone) {
        setStageLabel('Loading comic display fonts');
      } else if (!videoDone) {
        setStageLabel('Buffering Miles Morales cover reel');
      } else if (coreDoneCount < coreImages.length) {
        setStageLabel('Preloading Venom-Strike artwork');
      } else if (dimDoneCount < flagshipImages.length) {
        setStageLabel('Caching multiverse dimensions');
      } else {
        setStageLabel('Earth-263 ready');
      }
    };

    let allAssetsComplete = false;
    let dwellComplete = false;

    const maybeFinish = () => {
      if (!mounted || exitedRef.current) return;
      if (allAssetsComplete && dwellComplete) {
        setIsReadyToExit(true);
      }
    };

    const markTaskDone = (group: 'fonts' | 'video' | 'core' | 'dim') => {
      if (!mounted) return;
      done += 1;
      if (group === 'fonts') fontsDone = true;
      if (group === 'video') videoDone = true;
      if (group === 'core') coreDoneCount += 1;
      if (group === 'dim') dimDoneCount += 1;

      setCompletedAssets(done);
      targetProgressRef.current = Math.min(100, Math.round((done / total) * 100));
      updateStage();

      if (done >= total) {
        allAssetsComplete = true;
        maybeFinish();
      }
    };

    // 1. Fonts
    const fontPromise = document.fonts ? document.fonts.ready : Promise.resolve();
    fontPromise.then(
      () => markTaskDone('fonts'),
      () => markTaskDone('fonts')
    );

    // 2. Hero Video (skipped under reduced motion)
    let preloadVideo: HTMLVideoElement | null = null;
    const onVideoReady = () => {
      if (!preloadVideo) return;
      preloadVideo.removeEventListener('loadeddata', onVideoReady);
      preloadVideo.removeEventListener('canplay', onVideoReady);
      preloadVideo.removeEventListener('error', onVideoReady);
      markTaskDone('video');
    };

    if (!prefersReducedMotion) {
      preloadVideo = document.createElement('video');
      preloadVideo.muted = true;
      preloadVideo.preload = 'auto';
      preloadVideo.playsInline = true;
      preloadVideo.addEventListener('loadeddata', onVideoReady);
      preloadVideo.addEventListener('canplay', onVideoReady);
      preloadVideo.addEventListener('error', onVideoReady);
      preloadVideo.src = '/video/miles-hero.mp4';
      preloadVideo.load();
    }

    // 3. Core Images & Flagship Previews
    const preloadedImgs: HTMLImageElement[] = [];
    const queueImage = (src: string, group: 'core' | 'dim') => {
      const img = new Image();
      const finishImg = () => markTaskDone(group);
      img.onload = finishImg;
      img.onerror = finishImg;
      img.src = src;
      preloadedImgs.push(img);
    };

    coreImages.forEach((src) => queueImage(src, 'core'));
    flagshipImages.forEach((src) => queueImage(src, 'dim'));

    const elapsedSinceMount = performance.now() - mountTime;
    const remainingDwell = Math.max(0, minDwell - elapsedSinceMount);
    const dwellTimer = window.setTimeout(() => {
      dwellComplete = true;
      maybeFinish();
    }, remainingDwell);

    const safetyTimer = window.setTimeout(() => {
      if (!mounted) return;
      targetProgressRef.current = 100;
      setCompletedAssets(total);
      setStageLabel('Earth-263 ready');
      setIsReadyToExit(true);
    }, safetyCap);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        triggerExit();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      mounted = false;
      window.clearTimeout(dwellTimer);
      window.clearTimeout(safetyTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.documentElement.style.overflow = prevOverflowRef.current;

      if (preloadVideo) {
        preloadVideo.removeEventListener('loadeddata', onVideoReady);
        preloadVideo.removeEventListener('canplay', onVideoReady);
        preloadVideo.removeEventListener('error', onVideoReady);
        preloadVideo.src = '';
        preloadVideo.load();
      }

      preloadedImgs.forEach((img) => {
        img.onload = null;
        img.onerror = null;
      });
    };
  }, [triggerExit]);

  // Trigger clean composite exit once both asset preload + minimum dwell finish
  useEffect(() => {
    if (!isReadyToExit) return;
    targetProgressRef.current = 100;
    const timer = window.setTimeout(() => {
      triggerExit();
    }, 180);
    return () => window.clearTimeout(timer);
  }, [isReadyToExit, triggerExit]);

  const paddedPercent = String(Math.min(100, Math.max(0, displayProgress))).padStart(2, '0');
  const scaleValue = Math.min(1, Math.max(0, displayProgress / 100));

  return (
    <div
      ref={rootRef}
      role="status"
      aria-live="polite"
      aria-label="Loading Maqhawe Ngwenya portfolio assets"
      className="fixed inset-0 z-50 bg-[#E11428] p-2.5 sm:p-4 will-change-transform"
    >
      {/* Trailing CMYK exit layers */}
      <div
        ref={swipeCyanRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-2.5 sm:inset-4 bg-[#00E5FF] border-2 border-black will-change-transform"
      />
      <div
        ref={swipeRedRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-2.5 sm:inset-4 bg-[#E11428] border-2 border-black will-change-transform"
      />

      {/* Inner Comic Stage */}
      <div
        ref={innerRef}
        className="relative h-full w-full overflow-hidden bg-[#07070A] border-2 border-black flex flex-col justify-between p-5 sm:p-9 will-change-transform"
      >
        <div className="ben-day-screen pointer-events-none absolute inset-0 opacity-50" />

        <ComicFrameWeb
          corner="top-right"
          className="w-48 h-48 sm:w-72 sm:h-72 opacity-85"
        />
        <ComicFrameWeb
          corner="bottom-left"
          accentColor="#00E5FF"
          secondaryColor="#E11428"
          className="w-44 h-44 sm:w-64 sm:h-64 opacity-75"
        />

        {/* Top HUD Strip */}
        <div className="relative z-10 flex items-center justify-between gap-4">
          <div className="inline-flex items-center gap-3 bg-[#101016] border-2 border-black px-3 py-1.5 shadow-[4px_4px_0_#000]">
            <img
              src={profile.logoLight}
              alt="Maqhawe"
              width={24}
              height={24}
              className="h-6 w-6 object-contain"
            />
            <span className="text-xs font-extrabold tracking-widest uppercase text-[#F6F4EE]">
              ISSUE #01 / {profile.dimensionCode}
            </span>
          </div>

          <button
            type="button"
            onClick={triggerExit}
            aria-label="Skip loading screen"
            className="comic-btn bg-[#101016] text-[#F6F4EE] hover:bg-[#FFD60A] hover:text-[#07070A]"
          >
            <span>Skip</span>
          </button>
        </div>

        {/* Center Brand & Honest Preload Telemetry */}
        <div className="relative z-10 mx-auto w-full max-w-2xl">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <h2
                className="font-display uppercase text-[#F6F4EE] leading-none select-none"
                style={{
                  fontSize: 'clamp(3rem, 7vw, 5.4rem)',
                  textShadow: '4px 4px 0 #000'
                }}
              >
                MAQHAWE
              </h2>
              <p
                className="font-graffiti text-[#FF1E32] -rotate-3 -mt-2 sm:-mt-4 ml-2 sm:ml-10 select-none"
                style={{
                  fontSize: 'clamp(1.6rem, 3.2vw, 2.7rem)',
                  textShadow: '-2px -2px 0 #00E5FF, 3px 3px 0 #000'
                }}
              >
                Ngwenya
              </p>
            </div>

            <div
              className="font-display tabular-nums text-[#F6F4EE] leading-none select-none"
              style={{
                fontSize: 'clamp(3.2rem, 7vw, 5.5rem)',
                textShadow: '-3px -2px 0 #00E5FF, 3px 3px 0 #E11428'
              }}
            >
              {paddedPercent}%
            </div>
          </div>

          {/* Skewed Comic Ink Progress Track (Composite scaleX only) */}
          <div
            className="h-6 w-full bg-[#101016] border-2 border-black shadow-[5px_5px_0_#000] overflow-hidden p-1"
            style={{ transform: 'skewX(-8deg)' }}
          >
            <div
              className="h-full w-full bg-[#E11428]"
              style={{
                transform: `scaleX(${scaleValue})`,
                transformOrigin: 'left center',
                transition: 'transform 90ms linear'
              }}
            />
          </div>

          {/* Honest Runtime Status & Asset Counter */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold tracking-widest uppercase">
            <span className="text-[#F6F4EE]">{stageLabel}</span>
            <span className="tabular-nums text-[#00E5FF]">
              {completedAssets} / {totalAssets} assets cached
            </span>
          </div>
        </div>

        {/* Bottom Alignment Anchor */}
        <div className="relative z-10 flex items-center justify-between text-[11px] font-bold tracking-widest uppercase text-[#A9A7B4]">
          <span>BULAWAYO, ZIMBABWE</span>
          <span>PRESS ESC OR SKIP TO ENTER</span>
        </div>
      </div>
    </div>
  );
}
