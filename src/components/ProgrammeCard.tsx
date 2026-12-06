import {ArrowUpRight, Bookmark, Scale} from 'lucide-react';
import {useClub} from '../context/ClubContext';
import {useRouter} from '../context/RouterContext';
import type {Programme} from '../data/programmes';
import {EditorialImage} from './EditorialImage';
import {FitnessPerformanceIndex} from './FitnessPerformanceIndex';
import {PerformanceLevelGauge} from './PerformanceLevelGauge';

interface ProgrammeCardProps {
  programme: Programme;
  layout?: 'grid' | 'list';
}

export function ProgrammeCard({programme, layout = 'grid'}: ProgrammeCardProps) {
  const {navigate} = useRouter();
  const {formatPrice, isSaved, toggleSaved, isCompared, toggleCompare} = useClub();

  const saved = isSaved(programme.id);
  const compared = isCompared(programme.id);
  const detailPath = `/programmes/${programme.slug}`;

  if (layout === 'list') {
    return (
      <article className="group grid grid-cols-1 border border-[var(--eg-border)] bg-[var(--eg-surface)] transition-colors duration-200 hover:border-[var(--eg-brass-hairline)] md:grid-cols-12">
        <button
          type="button"
          onClick={() => navigate(detailPath)}
          className="relative block aspect-[16/10] w-full overflow-hidden text-left md:col-span-4 md:aspect-auto"
          aria-label={`View ${programme.name}`}
        >
          <EditorialImage
            src={programme.image}
            alt={programme.name}
            className="h-full w-full"
            imgClassName={`transition-transform duration-700 ease-out group-hover:scale-105 ${programme.imagePosition ?? 'object-center'}`}
            fallbackTitle={programme.name}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
        </button>

        <div className="flex flex-col justify-between p-6 md:col-span-8">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2 text-xs tracking-[0.16em] uppercase text-[var(--eg-brass)]">
                <span>{programme.category}</span>
                <span aria-hidden="true" className="text-[var(--eg-muted)]">·</span>
                <span className="text-[var(--eg-muted)]">{programme.primaryGoal}</span>
              </div>

              <h3 className="mt-2 font-display text-2xl font-medium tracking-wide uppercase text-[var(--eg-ink-strong)]">
                <button
                  type="button"
                  onClick={() => navigate(detailPath)}
                  className="text-left transition-colors hover:text-[var(--eg-brass)]"
                >
                  {programme.name}
                </button>
              </h3>

              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--eg-muted)]">
                {programme.shortDescription}
              </p>
            </div>

            <PerformanceLevelGauge level={programme.level} variant="card" className="shrink-0" />
          </div>

          <FitnessPerformanceIndex programme={programme} variant="card" className="my-5" />

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="font-mono-spec text-lg font-medium text-[var(--eg-ink-strong)]">
                {formatPrice(programme.priceInr)}
              </span>
              <span className="ml-2 text-xs text-[var(--eg-muted)]">
                / {programme.billingCycle}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => toggleCompare(programme.id)}
                aria-pressed={compared}
                className={`inline-flex h-10 items-center gap-1.5 border px-3 text-xs tracking-[0.12em] uppercase transition-colors whitespace-nowrap shrink-0 ${
                  compared
                    ? 'border-[var(--eg-brass)] bg-[var(--eg-brass-soft)] text-[var(--eg-brass)]'
                    : 'border-[var(--eg-border)] text-[var(--eg-muted)] hover:border-[var(--eg-brass-hairline)] hover:text-[var(--eg-ink-strong)]'
                }`}
              >
                <Scale className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{compared ? 'Comparing' : 'Compare'}</span>
              </button>

              <button
                type="button"
                onClick={() => toggleSaved(programme.id)}
                aria-pressed={saved}
                aria-label={saved ? `Remove ${programme.name} from saved` : `Save ${programme.name}`}
                className={`inline-flex h-10 w-10 items-center justify-center border transition-colors shrink-0 ${
                  saved
                    ? 'border-[var(--eg-brass)] bg-[var(--eg-brass-soft)] text-[var(--eg-brass)]'
                    : 'border-[var(--eg-border)] text-[var(--eg-muted)] hover:border-[var(--eg-brass-hairline)] hover:text-[var(--eg-ink-strong)]'
                }`}
              >
                <Bookmark className="h-4 w-4" fill={saved ? 'currentColor' : 'none'} aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => navigate(detailPath)}
                className="inline-flex h-10 items-center gap-2 bg-[var(--eg-ink-strong)] px-4 text-xs font-medium tracking-[0.14em] uppercase text-[var(--eg-bg)] transition-colors hover:bg-[var(--eg-brass)] hover:text-[#0B0B0C] whitespace-nowrap shrink-0"
              >
                <span>View Programme</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex h-full flex-col border border-[var(--eg-border)] bg-[var(--eg-surface)] transition-colors duration-200 hover:border-[var(--eg-brass-hairline)]">
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <button
          type="button"
          onClick={() => navigate(detailPath)}
          className="block h-full w-full text-left"
          aria-label={`View ${programme.name}`}
        >
          <EditorialImage
            src={programme.image}
            alt={programme.name}
            className="h-full w-full"
            imgClassName={`transition-transform duration-700 ease-out group-hover:scale-105 ${programme.imagePosition ?? 'object-center'}`}
            fallbackTitle={programme.name}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
        </button>

        {/* Top-right Save & Compare utility buttons */}
        <div className="absolute top-3 right-3 flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => toggleCompare(programme.id)}
            aria-pressed={compared}
            aria-label={compared ? `Remove ${programme.name} from compare` : `Compare ${programme.name}`}
            title="Compare programme"
            className={`inline-flex h-9 w-9 items-center justify-center border backdrop-blur-md transition-colors ${
              compared
                ? 'border-[#B99A62] bg-[#B99A62] text-[#0B0B0C]'
                : 'border-white/20 bg-black/55 text-[#F7F5F0] hover:border-[#B99A62] hover:text-[#B99A62]'
            }`}
          >
            <Scale className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => toggleSaved(programme.id)}
            aria-pressed={saved}
            aria-label={saved ? `Unsave ${programme.name}` : `Save ${programme.name}`}
            title="Save programme"
            className={`inline-flex h-9 w-9 items-center justify-center border backdrop-blur-md transition-colors ${
              saved
                ? 'border-[#B99A62] bg-[#B99A62] text-[#0B0B0C]'
                : 'border-white/20 bg-black/55 text-[#F7F5F0] hover:border-[#B99A62] hover:text-[#B99A62]'
            }`}
          >
            <Bookmark className="h-3.5 w-3.5" fill={saved ? 'currentColor' : 'none'} aria-hidden="true" />
          </button>
        </div>

        {/* Bottom image metadata overlay */}
        <div className="pointer-events-none absolute inset-x-4 bottom-3 flex items-center justify-between text-[11px] tracking-[0.16em] uppercase text-[#E9E3D8]">
          <span>{programme.category}</span>
          <span className="font-mono-spec text-[#B99A62]">{formatPrice(programme.priceInr)}</span>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div className="flex items-stretch justify-between gap-3">
          <div className="min-w-0 flex-1">
            <p className="text-[11px] tracking-[0.16em] uppercase text-[var(--eg-muted)]">
              {programme.primaryGoal}
            </p>
            <h3 className="mt-1.5 font-display text-2xl font-medium leading-tight tracking-wide uppercase text-[var(--eg-ink-strong)]">
              <button
                type="button"
                onClick={() => navigate(detailPath)}
                className="text-left transition-colors hover:text-[var(--eg-brass)]"
              >
                {programme.name}
              </button>
            </h3>
            <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-[var(--eg-muted)]">
              {programme.shortDescription}
            </p>
          </div>

          {/* Signature vertical Performance Level Gauge */}
          <PerformanceLevelGauge level={programme.level} variant="card" className="shrink-0" />
        </div>

        {/* Signature Fitness Performance Index */}
        <FitnessPerformanceIndex programme={programme} variant="card" className="my-5" />

        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => navigate(detailPath)}
            className="eg-link-underline inline-flex items-center gap-2 text-xs font-medium tracking-[0.16em] uppercase text-[var(--eg-ink-strong)] hover:text-[var(--eg-brass)] whitespace-nowrap"
          >
            <span>View Programme</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <span className="font-mono-spec text-[11px] text-[var(--eg-muted)] whitespace-nowrap">
            {programme.billingCycle}
          </span>
        </div>
      </div>
    </article>
  );
}
