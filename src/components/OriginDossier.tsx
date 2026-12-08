import { useEffect, useState } from 'react';
import { ArrowUpRight, Radio, RefreshCw } from 'lucide-react';
import { certificates, journey, profile, skillGroups } from '../data/portfolioData';
import SpiderParticlePortrait from './SpiderParticlePortrait';
import ComicFrameWeb from './ComicFrameWeb';

interface GithubStats {
  publicRepos: number;
  status: 'live' | 'fallback' | 'loading';
  syncedAt: string;
}

export default function OriginDossier() {
  const [dossierTab, setDossierTab] = useState<'arsenal' | 'timeline' | 'certs'>('arsenal');
  const [gh, setGh] = useState<GithubStats>({
    publicRepos: profile.fallbackStats.publicRepos,
    status: 'loading',
    syncedAt: 'Checking GitHub...'
  });

  const syncGithub = async () => {
    setGh((prev) => ({ ...prev, status: 'loading', syncedAt: 'Syncing...' }));
    try {
      const res = await fetch(`https://api.github.com/users/${profile.githubUsername}`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setGh({
        publicRepos: typeof data.public_repos === 'number' ? data.public_repos : profile.fallbackStats.publicRepos,
        status: 'live',
        syncedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      });
    } catch {
      setGh({
        publicRepos: profile.fallbackStats.publicRepos,
        status: 'fallback',
        syncedAt: 'Offline snapshot'
      });
    }
  };

  useEffect(() => {
    void syncGithub();
  }, []);

  return (
    <section
      id="origin"
      className="relative bg-[#101016] border-t-4 border-b-4 border-[#E11428] py-20 sm:py-28 overflow-hidden"
    >
      <div className="ben-day-screen pointer-events-none absolute inset-0 opacity-45" aria-hidden="true" />
      <ComicFrameWeb
        corner="top-right"
        className="w-56 h-56 sm:w-72 sm:h-72 lg:w-[370px] lg:h-[370px] z-0"
      />
      <ComicFrameWeb
        corner="bottom-left"
        opacityScale={0.65}
        className="w-48 h-48 sm:w-64 sm:h-64 lg:w-[290px] lg:h-[290px] z-0"
      />

      <div className="comic-container relative z-10">
        {/* Roxana Rodriguez Diagonal Split Dossier */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.22fr)] gap-12 items-start">
          {/* Left Panel: Particle Portrait + Honest Live GitHub Strip + Oversized Quote */}
          <div className="flex flex-col gap-7">
            <SpiderParticlePortrait />

            {/* Oversized Comic Quote */}
            <blockquote className="font-display text-3xl sm:text-4xl uppercase text-[#F6F4EE] border-l-4 border-[#E11428] pl-4">
              &ldquo;{profile.quote}&rdquo;
            </blockquote>

            {/* Honest GitHub API Status Strip */}
            <div className="bg-[#07070A] border-2 border-black p-4 shadow-[4px_4px_0_#000]">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-white/10">
                <div className="flex items-center gap-2 text-[11px] font-extrabold tracking-widest uppercase">
                  <Radio
                    className="h-3.5 w-3.5"
                    style={{ color: gh.status === 'live' ? '#34D399' : '#FFD60A' }}
                    aria-hidden="true"
                  />
                  <span>
                    {gh.status === 'live'
                      ? 'LIVE GITHUB API'
                      : gh.status === 'loading'
                      ? 'SYNCING...'
                      : 'OFFLINE SNAPSHOT'}
                  </span>
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#00E5FF] hover:underline"
                  >
                    @{profile.githubUsername}
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => void syncGithub()}
                  className="inline-flex items-center gap-1 text-[11px] font-bold uppercase text-[#A9A7B4] hover:text-white cursor-pointer"
                >
                  <RefreshCw className="h-3 w-3" aria-hidden="true" />
                  <span>{gh.syncedAt}</span>
                </button>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-widest text-[#A9A7B4]">
                    REPOS
                  </span>
                  <span className="font-display text-2xl text-[#F6F4EE]">{gh.publicRepos}+</span>
                </div>
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-widest text-[#A9A7B4]">
                    COMMITS
                  </span>
                  <span className="font-display text-2xl text-[#F6F4EE]">
                    {profile.fallbackStats.commitsLabel}
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-widest text-[#A9A7B4]">
                    STARTED
                  </span>
                  <span className="font-display text-2xl text-[#FFD60A]">
                    {profile.fallbackStats.startedYear}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel: Character Sheet Dossier (Zero Generic White Cards) */}
          <div className="flex flex-col gap-6">
            <div>
              <span className="inline-block bg-[#E11428] border-2 border-black px-3 py-1 text-xs font-extrabold tracking-widest uppercase text-white mb-3">
                CHARACTER DOSSIER // EARTH-263
              </span>
              <h2 className="font-display uppercase text-[#F6F4EE]" style={{ fontSize: 'var(--text-section)' }}>
                MAQHAWE T NGWENYA
              </h2>
            </div>

            {/* Roxana 4-Column Character Spec Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-white/15">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-widest text-[#A9A7B4]">BASE</p>
                <p className="text-sm font-extrabold text-[#F6F4EE] mt-0.5">Bulawayo, ZW</p>
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-widest text-[#A9A7B4]">TRAINING</p>
                <p className="text-sm font-extrabold text-[#F6F4EE] mt-0.5">Uncommon.org</p>
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-widest text-[#A9A7B4]">ROLE</p>
                <p className="text-sm font-extrabold text-[#F6F4EE] mt-0.5">Full-Stack Dev</p>
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-widest text-[#A9A7B4]">STATUS</p>
                <p className="text-sm font-extrabold text-[#00E5FF] mt-0.5">Available</p>
              </div>
            </div>

            {/* Bio Copy */}
            <div className="flex flex-col gap-3 max-w-[64ch]">
              {profile.originBio.map((p, i) => (
                <p key={i} className="text-base leading-relaxed text-[#CFCDD8] text-pretty">
                  {p}
                </p>
              ))}
            </div>

            {/* Skewed Comic Dossier Tab Switcher */}
            <div className="flex flex-wrap gap-2.5 pt-2" role="tablist" aria-label="Dossier details">
              {(
                [
                  { id: 'arsenal', label: 'Arsenal (26)' },
                  { id: 'timeline', label: `Timeline (${journey.length})` },
                  { id: 'certs', label: `Certs (${certificates.length})` }
                ] as const
              ).map((tab) => {
                const active = dossierTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setDossierTab(tab.id)}
                    className="comic-btn text-xs px-4 py-2"
                    style={{
                      backgroundColor: active ? 'var(--spider-red)' : '#171720',
                      color: '#FFFFFF'
                    }}
                  >
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Tab Content: Clean Razor-Ruled Comic Specs */}
            {dossierTab === 'arsenal' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                {skillGroups.map((group) => (
                  <div key={group.category} className="border-t-2 border-[#E11428] pt-3">
                    <h3 className="text-xs font-extrabold tracking-widest uppercase text-[#FF3347] mb-3">
                      {group.category}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span
                          key={item.name}
                          className="px-2.5 py-1 text-xs font-bold bg-[#07070A] border border-white/15 text-[#F6F4EE]"
                        >
                          {item.name}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {dossierTab === 'timeline' && (
              <div className="divide-y divide-white/12 border-t border-white/15">
                {journey.map((entry) => (
                  <article key={entry.id} className="py-4 flex flex-col gap-1.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-base font-extrabold text-[#F6F4EE]">{entry.title}</h3>
                      <span className="text-xs font-bold uppercase text-[#FFD60A]">{entry.dates}</span>
                    </div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#00E5FF]">
                      {entry.organization} / {entry.location}
                    </p>
                    <p className="text-sm text-[#CFCDD8] text-pretty mt-1">{entry.summary}</p>
                    {entry.url && (
                      <a
                        href={entry.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-extrabold uppercase text-[#FF3347] hover:underline mt-1 w-fit"
                      >
                        <span>Verify</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </article>
                ))}
              </div>
            )}

            {dossierTab === 'certs' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {certificates.map((cert) => (
                  <article
                    key={cert.id}
                    className="border-l-4 border-[#E11428] bg-[#07070A] p-4 flex flex-col justify-between gap-2"
                  >
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#FFD60A]">
                        {cert.issuer} / {cert.issueDate}
                      </span>
                      <h3 className="text-sm font-extrabold text-[#F6F4EE] mt-1">{cert.title}</h3>
                      <p className="text-[11px] text-[#A9A7B4] mt-1">ID: {cert.credentialId}</p>
                    </div>
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-extrabold uppercase text-[#00E5FF] hover:underline mt-1"
                    >
                      <span>Credential</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
