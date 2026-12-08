import { useState } from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy, Mail, Phone, Send, X } from 'lucide-react';
import { profile, references } from '../data/portfolioData';
import ComicFrameWeb from './ComicFrameWeb';

export default function SignalFinale() {
  const [copied, setCopied] = useState(false);
  const [noteOpen, setNoteOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [notice, setNotice] = useState<string | null>(null);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const openMailClient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setNotice('Complete name, email, and message first.');
      return;
    }
    const sub = encodeURIComponent(`Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(`Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`);
    window.location.href = `mailto:${profile.email}?subject=${sub}&body=${body}`;
    setNotice('Opening your email client with this draft.');
  };

  return (
    <footer id="signal" className="relative bg-[#07070A] pt-20 pb-14 overflow-hidden">
      <div className="ben-day-screen pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />

      <div className="comic-container relative z-10">
        {/* Movie Poster Closing Statement */}
        <div className="relative overflow-hidden border-4 border-[#E11428] bg-[#101016] p-7 sm:p-12 shadow-[10px_10px_0_#000]">
          <ComicFrameWeb
            corner="top-right"
            className="w-48 h-48 sm:w-72 sm:h-72 lg:w-[340px] lg:h-[340px] z-0"
          />
          <ComicFrameWeb
            corner="bottom-right"
            opacityScale={0.55}
            className="w-40 h-40 sm:w-56 sm:h-56 z-0"
          />
          <div className="relative z-10">
          <p className="text-xs font-extrabold tracking-widest uppercase text-[#FFD60A] mb-3">
            POST-CREDITS SIGNAL // {profile.dimensionCode}
          </p>

          <div className="flex flex-col">
            <h2
              className="font-display uppercase text-[#F6F4EE]"
              style={{
                fontSize: 'clamp(3rem, 7vw, 6.2rem)',
                textShadow: '5px 5px 0 #000'
              }}
            >
              READY FOR
            </h2>
            <p
              className="font-graffiti text-[#FF1E32] -rotate-2 -mt-2 sm:-mt-4 ml-2 sm:ml-14"
              style={{
                fontSize: 'clamp(2.2rem, 5.2vw, 4.4rem)',
                textShadow: '-2px -2px 0 #00E5FF, 4px 4px 0 #000'
              }}
            >
              THE NEXT LEAP?
            </p>
          </div>

          <p className="mt-9 sm:mt-11 max-w-2xl text-base text-[#CFCDD8] text-pretty">
            Open to Front-End Developer and Junior Full-Stack Software Developer roles, freelance builds, and creative web collaborations.
          </p>

          {/* Direct Skewed Comic Action Deck */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => void copyEmail()}
              className="comic-btn bg-[#E11428] text-white"
            >
              {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
              <span>{copied ? 'Copied Email!' : profile.email}</span>
            </button>

            <a
              href={profile.phoneHref}
              className="comic-btn bg-[#F6F4EE] text-[#07070A]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>{profile.phone}</span>
            </a>

            <a
              href={profile.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="comic-btn bg-[#FFD60A] text-[#07070A]"
            >
              <span>Download CV</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setNoteOpen((v) => !v)}
              className="comic-btn bg-[#171720] text-[#F6F4EE]"
            >
              <Mail className="h-4 w-4 text-[#00E5FF]" aria-hidden="true" />
              <span>{noteOpen ? 'Hide Note Form' : 'Write a Quick Note'}</span>
            </button>
          </div>

          {/* Optional Toggleable Quick Note Drawer */}
          {noteOpen && (
            <form
              onSubmit={openMailClient}
              className="mt-7 border-2 border-black bg-[#07070A] p-5 sm:p-6 flex flex-col gap-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold tracking-widest uppercase text-[#00E5FF]">
                  DIRECT MESSAGE DRAFT
                </span>
                <button
                  type="button"
                  onClick={() => setNoteOpen(false)}
                  aria-label="Close message form"
                  className="text-[#A9A7B4] hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  aria-label="Your name"
                  className="min-h-11 bg-[#101016] border border-white/20 px-3.5 py-2 text-sm text-white"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  aria-label="Your email"
                  className="min-h-11 bg-[#101016] border border-white/20 px-3.5 py-2 text-sm text-white"
                />
              </div>
              <textarea
                rows={3}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Role details, project idea, or collaboration timeline..."
                aria-label="Your message"
                className="bg-[#101016] border border-white/20 px-3.5 py-2 text-sm text-white resize-y"
              />
              {notice && <p className="text-xs font-bold text-[#FFD60A]">{notice}</p>}
              <div>
                <button type="submit" className="comic-btn bg-[#E11428] text-white">
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Open Email Draft</span>
                </button>
              </div>
            </form>
          )}
          </div>
        </div>

        {/* Uncommon.org Movie Credits Rail */}
        <div className="mt-14">
          <p className="text-[11px] font-extrabold tracking-widest uppercase text-[#A9A7B4] mb-5">
            MENTORS &amp; REFERENCES // UNCOMMON.ORG
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-y border-white/15 py-6">
            {references.map((ref) => (
              <div key={ref.index} className="flex flex-col gap-1">
                <span className="text-[11px] font-extrabold uppercase text-[#FF3347]">
                  {ref.index} / {ref.organization}
                </span>
                <p className="font-bold text-base text-[#F6F4EE]">{ref.name}</p>
                <p className="text-xs text-[#A9A7B4]">{ref.role}</p>
                <div className="mt-2 flex flex-col gap-0.5 text-xs">
                  <a href={`mailto:${ref.email}`} className="text-[#00E5FF] hover:underline">
                    {ref.email}
                  </a>
                  <a href={`tel:${ref.phone.replace(/\s+/g, '')}`} className="text-[#CFCDD8] hover:underline">
                    {ref.phone}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Copyright + Social Links + Back to Top */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-xs text-[#A9A7B4]">
          <span>
            &copy; 2026 {profile.name} ({profile.handle}) / {profile.location}
          </span>

          <div className="flex flex-wrap items-center gap-5 font-extrabold uppercase">
            <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">
              GitHub
            </a>
            <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">
              LinkedIn
            </a>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1 text-[#FFD60A] hover:underline cursor-pointer"
            >
              <span>Top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
