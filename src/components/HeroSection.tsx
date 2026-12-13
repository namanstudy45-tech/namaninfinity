import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { TiltGlassCard } from './TiltGlassCard';

export function HeroSection() {
  const [avatarFailed, setAvatarFailed] = useState(false);
  const [backdropFailed, setBackdropFailed] = useState(false);
  const heroRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.15]);
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 96]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 44]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, -22]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.12]);

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={heroRef}
      id="top"
      className="relative z-10 w-full min-h-[calc(100svh-68px)] overflow-hidden flex items-center"
    >
      {/* Full-Bleed Cinema Twilight Backdrop */}
      <motion.div
        aria-hidden="true"
        style={{ scale: bgScale, y: bgY }}
        className="pointer-events-none absolute inset-0 z-0 will-change-transform"
      >
        {!backdropFailed && (
          <img
            src="./src/assets/images/twilight_cinema_horizon_1797002962648.jpg"
            alt=""
            referrerPolicy="no-referrer"
            onError={() => setBackdropFailed(true)}
            className="h-full w-full object-cover object-center opacity-90"
          />
        )}
        {/* Measured cinema scrim + warm horizon luminance */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0b101b]/55 via-[#0b101b]/15 to-[#0b101b]/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b101b]/82 via-[#0b101b]/35 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0b101b] to-transparent" />
      </motion.div>

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto max-w-6xl w-full px-4 sm:px-6 py-16 sm:py-24"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Monumental Film-Title Editorial Opening */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <h1 className="mt-2 text-balance font-display text-4xl sm:text-6xl lg:text-[4.4rem] font-semibold tracking-tight text-slate-50 leading-[1.03]">
              <motion.span
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="mb-4 inline-flex items-center gap-3 font-sans text-xs sm:text-sm font-medium tracking-wide text-amber-300/95"
              >
                <motion.span
                  aria-hidden="true"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                  className="hidden sm:inline-block h-px w-8 origin-left bg-gradient-to-r from-amber-300 to-amber-200/20"
                />
                <span>
                  {PROFILE.name} · {PROFILE.handle}
                </span>
              </motion.span>
              <span className="block overflow-hidden pb-1">
                <motion.span
                  initial={{ y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.95,
                    delay: 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="block"
                >
                  Welcome to the world of
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-1.5">
                <motion.span
                  initial={{ y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 1.0,
                    delay: 0.22,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="block italic font-normal text-amber-200 drop-shadow-[0_6px_28px_rgba(251,191,36,0.22)]"
                >
                  Naman Infinity
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 18, filter: 'blur(4px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{
                duration: 0.9,
                delay: 0.34,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-6 max-w-xl mx-auto lg:mx-0 text-base sm:text-lg leading-relaxed text-slate-200/90"
            >
              AI systems builder &amp; product strategist crafting practical
              everyday technology—leading{' '}
              <a
                href="#klyven"
                className="font-semibold text-amber-300 hover:underline underline-offset-4 decoration-amber-400/60"
              >
                KLYVEN
              </a>
              .
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.85,
                delay: 0.46,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-9 flex justify-center lg:justify-start"
            >
              <button
                type="button"
                onClick={scrollToAbout}
                className="group inline-flex items-center gap-3 min-h-[44px] px-5 py-2.5 rounded-xl glass-panel-subtle text-sm font-medium text-slate-100 hover:text-amber-300 hover:border-amber-300/45 hover:shadow-[0_0_28px_rgba(251,191,36,0.16)] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                <span>Scroll to enter</span>
                <ArrowDown className="h-4 w-4 text-amber-300 transition-transform duration-200 group-hover:translate-y-0.5" />
              </button>
            </motion.div>
          </div>

          {/* Right: Suspended 3D Glass @naman.infinity Artifact with counter-parallax */}
          <motion.div
            style={{ y: portraitY }}
            initial={{ opacity: 0, y: 32, scale: 0.94, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
            transition={{
              duration: 1.05,
              delay: 0.2,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[320px] sm:max-w-[350px]">
              {/* Dual warm/cool cinematic rim light behind portrait card */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-7 rounded-[42px] bg-gradient-to-tr from-amber-400/25 via-sky-300/12 to-amber-100/10 blur-3xl"
              />

              <TiltGlassCard maxTilt={10} className="p-5 sm:p-6">
                <div className="flex flex-col items-center text-center">
                  <div className="relative h-44 w-44 sm:h-52 sm:w-52 rounded-2xl p-[3px] bg-gradient-to-br from-amber-200/80 via-white/25 to-sky-300/45 shadow-2xl shadow-black/60">
                    <div className="relative h-full w-full overflow-hidden rounded-[13px] bg-slate-900 flex items-center justify-center">
                      {!avatarFailed ? (
                        <img
                          src={PROFILE.avatarUrl}
                          alt={`${PROFILE.name} (${PROFILE.handle}) portrait`}
                          referrerPolicy="no-referrer"
                          onError={() => setAvatarFailed(true)}
                          className="h-full w-full object-cover object-top"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-800 to-slate-900 text-amber-200">
                          <span className="font-display text-3xl font-bold tracking-tight">
                            NS
                          </span>
                          <span className="mt-1 text-xs font-medium text-amber-300">
                            {PROFILE.handle}
                          </span>
                        </div>
                      )}
                      {/* Subtle cinema bottom-edge sheen inside portrait frame */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b101b]/30 via-transparent to-amber-100/10"
                      />
                    </div>
                  </div>

                  <div className="mt-5 flex flex-col items-center">
                    <a
                      href={PROFILE.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-display text-lg font-semibold text-slate-50 hover:text-amber-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-md px-1"
                    >
                      <span>{PROFILE.handle}</span>
                      <ArrowUpRight className="h-4 w-4 text-amber-300" />
                    </a>
                    <p className="mt-1 text-xs font-medium text-slate-300/85">
                      {PROFILE.name} · Founder of KLYVEN
                    </p>
                    <a
                      href={PROFILE.xUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-slate-400 hover:text-amber-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-md px-1"
                    >
                      <span>X · {PROFILE.xHandle}</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </TiltGlassCard>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
