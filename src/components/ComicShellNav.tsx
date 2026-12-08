import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { profile } from '../data/portfolioData';

export type ActId = 'cover' | 'work' | 'origin' | 'signal';

interface ComicShellNavProps {
  activeAct: ActId;
  onJump: (id: ActId) => void;
}

const acts: { id: ActId; code: string; label: string }[] = [
  { id: 'cover', code: '01', label: 'COVER' },
  { id: 'work', code: '02', label: 'MULTIVERSE' },
  { id: 'origin', code: '03', label: 'ORIGIN' },
  { id: 'signal', code: '04', label: 'SIGNAL' }
];

export default function ComicShellNav({ activeAct, onJump }: ComicShellNavProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleNav = (id: ActId) => {
    setMobileOpen(false);
    onJump(id);
  };

  return (
    <>
      {/* Minimal Floating Game-HUD Top Bar */}
      <header className="fixed top-0 inset-x-0 z-40 pointer-events-none">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-9 pt-5 sm:pt-7 flex items-center justify-between gap-4">
          {/* Left: Preserved White Logo + Skewed Dimension Badge */}
          <a
            href="#cover"
            onClick={(e) => {
              e.preventDefault();
              handleNav('cover');
            }}
            className="pointer-events-auto inline-flex items-center gap-3 bg-[#07070A]/90 border-2 border-black px-3 py-1.5 shadow-[4px_4px_0_#000]"
            aria-label="Maqhawe Ngwenya Cover"
          >
            <img
              src={profile.logoLight}
              alt="Maqhawe"
              width={26}
              height={26}
              className="h-6 w-6 object-contain"
            />
            <span className="text-xs font-extrabold tracking-widest uppercase text-[#F6F4EE] whitespace-nowrap">
              {profile.dimensionCode}
            </span>
          </a>

          {/* Right: Compact HUD Nav Links + Skewed CV Button */}
          <div className="pointer-events-auto flex items-center gap-3">
            <nav
              aria-label="Act Navigation"
              className="hidden md:flex items-center gap-1 bg-[#07070A]/90 border-2 border-black px-2 py-1 shadow-[4px_4px_0_#000]"
            >
              {acts.map((act) => {
                const isActive = activeAct === act.id;
                return (
                  <button
                    key={act.id}
                    type="button"
                    onClick={() => handleNav(act.id)}
                    className="px-3 py-1.5 text-xs font-extrabold tracking-widest uppercase cursor-pointer transition-colors duration-150"
                    style={{
                      backgroundColor: isActive ? 'var(--spider-red)' : 'transparent',
                      color: isActive ? '#FFFFFF' : 'var(--ink-muted)'
                    }}
                  >
                    {act.label}
                  </button>
                );
              })}
            </nav>

            <a
              href={profile.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="comic-btn hidden sm:inline-flex bg-[#FFD60A] text-[#07070A]"
            >
              <span>CV PDF</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden inline-flex h-11 w-11 items-center justify-center bg-[#07070A] border-2 border-black text-white shadow-[4px_4px_0_#000] cursor-pointer"
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileOpen && (
          <div className="md:hidden pointer-events-auto mx-5 mt-2 bg-[#07070A] border-2 border-[#E11428] p-4 shadow-[6px_6px_0_#000]">
            <nav aria-label="Mobile Act Navigation" className="flex flex-col gap-2">
              {acts.map((act) => (
                <button
                  key={act.id}
                  type="button"
                  onClick={() => handleNav(act.id)}
                  className="flex min-h-11 items-center justify-between px-3 py-2 text-sm font-extrabold tracking-widest uppercase border border-white/10 text-left cursor-pointer"
                  style={{
                    backgroundColor: activeAct === act.id ? 'var(--spider-red)' : '#101016',
                    color: '#FFFFFF'
                  }}
                >
                  <span>
                    {act.code} / {act.label}
                  </span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              ))}
              <a
                href={profile.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="comic-btn mt-2 bg-[#FFD60A] text-[#07070A] w-full"
              >
                <span>Download CV</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </nav>
          </div>
        )}
      </header>

      {/* NICKELFOX Webbed Left-Rail Vertical Dimension Timeline (Desktop lg+) */}
      <aside
        aria-label="Dimension Timeline"
        className="hidden lg:flex fixed left-5 top-1/2 -translate-y-1/2 z-30 flex-col items-start gap-5 py-7"
      >
        {/* Continuous SVG Webbed Spine Thread */}
        <svg
          viewBox="0 0 16 260"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 bottom-0 h-full w-4"
        >
          <path
            d="M 8 0 L 8 260 M 8 26 L 2 14 M 8 86 L 14 74 M 8 174 L 2 162 M 8 234 L 14 222"
            stroke="#E11428"
            strokeWidth="1.2"
            opacity="0.4"
            fill="none"
            transform="translate(1, -0.5)"
          />
          <path
            d="M 8 0 L 8 260 M 8 26 L 2 14 M 8 86 L 14 74 M 8 174 L 2 162 M 8 234 L 14 222"
            stroke="#F6F4EE"
            strokeWidth="1.2"
            opacity="0.28"
            fill="none"
          />
        </svg>

        {acts.map((act) => {
          const isActive = activeAct === act.id;
          return (
            <button
              key={act.id}
              type="button"
              onClick={() => handleNav(act.id)}
              className="group relative flex min-h-7 items-center gap-2.5 pl-[1px] cursor-pointer"
              aria-label={`Jump to ${act.label}`}
            >
              <span className="relative flex h-3.5 w-3.5 items-center justify-center">
                {isActive && (
                  <svg
                    viewBox="0 0 28 28"
                    aria-hidden="true"
                    className="pointer-events-none absolute left-1/2 top-1/2 h-7 w-7 -translate-x-1/2 -translate-y-1/2"
                  >
                    <g
                      transform="translate(-0.7, 0.7)"
                      stroke="#00E5FF"
                      strokeWidth="1"
                      fill="none"
                      opacity="0.45"
                    >
                      <path d="M14 2 L14 26 M3.6 8 L24.4 20 M24.4 8 L3.6 20 M7 10 Q14 8 21 10 Q22 14 21 18 Q14 20 7 18 Q6 14 7 10" />
                    </g>
                    <g
                      transform="translate(0.7, -0.7)"
                      stroke="#E11428"
                      strokeWidth="1"
                      fill="none"
                      opacity="0.65"
                    >
                      <path d="M14 2 L14 26 M3.6 8 L24.4 20 M24.4 8 L3.6 20 M7 10 Q14 8 21 10 Q22 14 21 18 Q14 20 7 18 Q6 14 7 10" />
                    </g>
                    <g stroke="#F6F4EE" strokeWidth="1" fill="none" opacity="0.72">
                      <path d="M14 2 L14 26 M3.6 8 L24.4 20 M24.4 8 L3.6 20 M7 10 Q14 8 21 10 Q22 14 21 18 Q14 20 7 18 Q6 14 7 10" />
                    </g>
                  </svg>
                )}
                <span
                  className="relative z-10 block h-3.5 w-3.5 border-2 border-black transition-transform duration-150"
                  style={{
                    transform: isActive ? 'rotate(45deg) scale(1.2)' : 'rotate(45deg) scale(1)',
                    backgroundColor: isActive ? 'var(--spider-red)' : '#171720',
                    boxShadow: isActive ? '0 0 12px rgba(225, 20, 40, 0.8)' : 'none'
                  }}
                />
              </span>
              <span
                className="text-[10px] font-extrabold tracking-widest uppercase transition-opacity duration-150"
                style={{
                  color: isActive ? '#FFFFFF' : 'var(--ink-muted)',
                  opacity: isActive ? 1 : 0.55
                }}
              >
                {act.code}
              </span>
            </button>
          );
        })}
      </aside>
    </>
  );
}
