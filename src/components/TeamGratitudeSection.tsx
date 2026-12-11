import { useState } from 'react';
import { TEAM_MEMBERS } from '../data/portfolioData';
import { CinematicReveal } from './CinematicReveal';

export function TeamGratitudeSection() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <section
      id="team"
      className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 py-20 sm:py-24"
    >
      <CinematicReveal className="max-w-2xl">
        <p className="text-xs font-semibold tracking-wide text-amber-300">
          Gratitude &amp; KLYVEN Core Team
        </p>
        <h2 className="mt-2 text-balance font-display text-3xl sm:text-5xl font-semibold tracking-tight text-slate-50 leading-[1.1]">
          Built together with people I’m{' '}
          <span className="italic font-normal text-amber-200">
            deeply grateful
          </span>{' '}
          for.
        </h2>
        <p className="mt-3 text-base text-slate-300">
          Every milestone at KLYVEN is a shared effort. A heartfelt thank-you
          to the core builders shaping this journey side by side.
        </p>
      </CinematicReveal>

      {/* Editorial 4-Column Hairline Roster */}
      <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-white/10 divide-y sm:divide-y-0 sm:gap-x-8">
        {TEAM_MEMBERS.map((member, idx) => {
          const isOpen = expandedId === member.id;
          return (
            <CinematicReveal key={member.id} delay={idx * 0.08}>
              <div className="py-7 sm:py-8 flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-center gap-3.5">
                    {member.photoUrl ? (
                      <img
                        src={member.photoUrl}
                        alt={member.name}
                        referrerPolicy="no-referrer"
                        className="h-12 w-12 rounded-xl object-cover border border-amber-300/30 shrink-0"
                      />
                    ) : (
                      <div
                        className={`h-12 w-12 rounded-xl bg-gradient-to-br border flex items-center justify-center font-display text-base font-semibold shrink-0 ${member.accentTone}`}
                      >
                        {member.initials}
                      </div>
                    )}

                    <div className="min-w-0">
                      <h3 className="font-display text-xl font-semibold text-slate-50 truncate">
                        {member.name}
                      </h3>
                      <p className="text-xs font-medium text-amber-300">
                        {member.role}
                      </p>
                    </div>
                  </div>

                  <p
                    className={`mt-4 text-sm leading-relaxed text-slate-300 ${
                      isOpen ? '' : 'line-clamp-3'
                    }`}
                  >
                    {member.note}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setExpandedId((prev) =>
                      prev === member.id ? null : member.id,
                    )
                  }
                  className="mt-4 self-start text-xs font-semibold text-amber-300 hover:underline underline-offset-4 cursor-pointer"
                >
                  {isOpen ? 'Show less' : 'Read note'}
                </button>
              </div>
            </CinematicReveal>
          );
        })}
      </div>
    </section>
  );
}
