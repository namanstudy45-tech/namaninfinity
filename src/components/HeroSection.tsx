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

  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.15]);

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
        className="pointer-events-none absolute inset-0 z-0"
      >
        {!backdropFailed && (
          <img
            src="./src/assets/images/twilight_cinema_horizon_1797002962648.jpg"
            alt=""
            referrerPolicy="no-referrer"
            onError={() => setBackdropFailed(true)}
            className="h-full w-full object-cover object-center opacity-85"
          />
        )}
        {/* Measured cinema scrim blending into the unified twilight sky below */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0b101b]/45 via-transparent to-[#0b101b]/65" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b101b]/75 via-[#0b101b]/30 to-transparent" />
      </motion.div>

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto max-w-6xl w-full px-4 sm:px-6 py-16 sm:py-24"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Monumental Editorial Title */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs sm:text-sm font-medium tracking-wide text-amber-300/95"
            >
              {PROFILE.name} · {PROFILE.handle}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.9,
                delay: 0.12,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-4 text-balance font-display text-4xl sm:text-6xl lg:text-[4.25rem] font-semibold tracking-tight text-slate-50 leading-[1.03]"
            >
              Welcome to the world of{' '}
              <span className="italic font-normal text-amber-200">
                Naman Infinity
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.85,
                delay: 0.24,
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
                duration: 0.8,
                delay: 0.36,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-9 flex justify-center lg:justify-start"
            >
              <button
                type="button"
                onClick={scrollToAbout}
                className="inline-flex items-center gap-3 min-h-[44px] px-5 py-2.5 rounded-xl glass-panel-subtle text-sm font-medium text-slate-100 hover:text-amber-300 hover:border-amber-300/40 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                <span>Scroll to enter</span>
                <ArrowDown className="h-4 w-4 text-amber-300" />
              </button>
            </motion.div>
          </div>

          {/* Right: Suspended 3D Glass @naman.infinity Artifact */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.94, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
            transition={{
              duration: 0.95,
              delay: 0.18,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[320px] sm:max-w-[350px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-6 rounded-[40px] bg-gradient-to-tr from-amber-400/20 via-sky-300/10 to-transparent blur-2xl"
              />

              <TiltGlassCard maxTilt={10} className="p-5 sm:p-6">
                <div className="flex flex-col items-center text-center">
                  <div className="relative h-44 w-44 sm:h-52 sm:w-52 rounded-2xl p-1 bg-gradient-to-br from-amber-200/60 via-white/20 to-sky-300/40 shadow-2xl shadow-black/50">
                    <div className="h-full w-full overflow-hidden rounded-[13px] bg-slate-900 flex items-center justify-center">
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
