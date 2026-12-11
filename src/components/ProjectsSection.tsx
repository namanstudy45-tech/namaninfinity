import { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';
import { CinematicReveal } from './CinematicReveal';
import { PikooOsShowcaseArt } from './PikooOsShowcaseArt';
import { ClassSyncWhiteboard } from './ClassSyncWhiteboard';

function OpenToolsGraphic() {
  return (
    <div className="relative h-full w-full min-h-[210px] bg-gradient-to-br from-slate-900 via-[#121a2d] to-[#1a2236] p-6 flex flex-col justify-between overflow-hidden">
      <div className="flex items-center justify-between text-xs font-mono text-amber-300">
        <span>MIT Open Stack</span>
        <span>KLYVEN Research</span>
      </div>

      <svg
        viewBox="0 0 320 120"
        fill="none"
        aria-hidden="true"
        className="w-full h-28 my-2"
      >
        <path
          d="M58 60H126M194 60H262M160 28V44M160 76V92"
          stroke="#FBBF24"
          strokeOpacity="0.65"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        <rect
          x="14"
          y="40"
          width="68"
          height="40"
          rx="10"
          fill="#0F172A"
          stroke="#334155"
          strokeWidth="1.5"
        />
        <text
          x="48"
          y="64"
          textAnchor="middle"
          fill="#E2E8F0"
          fontSize="11"
          fontWeight="600"
        >
          CLI Core
        </text>
        <rect
          x="118"
          y="36"
          width="84"
          height="48"
          rx="12"
          fill="#FBBF24"
        />
        <text
          x="160"
          y="64"
          textAnchor="middle"
          fill="#0B101B"
          fontSize="12"
          fontWeight="700"
        >
          Open SDK
        </text>
        <rect
          x="238"
          y="40"
          width="68"
          height="40"
          rx="10"
          fill="#0F172A"
          stroke="#334155"
          strokeWidth="1.5"
        />
        <text
          x="272"
          y="64"
          textAnchor="middle"
          fill="#E2E8F0"
          fontSize="11"
          fontWeight="600"
        >
          AI Hooks
        </text>
      </svg>

      <div className="flex items-center justify-between text-xs text-slate-400">
        <span>Modular Libraries</span>
        <span>Community Ready</span>
      </div>
    </div>
  );
}

function renderProjectVisual(projectId: string, compact = false) {
  if (projectId === 'pikoo-os') {
    return <PikooOsShowcaseArt compact={compact} />;
  }
  if (projectId === 'classsync') {
    return <ClassSyncWhiteboard compact={compact} />;
  }
  return <OpenToolsGraphic />;
}

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  const flagship = PROJECTS.find((p) => p.featured);
  const secondary = PROJECTS.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 py-20 sm:py-28"
    >
      <CinematicReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-amber-300">
            Projects Working On
          </p>
          <h2 className="mt-2 text-balance font-display text-3xl sm:text-5xl font-semibold tracking-tight text-slate-50 leading-[1.1]">
            Built inside the{' '}
            <span className="italic font-normal text-amber-200">KLYVEN</span>{' '}
            ecosystem.
          </h2>
        </div>
        <p className="max-w-sm text-sm text-slate-400 leading-relaxed">
          Focused systems engineered to feel natural in everyday life—from an
          AI-native desktop environment to classroom tools and open research.
        </p>
      </CinematicReveal>

      {/* Flagship Project — Beautiful Typographic Showcase for Pikoo OS */}
      {flagship && (
        <CinematicReveal delay={0.08} className="mt-12">
          <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#0f1626]/80 backdrop-blur-xl">
            <div className="relative w-full overflow-hidden">
              <PikooOsShowcaseArt />

              <div className="border-t border-white/10 px-6 py-6 sm:px-10 sm:py-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6 bg-[#0b101b]/50">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold text-amber-300">
                    {flagship.category} · {flagship.status}
                  </p>
                  <p className="mt-2 text-sm sm:text-base text-slate-200 leading-relaxed">
                    {flagship.summary}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(flagship)}
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-xs sm:text-sm font-semibold text-[#0b101b] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-end"
                >
                  <span>Explore Pikoo OS</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* 3-Column Architectural Highlights Strip */}
            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10 border-t border-white/10">
              {flagship.architecturePoints.map((pt, i) => (
                <div key={pt} className="p-5 sm:p-6">
                  <span className="font-mono text-xs text-amber-300/80 tabular-nums">
                    0{i + 1}
                  </span>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {pt}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </CinematicReveal>
      )}

      {/* Additional KLYVEN Initiatives */}
      <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-10">
        {secondary.map((project, idx) => (
          <CinematicReveal key={project.id} delay={idx * 0.1}>
            <article className="group h-full flex flex-col justify-between">
              <div>
                <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 mb-6">
                  {renderProjectVisual(project.id, true)}
                </div>

                <p className="text-xs font-semibold text-amber-300">
                  {project.category} · {project.status}
                </p>
                <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold text-slate-50">
                  {project.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-slate-400">
                  {project.tagline}
                </p>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-300">
                  {project.summary}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-4">
                <span className="text-xs text-slate-400">{project.role}</span>
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-1 min-h-[38px] px-3.5 py-1.5 rounded-xl border border-white/15 bg-slate-900/70 text-xs font-semibold text-slate-100 hover:text-amber-300 hover:border-amber-300/40 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Details</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          </CinematicReveal>
        ))}
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#060911]/80 backdrop-blur-md p-4"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="glass-panel w-full max-w-2xl rounded-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-amber-300">
                  {selectedProject.category} · {selectedProject.status}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-slate-50"
                >
                  {selectedProject.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-slate-300">
                  {selectedProject.tagline}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-slate-900/70 text-slate-100 hover:bg-slate-800 hover:text-amber-300 transition-colors shrink-0 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/10">
              {renderProjectVisual(selectedProject.id, true)}
            </div>

            <p className="mt-5 text-sm sm:text-base leading-relaxed text-slate-200">
              {selectedProject.summary}
            </p>

            <div className="mt-6 pt-5 border-t border-white/10">
              <h4 className="font-sans text-sm font-semibold text-slate-50">
                Key Architecture &amp; Focus
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-slate-300">
                {selectedProject.architecturePoints.map((point) => (
                  <li key={point}>· {point}</li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs font-medium text-slate-400">
                Role: {selectedProject.role}
              </span>
              <a
                href="https://klyven.qzz.io"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-xs font-semibold text-[#0b101b] transition-colors"
              >
                <span>View on KLYVEN</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
