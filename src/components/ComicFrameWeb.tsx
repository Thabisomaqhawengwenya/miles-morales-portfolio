import { useMemo } from 'react';

type WebCorner = 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';

interface ComicFrameWebProps {
  corner?: WebCorner;
  accentColor?: string;
  secondaryColor?: string;
  className?: string;
  opacityScale?: number;
}

const cornerTransform: Record<WebCorner, string> = {
  'top-right': 'none',
  'top-left': 'scale(-1, 1)',
  'bottom-right': 'scale(1, -1)',
  'bottom-left': 'scale(-1, -1)'
};

const cornerAnchorClass: Record<WebCorner, string> = {
  'top-right': 'top-0 right-0',
  'top-left': 'top-0 left-0',
  'bottom-right': 'bottom-0 right-0',
  'bottom-left': 'bottom-0 left-0'
};

/**
 * Hand-inked asymmetric Spider-Verse corner spiderweb with CMYK print misprint offset layers.
 * Base geometry radiates organically from (400, 0) across a 400x400 quadrant and mirrors cleanly per corner.
 */
export default function ComicFrameWeb({
  corner = 'top-right',
  accentColor = '#E11428',
  secondaryColor = '#00E5FF',
  className = '',
  opacityScale = 1
}: ComicFrameWebProps) {
  const { spokePaths, ringPaths, trailingPaths } = useMemo(() => {
    // 8 asymmetric angles (radians from straight left PI down to straight down PI/2)
    const angles = [
      Math.PI * 0.985,
      Math.PI * 0.91,
      Math.PI * 0.83,
      Math.PI * 0.755,
      Math.PI * 0.68,
      Math.PI * 0.605,
      Math.PI * 0.54,
      Math.PI * 0.506
    ];
    // Varied spoke lengths for raw hand-drawn comic silhouette
    const lengths = [378, 336, 390, 355, 385, 342, 368, 326];
    // Slight organic bend offsets perpendicular to each spoke
    const bendOffsets = [-10, 14, -12, 16, -9, 13, -11, 8];

    const ox = 400;
    const oy = 0;

    const getPointOnSpoke = (idx: number, t: number) => {
      const a = angles[idx];
      const len = lengths[idx];
      const dist = len * t;
      const px = ox + Math.cos(a) * dist;
      const py = oy + Math.sin(a) * dist;
      // Curve sag mid-spoke
      const curveSag = Math.sin(t * Math.PI) * bendOffsets[idx];
      const nx = -Math.sin(a);
      const ny = Math.cos(a);
      return {
        x: Number((px + nx * curveSag).toFixed(1)),
        y: Number((py + ny * curveSag).toFixed(1))
      };
    };

    const spokes = angles.map((a, idx) => {
      const end = getPointOnSpoke(idx, 1);
      const mid = {
        x: Number(((ox + end.x) * 0.5 - Math.sin(a) * bendOffsets[idx]).toFixed(1)),
        y: Number(((oy + end.y) * 0.5 + Math.cos(a) * bendOffsets[idx]).toFixed(1))
      };
      return `M ${ox} ${oy} Q ${mid.x} ${mid.y} ${end.x} ${end.y}`;
    });

    // 6 progressive catenary cross-strand rings (tighter near hub, wider outer gaps)
    const ringRatios = [0.16, 0.29, 0.44, 0.61, 0.78, 0.94];
    const rings: string[] = [];

    for (let rIdx = 0; rIdx < ringRatios.length; rIdx++) {
      const t = ringRatios[rIdx];
      let d = '';
      for (let s = 0; s < angles.length - 1; s++) {
        const p1 = getPointOnSpoke(s, t);
        const p2 = getPointOnSpoke(s + 1, t);
        // Catenary sag pulling slightly back toward hub (400, 0)
        const mx = (p1.x + p2.x) * 0.5;
        const my = (p1.y + p2.y) * 0.5;
        const pull = 0.14 + (rIdx % 2) * 0.03;
        const cx = Number((mx + (ox - mx) * pull).toFixed(1));
        const cy = Number((my + (oy - my) * pull).toFixed(1));
        if (s === 0) {
          d += `M ${p1.x} ${p1.y}`;
        }
        d += ` Q ${cx} ${cy} ${p2.x} ${p2.y}`;
      }
      rings.push(d);
    }

    // 2 trailing loose silk anchor threads breaking off the outer edge
    const pA = getPointOnSpoke(2, 0.94);
    const pB = getPointOnSpoke(5, 0.94);
    const trailing = [
      `M ${pA.x} ${pA.y} Q ${pA.x - 26} ${pA.y + 38} ${pA.x - 14} ${pA.y + 72}`,
      `M ${pB.x} ${pB.y} Q ${pB.x + 24} ${pB.y + 34} ${pB.x + 12} ${pB.y + 68}`
    ];

    return { spokePaths: spokes, ringPaths: rings, trailingPaths: trailing };
  }, []);

  const transformStyle = cornerTransform[corner];

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute ${cornerAnchorClass[corner]} ${className}`}
      style={{
        opacity: opacityScale,
        transform: transformStyle
      }}
    >
      <svg
        viewBox="0 0 400 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full block"
      >
        {/* CMYK Misprint Ghost Layer 1 (Cyan / Secondary) */}
        <g transform="translate(-2.5, 1.5)" opacity="0.34" stroke={secondaryColor} strokeLinecap="round">
          {spokePaths.map((d, i) => (
            <path key={`c-s-${i}`} d={d} strokeWidth="1.5" />
          ))}
          {ringPaths.map((d, i) => (
            <path key={`c-r-${i}`} d={d} strokeWidth="1.05" />
          ))}
        </g>

        {/* CMYK Misprint Ghost Layer 2 (Crimson / Active Dimension Accent) */}
        <g transform="translate(2, -1)" opacity="0.42" stroke={accentColor} strokeLinecap="round">
          {spokePaths.map((d, i) => (
            <path key={`a-s-${i}`} d={d} strokeWidth="1.5" />
          ))}
          {ringPaths.map((d, i) => (
            <path key={`a-r-${i}`} d={d} strokeWidth="1.05" />
          ))}
        </g>

        {/* Primary Inked Cream/White Web */}
        <g stroke="#F6F4EE" strokeLinecap="round">
          {spokePaths.map((d, i) => (
            <path key={`m-s-${i}`} d={d} strokeWidth="1.6" opacity="0.36" />
          ))}
          {ringPaths.map((d, i) => (
            <path key={`m-r-${i}`} d={d} strokeWidth="1.15" opacity="0.25" />
          ))}
          {trailingPaths.map((d, i) => (
            <path key={`m-t-${i}`} d={d} strokeWidth="1.1" opacity="0.28" strokeDasharray="4 3" />
          ))}
        </g>
      </svg>
    </div>
  );
}
