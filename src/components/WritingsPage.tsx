import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Link2,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { Article } from '../types/portfolio';

interface WritingsPageProps {
  selectedArticleId: string | null;
  onSelectArticle: (id: string | null) => void;
  onBackToPortfolio: () => void;
}

export function WritingsPage({
  selectedArticleId,
  onSelectArticle,
  onBackToPortfolio,
}: WritingsPageProps) {
  const { data, notify } = usePortfolio();
  const { articles } = data;
  const [topicFilter, setTopicFilter] = useState<string>('All');
  const [copied, setCopied] = useState(false);

  const topics = useMemo(() => {
    const unique = Array.from(new Set(articles.map((a) => a.topic).filter(Boolean)));
    return ['All', ...unique];
  }, [articles]);

  const filteredArticles = useMemo(() => {
    if (topicFilter === 'All') return articles;
    return articles.filter((a) => a.topic === topicFilter);
  }, [articles, topicFilter]);

  const activeArticle = useMemo(
    () => (selectedArticleId ? articles.find((a) => a.id === selectedArticleId) ?? null : null),
    [articles, selectedArticleId]
  );

  const handleCopyLink = (article: Article) => {
    const baseUrl = (data.profile.socials.website || window.location.origin).replace(/\/+$/, '');
    const url = `${baseUrl}/writings/${encodeURIComponent(article.id)}`;
    navigator.clipboard?.writeText(url).catch(() => {});
    setCopied(true);
    notify('Post link copied to clipboard.');
    window.setTimeout(() => setCopied(false), 2000);
  };

  if (activeArticle) {
    const currentIndex = articles.findIndex((a) => a.id === activeArticle.id);
    const prevArticle = currentIndex > 0 ? articles[currentIndex - 1] : null;
    const nextArticle =
      currentIndex >= 0 && currentIndex < articles.length - 1
        ? articles[currentIndex + 1]
        : null;

    return (
      <main className="no-print min-h-[75vh] bg-[#080808]">
        {/* Top bar for individual post */}
        <div className="border-b border-white/10 bg-[#0A0A0A]">
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:gap-4 sm:px-6 sm:py-4 lg:px-10">
            <button
              type="button"
              onClick={() => {
                onSelectArticle(null);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 text-xs font-medium text-[#D4D4D8] transition-colors hover:text-white cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All posts in My Writings
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleCopyLink(activeArticle)}
                className="inline-flex items-center gap-1.5 border border-white/15 px-3 py-1.5 text-xs font-medium text-[#D4D4D8] transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-[#FF3B30]" />
                ) : (
                  <Link2 className="h-3.5 w-3.5" />
                )}
                {copied ? 'Copied' : 'Copy link'}
              </button>
            </div>
          </div>
        </div>

        {/* Full-page article reader */}
        <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-16">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#9CA3AF] tabular-nums">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#FF3B30]" aria-hidden="true" />
            <span>{activeArticle.topic}</span>
            <span aria-hidden="true">·</span>
            <span>{activeArticle.date}</span>
            <span aria-hidden="true">·</span>
            <span>{activeArticle.readTime}</span>
          </div>

          <h1 className="mt-4 font-display text-2xl font-bold leading-tight tracking-tight text-white text-balance sm:text-5xl">
            {activeArticle.title}
          </h1>

          <p className="mt-4 text-[15px] leading-relaxed text-[#A1A1AA] sm:mt-5 sm:text-lg">
            {activeArticle.excerpt}
          </p>

          <div className="my-7 h-px w-full bg-white/10 sm:my-9" />

          <div className="space-y-5 sm:space-y-6">
            {activeArticle.blocks.map((block, index) => {
              if (block.type === 'heading') {
                return (
                  <h2
                    key={index}
                    className="pt-2 font-display text-xl font-bold tracking-tight text-white sm:pt-3 sm:text-2xl"
                  >
                    {block.content}
                  </h2>
                );
              }
              if (block.type === 'code') {
                return (
                  <pre
                    key={index}
                    className="max-w-full overflow-x-auto border border-white/10 bg-[#101010] p-4 font-mono text-[11.5px] leading-relaxed text-[#E5E7EB] sm:p-5 sm:text-xs"
                  >
                    <code>{block.content}</code>
                  </pre>
                );
              }
              if (block.type === 'quote') {
                return (
                  <blockquote
                    key={index}
                    className="border-y border-white/10 py-5 text-base font-medium leading-relaxed text-white/90 sm:text-lg"
                  >
                    “{block.content}”
                  </blockquote>
                );
              }
              if (block.type === 'list' && block.items && block.items.length > 0) {
                return (
                  <ul key={index} className="space-y-2.5 text-[15.5px] leading-[1.7] text-[#C4C4CC]">
                    {block.items.map((item, idx) => (
                      <li key={idx} className="flex gap-3">
                        <span className="mt-1 font-mono text-xs text-[#FF3B30] shrink-0">–</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                );
              }
              return (
                <p key={index} className="text-[15.5px] leading-[1.75] text-[#C4C4CC]">
                  {block.content}
                </p>
              );
            })}
          </div>

          {/* Prev / Next post navigation */}
          {(prevArticle || nextArticle) && (
            <div className="mt-14 grid grid-cols-1 gap-px border-y border-white/10 bg-white/10 sm:grid-cols-2">
              {prevArticle ? (
                <button
                  type="button"
                  onClick={() => {
                    onSelectArticle(prevArticle.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="bg-[#080808] p-5 text-left transition-colors hover:bg-[#101010] cursor-pointer"
                >
                  <div className="font-mono text-[11px] text-[#71717A]">Previous post</div>
                  <div className="mt-1 font-display text-base font-semibold text-white">
                    {prevArticle.title}
                  </div>
                </button>
              ) : (
                <div className="hidden bg-[#080808] sm:block" />
              )}

              {nextArticle ? (
                <button
                  type="button"
                  onClick={() => {
                    onSelectArticle(nextArticle.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="bg-[#080808] p-5 text-left sm:text-right transition-colors hover:bg-[#101010] cursor-pointer"
                >
                  <div className="font-mono text-[11px] text-[#71717A]">Next post</div>
                  <div className="mt-1 font-display text-base font-semibold text-white">
                    {nextArticle.title}
                  </div>
                </button>
              ) : (
                <div className="hidden bg-[#080808] sm:block" />
              )}
            </div>
          )}
        </article>
      </main>
    );
  }

  return (
    <main className="no-print min-h-[75vh] bg-[#080808]">
      {/* Dedicated Page Header */}
      <section className="hero-subtle-grid border-b border-white/10">
        <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 sm:py-16 lg:px-10">
          <button
            type="button"
            onClick={onBackToPortfolio}
            className="inline-flex items-center gap-2 text-xs font-medium text-[#9CA3AF] transition-colors hover:text-white cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to portfolio
          </button>

          <div className="mt-5 flex flex-col justify-between gap-6 sm:mt-6 md:flex-row md:items-end">
            <div>
              <div className="flex items-center gap-2 font-mono text-[11px] text-[#9CA3AF] sm:text-xs">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#FF3B30]" aria-hidden="true" />
                <span>Thoughts · Engineering Notes · New Technology</span>
              </div>
              <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
                My Writings
              </h1>
              <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[#A1A1AA]">
                Personal thoughts, debugging lessons, and notes on new tools and technologies I&apos;m exploring.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {topics.length > 1 &&
                topics.map((topic) => (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => setTopicFilter(topic)}
                    className={`px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                      topicFilter === topic
                        ? 'bg-white text-[#080808]'
                        : 'border border-white/15 text-[#A1A1AA] hover:border-white/30 hover:text-white'
                    }`}
                  >
                    {topic}
                  </button>
                ))}
            </div>
          </div>
        </div>
      </section>

      {/* Posts Index */}
      <section className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 sm:py-10 lg:px-10 lg:py-14">
        {articles.length === 0 ? (
          <div className="border border-white/10 bg-[#0D0D0D] px-6 py-16 text-center">
            <p className="text-sm text-[#9CA3AF]">
              No posts published yet.
            </p>
          </div>
        ) : filteredArticles.length === 0 ? (
          <div className="border border-white/10 bg-[#0D0D0D] px-6 py-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <p className="text-sm text-[#9CA3AF]">
              No posts under “{topicFilter}” yet.
            </p>
            <button
              type="button"
              onClick={() => setTopicFilter('All')}
              className="border border-white/15 px-4 py-2 text-xs font-medium text-white hover:bg-white/5 cursor-pointer"
            >
              Show all posts
            </button>
          </div>
        ) : (
          <div className="divide-y divide-white/10 border-y border-white/10">
            {filteredArticles.map((article) => (
              <button
                key={article.id}
                type="button"
                onClick={() => {
                  onSelectArticle(article.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="group grid w-full grid-cols-1 items-baseline gap-2.5 py-6 text-left transition-colors hover:bg-white/[0.02] sm:gap-3 sm:py-8 md:grid-cols-12 md:gap-8 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FF3B30]"
              >
                <div className="font-mono text-xs text-[#71717A] tabular-nums md:col-span-3">
                  {article.date} · {article.readTime}
                </div>
                <div className="md:col-span-8">
                  <div className="font-mono text-[11px] text-[#9CA3AF]">
                    {article.topic}
                  </div>
                  <h2 className="mt-1.5 font-display text-xl font-bold tracking-tight text-white transition-colors group-hover:text-[#FF3B30] sm:text-2xl">
                    {article.title}
                  </h2>
                  <p className="mt-2.5 max-w-[65ch] text-sm leading-relaxed text-[#A1A1AA]">
                    {article.excerpt}
                  </p>
                </div>
                <div className="hidden justify-end md:col-span-1 md:flex">
                  <ArrowRight
                    className="h-4 w-4 text-[#71717A] transition-transform duration-150 group-hover:translate-x-1 group-hover:text-white"
                    aria-hidden="true"
                  />
                </div>
              </button>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
