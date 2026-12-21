import { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { Project } from '../types/portfolio';
import { ProjectCardVisual } from './ProjectCardVisual';

interface CaseStudyDrawerProps {
  project: Project | null;
  onClose: () => void;
  onFilterTech: (tech: string) => void;
}

export function CaseStudyDrawer({
  project,
  onClose,
  onFilterTech,
}: CaseStudyDrawerProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={onClose}
    >
      <div
        className="relative flex h-full w-full max-w-2xl flex-col overflow-y-auto border-l border-white/10 bg-[#0A0A0A]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-white/10 bg-[#0A0A0A]/95 px-4 py-3.5 backdrop-blur-md sm:px-6 sm:py-4">
          <div className="flex min-w-0 items-center gap-2 truncate font-mono text-[11px] text-[#9CA3AF] tabular-nums sm:text-xs">
            <span className="shrink-0">{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="shrink-0">{project.year}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{project.role}</span>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="flex h-9 w-9 items-center justify-center border border-white/15 text-[#D4D4D8] transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Cover visual */}
        <ProjectCardVisual project={project} className="aspect-[16/9] w-full border-b border-white/10" />

        {/* Content body */}
        <div className="flex flex-col gap-7 p-4 sm:gap-8 sm:p-8">
          <div>
            <h2
              id="case-study-title"
              className="font-display text-2xl font-bold tracking-tight text-white sm:text-4xl"
            >
              {project.title}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#A1A1AA]">
              {project.summary}
            </p>

            {/* Primary Links */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2 text-xs font-semibold text-[#080808] transition-colors hover:bg-[#E5E7EB]"
                >
                  Live preview
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-5 py-2 text-xs font-semibold text-white transition-colors hover:border-white/40 hover:bg-white/5"
                >
                  Source code
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>

          {/* Outcomes strip */}
          {project.outcomes.length > 0 && (
            <div className="grid grid-cols-1 divide-y divide-white/10 border-y border-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {project.outcomes.map((outcome) => (
                <div key={outcome.label} className="py-4 sm:px-4 sm:first:pl-0 sm:last:pr-0">
                  <div className="font-display text-2xl font-bold text-white tabular-nums">
                    {outcome.value}
                  </div>
                  <div className="mt-1 text-xs text-[#9CA3AF]">{outcome.label}</div>
                </div>
              ))}
            </div>
          )}

          {/* Problem */}
          <section className="space-y-2.5">
            <h3 className="font-display text-base font-semibold text-white">
              The Problem
            </h3>
            <p className="text-[15px] leading-relaxed text-[#A1A1AA] max-w-[65ch]">
              {project.problem}
            </p>
          </section>

          {/* Architecture */}
          <section className="space-y-2.5">
            <h3 className="font-display text-base font-semibold text-white">
              System Architecture
            </h3>
            <p className="text-[15px] leading-relaxed text-[#A1A1AA] max-w-[65ch]">
              {project.architecture}
            </p>
          </section>

          {/* Highlights */}
          {project.highlights.length > 0 && (
            <section className="space-y-3">
              <h3 className="font-display text-base font-semibold text-white">
                Key Engineering Decisions
              </h3>
              <ul className="space-y-2.5 text-[15px] leading-relaxed text-[#A1A1AA]">
                {project.highlights.map((item, idx) => (
                  <li key={idx} className="flex gap-3">
                    <span className="mt-1.5 font-mono text-xs text-[#FF3B30] tabular-nums shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Stack */}
          <section className="space-y-3 border-t border-white/10 pt-6">
            <h3 className="font-display text-sm font-semibold text-white">
              Technologies Used
            </h3>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[#A1A1AA]">
              {project.stack.map((tech) => (
                <button
                  key={tech}
                  type="button"
                  onClick={() => {
                    onFilterTech(tech);
                    onClose();
                  }}
                  className="font-mono text-xs text-[#D4D4D8] underline underline-offset-4 decoration-white/20 transition-colors hover:text-white hover:decoration-[#FF3B30] cursor-pointer"
                >
                  {tech}
                </button>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
