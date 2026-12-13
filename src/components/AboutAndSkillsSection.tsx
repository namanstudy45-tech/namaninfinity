import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import {
  Bookmark,
  Heart,
  MapPin,
  MessageCircle,
  Send,
} from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolioData';
import { TiltGlassCard } from './TiltGlassCard';
import { CinematicReveal } from './CinematicReveal';
import { PikooOsShowcaseArt } from './PikooOsShowcaseArt';
import { ClassSyncWhiteboard } from './ClassSyncWhiteboard';

export function AboutAndSkillsSection() {
  const showcaseRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: showcaseRef,
    offset: ['start end', 'center center'],
  });

  const elevateScale = useTransform(scrollYProgress, [0, 1], [0.92, 1]);
  const elevateY = useTransform(scrollYProgress, [0, 1], [44, 0]);
  const elevateRotateX = useTransform(scrollYProgress, [0, 1], [7, 0]);

  const [liked, setLiked] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const [heartBurstKey, setHeartBurstKey] = useState(0);

  const likeCount = liked ? 149 : 148;
  const classSync = PROJECTS.find((p) => p.id === 'classsync');

  const triggerDoubleTapLike = () => {
    setLiked(true);
    setHeartBurstKey((prev) => prev + 1);
  };

  return (
    <section
      id="about"
      className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 py-20 sm:py-28"
    >
      {/* Scroll-Elevated Portrait & Interactive @naman.infinity Post */}
      <div
        ref={showcaseRef}
        className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
      >
        <motion.div
          style={{
            scale: elevateScale,
            y: elevateY,
            rotateX: elevateRotateX,
            transformPerspective: 1200,
          }}
          className="lg:col-span-6"
        >
          <TiltGlassCard maxTilt={6} className="p-4 sm:p-5">
            {/* Post Header */}
            <div className="flex items-center justify-between pb-3.5">
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={PROFILE.avatarUrl}
                  alt={PROFILE.name}
                  referrerPolicy="no-referrer"
                  className="h-10 w-10 rounded-full object-cover object-top ring-2 ring-amber-300/45 shrink-0"
                />
                <div className="min-w-0">
                  <p className="font-sans text-sm font-semibold text-slate-50 truncate">
                    {PROFILE.handle}
                  </p>
                  <p className="text-xs text-slate-400 truncate">
                    Founder · {PROFILE.klyvenHandle}
                  </p>
                </div>
              </div>
              <a
                href={PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-amber-300 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
              >
                View Profile
              </a>
            </div>

            {/* Interactive Double-Tap Post Media */}
            <div
              role="button"
              tabIndex={0}
              aria-label="Double-tap or press Enter to like Naman's post"
              onDoubleClick={triggerDoubleTapLike}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  triggerDoubleTapLike();
                }
              }}
              className="group relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-slate-900 cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <PikooOsShowcaseArt compact />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/65 via-black/20 to-transparent" />
              <span className="pointer-events-none absolute bottom-3 left-3 text-xs font-medium text-white/90">
                Double-tap to send a heart
              </span>

              {heartBurstKey > 0 && (
                <motion.div
                  key={heartBurstKey}
                  initial={{ scale: 0.4, opacity: 0 }}
                  animate={{ scale: [0.6, 1.22, 1], opacity: [0, 1, 0] }}
                  transition={{ duration: 0.65, ease: 'easeOut' }}
                  className="pointer-events-none absolute inset-0 flex items-center justify-center"
                >
                  <Heart className="h-20 w-20 fill-rose-500 text-white drop-shadow-lg" />
                </motion.div>
              )}
            </div>

            {/* Post Interactive Controls */}
            <div className="pt-3.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setLiked((prev) => !prev)}
                    aria-label={liked ? 'Unlike post' : 'Like post'}
                    aria-pressed={liked}
                    className="inline-flex h-10 items-center gap-1.5 px-2 rounded-lg text-sm font-medium text-slate-200 hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <Heart
                      className={`h-5 w-5 transition-transform duration-150 ${
                        liked
                          ? 'fill-rose-400 text-rose-400 scale-110'
                          : 'text-slate-300'
                      }`}
                    />
                    <span className="tabular-nums">{likeCount}</span>
                  </button>

                  <a
                    href="#ask-naman"
                    aria-label="Ask Naman a question"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-300 hover:bg-white/10 hover:text-amber-300 transition-colors"
                  >
                    <MessageCircle className="h-5 w-5" />
                  </a>

                  <a
                    href={PROFILE.klyvenUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Visit KLYVEN live site"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-300 hover:bg-white/10 hover:text-amber-300 transition-colors"
                  >
                    <Send className="h-5 w-5" />
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => setBookmarked((prev) => !prev)}
                  aria-label={bookmarked ? 'Remove bookmark' : 'Bookmark post'}
                  aria-pressed={bookmarked}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-300 hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <Bookmark
                    className={`h-5 w-5 ${
                      bookmarked ? 'fill-amber-300 text-amber-300' : ''
                    }`}
                  />
                </button>
              </div>

              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                <span className="font-semibold text-slate-50">
                  {PROFILE.handle}
                </span>{' '}
                Shaping calm, practical AI systems—building side by side with an
                incredible team at{' '}
                <span className="font-medium text-amber-300">
                  {PROFILE.klyvenHandle}
                </span>{' '}
                on Pikoo OS and ClassSync.
              </p>
            </div>
          </TiltGlassCard>
        </motion.div>

        {/* Personal Bio & Mission (Open Editorial Prose, zero enclosing box) */}
        <CinematicReveal className="lg:col-span-6 space-y-6" delay={0.1}>
          <div>
            <p className="text-xs font-semibold tracking-wide text-amber-300">
              About Naman Sharma
            </p>
            <h2 className="mt-2 text-balance font-display text-3xl sm:text-5xl font-semibold tracking-tight text-slate-50 leading-[1.1]">
              Practical technology with{' '}
              <span className="italic font-normal text-amber-200">
                warmth and craft.
              </span>
            </h2>
          </div>

          <p className="text-base sm:text-lg leading-relaxed text-slate-200">
            {PROFILE.mission}
          </p>
          <p className="text-base leading-relaxed text-slate-400">
            {PROFILE.bio}
          </p>

          {/* Clean hairline facts grid (only place location appears) */}
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-white/10">
            <div>
              <dt className="text-xs font-medium text-slate-400">
                Name &amp; Handle
              </dt>
              <dd className="mt-1 font-sans text-base font-semibold text-slate-50">
                {PROFILE.name} · {PROFILE.handle}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-400 flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-amber-300" />
                <span>Home Base</span>
              </dt>
              <dd className="mt-1 font-sans text-base font-semibold text-slate-50">
                {PROFILE.location}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-400">
                Flagship Venture
              </dt>
              <dd className="mt-1 font-sans text-base font-semibold text-slate-50">
                KLYVEN ({PROFILE.klyvenHandle})
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-400">Core Focus</dt>
              <dd className="mt-1 font-sans text-base font-semibold text-slate-50">
                AI Systems · Product Strategy
              </dd>
            </div>
          </dl>
        </CinematicReveal>
      </div>

      {/* What I Build — ClassSync Architectural Split (no enclosing wrapper card) */}
      <CinematicReveal>
        <div
          id="skills"
          className="mt-24 sm:mt-32 pt-16 border-t border-white/10"
        >
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold tracking-wide text-amber-300">
                Skills &amp; Craft · AI Systems &amp; Product Strategy
              </p>
              <h2 className="mt-2 text-balance font-display text-3xl sm:text-5xl font-semibold tracking-tight text-slate-50">
                What I <span className="italic font-normal text-amber-200">build</span>
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-400">
              AI Systems &amp; Research Tools · Product Leadership
            </p>
          </div>

          {classSync && (
            <div className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7 relative aspect-[16/10] overflow-hidden rounded-2xl">
                <ClassSyncWhiteboard />
              </div>

              <div className="lg:col-span-5 space-y-5">
                <p className="text-xs font-semibold text-amber-300">
                  {classSync.category} · {classSync.status}
                </p>
                <h3 className="font-display text-3xl sm:text-4xl font-semibold text-slate-50">
                  {classSync.name}
                </h3>
                <p className="text-sm font-medium text-slate-300">
                  {classSync.tagline}
                </p>
                <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                  {classSync.summary}
                </p>

                <ul className="pt-4 border-t border-white/10 space-y-2.5 text-sm text-slate-300">
                  {classSync.architecturePoints.map((pt) => (
                    <li key={pt} className="leading-snug">
                      · {pt}
                    </li>
                  ))}
                </ul>

                <p className="pt-2 text-xs text-slate-400">{classSync.role}</p>
              </div>
            </div>
          )}
        </div>
      </CinematicReveal>
    </section>
  );
}
