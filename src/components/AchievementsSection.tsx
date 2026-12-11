import { ACHIEVEMENTS } from '../data/portfolioData';
import { CinematicReveal } from './CinematicReveal';

export function AchievementsSection() {
  return (
    <section
      id="achievements"
      className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-24"
    >
      <CinematicReveal className="max-w-2xl">
        <p className="text-xs font-semibold tracking-wide text-amber-300">
          Achievements &amp; Milestones
        </p>
        <h2 className="mt-2 text-balance font-display text-3xl sm:text-5xl font-semibold tracking-tight text-slate-50 leading-[1.1]">
          Turning vision into{' '}
          <span className="italic font-normal text-amber-200">
            shipped products
          </span>{' '}
          and aligned teams.
        </h2>
      </CinematicReveal>

      {/* Architectural Editorial Ledger — hairline rows instead of boxy card grids */}
      <div className="mt-12 border-y border-white/10 divide-y divide-white/10">
        {ACHIEVEMENTS.map((item, idx) => (
          <CinematicReveal key={item.index} delay={idx * 0.06}>
            <article className="group py-7 sm:py-9 px-2 sm:px-4 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline transition-colors duration-300 hover:bg-white/[0.025]">
              <div className="md:col-span-2 flex items-baseline justify-between md:justify-start gap-4">
                <span className="font-mono text-2xl sm:text-3xl font-medium text-amber-300/90 tabular-nums transition-transform duration-300 group-hover:translate-x-1">
                  {item.index}
                </span>
                <span className="md:hidden font-mono text-xs text-slate-400 tabular-nums">
                  {item.year}
                </span>
              </div>

              <div className="md:col-span-4">
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-slate-50 leading-snug">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs font-medium text-amber-300/80">
                  {item.context}
                </p>
              </div>

              <p className="md:col-span-5 text-sm sm:text-base leading-relaxed text-slate-300">
                {item.impact}
              </p>

              <div className="hidden md:flex md:col-span-1 justify-end font-mono text-xs text-slate-400 tabular-nums">
                {item.year}
              </div>
            </article>
          </CinematicReveal>
        ))}
      </div>
    </section>
  );
}
