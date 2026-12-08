interface HeroTensionWebsProps {
  offsetX: number;
  offsetY: number;
  reducedMotion: boolean;
}

interface StrandSpec {
  id: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  baseSagX: number;
  baseSagY: number;
  factorX: number;
  factorY: number;
}

const TENSION_STRANDS: StrandSpec[] = [
  {
    id: 'upper-span',
    x1: 960,
    y1: 0,
    x2: 1440,
    y2: 290,
    baseSagX: -24,
    baseSagY: 22,
    factorX: 1.4,
    factorY: 1.15
  },
  {
    id: 'mid-upper-span',
    x1: 1140,
    y1: 0,
    x2: 1440,
    y2: 560,
    baseSagX: -18,
    baseSagY: 28,
    factorX: 1.85,
    factorY: 1.4
  },
  {
    id: 'lower-span',
    x1: 840,
    y1: 900,
    x2: 1440,
    y2: 610,
    baseSagX: -22,
    baseSagY: -26,
    factorX: 1.5,
    factorY: 1.3
  },
  {
    id: 'outer-corner-span',
    x1: 1220,
    y1: 900,
    x2: 1440,
    y2: 390,
    baseSagX: -16,
    baseSagY: -18,
    factorX: 1.9,
    factorY: 1.55
  }
];

function evalQuadMid(
  x1: number,
  y1: number,
  cx: number,
  cy: number,
  x2: number,
  y2: number,
  t: number
): { x: number; y: number } {
  const mt = 1 - t;
  return {
    x: mt * mt * x1 + 2 * mt * t * cx + t * t * x2,
    y: mt * mt * y1 + 2 * mt * t * cy + t * t * y2
  };
}

/**
 * Mouse-reactive Spider-Verse tension silk strands anchored to the outer right/top/bottom edges
 * of the hero panel, keeping the left headline column visually unobstructed.
 */
export default function HeroTensionWebs({
  offsetX,
  offsetY,
  reducedMotion
}: HeroTensionWebsProps) {
  const dx = reducedMotion ? 0 : offsetX;
  const dy = reducedMotion ? 0 : offsetY;

  const strandPaths = TENSION_STRANDS.map((s) => {
    const cx = Number(((s.x1 + s.x2) * 0.5 + s.baseSagX + dx * s.factorX).toFixed(1));
    const cy = Number(((s.y1 + s.y2) * 0.5 + s.baseSagY + dy * s.factorY).toFixed(1));
    return {
      ...s,
      cx,
      cy,
      d: `M ${s.x1} ${s.y1} Q ${cx} ${cy} ${s.x2} ${s.y2}`
    };
  });

  // Two subtle cross-tie tension threads bridging neighboring main strands
  const pA = evalQuadMid(
    strandPaths[0].x1,
    strandPaths[0].y1,
    strandPaths[0].cx,
    strandPaths[0].cy,
    strandPaths[0].x2,
    strandPaths[0].y2,
    0.58
  );
  const pB = evalQuadMid(
    strandPaths[1].x1,
    strandPaths[1].y1,
    strandPaths[1].cx,
    strandPaths[1].cy,
    strandPaths[1].x2,
    strandPaths[1].y2,
    0.46
  );
  const pC = evalQuadMid(
    strandPaths[2].x1,
    strandPaths[2].y1,
    strandPaths[2].cx,
    strandPaths[2].cy,
    strandPaths[2].x2,
    strandPaths[2].y2,
    0.54
  );
  const pD = evalQuadMid(
    strandPaths[3].x1,
    strandPaths[3].y1,
    strandPaths[3].cx,
    strandPaths[3].cy,
    strandPaths[3].x2,
    strandPaths[3].y2,
    0.48
  );

  const crossTies = [
    `M ${pA.x.toFixed(1)} ${pA.y.toFixed(1)} Q ${((pA.x + pB.x) * 0.5 + dx * 0.8).toFixed(1)} ${((pA.y + pB.y) * 0.5 + 18 + dy * 0.8).toFixed(1)} ${pB.x.toFixed(1)} ${pB.y.toFixed(1)}`,
    `M ${pC.x.toFixed(1)} ${pC.y.toFixed(1)} Q ${((pC.x + pD.x) * 0.5 + dx * 0.9).toFixed(1)} ${((pC.y + pD.y) * 0.5 - 18 + dy * 0.9).toFixed(1)} ${pD.x.toFixed(1)} ${pD.y.toFixed(1)}`
  ];

  const allPaths = [...strandPaths.map((s) => s.d), ...crossTies];

  return (
    <svg
      viewBox="0 0 1440 900"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 hidden md:block h-full w-full overflow-hidden"
    >
      <g transform="translate(-1.5, 1)" stroke="#00E5FF" strokeWidth="1.25" fill="none" opacity="0.2" strokeLinecap="round">
        {allPaths.map((d, idx) => (
          <path key={`tc-${idx}`} d={d} />
        ))}
      </g>
      <g transform="translate(1.5, -1)" stroke="#E11428" strokeWidth="1.25" fill="none" opacity="0.26" strokeLinecap="round">
        {allPaths.map((d, idx) => (
          <path key={`tr-${idx}`} d={d} />
        ))}
      </g>
      <g stroke="#F6F4EE" strokeWidth="1.25" fill="none" opacity="0.24" strokeLinecap="round">
        {allPaths.map((d, idx) => (
          <path key={`tw-${idx}`} d={d} />
        ))}
      </g>
    </svg>
  );
}
