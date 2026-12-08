import { useEffect, useRef, useState } from 'react';
import { RefreshCw, SlidersHorizontal, Sparkles } from 'lucide-react';
import { profile } from '../data/portfolioData';

interface Particle {
  sx: number;
  sy: number;
  hx: number;
  hy: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  g: number;
  b: number;
  a: number;
  k: number;
  phase: number;
}

/**
 * Interactive halftone particle portrait of Maqhawe T Ngwenya
 * styled in Spider-Verse comic misprint frame with skewed ink controls.
 */
export default function SpiderParticlePortrait() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const scatterFnRef = useRef<(() => void) | null>(null);
  const reformFnRef = useRef<(() => void) | null>(null);
  const [halftoneBold, setHalftoneBold] = useState(false);
  const halftoneRef = useRef(false);

  useEffect(() => {
    halftoneRef.current = halftoneBold;
  }, [halftoneBold]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const SIZE = 240;
    const STEP = 3;
    let W = 400;
    let H = 420;
    let dpr = 1;
    let scale = 1;
    let ox = 0;
    let oy = 0;
    let rafId = 0;
    let disposed = false;

    const parts: Particle[] = [];
    const mouse = { x: -9999, y: -9999 };
    let scattered = false;

    const resize = () => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      W = rect.width || 400;
      H = rect.height || 420;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(W * dpr);
      canvas.height = Math.floor(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const avail = Math.min(W * 0.92, H * 0.92);
      scale = avail / SIZE;
      ox = (W - SIZE * scale) / 2;
      oy = (H - SIZE * scale) / 2;

      for (let i = 0; i < parts.length; i++) {
        parts[i].hx = ox + parts[i].sx * scale;
        parts[i].hy = oy + parts[i].sy * scale;
      }
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, W, H);
      for (const p of parts) {
        const radius = halftoneRef.current ? 2.15 : 1.55;
        ctx.fillStyle = `rgba(${p.r},${p.g},${p.b},${p.a.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const img = new Image();
    img.src = profile.portraitImage;
    img.onload = () => {
      if (disposed) return;
      const off = document.createElement('canvas');
      off.width = SIZE;
      off.height = SIZE;
      const o = off.getContext('2d');
      if (!o) return;
      o.drawImage(img, 0, 0, SIZE, SIZE);
      const data = o.getImageData(0, 0, SIZE, SIZE).data;

      for (let y = 0; y < SIZE; y += STEP) {
        for (let x = 0; x < SIZE; x += STEP) {
          const nx = (x / SIZE - 0.5) / 0.5;
          const ny = (y / SIZE - 0.46) / 0.5;
          const dist = Math.sqrt(nx * nx + ny * ny);
          const alpha = 1 - Math.min(1, Math.max(0, (dist - 0.72) / 0.28));
          if (alpha < 0.05) continue;

          const idx = (y * SIZE + x) * 4;
          parts.push({
            sx: x,
            sy: y,
            hx: 0,
            hy: 0,
            x: Math.random() * W,
            y: Math.random() * H,
            vx: 0,
            vy: 0,
            r: data[idx],
            g: data[idx + 1],
            b: data[idx + 2],
            a: alpha,
            k: 0.045 + Math.random() * 0.04,
            phase: Math.random() * 6.283
          });
        }
      }

      resize();
      if (prefersReducedMotion) {
        for (const p of parts) {
          p.x = p.hx;
          p.y = p.hy;
        }
        drawStatic();
      } else {
        rafId = requestAnimationFrame(tick);
      }
    };

    scatterFnRef.current = () => {
      scattered = true;
      for (const p of parts) {
        const ang = Math.random() * Math.PI * 2;
        const speed = 3 + Math.random() * 7;
        p.vx += Math.cos(ang) * speed;
        p.vy += Math.sin(ang) * speed;
        p.k = 0;
      }
    };

    reformFnRef.current = () => {
      scattered = false;
      for (const p of parts) {
        p.k = 0.045 + Math.random() * 0.04;
      }
    };

    let t = 0;
    const tick = () => {
      if (disposed) return;
      t += 0.016;
      ctx.clearRect(0, 0, W, H);

      for (const p of parts) {
        if (!scattered) {
          p.vx += (p.hx - p.x) * p.k;
          p.vy += (p.hy - p.y) * p.k;
          p.vx += Math.sin(t + p.phase) * 0.015;
          p.vy += Math.cos(t * 0.9 + p.phase) * 0.015;
        }

        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 3600 && d2 > 1) {
          const d = Math.sqrt(d2);
          const force = (60 - d) / 60;
          p.vx += (dx / d) * force * 2.4;
          p.vy += (dy / d) * force * 2.4;
        }

        p.vx *= 0.88;
        p.vy *= 0.88;
        p.x += p.vx;
        p.y += p.vy;

        if (scattered) {
          if (p.x < 8 || p.x > W - 8) p.vx *= -0.85;
          if (p.y < 8 || p.y > H - 8) p.vy *= -0.85;
        }

        const speed = Math.abs(p.vx) + Math.abs(p.vy);
        const radius = halftoneRef.current ? 2.2 : 1.55;

        if (speed > 1.2) {
          ctx.fillStyle = `rgba(225, 20, 40, ${(p.a * 0.65).toFixed(2)})`;
          ctx.fillRect(p.x - p.vx * 1.15, p.y - p.vy * 1.15, radius * 1.4, radius * 1.4);
          ctx.fillStyle = `rgba(0, 229, 255, ${(p.a * 0.55).toFixed(2)})`;
          ctx.fillRect(p.x + p.vx * 0.95, p.y + p.vy * 0.95, radius * 1.3, radius * 1.3);
        }

        ctx.fillStyle = `rgba(${p.r},${p.g},${p.b},${p.a.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    canvas.addEventListener('pointermove', onMove, { passive: true });
    canvas.addEventListener('pointerleave', onLeave);
    window.addEventListener('resize', resize);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div className="flex flex-col">
      {/* Stacked CMYK Misprint Portrait Box */}
      <div
        className="relative overflow-hidden border-2 border-black bg-[#0D0D12]"
        style={{
          height: 'clamp(320px, 42vw, 410px)',
          boxShadow: '-5px -5px 0 #00E5FF, 5px 5px 0 #E11428'
        }}
      >
        <canvas
          ref={canvasRef}
          aria-label="Interactive halftone particle portrait of Maqhawe T Ngwenya"
          className="h-full w-full touch-none block"
        />
        <span className="pointer-events-none absolute top-3 left-3 bg-[#E11428] border border-black px-2.5 py-0.5 text-[10px] font-extrabold tracking-widest uppercase text-white">
          INTERACTIVE PORTRAIT
        </span>
      </div>

      {/* Skewed Comic Controls */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => scatterFnRef.current?.()}
            className="comic-btn bg-[#E11428] text-white text-xs px-3.5 py-2"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Scatter</span>
          </button>

          <button
            type="button"
            onClick={() => reformFnRef.current?.()}
            className="comic-btn bg-[#F6F4EE] text-[#07070A] text-xs px-3.5 py-2"
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reform</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => setHalftoneBold((v) => !v)}
          aria-pressed={halftoneBold}
          className="comic-btn text-xs px-3.5 py-2"
          style={{
            backgroundColor: halftoneBold ? '#FFD60A' : '#171720',
            color: halftoneBold ? '#07070A' : '#F6F4EE'
          }}
        >
          <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{halftoneBold ? 'Dot: Heavy' : 'Dot: Fine'}</span>
        </button>
      </div>
    </div>
  );
}
