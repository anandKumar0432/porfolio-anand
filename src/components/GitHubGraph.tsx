import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Github } from 'lucide-react';

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface ContributionsApiResponse {
  total: Record<string, number>;
  contributions: ContributionDay[];
}

interface GitHubGraphProps {
  githubUrl: string;
}

const LEVEL_CLASSES: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: 'bg-[#141414] border-white/[0.04]',
  1: 'bg-[#4A1412] border-[#661D1A]/40',
  2: 'bg-[#8F1F1A] border-[#B22923]/40',
  3: 'bg-[#D92D24] border-[#FF3B30]/40',
  4: 'bg-[#FF3B30] border-[#FF6B63]/50',
};

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function extractGitHubUsername(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (!parsed.hostname.includes('github.com')) return null;
    const segment = parsed.pathname.split('/').filter(Boolean)[0];
    return segment || null;
  } catch {
    return null;
  }
}

function parseIsoDateUtc(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(Date.UTC(y, (m || 1) - 1, d || 1));
}

function formatReadableDate(iso: string): string {
  const dt = parseIsoDateUtc(iso);
  return dt.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

function buildCalendarWeeks(days: ContributionDay[]): {
  weeks: Array<Array<ContributionDay | null>>;
  monthLabels: Array<{ colIndex: number; label: string }>;
} {
  if (days.length === 0) {
    return { weeks: [], monthLabels: [] };
  }

  const weeks: Array<Array<ContributionDay | null>> = [];
  const firstDow = parseIsoDateUtc(days[0].date).getUTCDay(); // 0=Sun..6=Sat
  let currentWeek: Array<ContributionDay | null> = Array(firstDow).fill(null);

  for (const day of days) {
    currentWeek.push(day);
    if (currentWeek.length === 7) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  }
  if (currentWeek.length > 0) {
    while (currentWeek.length < 7) currentWeek.push(null);
    weeks.push(currentWeek);
  }

  const monthLabels: Array<{ colIndex: number; label: string }> = [];
  let lastMonth = -1;
  weeks.forEach((week, colIndex) => {
    const firstValid = week.find((d): d is ContributionDay => d !== null);
    if (!firstValid) return;
    const month = parseIsoDateUtc(firstValid.date).getUTCMonth();
    if (month !== lastMonth) {
      const prev = monthLabels[monthLabels.length - 1];
      if (!prev || colIndex - prev.colIndex >= 2) {
        monthLabels.push({ colIndex, label: MONTH_NAMES[month] });
      }
      lastMonth = month;
    }
  });

  return { weeks, monthLabels };
}

function computeStats(days: ContributionDay[]) {
  let total = 0;
  let activeDays = 0;
  let longestStreak = 0;
  let runningStreak = 0;

  for (const day of days) {
    total += day.count;
    if (day.count > 0) {
      activeDays += 1;
      runningStreak += 1;
      if (runningStreak > longestStreak) longestStreak = runningStreak;
    } else {
      runningStreak = 0;
    }
  }

  // Current trailing streak from the latest recorded day (allowing today to still be 0)
  let currentStreak = 0;
  for (let i = days.length - 1; i >= 0; i--) {
    if (days[i].count > 0) {
      currentStreak += 1;
    } else if (i === days.length - 1) {
      continue;
    } else {
      break;
    }
  }

  return { total, activeDays, longestStreak, currentStreak };
}

export function GitHubGraph({ githubUrl }: GitHubGraphProps) {
  const username = useMemo(() => extractGitHubUsername(githubUrl), [githubUrl]);
  const [payload, setPayload] = useState<ContributionsApiResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<boolean>(false);
  const [selectedWindow, setSelectedWindow] = useState<string>('last');
  const [inspectedDay, setInspectedDay] = useState<ContributionDay | null>(null);
  const scrollWrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!username) {
      setLoading(false);
      setError(true);
      return;
    }
    const controller = new AbortController();
    setLoading(true);
    setError(false);

    fetch(`https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}`, {
      signal: controller.signal,
    })
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load GitHub contributions');
        return res.json() as Promise<ContributionsApiResponse>;
      })
      .then((json) => {
        const sorted = [...(json.contributions || [])].sort((a, b) =>
          a.date.localeCompare(b.date)
        );
        setPayload({ total: json.total || {}, contributions: sorted });
        setLoading(false);
      })
      .catch((err) => {
        if ((err as Error).name === 'AbortError') return;
        setError(true);
        setLoading(false);
      });

    return () => controller.abort();
  }, [username]);

  const years = useMemo(() => {
    if (!payload) return [];
    return Object.keys(payload.total)
      .filter((k) => /^\d{4}$/.test(k))
      .sort((a, b) => Number(b) - Number(a));
  }, [payload]);

  const visibleDays = useMemo(() => {
    if (!payload) return [];
    const todayIso = new Date().toISOString().slice(0, 10);

    if (selectedWindow === 'last') {
      const upToToday = payload.contributions.filter((d) => d.date <= todayIso);
      return upToToday.slice(-365);
    }

    return payload.contributions.filter((d) => d.date.startsWith(`${selectedWindow}-`));
  }, [payload, selectedWindow]);

  const { weeks, monthLabels } = useMemo(() => buildCalendarWeeks(visibleDays), [visibleDays]);
  const stats = useMemo(() => computeStats(visibleDays), [visibleDays]);

  useEffect(() => {
    setInspectedDay(null);
    if (scrollWrapRef.current) {
      scrollWrapRef.current.scrollLeft = scrollWrapRef.current.scrollWidth;
    }
  }, [selectedWindow, payload]);

  if (!username) return null;

  return (
    <section id="github-activity" className="scroll-mt-24 border-b border-white/10 py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Header & Year Tabs */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-2 font-mono text-[11px] text-[#9CA3AF] sm:text-xs">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#FF3B30]" aria-hidden="true" />
              <span>@{username} · Live GitHub Activity</span>
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              GitHub Contributions
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#9CA3AF]">
              Consistent daily commits across backend services, DSA practice, and full-stack builds.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedWindow('last')}
              className={`px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                selectedWindow === 'last'
                  ? 'bg-white text-[#080808]'
                  : 'border border-white/15 text-[#A1A1AA] hover:border-white/30 hover:text-white'
              }`}
            >
              Last 12 mo
            </button>
            {years.map((yr) => (
              <button
                key={yr}
                type="button"
                onClick={() => setSelectedWindow(yr)}
                className={`px-3.5 py-1.5 font-mono text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  selectedWindow === yr
                    ? 'bg-white text-[#080808]'
                    : 'border border-white/15 text-[#A1A1AA] hover:border-white/30 hover:text-white'
                }`}
              >
                {yr}
              </button>
            ))}
            <a
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 border border-white/15 px-3.5 py-1.5 text-xs font-medium text-[#D4D4D8] whitespace-nowrap shrink-0 transition-colors hover:border-white/35 hover:text-white"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Profile</span>
              <ArrowUpRight className="h-3 w-3 text-[#71717A]" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Summary KPI Strip */}
        <div className="grid grid-cols-2 gap-px border-b border-x border-white/10 bg-white/10 sm:grid-cols-4">
          <div className="bg-[#0B0B0B] p-4 sm:p-5">
            <div className="font-mono text-[11px] text-[#71717A]">
              {selectedWindow === 'last' ? 'Last 12 months' : `Total in ${selectedWindow}`}
            </div>
            <div className="mt-1 font-display text-2xl font-bold text-white tabular-nums">
              {loading ? '—' : stats.total.toLocaleString()}
            </div>
          </div>
          <div className="bg-[#0B0B0B] p-4 sm:p-5">
            <div className="font-mono text-[11px] text-[#71717A]">Active days</div>
            <div className="mt-1 font-display text-2xl font-bold text-white tabular-nums">
              {loading ? '—' : stats.activeDays}
            </div>
          </div>
          <div className="bg-[#0B0B0B] p-4 sm:p-5">
            <div className="font-mono text-[11px] text-[#71717A]">Longest streak</div>
            <div className="mt-1 font-display text-2xl font-bold text-white tabular-nums">
              {loading ? '—' : `${stats.longestStreak}d`}
            </div>
          </div>
          <div className="bg-[#0B0B0B] p-4 sm:p-5">
            <div className="font-mono text-[11px] text-[#71717A]">Current streak</div>
            <div className="mt-1 font-display text-2xl font-bold text-white tabular-nums">
              {loading ? '—' : `${stats.currentStreak}d`}
            </div>
          </div>
        </div>

        {/* Calendar Heatmap Grid */}
        <div className="border-x border-b border-white/10 bg-[#0A0A0A] p-4 sm:p-6">
          {loading ? (
            <div className="overflow-x-auto pb-2" aria-label="Loading GitHub contribution graph">
              <div className="inline-flex min-w-[680px] gap-1 pt-5">
                {Array.from({ length: 53 }).map((_, wIdx) => (
                  <div key={wIdx} className="flex flex-col gap-1">
                    {Array.from({ length: 7 }).map((__, dIdx) => (
                      <span
                        key={dIdx}
                        className="h-[11px] w-[11px] animate-pulse border border-white/[0.04] bg-[#141414] sm:h-[13px] sm:w-[13px]"
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ) : error || weeks.length === 0 ? (
            <div className="flex flex-col items-start justify-between gap-4 py-8 sm:flex-row sm:items-center">
              <p className="text-sm text-[#9CA3AF]">
                Live GitHub contribution calendar could not be loaded right now.
              </p>
              <a
                href={githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2 text-xs font-semibold text-[#080808] hover:bg-[#E5E7EB]"
              >
                Open GitHub profile
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          ) : (
            <>
              <div
                ref={scrollWrapRef}
                className="overflow-x-auto pb-2"
                role="region"
                aria-label={`GitHub contribution graph for ${username}`}
              >
                <div className="inline-block min-w-max">
                  {/* Weekday Labels + 53-Week Grid with Aligned Month Header */}
                  <div className="flex items-start gap-2">
                    <div className="grid grid-rows-7 gap-[3px] pt-[21px] font-mono text-[10px] text-[#71717A] select-none w-6 sm:w-7">
                      <span className="h-[12px] leading-[12px]" aria-hidden="true" />
                      <span className="h-[12px] leading-[12px]">Mon</span>
                      <span className="h-[12px] leading-[12px]" aria-hidden="true" />
                      <span className="h-[12px] leading-[12px]">Wed</span>
                      <span className="h-[12px] leading-[12px]" aria-hidden="true" />
                      <span className="h-[12px] leading-[12px]">Fri</span>
                      <span className="h-[12px] leading-[12px]" aria-hidden="true" />
                    </div>

                    <div>
                      {/* Month Header Row aligned 1:1 with week columns */}
                      <div className="mb-2 flex gap-[3px] font-mono text-[10px] text-[#71717A] sm:text-[11px]">
                        {weeks.map((_, colIndex) => {
                          const match = monthLabels.find((m) => m.colIndex === colIndex);
                          return (
                            <div key={colIndex} className="w-[12px] shrink-0 overflow-visible">
                              {match && <span className="block whitespace-nowrap leading-none">{match.label}</span>}
                            </div>
                          );
                        })}
                      </div>

                      <div className="flex gap-[3px]">
                        {weeks.map((week, wIdx) => (
                          <div key={wIdx} className="grid grid-rows-7 gap-[3px]">
                            {week.map((day, dIdx) =>
                              day ? (
                                <button
                                  key={day.date}
                                  type="button"
                                  onMouseEnter={() => setInspectedDay(day)}
                                  onFocus={() => setInspectedDay(day)}
                                  onClick={() => setInspectedDay(day)}
                                  title={`${day.count} ${day.count === 1 ? 'contribution' : 'contributions'} on ${formatReadableDate(day.date)}`}
                                  aria-label={`${day.count} ${day.count === 1 ? 'contribution' : 'contributions'} on ${formatReadableDate(day.date)}`}
                                  className={`h-[12px] w-[12px] border transition-transform duration-100 hover:scale-125 focus-visible:outline-1 focus-visible:outline-white cursor-pointer ${
                                    LEVEL_CLASSES[day.level]
                                  } ${
                                    inspectedDay?.date === day.date ? 'ring-1 ring-white' : ''
                                  }`}
                                />
                              ) : (
                                <span key={`empty-${wIdx}-${dIdx}`} className="h-[12px] w-[12px]" aria-hidden="true" />
                              )
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer Readout & Legend */}
              <div className="mt-4 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-3.5 text-xs sm:flex-row sm:items-center">
                <div className="font-mono text-[11px] text-[#A1A1AA]">
                  {inspectedDay ? (
                    <span>
                      <strong className="text-white tabular-nums">
                        {inspectedDay.count}{' '}
                        {inspectedDay.count === 1 ? 'contribution' : 'contributions'}
                      </strong>{' '}
                      on {formatReadableDate(inspectedDay.date)}
                    </span>
                  ) : (
                    <span>Hover or tap any square to inspect daily commits</span>
                  )}
                </div>

                <div className="flex items-center gap-1.5 font-mono text-[10px] text-[#71717A]">
                  <span>Less</span>
                  {([0, 1, 2, 3, 4] as const).map((lvl) => (
                    <span
                      key={lvl}
                      className={`inline-block h-[11px] w-[11px] border ${LEVEL_CLASSES[lvl]}`}
                      aria-hidden="true"
                    />
                  ))}
                  <span>More</span>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
