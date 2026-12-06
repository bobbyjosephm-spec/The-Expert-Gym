import {useEffect, useMemo, useState} from 'react';
import {Bookmark, LayoutGrid, List, RotateCcw, Scale, Search} from 'lucide-react';
import {ProgrammeCard} from '../components/ProgrammeCard';
import {useClub} from '../context/ClubContext';
import {useRouter} from '../context/RouterContext';
import {
  DEFAULT_PROGRAMME_FILTERS,
  EXPERIENCE_LEVELS,
  filterAndSortProgrammes,
  PROGRAMME_CATEGORIES,
  PROGRAMMES,
  TRAINING_GOALS,
  type ExperienceLevel,
  type ProgrammeCategory,
  type ProgrammeFilterState,
  type TrainingGoal,
} from '../data/programmes';

export function ProgrammesPage() {
  const {search: queryString} = useRouter();
  const {savedIds, compareIds, setCompareDrawerOpen} = useClub();

  const [filters, setFilters] = useState<ProgrammeFilterState>(() => {
    const params = new URLSearchParams(queryString);
    const cat = params.get('category') as ProgrammeCategory | null;
    const goal = params.get('goal') as TrainingGoal | null;
    const level = params.get('level') as ExperienceLevel | null;
    const coaching = params.get('coaching') === '1';

    return {
      ...DEFAULT_PROGRAMME_FILTERS,
      category: cat && PROGRAMME_CATEGORIES.includes(cat) ? cat : 'All',
      goal: goal && TRAINING_GOALS.includes(goal) ? goal : 'All',
      level: level && EXPERIENCE_LEVELS.includes(level) ? level : 'All',
      coachingOnly: coaching,
    };
  });

  const [layout, setLayout] = useState<'grid' | 'list'>('grid');
  const [isFiltering, setIsFiltering] = useState(false);

  // Sync URL query params if user navigates here from another link with query params
  useEffect(() => {
    const params = new URLSearchParams(queryString);
    if (!params.toString()) return;
    const cat = params.get('category') as ProgrammeCategory | null;
    const goal = params.get('goal') as TrainingGoal | null;
    const coaching = params.get('coaching') === '1';

    setFilters((prev) => ({
      ...prev,
      category: cat && PROGRAMME_CATEGORIES.includes(cat) ? cat : prev.category,
      goal: goal && TRAINING_GOALS.includes(goal) ? goal : prev.goal,
      coachingOnly: coaching ? true : prev.coachingOnly,
    }));
  }, [queryString]);

  const updateFilter = <K extends keyof ProgrammeFilterState>(
    key: K,
    value: ProgrammeFilterState[K]
  ) => {
    setIsFiltering(true);
    setFilters((prev) => ({...prev, [key]: value}));
    window.setTimeout(() => setIsFiltering(false), 180);
  };

  const resetFilters = () => {
    setIsFiltering(true);
    setFilters(DEFAULT_PROGRAMME_FILTERS);
    window.setTimeout(() => setIsFiltering(false), 180);
  };

  const results = useMemo(
    () => filterAndSortProgrammes(PROGRAMMES, filters, savedIds),
    [filters, savedIds]
  );

  const hasActiveFilters =
    filters.search.trim() !== '' ||
    filters.category !== 'All' ||
    filters.goal !== 'All' ||
    filters.level !== 'All' ||
    filters.duration !== 'All' ||
    filters.frequency !== 'All' ||
    filters.coachingOnly ||
    filters.savedOnly;

  return (
    <div className="pt-24 pb-24 lg:pt-32 lg:pb-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Page Header */}
        <header className="border-b border-[var(--eg-border)] pb-10">
          <p className="eg-meta-label text-[var(--eg-brass)]">
            The Expert Gym · Training Collection
          </p>
          <div className="mt-3 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <h1 className="eg-section-title font-display font-semibold uppercase text-[var(--eg-ink-strong)]">
                Twelve Structured Training Programmes
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--eg-muted)] sm:text-base">
                Filter by discipline, training objective, weekly schedule, or experience tier.
                Bookmark favourites or compare up to three tracks side by side.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => updateFilter('savedOnly', !filters.savedOnly)}
                aria-pressed={filters.savedOnly}
                className={`inline-flex h-10 items-center gap-2 border px-4 text-xs tracking-[0.14em] uppercase transition-colors whitespace-nowrap ${
                  filters.savedOnly
                    ? 'border-[var(--eg-brass)] bg-[var(--eg-brass-soft)] text-[var(--eg-brass)]'
                    : 'border-[var(--eg-border)] text-[var(--eg-ink)] hover:border-[var(--eg-brass)]'
                }`}
              >
                <Bookmark className="h-3.5 w-3.5" />
                <span>Saved ({savedIds.length})</span>
              </button>

              <button
                type="button"
                onClick={() => setCompareDrawerOpen(true)}
                className="inline-flex h-10 items-center gap-2 border border-[var(--eg-border)] px-4 text-xs tracking-[0.14em] uppercase text-[var(--eg-ink)] transition-colors hover:border-[var(--eg-brass)] hover:text-[var(--eg-brass)] whitespace-nowrap"
              >
                <Scale className="h-3.5 w-3.5 text-[var(--eg-brass)]" />
                <span>Compare ({compareIds.length}/3)</span>
              </button>
            </div>
          </div>
        </header>

        {/* Category Segmented Quick Bar */}
        <div
          role="region"
          aria-label="Filter by programme category"
          className="eg-no-scrollbar flex items-center gap-2 overflow-x-auto border-b border-[var(--eg-border)] py-5"
        >
          <button
            type="button"
            onClick={() => updateFilter('category', 'All')}
            className={`h-9 shrink-0 border px-3.5 text-xs tracking-[0.14em] uppercase transition-colors whitespace-nowrap ${
              filters.category === 'All'
                ? 'border-[var(--eg-brass)] bg-[var(--eg-brass)] font-medium text-[#0B0B0C]'
                : 'border-[var(--eg-border)] text-[var(--eg-muted)] hover:border-[var(--eg-brass-hairline)] hover:text-[var(--eg-ink-strong)]'
            }`}
          >
            All Categories
          </button>
          {PROGRAMME_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => updateFilter('category', cat)}
              className={`h-9 shrink-0 border px-3.5 text-xs tracking-[0.14em] uppercase transition-colors whitespace-nowrap ${
                filters.category === cat
                  ? 'border-[var(--eg-brass)] bg-[var(--eg-brass)] font-medium text-[#0B0B0C]'
                  : 'border-[var(--eg-border)] text-[var(--eg-muted)] hover:border-[var(--eg-brass-hairline)] hover:text-[var(--eg-ink-strong)]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Detailed Multi-Facet Filter Bar */}
        <section
          aria-label="Refine programmes"
          className="mt-6 grid grid-cols-1 gap-3 border border-[var(--eg-border)] bg-[var(--eg-surface)] p-4 sm:grid-cols-2 lg:grid-cols-12"
        >
          {/* Search Input */}
          <div className="relative lg:col-span-3">
            <label htmlFor="prog-search" className="sr-only">
              Search programmes
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--eg-muted)]"
              aria-hidden="true"
            />
            <input
              id="prog-search"
              type="search"
              placeholder="Search strength, turf, beginner..."
              value={filters.search}
              onChange={(e) => updateFilter('search', e.target.value)}
              className="h-11 w-full border border-[var(--eg-border)] bg-[var(--eg-bg)] pr-3 pl-10 text-sm text-[var(--eg-ink-strong)] placeholder:text-[var(--eg-muted)]/60 focus:border-[var(--eg-brass)] focus:outline-none"
            />
          </div>

          {/* Goal */}
          <div className="lg:col-span-2">
            <label htmlFor="prog-goal" className="sr-only">
              Training goal
            </label>
            <select
              id="prog-goal"
              value={filters.goal}
              onChange={(e) => updateFilter('goal', e.target.value as TrainingGoal | 'All')}
              className="h-11 w-full border border-[var(--eg-border)] bg-[var(--eg-bg)] px-3 text-xs text-[var(--eg-ink-strong)] focus:border-[var(--eg-brass)] focus:outline-none"
            >
              <option value="All">All Goals</option>
              {TRAINING_GOALS.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>

          {/* Experience Level */}
          <div className="lg:col-span-2">
            <label htmlFor="prog-level" className="sr-only">
              Experience level
            </label>
            <select
              id="prog-level"
              value={filters.level}
              onChange={(e) => updateFilter('level', e.target.value as ExperienceLevel | 'All')}
              className="h-11 w-full border border-[var(--eg-border)] bg-[var(--eg-bg)] px-3 text-xs text-[var(--eg-ink-strong)] focus:border-[var(--eg-brass)] focus:outline-none"
            >
              <option value="All">All Levels</option>
              {EXPERIENCE_LEVELS.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl}
                </option>
              ))}
            </select>
          </div>

          {/* Duration */}
          <div className="lg:col-span-1">
            <label htmlFor="prog-duration" className="sr-only">
              Duration
            </label>
            <select
              id="prog-duration"
              value={filters.duration}
              onChange={(e) =>
                updateFilter('duration', e.target.value as ProgrammeFilterState['duration'])
              }
              className="h-11 w-full border border-[var(--eg-border)] bg-[var(--eg-bg)] px-2.5 text-xs text-[var(--eg-ink-strong)] focus:border-[var(--eg-brass)] focus:outline-none"
            >
              <option value="All">Duration</option>
              <option value="short">6–8 Weeks</option>
              <option value="medium">10–12 Weeks</option>
              <option value="long">16+ Weeks</option>
            </select>
          </div>

          {/* Weekly Frequency */}
          <div className="lg:col-span-1">
            <label htmlFor="prog-freq" className="sr-only">
              Weekly frequency
            </label>
            <select
              id="prog-freq"
              value={filters.frequency}
              onChange={(e) =>
                updateFilter('frequency', e.target.value as ProgrammeFilterState['frequency'])
              }
              className="h-11 w-full border border-[var(--eg-border)] bg-[var(--eg-bg)] px-2.5 text-xs text-[var(--eg-ink-strong)] focus:border-[var(--eg-brass)] focus:outline-none"
            >
              <option value="All">Days/Wk</option>
              <option value="3">3 Days</option>
              <option value="4">4 Days</option>
              <option value="5+">5+ Days</option>
            </select>
          </div>

          {/* Sort */}
          <div className="lg:col-span-2">
            <label htmlFor="prog-sort" className="sr-only">
              Sort programmes
            </label>
            <select
              id="prog-sort"
              value={filters.sortBy}
              onChange={(e) =>
                updateFilter('sortBy', e.target.value as ProgrammeFilterState['sortBy'])
              }
              className="h-11 w-full border border-[var(--eg-border)] bg-[var(--eg-bg)] px-3 text-xs text-[var(--eg-ink-strong)] focus:border-[var(--eg-brass)] focus:outline-none"
            >
              <option value="recommended">Sort: Recommended</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="duration-desc">Duration: Longest</option>
              <option value="level-desc">Intensity: Elite First</option>
            </select>
          </div>

          {/* Grid / List View Switch */}
          <div className="flex items-center justify-end gap-1.5 lg:col-span-1">
            <button
              type="button"
              onClick={() => setLayout('grid')}
              aria-label="Grid view"
              aria-pressed={layout === 'grid'}
              className={`inline-flex h-11 w-11 items-center justify-center border transition-colors ${
                layout === 'grid'
                  ? 'border-[var(--eg-brass)] bg-[var(--eg-brass)] text-[#0B0B0C]'
                  : 'border-[var(--eg-border)] text-[var(--eg-muted)] hover:text-[var(--eg-ink-strong)]'
              }`}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setLayout('list')}
              aria-label="List view"
              aria-pressed={layout === 'list'}
              className={`inline-flex h-11 w-11 items-center justify-center border transition-colors ${
                layout === 'list'
                  ? 'border-[var(--eg-brass)] bg-[var(--eg-brass)] text-[#0B0B0C]'
                  : 'border-[var(--eg-border)] text-[var(--eg-muted)] hover:text-[var(--eg-ink-strong)]'
              }`}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </section>

        {/* Sub-Toolbar: Personal Coaching Toggle + Count + Reset */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4">
            <p className="font-mono-spec text-xs text-[var(--eg-muted)]">
              SHOWING <span className="text-[var(--eg-ink-strong)]">{results.length}</span> OF{' '}
              {PROGRAMMES.length} PROGRAMMES
            </p>

            <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-[var(--eg-ink)]">
              <input
                type="checkbox"
                checked={filters.coachingOnly}
                onChange={(e) => updateFilter('coachingOnly', e.target.checked)}
                className="h-4 w-4 accent-[var(--eg-brass)]"
              />
              <span>Personal Coaching Ready Only</span>
            </label>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 text-xs tracking-[0.14em] uppercase text-[var(--eg-brass)] hover:underline"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset All Filters</span>
            </button>
          )}
        </div>

        {/* Results Grid / List / Skeleton / Empty State */}
        <div className="mt-8">
          {isFiltering ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  aria-hidden="true"
                  className="animate-pulse border border-[var(--eg-border)] bg-[var(--eg-surface)]"
                >
                  <div className="aspect-[4/3] bg-[var(--eg-surface-elevated)]" />
                  <div className="space-y-3 p-5">
                    <div className="h-3 w-24 bg-[var(--eg-surface-elevated)]" />
                    <div className="h-6 w-3/4 bg-[var(--eg-surface-elevated)]" />
                    <div className="h-12 w-full bg-[var(--eg-surface-elevated)]" />
                    <div className="h-16 w-full bg-[var(--eg-surface-elevated)]" />
                  </div>
                </div>
              ))}
            </div>
          ) : results.length === 0 ? (
            <div className="border border-[var(--eg-border)] bg-[var(--eg-surface)] px-6 py-20 text-center">
              <p className="eg-meta-label text-[var(--eg-brass)]">No Matching Tracks</p>
              <h2 className="mt-3 font-display text-3xl uppercase text-[var(--eg-ink-strong)]">
                No Programmes Match Your Active Criteria
              </h2>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[var(--eg-muted)]">
                Adjust your training frequency, experience level, or category filter — or reset to
                inspect all twelve structured tracks.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-7 h-11 bg-[var(--eg-brass)] px-6 text-xs font-semibold tracking-[0.16em] uppercase text-[#0B0B0C]"
              >
                Reset All Filters
              </button>
            </div>
          ) : layout === 'list' ? (
            <div className="space-y-5">
              {results.map((programme) => (
                <ProgrammeCard key={programme.id} programme={programme} layout="list" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {results.map((programme) => (
                <ProgrammeCard key={programme.id} programme={programme} layout="grid" />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
