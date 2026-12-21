import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  FileText,
  Printer,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { PortfolioData } from '../types/portfolio';
import {
  clearUploadedResumePdf,
  loadUploadedResumePdf,
  saveUploadedResumePdf,
} from '../utils/resumePdfStorage';

export function ResumeSheetContent({
  data,
  paperMode,
}: {
  data: PortfolioData;
  paperMode: boolean;
}) {
  const { profile, timeline, projects, stack, skillGroups, certifications } = data;
  const experience = timeline.filter((t) => t.type === 'Experience');
  const education = timeline.filter((t) => t.type === 'Education');

  const baseText = paperMode ? 'text-[#111111]' : 'text-[#F5F5F5]';
  const bodyText = paperMode ? 'text-[#222222]' : 'text-[#D4D4D8]';
  const mutedText = paperMode ? 'text-[#4B5563]' : 'text-[#A1A1AA]';
  const ruleClass = paperMode ? 'border-[#111111]' : 'border-white/30';
  const linkClass = paperMode
    ? 'underline decoration-[#9CA3AF] underline-offset-2 hover:text-black'
    : 'underline decoration-white/30 underline-offset-2 hover:text-white';

  return (
    <div
      className={`mx-auto w-full max-w-[816px] px-4 py-6 sm:px-10 sm:py-9 md:px-12 md:py-10 transition-colors ${
        paperMode ? 'bg-white text-[#111111]' : 'bg-[#0F0F0F] text-[#F5F5F5]'
      }`}
    >
      {/* Classic single-column centered resume header */}
      <header className="text-center">
        <h1 className={`font-display text-[24px] sm:text-[28px] font-bold tracking-tight leading-tight ${baseText}`}>
          {profile.name}
        </h1>
        <div
          className={`mt-1.5 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-[11.5px] ${mutedText}`}
        >
          <span>{profile.location}</span>
          {profile.phone && (
            <>
              <span aria-hidden="true">|</span>
              <a href={`tel:${profile.phone}`} className={linkClass}>
                {profile.phone}
              </a>
            </>
          )}
          <span aria-hidden="true">|</span>
          <a href={`mailto:${profile.email}`} className={linkClass}>
            {profile.email}
          </a>
          {profile.socials.linkedin && (
            <>
              <span aria-hidden="true">|</span>
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className={linkClass}
              >
                LinkedIn
              </a>
            </>
          )}
          {profile.socials.github && (
            <>
              <span aria-hidden="true">|</span>
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noreferrer"
                className={linkClass}
              >
                GitHub
              </a>
            </>
          )}
          {profile.socials.leetcode && (
            <>
              <span aria-hidden="true">|</span>
              <a
                href={profile.socials.leetcode}
                target="_blank"
                rel="noreferrer"
                className={linkClass}
              >
                LeetCode
              </a>
            </>
          )}
        </div>
      </header>

      {/* Summary */}
      <section className="mt-4">
        <h2
          className={`border-b pb-0.5 text-[12px] font-bold uppercase tracking-[0.08em] ${ruleClass} ${baseText}`}
        >
          Summary
        </h2>
        <p className={`mt-2 text-[12px] leading-[1.55] ${bodyText}`}>{profile.bio}</p>
      </section>

      {/* Education */}
      <section className="mt-4">
        <h2
          className={`border-b pb-0.5 text-[12px] font-bold uppercase tracking-[0.08em] ${ruleClass} ${baseText}`}
        >
          Education
        </h2>
        <div className="mt-2 space-y-2.5">
          {education.map((edu) => (
            <div key={edu.id} className="text-[12px] leading-[1.45]">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className={`font-bold ${baseText}`}>{edu.organization}</span>
                <span className={`text-[11.5px] ${mutedText}`}>{edu.location}</span>
              </div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className={`italic ${bodyText}`}>
                  {edu.title}
                  {edu.scoreLabel ? ` — ${edu.scoreLabel}` : ''}
                </span>
                <span className={`font-mono text-[11px] tabular-nums ${mutedText}`}>
                  {edu.period}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section className="mt-4">
        <h2
          className={`border-b pb-0.5 text-[12px] font-bold uppercase tracking-[0.08em] ${ruleClass} ${baseText}`}
        >
          Experience
        </h2>
        <div className="mt-2 space-y-3">
          {experience.map((item) => (
            <div key={item.id}>
              <div className="flex flex-wrap items-baseline justify-between gap-2 text-[12px]">
                <div>
                  <span className={`font-bold ${baseText}`}>{item.title}</span>
                  <span className={`mx-1.5 ${mutedText}`}>·</span>
                  <span className={`font-medium ${bodyText}`}>{item.organization}</span>
                </div>
                <span className={`font-mono text-[11px] tabular-nums ${mutedText}`}>
                  {item.period}
                </span>
              </div>
              <div className="flex flex-wrap items-baseline justify-between gap-2 text-[11.5px]">
                {item.techUsed ? (
                  <span className={`italic ${mutedText}`}>Tech: {item.techUsed}</span>
                ) : (
                  <span />
                )}
                <span className={`italic ${mutedText}`}>{item.location}</span>
              </div>
              <ul className={`mt-1.5 space-y-1 pl-4 text-[11.8px] leading-[1.48] list-disc ${bodyText}`}>
                {item.bullets.map((bullet, idx) => (
                  <li key={idx}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Projects — single-column exact resume structure */}
      <section className="mt-4">
        <h2
          className={`border-b pb-0.5 text-[12px] font-bold uppercase tracking-[0.08em] ${ruleClass} ${baseText}`}
        >
          Projects
        </h2>
        <div className="mt-2 space-y-3">
          {projects.map((proj) => (
            <div key={proj.id}>
              <div className="flex flex-wrap items-baseline justify-between gap-2 text-[12px]">
                <div>
                  <span className={`font-bold ${baseText}`}>{proj.title}</span>
                  <span className={`mx-1.5 ${mutedText}`}>|</span>
                  <span className={`italic text-[11.5px] ${mutedText}`}>
                    {proj.stack.join(', ')}
                  </span>
                </div>
                <div className="flex items-center gap-2 font-mono text-[11px] tabular-nums">
                  {proj.liveUrl && (
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className={`${mutedText} ${linkClass}`}
                    >
                      Live
                    </a>
                  )}
                  {proj.repoUrl && (
                    <a
                      href={proj.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className={`${mutedText} ${linkClass}`}
                    >
                      GitHub
                    </a>
                  )}
                  <span className={mutedText}>{proj.year}</span>
                </div>
              </div>
              <ul className={`mt-1.5 space-y-1 pl-4 text-[11.8px] leading-[1.48] list-disc ${bodyText}`}>
                {(proj.highlights.length > 0 ? proj.highlights : [proj.summary]).map(
                  (bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  )
                )}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Technical Skills */}
      <section className="mt-4">
        <h2
          className={`border-b pb-0.5 text-[12px] font-bold uppercase tracking-[0.08em] ${ruleClass} ${baseText}`}
        >
          Technical Skills
        </h2>
        {skillGroups && skillGroups.length > 0 ? (
          <div className="mt-2 space-y-1 text-[11.8px] leading-[1.48]">
            {skillGroups.map((group) => (
              <div key={group.label}>
                <span className={`font-bold ${baseText}`}>{group.label}: </span>
                <span className={bodyText}>{group.items}</span>
              </div>
            ))}
          </div>
        ) : (
          <p className={`mt-2 text-[11.8px] leading-[1.48] ${bodyText}`}>
            {stack.map((s) => s.name).join(', ')}
          </p>
        )}
      </section>

      {/* Certifications & Achievements */}
      {certifications && certifications.length > 0 && (
        <section className="mt-4">
          <h2
            className={`border-b pb-0.5 text-[12px] font-bold uppercase tracking-[0.08em] ${ruleClass} ${baseText}`}
          >
            Certifications &amp; Achievements
          </h2>
          <ul className={`mt-2 space-y-1 pl-4 text-[11.8px] leading-[1.48] list-disc ${bodyText}`}>
            {certifications.map((cert) => (
              <li key={cert.id}>{cert.title}</li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const { data, notify } = usePortfolio();
  const [viewMode, setViewMode] = useState<'paper' | 'dark' | 'pdf'>('paper');
  const [copied, setCopied] = useState(false);
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [pdfName, setPdfName] = useState<string | null>(null);
  const [bundledPdfExists, setBundledPdfExists] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    let revokedUrl: string | null = null;
    let active = true;

    async function hydratePdf() {
      const stored = await loadUploadedResumePdf();
      if (!active) return;
      if (stored) {
        const objectUrl = URL.createObjectURL(stored.blob);
        revokedUrl = objectUrl;
        setPdfUrl(objectUrl);
        setPdfName(stored.name);
        setViewMode('pdf');
        return;
      }
      if (data.profile.resumePdfUrl) {
        try {
          const res = await fetch(data.profile.resumePdfUrl, { method: 'HEAD' });
          const ct = res.headers.get('content-type') || '';
          if (active && res.ok && ct.includes('pdf')) {
            setBundledPdfExists(true);
            setPdfUrl(data.profile.resumePdfUrl);
            setPdfName('Anand-kumar-resume.pdf');
            setViewMode('pdf');
            return;
          }
        } catch {
          // Bundled PDF not present
        }
      }
      if (active) {
        setBundledPdfExists(false);
      }
    }

    if (open) {
      hydratePdf();
    }

    return () => {
      active = false;
      if (revokedUrl) URL.revokeObjectURL(revokedUrl);
    };
  }, [open, data.profile.resumePdfUrl]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      notify('Please select a PDF file.');
      return;
    }
    try {
      const saved = await saveUploadedResumePdf(file);
      const nextUrl = URL.createObjectURL(saved.blob);
      setPdfUrl(nextUrl);
      setPdfName(saved.name);
      setViewMode('pdf');
      notify(`Loaded "${saved.name}" as your resume PDF.`);
    } catch {
      notify('Could not save the PDF in browser storage.');
    }
  };

  const handleRemoveUploadedPdf = async () => {
    await clearUploadedResumePdf();
    setPdfUrl(bundledPdfExists ? data.profile.resumePdfUrl : null);
    setPdfName(bundledPdfExists ? 'Anand-kumar-resume.pdf' : null);
    if (!bundledPdfExists) {
      setViewMode('paper');
    }
    notify('Removed uploaded PDF from browser storage.');
  };

  const handleCopySummary = () => {
    const { profile, timeline, skillGroups, certifications } = data;
    const text = [
      `${profile.name} — ${profile.roleTitle}`,
      `${profile.location} | ${profile.phone ? `${profile.phone} | ` : ''}${profile.email}`,
      '',
      profile.bio,
      '',
      'EXPERIENCE',
      ...timeline
        .filter((t) => t.type === 'Experience')
        .map((t) => `- ${t.title} at ${t.organization} (${t.period})`),
      '',
      'TECHNICAL SKILLS',
      ...skillGroups.map((g) => `${g.label}: ${g.items}`),
      ...(certifications.length > 0
        ? ['', 'CERTIFICATIONS & ACHIEVEMENTS', ...certifications.map((c) => `- ${c.title}`)]
        : []),
    ].join('\n');
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopied(true);
    notify('Resume summary copied to clipboard.');
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex flex-col bg-black/85 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Interactive resume preview"
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="application/pdf,.pdf"
        onChange={handleFileChange}
        className="hidden"
      />

      {/* Toolbar */}
      <div className="flex flex-col gap-3 border-b border-white/10 bg-[#0A0A0A] px-4 py-3 sm:px-6 sm:py-3.5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <span className="font-display text-sm font-semibold text-white">
              Resume
            </span>
            <div className="inline-flex border border-white/15 bg-[#121212] p-0.5 text-[11px] sm:text-xs">
              <button
                type="button"
                onClick={() => setViewMode('paper')}
                className={`px-2.5 py-1 font-medium transition-colors whitespace-nowrap cursor-pointer sm:px-3 ${
                  viewMode === 'paper' ? 'bg-white text-[#080808]' : 'text-[#9CA3AF] hover:text-white'
                }`}
              >
                Resume Sheet
              </button>
              <button
                type="button"
                onClick={() => setViewMode('dark')}
                className={`px-2.5 py-1 font-medium transition-colors whitespace-nowrap cursor-pointer sm:px-3 ${
                  viewMode === 'dark' ? 'bg-white text-[#080808]' : 'text-[#9CA3AF] hover:text-white'
                }`}
              >
                Dark Mode
              </button>
              {pdfUrl && (
                <button
                  type="button"
                  onClick={() => setViewMode('pdf')}
                  className={`px-2.5 py-1 font-medium transition-colors whitespace-nowrap cursor-pointer sm:px-3 ${
                    viewMode === 'pdf' ? 'bg-white text-[#080808]' : 'text-[#9CA3AF] hover:text-white'
                  }`}
                >
                  Uploaded PDF
                </button>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume preview"
            className="flex h-9 w-9 shrink-0 items-center justify-center border border-white/15 text-[#D4D4D8] transition-colors hover:bg-white/10 hover:text-white cursor-pointer lg:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 border border-white/15 px-3 py-2 text-xs font-medium text-[#D4D4D8] transition-colors hover:bg-white/10 hover:text-white whitespace-nowrap cursor-pointer sm:px-3.5"
          >
            <Upload className="h-3.5 w-3.5" />
            {pdfUrl ? 'Replace PDF' : 'Upload your PDF'}
          </button>

          {pdfUrl && viewMode === 'pdf' ? (
            <>
              <a
                href={pdfUrl}
                download={pdfName || 'Anand-Kumar-Resume.pdf'}
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#080808] transition-colors hover:bg-[#E5E7EB] whitespace-nowrap cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                Download PDF
              </a>
              {!bundledPdfExists && (
                <button
                  type="button"
                  onClick={handleRemoveUploadedPdf}
                  title="Remove uploaded PDF"
                  className="flex h-9 w-9 items-center justify-center border border-white/15 text-[#9CA3AF] transition-colors hover:border-[#FF3B30]/50 hover:text-[#FF3B30] cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              )}
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex items-center gap-1.5 border border-white/15 px-3 py-2 text-xs font-medium text-[#D4D4D8] transition-colors hover:bg-white/10 hover:text-white whitespace-nowrap cursor-pointer sm:px-3.5"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-[#FF3B30]" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copied' : 'Copy text'}
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#080808] transition-colors hover:bg-[#E5E7EB] whitespace-nowrap cursor-pointer"
              >
                <Printer className="h-3.5 w-3.5" />
                Print / Save PDF
              </button>
            </>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume preview"
            className="hidden h-9 w-9 items-center justify-center border border-white/15 text-[#D4D4D8] transition-colors hover:bg-white/10 hover:text-white cursor-pointer lg:flex"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Scrollable sheet or PDF stage */}
      <div className="flex-1 overflow-y-auto px-2.5 py-4 sm:px-6 sm:py-6">
        {viewMode === 'pdf' && pdfUrl ? (
          <div className="mx-auto flex h-full min-h-[65vh] max-w-[900px] flex-col border border-white/15 bg-[#121212] sm:min-h-[75vh]">
            <div className="flex items-center justify-between gap-3 border-b border-white/10 px-3 py-2 text-xs text-[#9CA3AF] sm:px-4">
              <span className="inline-flex min-w-0 items-center gap-2 font-mono">
                <FileText className="h-3.5 w-3.5 shrink-0 text-[#FF3B30]" />
                <span className="truncate">{pdfName}</span>
              </span>
              <span className="shrink-0">Exact uploaded PDF</span>
            </div>
            <iframe
              src={pdfUrl}
              title={pdfName || 'Uploaded Resume PDF'}
              className="h-full min-h-[62vh] w-full flex-1 bg-white sm:min-h-[72vh]"
            />
          </div>
        ) : (
          <div className="mx-auto max-w-[816px] border border-white/15 shadow-2xl">
            <ResumeSheetContent data={data} paperMode={viewMode === 'paper'} />
          </div>
        )}
      </div>
    </div>
  );
}
