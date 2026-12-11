import { useState } from 'react';
import { ArrowUpRight, Monitor, RotateCw, Smartphone } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { TiltGlassCard } from './TiltGlassCard';
import { CinematicReveal } from './CinematicReveal';

type PreviewMode = 'desktop' | 'phone';

export function KlyvenShowcaseSection() {
  const [previewMode, setPreviewMode] = useState<PreviewMode>('desktop');
  const [frameKey, setFrameKey] = useState(0);
  const [emblemFailed, setEmblemFailed] = useState(false);

  return (
    <section
      id="klyven"
      className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-24"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: @klyvenofficial Glass Profile Card */}
        <CinematicReveal className="lg:col-span-4">
          <TiltGlassCard maxTilt={7} className="p-6 sm:p-7">
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 rounded-2xl overflow-hidden bg-slate-900 border border-amber-300/25 shrink-0 flex items-center justify-center">
                {!emblemFailed ? (
                  <img
                    src={PROFILE.klyvenEmblemUrl}
                    alt="KLYVEN official prism emblem"
                    referrerPolicy="no-referrer"
                    onError={() => setEmblemFailed(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span className="font-display text-2xl font-bold text-amber-300">
                    K
                  </span>
                )}
              </div>

              <div className="min-w-0">
                <p className="text-xs font-semibold text-amber-300">
                  Flagship Company
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-slate-50">
                  KLYVEN
                </h2>
                <p className="text-xs font-medium text-slate-400">
                  {PROFILE.klyvenHandle} · Founded 2026
                </p>
              </div>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-slate-300">
              KLYVEN is the AI software ecosystem founded by Naman Sharma and
              Ayush Mishra—uniting custom operating environments, classroom AI
              tools, and open-source developer software.
            </p>

            <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-xs text-slate-400">
                klyven.qzz.io
              </span>
              <a
                href={PROFILE.klyvenUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-xs font-semibold text-[#0b101b] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Open Live Site</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </TiltGlassCard>
        </CinematicReveal>

        {/* Right: Embedded Live KLYVEN Site Frame */}
        <CinematicReveal className="lg:col-span-8" delay={0.1}>
          <div className="glass-panel rounded-2xl p-3 sm:p-4">
            {/* Browser Frame Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-2 pb-3 border-b border-white/10">
              <div className="flex items-center gap-2 min-w-0">
                <button
                  type="button"
                  onClick={() => setFrameKey((k) => k + 1)}
                  aria-label="Reload live KLYVEN preview"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-slate-900/70 text-slate-300 hover:text-amber-300 hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
                >
                  <RotateCw className="h-3.5 w-3.5" />
                </button>
                <span className="truncate font-mono text-xs text-slate-300 px-2.5 py-1.5 rounded-lg bg-slate-900/70 border border-white/10 max-w-[200px] sm:max-w-xs">
                  {PROFILE.klyvenUrl}
                </span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <div
                  role="group"
                  aria-label="Switch live site preview viewport"
                  className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-900/80 border border-white/10"
                >
                  <button
                    type="button"
                    onClick={() => setPreviewMode('desktop')}
                    aria-pressed={previewMode === 'desktop'}
                    className={`inline-flex items-center gap-1.5 min-h-[34px] px-3 py-1 rounded-lg text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                      previewMode === 'desktop'
                        ? 'bg-amber-400 text-[#0b101b] shadow-sm'
                        : 'text-slate-300 hover:text-slate-50'
                    }`}
                  >
                    <Monitor className="h-3.5 w-3.5" />
                    <span>Desktop</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewMode('phone')}
                    aria-pressed={previewMode === 'phone'}
                    className={`inline-flex items-center gap-1.5 min-h-[34px] px-3 py-1 rounded-lg text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                      previewMode === 'phone'
                        ? 'bg-amber-400 text-[#0b101b] shadow-sm'
                        : 'text-slate-300 hover:text-slate-50'
                    }`}
                  >
                    <Smartphone className="h-3.5 w-3.5" />
                    <span>Phone</span>
                  </button>
                </div>

                <a
                  href={PROFILE.klyvenUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center gap-1 min-h-[36px] px-3 py-1.5 rounded-xl border border-white/15 bg-slate-900/70 text-xs font-semibold text-slate-100 hover:text-amber-300 hover:border-amber-300/40 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Visit</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Viewport Container */}
            <div className="mt-3 flex justify-center rounded-2xl bg-slate-950/60 p-2 sm:p-3 overflow-hidden">
              <div
                className={`overflow-hidden rounded-xl border border-white/15 bg-white shadow-lg transition-all duration-300 ${
                  previewMode === 'phone'
                    ? 'w-full max-w-[360px] h-[540px]'
                    : 'w-full h-[460px] sm:h-[520px]'
                }`}
              >
                <iframe
                  key={frameKey}
                  src={PROFILE.klyvenUrl}
                  title="KLYVEN Official Live Website (klyven.qzz.io)"
                  loading="lazy"
                  className="h-full w-full border-0 bg-white"
                  sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
                />
              </div>
            </div>

            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-2 text-xs text-slate-400">
              <span>
                Live embed of {PROFILE.klyvenUrl} ({previewMode} frame)
              </span>
              <a
                href={PROFILE.klyvenUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-amber-300 hover:underline underline-offset-4"
              >
                Open in new tab if blocked by browser
              </a>
            </div>
          </div>
        </CinematicReveal>
      </div>
    </section>
  );
}
