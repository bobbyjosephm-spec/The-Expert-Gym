import {useState} from 'react';
import {ArrowLeft, ArrowUpRight, Check} from 'lucide-react';
import {EditorialImage} from '../components/EditorialImage';
import {useClub} from '../context/ClubContext';
import {useRouter} from '../context/RouterContext';
import {
  getArticleBySlug,
  JOURNAL_ARTICLES,
  JOURNAL_CATEGORIES,
  type JournalCategory,
} from '../data/journal';
import {NotFoundPage} from './NotFoundPage';

export function JournalPage() {
  const {navigate} = useRouter();
  const [activeCategory, setActiveCategory] = useState<JournalCategory | 'All'>('All');

  const featured = JOURNAL_ARTICLES.find((a) => a.featured) ?? JOURNAL_ARTICLES[0];
  const filtered =
    activeCategory === 'All'
      ? JOURNAL_ARTICLES
      : JOURNAL_ARTICLES.filter((a) => a.category === activeCategory);

  const gridArticles =
    activeCategory === 'All' ? filtered.filter((a) => a.slug !== featured.slug) : filtered;

  return (
    <div className="pt-24 pb-24 lg:pt-32 lg:pb-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <header className="border-b border-[var(--eg-border)] pb-10">
          <p className="eg-meta-label text-[var(--eg-brass)]">The Expert Gym · Fitness Journal</p>
          <h1 className="eg-section-title mt-3 font-display font-semibold uppercase text-[var(--eg-ink-strong)]">
            Training Intelligence & Performance Notes
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--eg-muted)] sm:text-base">
            Original writing from our Ludhiana coaching faculty on strength progression, practical
            Indian nutrition, nervous-system recovery, and long-term consistency.
          </p>

          {/* Category Filter Bar */}
          <div
            role="group"
            aria-label="Filter journal by category"
            className="eg-no-scrollbar mt-8 flex items-center gap-2 overflow-x-auto pb-1"
          >
            <button
              type="button"
              onClick={() => setActiveCategory('All')}
              className={`h-9 shrink-0 border px-4 text-xs tracking-[0.14em] uppercase transition-colors whitespace-nowrap ${
                activeCategory === 'All'
                  ? 'border-[var(--eg-brass)] bg-[var(--eg-brass)] font-medium text-[#0B0B0C]'
                  : 'border-[var(--eg-border)] text-[var(--eg-muted)] hover:border-[var(--eg-brass)] hover:text-[var(--eg-ink-strong)]'
              }`}
            >
              All Dispatches
            </button>
            {JOURNAL_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`h-9 shrink-0 border px-4 text-xs tracking-[0.14em] uppercase transition-colors whitespace-nowrap ${
                  activeCategory === cat
                    ? 'border-[var(--eg-brass)] bg-[var(--eg-brass)] font-medium text-[#0B0B0C]'
                    : 'border-[var(--eg-border)] text-[var(--eg-muted)] hover:border-[var(--eg-brass)] hover:text-[var(--eg-ink-strong)]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </header>

        {/* Featured Editorial Story (when viewing All) */}
        {activeCategory === 'All' && (
          <section className="mt-12 grid grid-cols-1 items-stretch border border-[var(--eg-border)] bg-[var(--eg-surface)] lg:grid-cols-12">
            <button
              type="button"
              onClick={() => navigate(`/journal/${featured.slug}`)}
              className="group block aspect-[16/10] w-full overflow-hidden text-left lg:col-span-7 lg:aspect-auto"
            >
              <EditorialImage
                src={featured.image}
                alt={featured.title}
                className="h-full w-full"
                imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                priority
              />
            </button>

            <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-5">
              <div>
                <div className="flex items-center gap-2 font-mono-spec text-[11px] uppercase text-[var(--eg-brass)]">
                  <span>Featured Essay</span>
                  <span aria-hidden="true" className="text-[var(--eg-muted)]">·</span>
                  <span>{featured.category}</span>
                  <span aria-hidden="true" className="text-[var(--eg-muted)]">·</span>
                  <span className="text-[var(--eg-muted)]">{featured.readingTime}</span>
                </div>

                <h2 className="mt-4 font-display text-3xl font-semibold leading-tight uppercase text-[var(--eg-ink-strong)] sm:text-4xl">
                  <button
                    type="button"
                    onClick={() => navigate(`/journal/${featured.slug}`)}
                    className="text-left transition-colors hover:text-[var(--eg-brass)]"
                  >
                    {featured.title}
                  </button>
                </h2>

                <p className="mt-4 text-sm leading-relaxed text-[var(--eg-muted)]">
                  {featured.summary}
                </p>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-[var(--eg-border)] pt-5">
                <div className="text-xs">
                  <p className="font-medium text-[var(--eg-ink-strong)]">{featured.author.name}</p>
                  <p className="text-[var(--eg-muted)]">{featured.publishedDate}</p>
                </div>

                <button
                  type="button"
                  onClick={() => navigate(`/journal/${featured.slug}`)}
                  className="inline-flex h-10 items-center gap-2 bg-[var(--eg-brass)] px-4 text-xs font-semibold tracking-[0.14em] uppercase text-[#0B0B0C] whitespace-nowrap"
                >
                  <span>Read Essay</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </section>
        )}

        {/* Three-Column Editorial Grid */}
        <section className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {gridArticles.map((article) => (
            <article
              key={article.slug}
              className="group flex flex-col justify-between border border-[var(--eg-border)] bg-[var(--eg-surface)] transition-colors hover:border-[var(--eg-brass-hairline)]"
            >
              <div>
                <button
                  type="button"
                  onClick={() => navigate(`/journal/${article.slug}`)}
                  className="block aspect-[16/10] w-full overflow-hidden text-left"
                >
                  <EditorialImage
                    src={article.image}
                    alt={article.title}
                    className="h-full w-full"
                    imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </button>

                <div className="p-6">
                  <div className="flex items-center gap-2 font-mono-spec text-[11px] uppercase text-[var(--eg-muted)]">
                    <span className="text-[var(--eg-brass)]">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readingTime}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.publishedDate}</span>
                  </div>

                  <h2 className="mt-3 font-display text-2xl font-medium leading-tight uppercase text-[var(--eg-ink-strong)]">
                    <button
                      type="button"
                      onClick={() => navigate(`/journal/${article.slug}`)}
                      className="text-left transition-colors hover:text-[var(--eg-brass)]"
                    >
                      {article.title}
                    </button>
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--eg-muted)]">
                    {article.summary}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[var(--eg-border)] px-6 py-4">
                <span className="text-xs text-[var(--eg-muted)]">{article.author.name}</span>
                <button
                  type="button"
                  onClick={() => navigate(`/journal/${article.slug}`)}
                  className="eg-link-underline inline-flex items-center gap-1 text-xs font-medium tracking-[0.14em] uppercase text-[var(--eg-ink-strong)] hover:text-[var(--eg-brass)]"
                >
                  <span>Read</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </section>
      </div>
    </div>
  );
}

export function JournalArticlePage({slug}: {slug: string}) {
  const {navigate} = useRouter();
  const {openTrialModal} = useClub();
  const article = getArticleBySlug(slug);

  if (!article) return <NotFoundPage />;

  const related = JOURNAL_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <article className="pt-24 pb-24 lg:pt-32 lg:pb-32">
      <div className="mx-auto max-w-[1040px] px-5 sm:px-8">
        <button
          type="button"
          onClick={() => navigate('/journal')}
          className="inline-flex items-center gap-2 text-xs tracking-[0.16em] uppercase text-[var(--eg-muted)] hover:text-[var(--eg-brass)]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Fitness Journal</span>
        </button>

        <header className="mt-8 border-b border-[var(--eg-border)] pb-8">
          <div className="flex flex-wrap items-center gap-2.5 font-mono-spec text-xs uppercase text-[var(--eg-muted)]">
            <span className="text-[var(--eg-brass)]">{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readingTime}</span>
            <span aria-hidden="true">·</span>
            <span>{article.publishedDate}</span>
          </div>

          <h1 className="eg-section-title mt-4 font-display font-semibold uppercase text-[var(--eg-ink-strong)]">
            {article.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-[var(--eg-muted)]">{article.subtitle}</p>

          <div className="mt-6 flex items-center justify-between text-xs">
            <div>
              <p className="font-medium text-[var(--eg-ink-strong)]">{article.author.name}</p>
              <p className="text-[var(--eg-muted)]">{article.author.role}</p>
            </div>
          </div>
        </header>

        <div className="mt-8">
          <EditorialImage
            src={article.image}
            alt={article.title}
            className="aspect-[16/9] w-full border border-[var(--eg-border)]"
            priority
          />
        </div>

        {/* Typeset Article Body */}
        <div className="mx-auto mt-12 max-w-[68ch] space-y-10">
          <p className="text-lg leading-relaxed text-[var(--eg-ink-strong)]">{article.summary}</p>

          <blockquote className="border-y border-[var(--eg-brass-hairline)] py-7 font-display text-2xl leading-snug uppercase text-[var(--eg-ink-strong)] sm:text-3xl">
            “{article.pullQuote}”
          </blockquote>

          {article.sections.map((section) => (
            <section key={section.heading} className="space-y-4">
              <h2 className="font-display text-2xl uppercase text-[var(--eg-ink-strong)] sm:text-3xl">
                {section.heading}
              </h2>
              {section.paragraphs.map((p) => (
                <p key={p} className="text-base leading-[1.78] text-[var(--eg-ink)]">
                  {p}
                </p>
              ))}
            </section>
          ))}

          {/* Key Takeaways Box */}
          <div className="border border-[var(--eg-border)] bg-[var(--eg-surface)] p-6 sm:p-8">
            <p className="eg-meta-label text-[var(--eg-brass)]">Applied Club Takeaways</p>
            <ul className="mt-4 space-y-3 text-sm text-[var(--eg-ink-strong)]">
              {article.keyTakeaways.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--eg-brass)]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col items-start justify-between gap-4 border-t border-[var(--eg-border)] pt-8 sm:flex-row sm:items-center">
            <div>
              <p className="font-display text-xl uppercase text-[var(--eg-ink-strong)]">
                Put This Methodology Into Practice
              </p>
              <p className="text-xs text-[var(--eg-muted)]">
                Schedule a complimentary floor session with our Jamalpur coaching team.
              </p>
            </div>
            <button
              type="button"
              onClick={() => openTrialModal({subject: `Trial from Journal — ${article.category}`})}
              className="h-11 bg-[var(--eg-brass)] px-6 text-xs font-semibold tracking-[0.16em] uppercase text-[#0B0B0C] whitespace-nowrap"
            >
              Book a Free Trial
            </button>
          </div>
        </div>

        {/* Related Articles */}
        <section className="mt-20 border-t border-[var(--eg-border)] pt-14">
          <p className="eg-meta-label text-[var(--eg-brass)]">Continue Reading</p>
          <h2 className="mt-2 font-display text-3xl uppercase text-[var(--eg-ink-strong)]">
            Related Dispatches
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {related.map((item) => (
              <button
                key={item.slug}
                type="button"
                onClick={() => navigate(`/journal/${item.slug}`)}
                className="group border border-[var(--eg-border)] bg-[var(--eg-surface)] p-5 text-left transition-colors hover:border-[var(--eg-brass)]"
              >
                <p className="font-mono-spec text-[10px] uppercase text-[var(--eg-brass)]">
                  {item.category} · {item.readingTime}
                </p>
                <h3 className="mt-2 font-display text-xl uppercase text-[var(--eg-ink-strong)] group-hover:text-[var(--eg-brass)]">
                  {item.title}
                </h3>
              </button>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
