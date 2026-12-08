import { useEffect, useRef, useState } from 'react';

interface WebSpoke {
  angle: number;
  lengthRatio: number;
  bend: number;
}

interface ActiveWeb {
  originX: number;
  originY: number;
  targetX: number;
  targetY: number;
  radius: number;
  spokes: WebSpoke[];
  startTime: number;
  shootDuration: number;
  lifeDuration: number;
}

const MAX_ACTIVE_WEBS = 5;
const SHOOT_DURATION_MS = 135;
const LIFE_DURATION_MS = 2650;
const FADE_DURATION_MS = 700;
const EXPAND_DURATION_MS = 160;
const INTERACTIVE_SELECTOR =
  'a, button, input, textarea, select, label, [role="button"], [role="tab"], [role="option"], [role="dialog"]';

function createSpokes(): WebSpoke[] {
  const count = 7;
  const baseRotation = Math.random() * Math.PI * 2;
  const spokes: WebSpoke[] = [];
  for (let i = 0; i < count; i++) {
    const jitter = (Math.random() - 0.5) * 0.24;
    spokes.push({
      angle: baseRotation + (i * Math.PI * 2) / count + jitter,
      lengthRatio: 0.78 + Math.random() * 0.34,
      bend: (Math.random() - 0.5) * 8
    });
  }
  return spokes;
}

function drawCmykLayer(
  drawFn: () => void,
  ctx: CanvasRenderingContext2D,
  alpha: number
): void {
  const layers = [
    { dx: -1.6, dy: 1.0, color: `rgba(0, 229, 255, ${0.38 * alpha})` },
    { dx: 1.6, dy: -1.0, color: `rgba(225, 20, 40, ${0.48 * alpha})` },
    { dx: 0, dy: 0, color: `rgba(246, 244, 238, ${0.85 * alpha})` }
  ];

  for (const layer of layers) {
    ctx.save();
    ctx.translate(layer.dx, layer.dy);
    ctx.strokeStyle = layer.color;
    drawFn();
    ctx.restore();
  }
}

export default function SpiderWebShooter() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const websRef = useRef<ActiveWeb[]>([]);
  const rafRef = useRef<number | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => {
      setReducedMotion(mq.matches);
      if (mq.matches) {
        websRef.current = [];
        if (rafRef.current !== null) {
          cancelAnimationFrame(rafRef.current);
          rafRef.current = null;
        }
      }
    };
    syncMotion();
    mq.addEventListener('change', syncMotion);
    return () => mq.removeEventListener('change', syncMotion);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const renderFrame = (now: number) => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      const remaining: ActiveWeb[] = [];

      for (const web of websRef.current) {
        const elapsed = now - web.startTime;
        if (elapsed >= web.lifeDuration) continue;
        remaining.push(web);

        const timeLeft = web.lifeDuration - elapsed;
        const alpha = timeLeft < FADE_DURATION_MS ? Math.max(0, timeLeft / FADE_DURATION_MS) : 1;
        const shootT = Math.min(1, elapsed / web.shootDuration);

        const dx = web.targetX - web.originX;
        const dy = web.targetY - web.originY;
        const len = Math.hypot(dx, dy) || 1;
        const nx = -dy / len;
        const ny = dx / len;

        if (shootT < 1) {
          const curX = web.originX + dx * shootT;
          const curY = web.originY + dy * shootT;
          const whipSag = Math.sin(shootT * Math.PI * 2.5) * (1 - shootT) * 26;
          const ctrlX = (web.originX + curX) * 0.5 + nx * whipSag;
          const ctrlY = (web.originY + curY) * 0.5 + ny * whipSag;

          ctx.lineCap = 'round';
          ctx.lineWidth = 2;
          drawCmykLayer(
            () => {
              ctx.beginPath();
              ctx.moveTo(web.originX, web.originY);
              ctx.quadraticCurveTo(ctrlX, ctrlY, curX, curY);
              ctx.stroke();
            },
            ctx,
            alpha
          );
        } else {
          const postImpact = elapsed - web.shootDuration;
          const rawExpand = Math.min(1, postImpact / EXPAND_DURATION_MS);
          const expandScale = 1 - Math.pow(1 - rawExpand, 3);
          const sagT = Math.max(0, 1 - postImpact / 280);
          const settleSag = Math.sin(postImpact * 0.04) * sagT * 5;
          const ctrlX = (web.originX + web.targetX) * 0.5 + nx * settleSag;
          const ctrlY = (web.originY + web.targetY) * 0.5 + ny * settleSag;

          ctx.lineCap = 'round';

          // Settled taut anchor strand
          ctx.lineWidth = 1.65;
          drawCmykLayer(
            () => {
              ctx.beginPath();
              ctx.moveTo(web.originX, web.originY);
              ctx.quadraticCurveTo(ctrlX, ctrlY, web.targetX, web.targetY);
              ctx.stroke();
            },
            ctx,
            alpha * 0.85
          );

          // Expanding asymmetric 7-spoke radial impact web + 3 catenary rings
          const ringRatios = [0.28, 0.55, 0.84];
          const r = web.radius * expandScale;

          const getSpokePt = (idx: number, t: number) => {
            const s = web.spokes[idx];
            const dist = r * s.lengthRatio * t;
            const px = web.targetX + Math.cos(s.angle) * dist;
            const py = web.targetY + Math.sin(s.angle) * dist;
            const snx = -Math.sin(s.angle);
            const sny = Math.cos(s.angle);
            const sag = Math.sin(t * Math.PI) * s.bend * 0.35;
            return {
              x: px + snx * sag,
              y: py + sny * sag
            };
          };

          drawCmykLayer(
            () => {
              ctx.lineWidth = 1.45;
              ctx.beginPath();
              for (let i = 0; i < web.spokes.length; i++) {
                const s = web.spokes[i];
                const end = getSpokePt(i, 1);
                const midX = (web.targetX + end.x) * 0.5 - Math.sin(s.angle) * s.bend * 0.45;
                const midY = (web.targetY + end.y) * 0.5 + Math.cos(s.angle) * s.bend * 0.45;
                ctx.moveTo(web.targetX, web.targetY);
                ctx.quadraticCurveTo(midX, midY, end.x, end.y);
              }
              ctx.stroke();

              ctx.lineWidth = 1.1;
              ctx.beginPath();
              for (let ringIdx = 0; ringIdx < ringRatios.length; ringIdx++) {
                const ratio = ringRatios[ringIdx];
                for (let i = 0; i < web.spokes.length; i++) {
                  const p1 = getSpokePt(i, ratio);
                  const p2 = getSpokePt((i + 1) % web.spokes.length, ratio);
                  const mx = (p1.x + p2.x) * 0.5;
                  const my = (p1.y + p2.y) * 0.5;
                  const cx = mx + (web.targetX - mx) * 0.16;
                  const cy = my + (web.targetY - my) * 0.16;
                  ctx.moveTo(p1.x, p1.y);
                  ctx.quadraticCurveTo(cx, cy, p2.x, p2.y);
                }
              }
              ctx.stroke();
            },
            ctx,
            alpha
          );
        }
      }

      websRef.current = remaining;

      if (remaining.length > 0) {
        rafRef.current = requestAnimationFrame(renderFrame);
      } else {
        rafRef.current = null;
      }
    };

    const startLoop = () => {
      if (rafRef.current === null) {
        rafRef.current = requestAnimationFrame(renderFrame);
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      const el = e.target as HTMLElement | null;
      if (el?.closest(INTERACTIVE_SELECTOR)) return;

      const originX = e.clientX >= window.innerWidth * 0.42 ? window.innerWidth - 12 : 12;
      const originY = 12;

      const nextWeb: ActiveWeb = {
        originX,
        originY,
        targetX: e.clientX,
        targetY: e.clientY,
        radius: 42 + Math.random() * 18,
        spokes: createSpokes(),
        startTime: performance.now(),
        shootDuration: SHOOT_DURATION_MS,
        lifeDuration: LIFE_DURATION_MS
      };

      const nextList = [...websRef.current, nextWeb];
      if (nextList.length > MAX_ACTIVE_WEBS) {
        nextList.shift();
      }
      websRef.current = nextList;
      startLoop();
    };

    window.addEventListener('pointerdown', handlePointerDown);

    return () => {
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('resize', resize);
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 h-full w-full"
    />
  );
}
