import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Github,
  Globe,
  Linkedin,
  Mail,
  Phone,
  Send,
  X,
} from 'lucide-react';
import { CaseStudyDrawer } from './components/CaseStudyDrawer';
import { DotGlobe } from './components/DotGlobe';
import { GitHubGraph } from './components/GitHubGraph';
import { Navbar } from './components/Navbar';
import { ProjectCardVisual } from './components/ProjectCardVisual';
import { ResumeModal, ResumeSheetContent } from './components/ResumeModal';
import { StackIcon } from './components/StackIcon';
import { ToastStack } from './components/Toast';
import { WritingsPage } from './components/WritingsPage';
import { PortfolioProvider, usePortfolio } from './context/PortfolioContext';
import { GlobePin, Project, ProjectCategory, TimelineType } from './types/portfolio';

const PORTFOLIO_SECTION_PATHS = new Set(['projects', 'experience', 'contact']);

function parseRouteFromLocation(): {
  page: 'portfolio' | 'writings';
  articleId: string | null;
  sectionId: string | null;
} {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  if (path === '/writings') {
    return { page: 'writings', articleId: null, sectionId: null };
  }
  if (path.startsWith('/writings/')) {
    const id = decodeURIComponent(path.slice('/writings/'.length));
    return { page: 'writings', articleId: id || null, sectionId: null };
  }
  const slug = path.slice(1);
  if (PORTFOLIO_SECTION_PATHS.has(slug)) {
    return { page: 'portfolio', articleId: null, sectionId: slug };
  }
  return { page: 'portfolio', articleId: null, sectionId: null };
}

function PortfolioShell() {
  const { data, addInquiry, notify } = usePortfolio();
  const { profile, globePins, stack, projects, timeline, certifications, skillGroups } = data;

  const initialRoute = parseRouteFromLocation();
  const [activePage, setActivePage] = useState<'portfolio' | 'writings'>(initialRoute.page);
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(initialRoute.articleId);

  const [categoryFilter, setCategoryFilter] = useState<'All' | ProjectCategory>('All');
  const [techFilter, setTechFilter] = useState<string | null>(null);
  const [timelineFilter, setTimelineFilter] = useState<'All' | TimelineType>('All');

  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  // Contact form state
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactError, setContactError] = useState('');
  const [contactSending, setContactSending] = useState(false);
  const [contactSent, setContactSent] = useState(false);

  const scrollTo = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  useEffect(() => {
    if (initialRoute.page === 'portfolio' && initialRoute.sectionId) {
      const targetSection = initialRoute.sectionId;
      window.setTimeout(() => scrollTo(targetSection), 50);
    }
    const syncRoute = () => {
      const next = parseRouteFromLocation();
      setActivePage(next.page);
      setSelectedArticleId(next.articleId);
      if (next.page === 'portfolio' && next.sectionId) {
        const targetSection = next.sectionId;
        window.setTimeout(() => scrollTo(targetSection), 20);
      }
    };
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
    };
  }, [initialRoute.page, initialRoute.sectionId, scrollTo]);

  const navigateToPortfolio = useCallback(
    (sectionId?: string) => {
      const targetPath = sectionId ? `/${sectionId}` : '/';
      if (window.location.pathname !== targetPath || window.location.hash) {
        window.history.pushState(null, '', targetPath);
      }
      setActivePage('portfolio');
      setSelectedArticleId(null);
      window.setTimeout(() => {
        if (sectionId) {
          scrollTo(sectionId);
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 20);
    },
    [scrollTo]
  );

  const navigateToWritings = useCallback((articleId: string | null = null) => {
    const targetPath = articleId ? `/writings/${encodeURIComponent(articleId)}` : '/writings';
    if (window.location.pathname !== targetPath || window.location.hash) {
      window.history.pushState(null, '', targetPath);
    }
    setActivePage('writings');
    setSelectedArticleId(articleId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectPin = (pin: GlobePin) => {
    if (pin.projectId) {
      const match = projects.find((p) => p.id === pin.projectId);
      if (match) {
        setActiveProject(match);
        return;
      }
    }
    notify(`${pin.title} — ${pin.subtitle}`);
  };

  const handleStackClick = (techName: string) => {
    const next = techFilter === techName ? null : techName;
    setTechFilter(next);
    if (next) {
      setCategoryFilter('All');
      scrollTo('projects');
    }
  };

  const filteredProjects = useMemo(() => {
    return projects.filter((proj) => {
      const matchesCat = categoryFilter === 'All' || proj.category === categoryFilter;
      const matchesTech =
        !techFilter ||
        proj.stack.some(
          (s) =>
            s.toLowerCase() === techFilter.toLowerCase() ||
            s.toLowerCase().includes(techFilter.toLowerCase())
        );
      return matchesCat && matchesTech;
    });
  }, [projects, categoryFilter, techFilter]);

  const filteredTimeline = useMemo(() => {
    if (timelineFilter === 'All') return timeline;
    return timeline.filter((t) => t.type === timelineFilter);
  }, [timeline, timelineFilter]);

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setContactError('');
    if (!contactName.trim() || !contactEmail.trim() || !contactMessage.trim()) {
      setContactError('Please complete your name, email, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail.trim())) {
      setContactError('Please enter a valid email address.');
      return;
    }

    setContactSending(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: contactName.trim(),
          email: contactEmail.trim(),
          message: contactMessage.trim(),
        }),
      });

      let payload: { ok?: boolean; message?: string } | null = null;
      try {
        payload = (await response.json()) as { ok?: boolean; message?: string };
      } catch {
        payload = null;
      }

      if (!response.ok || !payload?.ok) {
        throw new Error(
          payload?.message || `Could not send right now. You can email directly at ${profile.email}.`
        );
      }

      addInquiry({
        name: contactName.trim(),
        email: contactEmail.trim(),
        message: contactMessage.trim(),
      });
      setContactName('');
      setContactEmail('');
      setContactMessage('');
      setContactSent(true);
      window.setTimeout(() => setContactSent(false), 4500);
    } catch (err) {
      setContactError(
        err instanceof Error && err.message
          ? err.message
          : `Could not send right now. You can email directly at ${profile.email}.`
      );
    } finally {
      setContactSending(false);
    }
  };

  return (
    <div id="top" className="min-h-screen bg-[#080808] text-[#F5F5F5]">
      <Navbar
        activePage={activePage}
        onNavigatePortfolio={navigateToPortfolio}
        onNavigateWritings={() => navigateToWritings(null)}
        onOpenResume={() => setResumeOpen(true)}
      />

      {activePage === 'writings' ? (
        <WritingsPage
          selectedArticleId={selectedArticleId}
          onSelectArticle={(id) => navigateToWritings(id)}
          onBackToPortfolio={() => navigateToPortfolio()}
        />
      ) : (
        <main className="no-print">
        {/* HERO SPLIT — directly echoing attached obsidian screenshot */}
        <section className="hero-subtle-grid relative border-b border-white/10">
          <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 sm:py-16 lg:px-10 lg:py-20">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
              {/* Left typography column */}
              <div className="flex flex-col items-start lg:col-span-6">
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono tracking-wide text-[#9CA3AF] sm:text-xs">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#FF3B30]" aria-hidden="true" />
                  <span>{profile.kicker}</span>
                </div>

                {/* Iconic giant wordmark with vermilion dot */}
                <h1 className="mt-4 font-display text-[clamp(3.25rem,14vw,6.75rem)] font-bold leading-[0.94] tracking-[-0.04em] text-white sm:mt-5">
                  <span className="text-[#FF3B30]">.</span>
                  {profile.wordmark || 'anand'}
                </h1>

                <p className="mt-4 max-w-xl font-display text-[clamp(1.45rem,5.2vw,2.4rem)] font-semibold leading-[1.16] tracking-[-0.025em] text-white text-balance sm:mt-5">
                  {profile.headline}
                </p>

                <p className="mt-4 max-w-[54ch] text-[15px] leading-[1.65] text-[#A1A1AA] sm:mt-5 sm:text-base">
                  {profile.bio}
                </p>

                {/* Primary & secondary CTAs matching white pill + dark outlined pill */}
                <div className="mt-7 flex w-full flex-wrap items-center gap-3 sm:mt-8 sm:w-auto sm:gap-3.5">
                  <button
                    type="button"
                    onClick={() => scrollTo('projects')}
                    className="inline-flex flex-1 items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#080808] whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:bg-[#E5E7EB] sm:flex-initial sm:px-6"
                  >
                    View projects
                  </button>
                  <button
                    type="button"
                    onClick={() => setResumeOpen(true)}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-white/20 bg-transparent px-5 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:border-white/40 hover:bg-white/5 sm:flex-initial sm:px-6"
                  >
                    Resume preview
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                {/* Single-line quiet stat summary echoing bottom left hero row */}
                <div className="mt-7 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs sm:mt-9 sm:gap-x-3 sm:text-sm">
                  <span className="font-mono font-medium text-white tabular-nums">
                    {profile.primaryStat}
                  </span>
                  <span className="text-[#52525B]" aria-hidden="true">·</span>
                  <span className="font-mono font-medium text-white tabular-nums">
                    {profile.secondaryStat}
                  </span>
                  <span className="font-mono text-[#71717A] sm:ml-1">
                    {profile.availabilityStat}
                  </span>
                </div>
              </div>

              {/* Right interactive 3D dot-matrix globe */}
              <div className="lg:col-span-6">
                <DotGlobe
                  pins={globePins}
                  onSelectPin={handleSelectPin}
                  onDiscoverClick={() => scrollTo('projects')}
                />
              </div>
            </div>
          </div>

          {/* Section header bridge echoing "BACKED BY BUILDERS & RESEARCHERS AT" */}
          <div className="flex items-center justify-center gap-2 border-t border-white/10 px-4 py-3.5 text-center font-mono text-[10px] tracking-[0.1em] text-[#9CA3AF] sm:px-6 sm:py-4 sm:text-[11px] sm:tracking-[0.14em]">
            <span className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF3B30]" aria-hidden="true" />
            <span>CORE TECHNOLOGIES &amp; INFRASTRUCTURE</span>
          </div>
        </section>

        {/* ICONIC 8-COLUMN HAIRLINE-BORDERED TECH STACK GRID */}
        <section
          aria-label="Core technologies and infrastructure"
          className="border-b border-white/10 bg-[#0A0A0A]"
        >
          <div className="mx-auto max-w-[1440px]">
            <div className="grid grid-cols-2 gap-px bg-white/10 sm:grid-cols-4 lg:grid-cols-8">
              {stack.map((item) => {
                const isActive = techFilter === item.name;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleStackClick(item.name)}
                    title={`${item.name} — ${item.note} (Click to filter projects)`}
                    className={`group flex h-[86px] flex-col items-center justify-center gap-2 px-3 text-center transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF3B30] sm:h-[104px] sm:gap-2.5 sm:px-4 lg:h-[112px] lg:gap-3 ${
                      isActive
                        ? 'bg-[#171717] text-white'
                        : 'bg-[#0A0A0A] text-[#A1A1AA] hover:bg-[#121212] hover:text-white'
                    }`}
                  >
                    <StackIcon
                      iconKey={item.iconKey}
                      className={`h-5 w-5 transition-transform duration-150 group-hover:-translate-y-0.5 sm:h-6 sm:w-6 ${
                        isActive ? 'text-[#FF3B30]' : 'text-[#D4D4D8] group-hover:text-white'
                      }`}
                    />
                    <span className="font-mono text-[11px] tracking-wide whitespace-nowrap">
                      {item.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* FEATURED PROJECTS & CASE STUDIES */}
        <section id="projects" className="scroll-mt-24 border-b border-white/10 py-14 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
            <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
              <div>
                <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Selected Projects
                </h2>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#9CA3AF]">
                  Production systems, full-stack products, and open-source developer tools. Select any card to read the full case study.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {(['All', 'Full-Stack', 'Systems', 'Open Source'] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategoryFilter(cat)}
                    className={`px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                      categoryFilter === cat
                        ? 'bg-white text-[#080808]'
                        : 'border border-white/15 text-[#A1A1AA] hover:border-white/30 hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {techFilter && (
              <div className="mt-5 flex items-center gap-3 text-xs text-[#A1A1AA]">
                <span>
                  Filtered by technology:{' '}
                  <strong className="font-mono text-white">{techFilter}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => setTechFilter(null)}
                  className="inline-flex items-center gap-1 font-medium text-[#FF3B30] hover:underline cursor-pointer"
                >
                  <X className="h-3 w-3" />
                  Clear filter
                </button>
              </div>
            )}

            {filteredProjects.length === 0 ? (
              <div className="mt-10 border border-white/10 bg-[#0D0D0D] px-6 py-16 text-center">
                <p className="text-sm text-[#A1A1AA]">
                  No projects match the current category and technology filter.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setCategoryFilter('All');
                    setTechFilter(null);
                  }}
                  className="mt-4 rounded-full bg-white px-5 py-2 text-xs font-semibold text-[#080808] cursor-pointer hover:bg-[#E5E7EB]"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <div
                className={`mt-10 grid grid-cols-1 gap-px bg-white/10 md:grid-cols-2 ${
                  filteredProjects.length >= 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-2'
                }`}
              >
                {filteredProjects.map((project) => (
                  <article
                    key={project.id}
                    className="group flex flex-col bg-[#0B0B0B] transition-colors duration-150 hover:bg-[#101010]"
                  >
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="flex flex-1 flex-col text-left focus-visible:outline-2 focus-visible:outline-[#FF3B30] cursor-pointer"
                    >
                      <ProjectCardVisual
                        project={project}
                        className="aspect-[16/10] w-full border-b border-white/10"
                      />
                      <div className="flex flex-1 flex-col p-4 pb-3.5 sm:p-6 sm:pb-4">
                        <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[#9CA3AF] tabular-nums">
                          <span>
                            {project.category} · {project.year}
                          </span>
                          <ArrowUpRight
                            className="h-4 w-4 text-[#71717A] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                            aria-hidden="true"
                          />
                        </div>

                        <h3 className="mt-2.5 font-display text-xl font-bold tracking-tight text-white sm:mt-3 sm:text-2xl">
                          {project.title}
                        </h3>
                        <p className="mt-2 flex-1 text-sm leading-relaxed text-[#A1A1AA] sm:mt-2.5">
                          {project.summary}
                        </p>

                        {/* Clean unboxed outcomes + stack line */}
                        <div className="mt-5 flex items-baseline justify-between gap-4 border-t border-white/10 pt-3.5 sm:mt-6 sm:pt-4">
                          <span className="truncate font-mono text-[11px] text-[#71717A]">
                            {project.stack.slice(0, 3).join(' · ')}
                          </span>
                          {project.outcomes[0] && (
                            <span className="shrink-0 font-mono text-xs font-medium text-white tabular-nums">
                              {project.outcomes[0].value}{' '}
                              <span className="text-[#71717A] font-normal">
                                {project.outcomes[0].label.toLowerCase().split(' ')[0]}
                              </span>
                            </span>
                          )}
                        </div>
                      </div>
                    </button>

                    {/* Direct repository & live links */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-4 py-3 text-xs sm:px-6 sm:py-3.5">
                      <div className="flex flex-wrap items-center gap-4">
                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#D4D4D8] transition-colors hover:text-white"
                          >
                            <Github className="h-3.5 w-3.5 text-[#9CA3AF]" aria-hidden="true" />
                            <span>GitHub</span>
                            <ArrowUpRight className="h-3 w-3 text-[#71717A]" aria-hidden="true" />
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 font-mono text-[11px] text-[#FF3B30] transition-colors hover:underline"
                          >
                            <span>Live</span>
                            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="font-mono text-[11px] text-[#9CA3AF] transition-colors hover:text-white cursor-pointer"
                      >
                        Case study →
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* LIVE GITHUB CONTRIBUTION GRAPH */}
        {profile.socials.github && <GitHubGraph githubUrl={profile.socials.github} />}

        {/* EXPERIENCE & EDUCATION TIMELINE */}
        <section id="experience" className="scroll-mt-24 border-b border-white/10 py-14 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
            <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
              <div>
                <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Experience &amp; Education
                </h2>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#9CA3AF]">
                  Engineering roles building distributed backends, merchant tooling, and high-throughput web interfaces.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {(['All', 'Experience', 'Education'] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTimelineFilter(t)}
                    className={`px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                      timelineFilter === t
                        ? 'bg-white text-[#080808]'
                        : 'border border-white/15 text-[#A1A1AA] hover:border-white/30 hover:text-white'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="divide-y divide-white/10 border-b border-white/10">
              {filteredTimeline.map((entry) => (
                <div
                  key={entry.id}
                  className="grid grid-cols-1 gap-3.5 py-7 sm:gap-4 sm:py-9 md:grid-cols-12 md:gap-8"
                >
                  <div className="md:col-span-3">
                    <div className="font-mono text-xs font-medium text-white tabular-nums">
                      {entry.period}
                    </div>
                    <div className="mt-1 text-xs text-[#71717A]">
                      {entry.type} · {entry.location}
                    </div>
                    {entry.scoreLabel && (
                      <div className="mt-1 font-mono text-xs text-[#D4D4D8] tabular-nums">
                        {entry.scoreLabel}
                      </div>
                    )}
                  </div>
                  <div className="md:col-span-9">
                    <h3 className="font-display text-lg font-bold tracking-tight text-white sm:text-xl">
                      {entry.title}{' '}
                      <span className="font-medium text-[#9CA3AF]">
                        · {entry.organization}
                      </span>
                    </h3>
                    {entry.techUsed && (
                      <div className="mt-1.5 font-mono text-[11px] text-[#71717A]">
                        {entry.techUsed}
                      </div>
                    )}
                    <p className="mt-2.5 max-w-[68ch] text-sm leading-relaxed text-[#A1A1AA]">
                      {entry.summary}
                    </p>
                    {entry.bullets.length > 0 && (
                      <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#C4C4CC] max-w-[70ch]">
                        {entry.bullets.map((bullet, idx) => (
                          <li key={idx} className="flex gap-3">
                            <span className="mt-0.5 font-mono text-xs text-[#FF3B30]">–</span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Certifications & Technical Profile */}
            {(certifications.length > 0 || skillGroups.length > 0) && (
              <div className="mt-10 grid grid-cols-1 gap-8 sm:mt-14 sm:gap-10 lg:grid-cols-12 lg:gap-8">
                <div className="lg:col-span-6">
                  <div className="border-b border-white/10 pb-3">
                    <h3 className="font-display text-lg font-bold tracking-tight text-white">
                      Certifications &amp; Achievements
                    </h3>
                  </div>
                  <div className="divide-y divide-white/10 border-b border-white/10">
                    {certifications.map((cert) => (
                      <div key={cert.id} className="py-4">
                        <div className="font-mono text-[11px] text-[#9CA3AF]">
                          {cert.issuer} · {cert.highlight}
                        </div>
                        <p className="mt-1 text-sm leading-relaxed text-[#E5E7EB]">
                          {cert.title}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <div className="border-b border-white/10 pb-3">
                    <h3 className="font-display text-lg font-bold tracking-tight text-white">
                      Skills &amp; Coursework
                    </h3>
                  </div>
                  <div className="divide-y divide-white/10 border-b border-white/10">
                    {skillGroups.map((group) => (
                      <div
                        key={group.label}
                        className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-12 sm:gap-4"
                      >
                        <div className="font-mono text-xs text-[#9CA3AF] sm:col-span-4">
                          {group.label}
                        </div>
                        <div className="text-sm text-[#E5E7EB] sm:col-span-8">
                          {group.items}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="scroll-mt-24 py-14 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">
                <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
                  Let&apos;s build something dependable.
                </h2>
                <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#A1A1AA]">
                  Open to entry-level / fresher Software Engineer, Backend, and Full-Stack roles, new-grad opportunities, or open-source collaborations.
                </p>

                <div className="mt-8 space-y-3 border-t border-white/10 pt-6 text-sm">
                  <a
                    href={`mailto:${profile.email}`}
                    className="flex items-center gap-3 text-[#D4D4D8] transition-colors hover:text-white"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#FF3B30]" aria-hidden="true" />
                    <span className="truncate font-mono text-xs">{profile.email}</span>
                  </a>
                  {profile.phone && (
                    <a
                      href={`tel:${profile.phone}`}
                      className="flex items-center gap-3 text-[#D4D4D8] transition-colors hover:text-white"
                    >
                      <Phone className="h-4 w-4 shrink-0 text-[#9CA3AF]" aria-hidden="true" />
                      <span className="font-mono text-xs">{profile.phone}</span>
                    </a>
                  )}
                  {profile.socials.github && (
                    <a
                      href={profile.socials.github}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-3 text-[#D4D4D8] transition-colors hover:text-white"
                    >
                      <Github className="h-4 w-4 shrink-0 text-[#9CA3AF]" aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                  )}
                  {profile.socials.linkedin && (
                    <a
                      href={profile.socials.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-3 text-[#D4D4D8] transition-colors hover:text-white"
                    >
                      <Linkedin className="h-4 w-4 shrink-0 text-[#9CA3AF]" aria-hidden="true" />
                      <span>LinkedIn</span>
                    </a>
                  )}
                  {profile.socials.leetcode && (
                    <a
                      href={profile.socials.leetcode}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-3 text-[#D4D4D8] transition-colors hover:text-white"
                    >
                      <Code2 className="h-4 w-4 shrink-0 text-[#9CA3AF]" aria-hidden="true" />
                      <span>LeetCode</span>
                    </a>
                  )}
                  {profile.socials.website && (
                    <a
                      href={profile.socials.website}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-3 text-[#D4D4D8] transition-colors hover:text-white"
                    >
                      <Globe className="h-4 w-4 shrink-0 text-[#9CA3AF]" aria-hidden="true" />
                      <span>{profile.socials.website.replace(/^https?:\/\//, '').replace(/\/+$/, '')}</span>
                    </a>
                  )}
                </div>
              </div>

              <form
                onSubmit={handleContactSubmit}
                className="border border-white/10 bg-[#0D0D0D] p-5 sm:p-8 lg:col-span-7"
                noValidate
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="mb-1.5 block text-xs font-medium text-[#A1A1AA]">
                      Your name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Alex Rivera"
                      className="w-full border border-white/15 bg-[#080808] px-3.5 py-2.5 text-base text-white placeholder-[#52525B] focus:border-white/40 focus:outline-none sm:text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="mb-1.5 block text-xs font-medium text-[#A1A1AA]">
                      Email address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="alex@company.com"
                      className="w-full border border-white/15 bg-[#080808] px-3.5 py-2.5 text-base text-white placeholder-[#52525B] focus:border-white/40 focus:outline-none sm:text-sm"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label htmlFor="contact-message" className="mb-1.5 block text-xs font-medium text-[#A1A1AA]">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    placeholder="Share a quick note about the role, project, or timeline..."
                    className="min-h-[120px] w-full border border-white/15 bg-[#080808] px-3.5 py-2.5 text-base text-white placeholder-[#52525B] focus:border-white/40 focus:outline-none sm:text-sm"
                  />
                </div>

                {contactError && (
                  <p className="mt-3 text-xs text-[#FF3B30]">{contactError}</p>
                )}

                <div className="mt-6 flex flex-col items-stretch justify-between gap-4 sm:flex-row sm:flex-wrap sm:items-center">
                  <span className="break-all font-mono text-[11px] text-[#71717A]">
                    Direct email · replies via {profile.email}
                  </span>
                  <button
                    type="submit"
                    disabled={contactSending}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-semibold text-[#080808] cursor-pointer transition-colors hover:bg-[#E5E7EB] disabled:opacity-60 disabled:cursor-not-allowed sm:py-2.5"
                  >
                    {contactSending ? (
                      <>Sending...</>
                    ) : contactSent ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        Sent
                      </>
                    ) : (
                      <>
                        <Send className="h-3.5 w-3.5" />
                        Send message
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>
      )}

      {/* Quiet minimal footer */}
      <footer className="no-print border-t border-white/10 bg-[#080808]">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-4 px-4 py-7 text-xs text-[#71717A] sm:flex-row sm:items-center sm:px-6 sm:py-8 lg:px-10">
          <div className="flex items-center gap-2">
            <span className="font-display text-sm font-bold text-white">
              <span className="text-[#FF3B30]">.</span>
              {profile.wordmark || 'anand'}
            </span>
            <span aria-hidden="true">·</span>
            <span>© {new Date().getFullYear()} {profile.name}</span>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <button type="button" onClick={() => navigateToPortfolio('projects')} className="hover:text-white cursor-pointer">
              Projects
            </button>
            <button type="button" onClick={() => navigateToPortfolio('experience')} className="hover:text-white cursor-pointer">
              Experience
            </button>
            <button type="button" onClick={() => navigateToWritings(null)} className="hover:text-white cursor-pointer">
              My Writings
            </button>
            <button type="button" onClick={() => setResumeOpen(true)} className="hover:text-white cursor-pointer">
              Resume
            </button>
          </div>
        </div>
      </footer>

      {/* Modals & Drawers */}
      <CaseStudyDrawer
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onFilterTech={(tech) => handleStackClick(tech)}
      />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />

      <ToastStack />

      {/* Dedicated clean white print target for window.print() */}
      <div id="print-resume-portal" className="hidden print:block">
        <ResumeSheetContent data={data} paperMode />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <PortfolioProvider>
      <PortfolioShell />
    </PortfolioProvider>
  );
}
