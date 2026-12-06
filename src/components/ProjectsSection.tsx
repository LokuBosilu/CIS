import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight, X } from 'lucide-react';
import { PROJECTS_LIST, ProjectItem } from '../data/chapterContent';

export const ProjectsSection: React.FC = () => {
  const [showAll, setShowAll] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!selectedProject) return;

    const rootEl = document.documentElement;
    const bodyEl = document.body;
    const prevRootOverflow = rootEl.style.overflow;
    const prevBodyOverflow = bodyEl.style.overflow;
    const prevBodyPaddingRight = bodyEl.style.paddingRight;
    const scrollbarWidth = window.innerWidth - rootEl.clientWidth;

    rootEl.style.overflow = 'hidden';
    bodyEl.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      bodyEl.style.paddingRight = `${scrollbarWidth}px`;
    }

    const winWithLenis = window as Window & {
      lenis?: { stop?: () => void; start?: () => void };
    };
    winWithLenis.lenis?.stop?.();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      rootEl.style.overflow = prevRootOverflow;
      bodyEl.style.overflow = prevBodyOverflow;
      bodyEl.style.paddingRight = prevBodyPaddingRight;
      winWithLenis.lenis?.start?.();
    };
  }, [selectedProject]);

  const visibleProjects = showAll ? PROJECTS_LIST : PROJECTS_LIST.slice(0, 3);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative z-10 w-full scroll-mt-20 sm:scroll-mt-24 px-5 sm:px-8 lg:px-10 pt-16 sm:pt-24 pb-8 md:pb-24 border-t border-[#DCEAF4]"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Section Heading */}
        <div className="flex items-baseline justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#0277BD]">
              Flagship Programmes
            </p>
            <h2
              id="projects-heading"
              className="mt-1.5 font-display font-bold tracking-[-0.025em] text-[#03253E] text-2xl sm:text-3xl lg:text-4xl"
            >
              Projects
            </h2>
          </div>
          <span className="hidden sm:inline font-mono text-xs text-[#4A6B85] whitespace-nowrap shrink-0">
            Workshops · Visits · Tournaments · Hackathons
          </span>
        </div>

        {/* Centered Responsive Project Cards (1/2/3 columns with centered trailing rows) */}
        <div
          data-testid="projects-cards-container"
          className="flex flex-wrap justify-center gap-6"
        >
          {visibleProjects.map((project) => {
            const hasFailed = failedImages[project.id];
            return (
              <article
                key={project.id}
                data-testid={`project-card-${project.id}`}
                className="w-full md:w-[calc((100%-1.5rem-1px)/2)] lg:w-[calc((100%-3rem-1px)/3)] flex flex-col rounded-xl border border-[#DCEAF4] bg-white/95 overflow-hidden shadow-xs transition-colors hover:border-[#009FE3]"
              >
                {/* Top Media Frame */}
                <div className="relative aspect-[16/10] w-full bg-[#EBF4FA] overflow-hidden border-b border-[#DCEAF4]">
                  {!hasFailed ? (
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({
                          ...prev,
                          [project.id]: true,
                        }))
                      }
                      className="w-full h-full object-cover object-center"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#EBF4FA] to-[#DCEAF4] flex items-center justify-center p-4">
                      <span className="font-display text-base font-bold text-[#03395E]">
                        {project.title}
                      </span>
                    </div>
                  )}
                </div>

                {/* Card Body */}
                <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between gap-5">
                  <div>
                    <p className="text-xs font-medium text-[#4A6B85]">
                      {project.edition}
                    </p>
                    <h3 className="mt-1 font-display text-lg sm:text-xl font-bold text-[#03253E]">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-[13px] sm:text-sm leading-relaxed text-[#1E3A52]">
                      {project.shortDescription}
                    </p>
                  </div>

                  {/* Bottom Row: Tag Pills & View Action matching wireframe */}
                  <div className="pt-3 border-t border-[#DCEAF4] flex items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {project.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="inline-block px-2.5 py-0.5 rounded-full border border-[#DCEAF4] bg-[#EBF4FA] text-[11px] font-medium text-[#0277BD] whitespace-nowrap"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1 text-xs sm:text-[13px] font-semibold text-[#03395E] hover:text-[#009FE3] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#009FE3] rounded-sm"
                    >
                      <span>View</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#009FE3]" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Centered "See all projects" button matching wireframe */}
        <div className="mt-8 sm:mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            aria-expanded={showAll}
            className="px-6 py-2.5 rounded-lg border border-[#DCEAF4] bg-white text-xs sm:text-sm font-semibold text-[#03395E] hover:border-[#009FE3] hover:text-[#0277BD] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#009FE3]"
          >
            {showAll ? 'Show featured 3 projects' : 'See all projects'}
          </button>
        </div>
      </div>

      {/* Project Detail Dialog Portaled to document.body above nav pill */}
      {selectedProject &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            data-testid="project-detail-overlay"
            role="presentation"
            onClick={(e) => {
              if (e.target === e.currentTarget) setSelectedProject(null);
            }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-[#02263F]/30 backdrop-blur-[2px] overscroll-contain"
          >
            <div
              data-testid="project-detail-dialog"
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              className="relative w-full max-w-xl max-h-[88dvh] overflow-y-auto overscroll-contain rounded-2xl border border-[#DCEAF4] bg-[#F6FAFD] shadow-2xl p-6 sm:p-7 text-[#03253E]"
            >
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#DCEAF4]">
                <div>
                  <p className="text-xs font-semibold text-[#0277BD]">
                    {selectedProject.edition}
                  </p>
                  <h3
                    id="project-modal-title"
                    className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#03253E]"
                  >
                    {selectedProject.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#DCEAF4] bg-white text-[#1E3A52] hover:text-[#03395E] hover:border-[#009FE3] transition-colors shrink-0 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-4 aspect-[16/9] w-full rounded-xl overflow-hidden border border-[#DCEAF4] bg-[#EBF4FA]">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#1E3A52]">
                {selectedProject.fullSummary}
              </p>

              <div className="mt-5 divide-y divide-[#DCEAF4] border-y border-[#DCEAF4]">
                {selectedProject.highlights.map((item) => (
                  <div key={item.label} className="py-3">
                    <h4 className="font-display text-xs font-semibold text-[#03395E]">
                      {item.label}
                    </h4>
                    <p className="mt-0.5 text-[13px] leading-relaxed text-[#1E3A52]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 rounded-full border border-[#DCEAF4] bg-[#EBF4FA] text-[11px] font-medium text-[#0277BD]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="px-4 py-2 rounded-lg bg-[#03395E] text-white text-xs sm:text-sm font-semibold hover:bg-[#02263F] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Close
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
};
