import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

interface NavbarProps {
  activePage: 'portfolio' | 'writings';
  onNavigatePortfolio: (sectionId?: string) => void;
  onNavigateWritings: () => void;
  onOpenResume: () => void;
}

export function Navbar({
  activePage,
  onNavigatePortfolio,
  onNavigateWritings,
  onOpenResume,
}: NavbarProps) {
  const { data, dismissBanner } = usePortfolio();
  const { profile } = data;
  const [mobileOpen, setMobileOpen] = useState(false);

  const handlePortfolioNav = (sectionId?: string) => {
    setMobileOpen(false);
    onNavigatePortfolio(sectionId);
  };

  const handleWritingsNav = () => {
    setMobileOpen(false);
    onNavigateWritings();
  };

  return (
    <div className="no-print sticky top-0 z-40">
      {/* Strict 3-zone Top Bar Contract matching reference screenshot */}
      <header className="border-b border-white/10 bg-[#080808]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 sm:gap-8 sm:px-6 lg:px-10">
          {/* Zone 1: Single-element brand wordmark */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handlePortfolioNav();
            }}
            className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#FF3B30]"
          >
            <span className="text-[#FF3B30]">.</span>
            {profile.wordmark || 'anand'}
          </a>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8 text-sm font-medium text-[#A1A1AA]"
          >
            <button
              type="button"
              onClick={() => handlePortfolioNav('projects')}
              className="whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-white"
            >
              Projects
            </button>
            <button
              type="button"
              onClick={() => handlePortfolioNav('experience')}
              className="whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-white"
            >
              Experience
            </button>
            <button
              type="button"
              onClick={handleWritingsNav}
              className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-white ${
                activePage === 'writings' ? 'text-white' : ''
              }`}
            >
              My Writings
            </button>
            <button
              type="button"
              onClick={onOpenResume}
              className="whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-white"
            >
              Resume
            </button>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handlePortfolioNav('contact')}
              className="hidden md:inline-flex items-center justify-center rounded-full bg-white px-5 py-2 text-xs font-semibold text-[#080808] whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:bg-[#E5E7EB]"
            >
              Contact
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-10 w-10 items-center justify-center border border-white/15 text-white md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile menu drawer */}
        {mobileOpen && (
          <div className="border-t border-white/10 bg-[#0A0A0A] px-4 py-4 sm:px-6 md:hidden">
            <div className="flex flex-col gap-1 text-sm font-medium text-[#D4D4D8]">
              <button
                type="button"
                onClick={() => handlePortfolioNav('projects')}
                className="flex items-center justify-between py-3 text-left transition-colors hover:text-white cursor-pointer"
              >
                <span>Projects</span>
              </button>
              <button
                type="button"
                onClick={() => handlePortfolioNav('experience')}
                className="flex items-center justify-between py-3 text-left transition-colors hover:text-white cursor-pointer"
              >
                <span>Experience</span>
              </button>
              <button
                type="button"
                onClick={handleWritingsNav}
                className={`flex items-center justify-between py-3 text-left transition-colors hover:text-white cursor-pointer ${
                  activePage === 'writings' ? 'text-white font-semibold' : ''
                }`}
              >
                <span>My Writings</span>
                {activePage === 'writings' && (
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FF3B30]" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenResume();
                }}
                className="flex items-center justify-between py-3 text-left transition-colors hover:text-white cursor-pointer"
              >
                <span>Resume</span>
              </button>
              <button
                type="button"
                onClick={() => handlePortfolioNav('contact')}
                className="mt-3 inline-flex w-full items-center justify-center rounded-full bg-white px-5 py-3 text-xs font-semibold text-[#080808] cursor-pointer"
              >
                Contact
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Dismissible hairline-grid announcement ribbon echoing /goal-cup banner */}
      {profile.bannerVisible && activePage === 'portfolio' && (
        <div className="banner-grid-bg border-b border-white/10">
          <div className="mx-auto flex min-h-[46px] max-w-[1440px] items-start justify-between gap-3 px-4 py-2.5 sm:items-center sm:gap-4 sm:px-6 sm:py-2 lg:px-10">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs sm:gap-x-3 sm:text-[13px]">
              <span className="inline-block -rotate-1 bg-[#F2D024] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#080808] whitespace-nowrap shrink-0 sm:px-2.5 sm:text-xs">
                {profile.bannerBadge}
              </span>
              <span className="leading-snug text-[#D4D4D8]">{profile.bannerText}</span>
              <button
                type="button"
                onClick={onOpenResume}
                className="font-medium text-white underline underline-offset-4 decoration-white/35 transition-colors hover:decoration-white whitespace-nowrap shrink-0 cursor-pointer"
              >
                {profile.bannerLinkLabel}
              </button>
            </div>
            <button
              type="button"
              onClick={dismissBanner}
              aria-label="Dismiss announcement banner"
              className="flex h-7 w-7 shrink-0 items-center justify-center text-[#9CA3AF] transition-colors hover:text-white cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
