import { useState } from 'react';
import { Project } from '../types/portfolio';

interface ProjectCardVisualProps {
  project: Project;
  className?: string;
}

export function ProjectCardVisual({ project, className = 'aspect-[16/9]' }: ProjectCardVisualProps) {
  const [imgError, setImgError] = useState(false);

  if (project.imageUrl && !imgError) {
    return (
      <div className={`relative overflow-hidden bg-[#0D0D0D] ${className}`}>
        <img
          src={project.imageUrl}
          alt={`${project.title} project preview`}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/60 via-transparent to-transparent" />
      </div>
    );
  }

  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden bg-[#0C0C0C] p-6 ${className}`}
      style={{
        backgroundImage:
          'linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)',
        backgroundSize: '36px 36px',
      }}
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs tracking-wider text-white/45 tabular-nums">
          {project.accentCode || project.year}
        </span>
        <span className="h-1.5 w-1.5 rounded-full bg-[#FF3B30]" aria-hidden="true" />
      </div>
      <div className="relative z-10 flex items-end justify-between gap-4">
        <div className="font-display text-3xl font-bold tracking-tight text-white/90 sm:text-4xl">
          {project.title}
        </div>
        <div className="font-mono text-xs text-white/50 tabular-nums">{project.year}</div>
      </div>
      {/* Subtle geometric accent curve mirroring editorial hardware diagrams */}
      <svg
        viewBox="0 0 320 120"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M 0 92 C 80 92, 110 38, 195 44 C 245 48, 275 22, 320 26"
          fill="none"
          stroke="#FF3B30"
          strokeWidth="1.2"
          strokeOpacity="0.6"
        />
        <path
          d="M 0 105 C 95 96, 130 62, 225 68 C 265 71, 290 48, 320 50"
          fill="none"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}
