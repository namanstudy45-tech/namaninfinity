import { motion, useScroll, useSpring } from 'motion/react';
import { SakuraBokehBackground } from './components/SakuraBokehBackground';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutAndSkillsSection } from './components/AboutAndSkillsSection';
import { AchievementsSection } from './components/AchievementsSection';
import { KlyvenShowcaseSection } from './components/KlyvenShowcaseSection';
import { ProjectsSection } from './components/ProjectsSection';
import { TeamGratitudeSection } from './components/TeamGratitudeSection';
import { AskNamanSection } from './components/AskNamanSection';
import { CinemaMarqueeDivider } from './components/CinemaMarqueeDivider';
import { SeoHead } from './components/SeoHead';
import { PROFILE } from './data/portfolioData';

export default function App() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#0b101b] text-slate-100">
      <SeoHead />
      {/* Cinematic twilight scroll progress hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress }}
        className="fixed top-0 left-0 right-0 z-50 h-[2px] origin-left bg-gradient-to-r from-amber-200 via-amber-400 to-sky-300"
      />

      <SakuraBokehBackground />
      <Navbar />

      <main>
        <HeroSection />
        <CinemaMarqueeDivider />
        <AboutAndSkillsSection />
        <AchievementsSection />
        <KlyvenShowcaseSection />
        <ProjectsSection />
        <TeamGratitudeSection />
        <AskNamanSection />
      </main>

      <footer className="relative z-10 border-t border-white/10 bg-[#0b101b]/80 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {PROFILE.name} ({PROFILE.handle}) ·
            Founder of KLYVEN
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <a
              href={PROFILE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-amber-300 transition-colors"
            >
              Instagram
            </a>
            <a
              href={PROFILE.xUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-amber-300 transition-colors"
            >
              X ({PROFILE.xHandle})
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="hover:text-amber-300 transition-colors"
            >
              Email
            </a>
            <a
              href={PROFILE.klyvenUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-amber-300 transition-colors"
            >
              KLYVEN
            </a>
            <a
              href="#top"
              className="hover:text-amber-300 transition-colors"
            >
              Back to top
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
