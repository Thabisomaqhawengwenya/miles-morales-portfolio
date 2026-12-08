import { useState, useEffect } from 'react';
import { ArrowUpRight, Code2, ExternalLink, Layers, X } from 'lucide-react';
import { projects, utilityRepos } from '../data/portfolioData';
import ComicFrameWeb from './ComicFrameWeb';

interface MultiverseWorkProps {
  activeDimensionId: string;
  onSelectDimension: (id: string) => void;
}

const archiveCategories = ['All', 'Business', 'Personal', 'Gift', 'Education'] as const;

export default function MultiverseWork({
  activeDimensionId,
  onSelectDimension
}: MultiverseWorkProps) {
  const flagship = projects.filter((p) => p.featured);
  const archiveProjects = projects.filter((p) => !p.featured);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [archiveFilter, setArchiveFilter] = useState<(typeof archiveCategories)[number]>('All');

  const activeProject =
    flagship.find((p) => p.id === activeDimensionId) ?? flagship[0];
  const theme = activeProject.dimensionTheme ?? {
    code: 'EARTH-263',
    accent: '#E11428',
    secondary: '#00E5FF',
    accentText: '#FFFFFF'
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const filteredArchive =
    archiveFilter === 'All'
      ? archiveProjects
      : archiveProjects.filter((p) => p.category === archiveFilter);

  return (
    <section
      id="work"
      className="relative min-h-[92dvh] py-20 sm:py-28 overflow-hidden border-t-4 border-black"
      style={
        {
          backgroundColor: '#07070A',
          '--dim-accent': theme.accent,
          '--dim-secondary': theme.secondary,
          '--dim-accent-text': theme.accentText
        } as React.CSSProperties
      }
    >
      {/* DIIMENSIONS Adaptive Atmospheric Stage Backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src={activeProject.image}
          alt=""
          className="h-full w-full object-cover opacity-15 blur-2xl scale-110 transition-opacity duration-300"
        />
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(circle at 72% 42%, ${theme.accent}33 0%, rgba(7,7,10,0.92) 56%, #07070A 100%)`
          }}
        />
        <div className="ben-day-screen absolute inset-0 opacity-60" />
      </div>

      {/* Dimension-Adaptive Inked Comic Web */}
      <ComicFrameWeb
        corner="top-right"
        accentColor={theme.accent}
        secondaryColor={theme.secondary}
        className="w-56 h-56 sm:w-72 sm:h-72 lg:w-[390px] lg:h-[390px] z-0"
      />

      <div className="comic-container relative z-10">
        {/* Section Title */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <span
              className="inline-block px-3 py-1 text-xs font-extrabold tracking-widest uppercase mb-3 border-2 border-black"
              style={{
                backgroundColor: theme.accent,
                color: theme.accentText
              }}
            >
              DIMENSION // {theme.code}
            </span>
            <h2 className="font-display uppercase text-[#F6F4EE]" style={{ fontSize: 'var(--text-section)' }}>
              SELECT THE DIMENSION
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="comic-btn bg-[#101016] text-[#F6F4EE] border-white/40"
          >
            <Layers className="h-4 w-4" style={{ color: theme.accent }} aria-hidden="true" />
            <span>Open Full Archive (+15 Builds)</span>
          </button>
        </div>

        {/* DIIMENSIONS Split: Skewed Selector Cards Left + CMYK Showcase Frame Right */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.22fr)] gap-10 lg:gap-12 items-center">
          {/* Left: 6 Skewed Parallelogram Dimension Cards */}
          <div className="flex flex-col gap-3" role="listbox" aria-label="Featured projects dimension selector">
            {flagship.map((proj, index) => {
              const isSelected = proj.id === activeProject.id;
              const pTheme = proj.dimensionTheme ?? theme;
              return (
                <button
                  key={proj.id}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => onSelectDimension(proj.id)}
                  className="comic-skew w-full text-left border-2 px-4 py-3 cursor-pointer flex items-center justify-between gap-4"
                  style={{
                    backgroundColor: isSelected ? pTheme.accent : '#101016',
                    color: isSelected ? pTheme.accentText : '#F6F4EE',
                    borderColor: isSelected ? '#000000' : 'rgba(255,255,255,0.14)',
                    boxShadow: isSelected ? `6px 6px 0 ${pTheme.secondary}` : '3px 3px 0 #000',
                    transform: isSelected ? 'skewX(-6deg) translateX(8px)' : 'skewX(-6deg)'
                  }}
                >
                  <div className="comic-skew-inner flex items-center gap-3.5 min-w-0">
                    <span className="text-xs font-extrabold tracking-widest opacity-80 shrink-0">
                      0{index + 1}
                    </span>
                    <div className="h-10 w-16 shrink-0 overflow-hidden border border-black bg-black">
                      <img src={proj.image} alt="" className="h-full w-full object-cover" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm sm:text-base font-extrabold uppercase tracking-wide truncate">
                        {proj.title}
                      </p>
                      <p className="text-[11px] font-semibold uppercase opacity-80 truncate">
                        {pTheme.code} / {proj.category}
                      </p>
                    </div>
                  </div>

                  <ArrowUpRight
                    className="comic-skew-inner h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Right: NICKELFOX Stacked CMYK Offset Frame + Active Dimension Readout */}
          <div className="flex flex-col gap-6 min-w-0">
            <div
              className="cmyk-frame relative overflow-hidden border-4 border-black bg-[#101016]"
              style={{
                borderColor: '#000000'
              }}
            >
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src={activeProject.image}
                  alt={`Preview of ${activeProject.title}`}
                  className="h-full w-full object-cover"
                />
              </div>

              {/* NICKELFOX Corner Year & Status Tag */}
              <div
                className="absolute top-3 left-3 px-3 py-1 text-xs font-extrabold tracking-widest uppercase border-2 border-black"
                style={{
                  backgroundColor: theme.secondary,
                  color: '#07070A'
                }}
              >
                {activeProject.category} / {activeProject.year}
              </div>
            </div>

            <div>
              <h3 className="font-display text-4xl sm:text-5xl uppercase text-[#F6F4EE]">
                {activeProject.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[#CFCDD8] text-pretty max-w-2xl">
                {activeProject.description}
              </p>

              {/* Inline Tech Chips */}
              <div className="mt-4 flex flex-wrap gap-2">
                {activeProject.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 text-xs font-bold uppercase tracking-wider border border-white/20 bg-[#101016] text-[#F6F4EE]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="mt-6 flex flex-wrap items-center gap-4">
                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="comic-btn"
                    style={{
                      backgroundColor: theme.accent,
                      color: theme.accentText
                    }}
                  >
                    <span>Launch Live Site</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}

                {activeProject.githubUrl && (
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="comic-btn bg-[#F6F4EE] text-[#07070A]"
                  >
                    <Code2 className="h-4 w-4" aria-hidden="true" />
                    <span>GitHub Repo</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ============================================================
          SLIDE-OVER FULL ARCHIVE DRAWER (Keeps main scroll lean!)
         ============================================================ */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Complete Project Archive"
          onClick={() => setDrawerOpen(false)}
        >
          <div
            className="relative w-full max-w-3xl h-full overflow-y-auto bg-[#07070A] border-l-4 border-[#E11428] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-5 mb-6 border-b border-white/15">
              <div>
                <p className="text-xs font-extrabold tracking-widest uppercase text-[#FF3347]">
                  COMPLETE MULTIVERSE INDEX
                </p>
                <h3 className="font-display text-3xl sm:text-4xl uppercase text-[#F6F4EE] mt-1">
                  ARCHIVE &amp; UTILITY BUILDS
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="inline-flex h-11 w-11 items-center justify-center bg-[#101016] border-2 border-black text-white cursor-pointer"
                aria-label="Close archive drawer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Category Tabs */}
            <div className="flex flex-wrap gap-2 mb-6">
              {archiveCategories.map((cat) => {
                const active = archiveFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setArchiveFilter(cat)}
                    className="px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider border-2 border-black cursor-pointer"
                    style={{
                      backgroundColor: active ? 'var(--spider-red)' : '#171720',
                      color: '#FFFFFF'
                    }}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Archive Items */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
              {filteredArchive.map((proj) => (
                <article
                  key={proj.id}
                  className="border-2 border-black bg-[#101016] overflow-hidden flex flex-col justify-between shadow-[4px_4px_0_#000]"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-black">
                    <img
                      src={proj.image}
                      alt={`Preview of ${proj.title}`}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-4 flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-bold text-base text-[#F6F4EE]">{proj.title}</h4>
                      <span className="text-[11px] font-bold uppercase text-[#FFD60A]">
                        {proj.category}
                      </span>
                    </div>
                    <p className="text-xs text-[#A9A7B4] leading-relaxed">{proj.shortDesc}</p>
                    <div className="flex items-center gap-4 pt-2 border-t border-white/10 text-xs font-extrabold uppercase">
                      {proj.liveUrl && (
                        <a
                          href={proj.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#FF3347] hover:underline"
                        >
                          <span>Live Demo</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                      {proj.githubUrl && (
                        <a
                          href={proj.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#F6F4EE] hover:underline"
                        >
                          <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Repo</span>
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Utility Repos */}
            <div className="pt-6 border-t border-white/15">
              <h4 className="font-display text-2xl uppercase text-[#F6F4EE] mb-4">
                UTILITY &amp; CLIENT SCRIPTS
              </h4>
              <div className="flex flex-col divide-y divide-white/10 border border-white/15 bg-[#101016]">
                {utilityRepos.map((repo) => (
                  <div
                    key={repo.id}
                    className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <p className="font-bold text-sm text-[#F6F4EE]">{repo.title}</p>
                      <p className="text-xs text-[#A9A7B4] mt-0.5">{repo.description}</p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0 text-xs font-extrabold uppercase">
                      {repo.liveUrl && (
                        <a
                          href={repo.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#FF3347] hover:underline"
                        >
                          Live
                        </a>
                      )}
                      <a
                        href={repo.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#00E5FF] hover:underline"
                      >
                        GitHub
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
