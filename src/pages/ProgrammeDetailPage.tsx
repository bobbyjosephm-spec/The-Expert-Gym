import {useEffect, useState} from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Bookmark,
  Check,
  Maximize2,
  MessageSquare,
  Moon,
  Scale,
  Share2,
  Sun,
  X,
} from 'lucide-react';
import {CoachCard} from '../components/CoachCard';
import {EditorialImage} from '../components/EditorialImage';
import {FitnessCalculators} from '../components/FitnessCalculators';
import {FitnessPerformanceIndex} from '../components/FitnessPerformanceIndex';
import {FreeTrialForm} from '../components/FreeTrialForm';
import {PerformanceLevelGauge} from '../components/PerformanceLevelGauge';
import {ProgrammeCard} from '../components/ProgrammeCard';
import {useClub} from '../context/ClubContext';
import {useRouter} from '../context/RouterContext';
import {buildWhatsAppUrl, COACHES} from '../data/club';
import {getProgrammeById, PROGRAMMES} from '../data/programmes';
import {NotFoundPage} from './NotFoundPage';

interface ProgrammeDetailPageProps {
  slug: string;
}

export function ProgrammeDetailPage({slug}: ProgrammeDetailPageProps) {
  const {navigate} = useRouter();
  const {
    formatPrice,
    isSaved,
    toggleSaved,
    isCompared,
    toggleCompare,
    openTrialModal,
    showToast,
  } = useClub();

  const programme = getProgrammeById(slug);
  const [activeSlide, setActiveSlide] = useState(0);
  const [lightingMode, setLightingMode] = useState<'default' | 'day' | 'night'>('default');
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    setActiveSlide(0);
    setLightingMode('default');
  }, [slug]);

  if (!programme) {
    return <NotFoundPage />;
  }

  const coach = COACHES.find((c) => c.id === programme.coachId) ?? COACHES[0];
  const related = PROGRAMMES.filter(
    (p) =>
      p.id !== programme.id &&
      (p.category === programme.category || p.goals.some((g) => programme.goals.includes(g)))
  ).slice(0, 3);

  const saved = isSaved(programme.id);
  const compared = isCompared(programme.id);

  const hasDayNightToggle = Boolean(programme.dayImage && programme.nightImage);
  const currentGalleryItem = programme.gallery[activeSlide] ?? {
    src: programme.image,
    alt: programme.name,
    caption: programme.shortDescription,
  };

  const mainImageSrc =
    lightingMode === 'day' && programme.dayImage
      ? programme.dayImage
      : lightingMode === 'night' && programme.nightImage
        ? programme.nightImage
        : currentGalleryItem.src;

  const handleShare = async () => {
    const shareUrl = window.location.href;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareUrl);
        showToast('Programme link copied to clipboard');
      } else {
        showToast('Copy the page URL to share this programme');
      }
    } catch {
      showToast('Copy the page URL to share this programme');
    }
  };

  return (
    <div className="pt-24 pb-28 lg:pt-32 lg:pb-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Back Breadcrumb */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigate('/programmes')}
            className="inline-flex items-center gap-2 text-xs tracking-[0.16em] uppercase text-[var(--eg-muted)] transition-colors hover:text-[var(--eg-brass)]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Training Collection</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex h-9 items-center gap-1.5 border border-[var(--eg-border)] px-3 text-xs tracking-[0.12em] uppercase text-[var(--eg-ink)] hover:border-[var(--eg-brass)]"
            >
              <Share2 className="h-3.5 w-3.5" />
              <span>Share</span>
            </button>
            <button
              type="button"
              onClick={() => toggleCompare(programme.id)}
              aria-pressed={compared}
              className={`inline-flex h-9 items-center gap-1.5 border px-3 text-xs tracking-[0.12em] uppercase ${
                compared
                  ? 'border-[var(--eg-brass)] bg-[var(--eg-brass-soft)] text-[var(--eg-brass)]'
                  : 'border-[var(--eg-border)] text-[var(--eg-ink)] hover:border-[var(--eg-brass)]'
              }`}
            >
              <Scale className="h-3.5 w-3.5" />
              <span>{compared ? 'Comparing' : 'Compare'}</span>
            </button>
            <button
              type="button"
              onClick={() => toggleSaved(programme.id)}
              aria-pressed={saved}
              className={`inline-flex h-9 items-center gap-1.5 border px-3 text-xs tracking-[0.12em] uppercase ${
                saved
                  ? 'border-[var(--eg-brass)] bg-[var(--eg-brass-soft)] text-[var(--eg-brass)]'
                  : 'border-[var(--eg-border)] text-[var(--eg-ink)] hover:border-[var(--eg-brass)]'
              }`}
            >
              <Bookmark className="h-3.5 w-3.5" fill={saved ? 'currentColor' : 'none'} />
              <span>{saved ? 'Saved' : 'Save'}</span>
            </button>
          </div>
        </div>

        {/* Title Header */}
        <header className="border-b border-[var(--eg-border)] pb-8">
          <div className="flex flex-wrap items-center gap-2.5 font-mono-spec text-xs uppercase text-[var(--eg-brass)]">
            <span>{programme.category}</span>
            <span aria-hidden="true" className="text-[var(--eg-muted)]">·</span>
            <span className="text-[var(--eg-muted)]">{programme.primaryGoal}</span>
            <span aria-hidden="true" className="text-[var(--eg-muted)]">·</span>
            <span className="text-[var(--eg-muted)]">{programme.level} Track</span>
          </div>

          <h1 className="eg-section-title mt-3 font-display font-semibold uppercase text-[var(--eg-ink-strong)]">
            {programme.name}
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-[var(--eg-muted)]">
            {programme.shortDescription}
          </p>
        </header>

        {/* Main 12-Column Layout with Sticky Enquiry Sidebar */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left 8 Columns: Gallery, Specs, Curriculum, Calculators */}
          <div className="space-y-14 lg:col-span-8">
            {/* Large Gallery with Lightbox & Day/Night Lighting Toggle */}
            <div>
              <div className="relative aspect-[16/10] w-full overflow-hidden border border-[var(--eg-border)] bg-[var(--eg-surface)]">
                <EditorialImage
                  src={mainImageSrc}
                  alt={currentGalleryItem.alt}
                  className="h-full w-full"
                  priority
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                <div className="absolute top-4 right-4 flex items-center gap-2">
                  {hasDayNightToggle && (
                    <div className="flex border border-white/20 bg-black/70 backdrop-blur-md">
                      <button
                        type="button"
                        onClick={() => setLightingMode('day')}
                        className={`inline-flex h-9 items-center gap-1.5 px-3 font-mono-spec text-[10px] tracking-[0.14em] uppercase ${
                          lightingMode === 'day'
                            ? 'bg-[#B99A62] text-[#0B0B0C] font-medium'
                            : 'text-[#E9E3D8]'
                        }`}
                      >
                        <Sun className="h-3 w-3" />
                        <span>Day</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setLightingMode('night')}
                        className={`inline-flex h-9 items-center gap-1.5 px-3 font-mono-spec text-[10px] tracking-[0.14em] uppercase ${
                          lightingMode === 'night'
                            ? 'bg-[#B99A62] text-[#0B0B0C] font-medium'
                            : 'text-[#E9E3D8]'
                        }`}
                      >
                        <Moon className="h-3 w-3" />
                        <span>Night</span>
                      </button>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    aria-label="Open full-screen lightbox"
                    className="inline-flex h-9 w-9 items-center justify-center border border-white/20 bg-black/70 text-[#F7F5F0] backdrop-blur-md hover:border-[#B99A62] hover:text-[#B99A62]"
                  >
                    <Maximize2 className="h-4 w-4" />
                  </button>
                </div>

                <p className="absolute inset-x-5 bottom-4 text-xs text-[#E9E3D8]/90">
                  {currentGalleryItem.caption}
                </p>
              </div>

              {programme.gallery.length > 1 && (
                <div className="mt-3 flex items-center gap-3 overflow-x-auto eg-no-scrollbar">
                  {programme.gallery.map((item, idx) => (
                    <button
                      key={`${item.src}-${idx}`}
                      type="button"
                      onClick={() => {
                        setLightingMode('default');
                        setActiveSlide(idx);
                      }}
                      className={`h-16 w-28 shrink-0 overflow-hidden border transition-all ${
                        idx === activeSlide && lightingMode === 'default'
                          ? 'border-[var(--eg-brass)] opacity-100'
                          : 'border-[var(--eg-border)] opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={item.src}
                        alt={item.alt}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Signature Detail #2 & #3: Performance Level Gauge + Full Fitness Performance Index */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
              <div className="md:col-span-4">
                <PerformanceLevelGauge level={programme.level} variant="detail" className="h-full" />
              </div>
              <div className="md:col-span-8">
                <FitnessPerformanceIndex programme={programme} variant="detail" className="h-full" />
              </div>
            </div>

            {/* Programme Overview & Objectives */}
            <section className="space-y-6 border-t border-[var(--eg-border)] pt-10">
              <div>
                <p className="eg-meta-label text-[var(--eg-brass)]">Programme Overview</p>
                <p className="mt-4 text-base leading-relaxed text-[var(--eg-ink)]">
                  {programme.description}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-8 pt-4 md:grid-cols-2">
                <div>
                  <h2 className="font-display text-2xl uppercase text-[var(--eg-ink-strong)]">
                    Training Objectives
                  </h2>
                  <ul className="mt-4 space-y-3 text-sm text-[var(--eg-ink)]">
                    {programme.objectives.map((obj) => (
                      <li key={obj} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--eg-brass)]" />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h2 className="font-display text-2xl uppercase text-[var(--eg-ink-strong)]">
                    Exercise Categories & Equipment
                  </h2>
                  <div className="mt-4 space-y-4">
                    <div>
                      <p className="font-mono-spec text-[10px] tracking-[0.16em] uppercase text-[var(--eg-muted)]">
                        Primary Movement Blocks
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--eg-ink)]">
                        {programme.exerciseCategories.join(' · ')}
                      </p>
                    </div>
                    <div>
                      <p className="font-mono-spec text-[10px] tracking-[0.16em] uppercase text-[var(--eg-muted)]">
                        Club Equipment Utilised
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--eg-ink)]">
                        {programme.equipment.join(' · ')}
                      </p>
                    </div>
                    <div>
                      <p className="font-mono-spec text-[10px] tracking-[0.16em] uppercase text-[var(--eg-muted)]">
                        Target Muscle Groups
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--eg-ink)]">
                        {programme.muscleGroups.join(' · ')}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Weekly Training Schedule */}
            <section className="border-t border-[var(--eg-border)] pt-10">
              <p className="eg-meta-label text-[var(--eg-brass)]">Sample Microcycle</p>
              <h2 className="mt-2 font-display text-3xl uppercase text-[var(--eg-ink-strong)]">
                Weekly Training Structure
              </h2>

              <div className="mt-6 divide-y divide-[var(--eg-border)] border border-[var(--eg-border)] bg-[var(--eg-surface)]">
                {programme.weeklySchedule.map((row) => (
                  <div
                    key={row.day}
                    className="grid grid-cols-1 gap-2 px-5 py-4 sm:grid-cols-12 sm:items-center"
                  >
                    <div className="font-mono-spec text-xs font-medium tracking-[0.16em] uppercase text-[var(--eg-brass)] sm:col-span-2">
                      {row.day}
                    </div>
                    <div className="font-display text-lg uppercase text-[var(--eg-ink-strong)] sm:col-span-4">
                      {row.focus}
                    </div>
                    <div className="text-sm text-[var(--eg-muted)] sm:col-span-4">
                      {row.keyWork}
                    </div>
                    <div className="font-mono-spec text-xs text-[var(--eg-ink)] sm:col-span-2 sm:text-right">
                      {row.duration}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Benefits + Safety & Preparation Guidance */}
            <section className="grid grid-cols-1 gap-6 border-t border-[var(--eg-border)] pt-10 md:grid-cols-2">
              <div className="border border-[var(--eg-border)] bg-[var(--eg-surface)] p-6">
                <h2 className="font-display text-2xl uppercase text-[var(--eg-ink-strong)]">
                  Training Benefits
                </h2>
                <ul className="mt-4 space-y-3 text-sm text-[var(--eg-ink)]">
                  {programme.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--eg-brass)]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-[var(--eg-border)] bg-[var(--eg-surface)] p-6">
                <h2 className="font-display text-2xl uppercase text-[var(--eg-ink-strong)]">
                  Safety & Preparation Guidance
                </h2>
                <ul className="mt-4 space-y-3 text-sm text-[var(--eg-muted)]">
                  {programme.safetyGuidance.map((s) => (
                    <li key={s} className="flex items-start gap-2.5">
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--eg-brass)]" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Lead Coach Section */}
            <section className="border-t border-[var(--eg-border)] pt-10">
              <p className="eg-meta-label text-[var(--eg-brass)]">Programme Lead</p>
              <h2 className="mt-2 font-display text-3xl uppercase text-[var(--eg-ink-strong)]">
                Assigned Club Coach
              </h2>
              <div className="mt-6 max-w-sm">
                <CoachCard coach={coach} />
              </div>
            </section>

            {/* Interactive Educational BMI & Training Goal Calculators */}
            <div className="border-t border-[var(--eg-border)] pt-10">
              <FitnessCalculators />
            </div>

            {/* Inline Schedule a Free Trial Section */}
            <section id="schedule-trial" className="border-t border-[var(--eg-border)] pt-10">
              <div className="border border-[var(--eg-border)] bg-[var(--eg-surface)] p-6 sm:p-8">
                <p className="eg-meta-label text-[var(--eg-brass)]">Visit Jamalpur, Ludhiana</p>
                <h2 className="mt-2 font-display text-3xl uppercase text-[var(--eg-ink-strong)]">
                  Schedule a Free Trial for {programme.name}
                </h2>
                <p className="mt-2 mb-6 text-sm text-[var(--eg-muted)]">
                  Choose a preferred date and time slot for a complimentary baseline session and
                  programme walkthrough.
                </p>
                <FreeTrialForm
                  subject={`Free Trial — ${programme.name}`}
                  defaultGoal={programme.primaryGoal}
                />
              </div>
            </section>
          </div>

          {/* Right 4 Columns: Sticky Enquiry Card */}
          <aside className="lg:col-span-4">
            <div className="border border-[var(--eg-brass-hairline)] bg-[var(--eg-surface)] p-6 lg:sticky lg:top-24">
              <p className="eg-meta-label text-[var(--eg-brass)]">Programme Specification</p>
              <h2 className="mt-2 font-display text-3xl uppercase text-[var(--eg-ink-strong)]">
                {programme.name}
              </h2>

              <div className="mt-5 flex items-baseline justify-between border-y border-[var(--eg-border)] py-4">
                <div>
                  <span className="font-mono-spec text-3xl font-medium text-[var(--eg-ink-strong)]">
                    {formatPrice(programme.priceInr)}
                  </span>
                  <span className="ml-2 text-xs text-[var(--eg-muted)]">
                    / {programme.billingCycle}
                  </span>
                </div>
              </div>

              <dl className="mt-5 space-y-3 text-xs">
                <div className="flex items-center justify-between">
                  <dt className="text-[var(--eg-muted)]">Duration</dt>
                  <dd className="font-mono-spec text-[var(--eg-ink-strong)]">
                    {programme.durationLabel}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-[var(--eg-muted)]">Weekly Cadence</dt>
                  <dd className="font-mono-spec text-[var(--eg-ink-strong)]">
                    {programme.frequencyLabel}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-[var(--eg-muted)]">Experience Level</dt>
                  <dd className="font-mono-spec text-[var(--eg-brass)]">{programme.level}</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-[var(--eg-muted)]">Coaching Option</dt>
                  <dd className="text-right text-[var(--eg-ink-strong)]">
                    {programme.coachingLabel}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 space-y-3">
                <button
                  type="button"
                  onClick={() =>
                    openTrialModal({
                      subject: `Trial Booking — ${programme.name}`,
                      defaultGoal: programme.primaryGoal,
                    })
                  }
                  className="flex h-12 w-full items-center justify-center bg-[var(--eg-brass)] text-xs font-semibold tracking-[0.18em] uppercase text-[#0B0B0C] transition-opacity hover:opacity-90"
                >
                  Book a Free Trial
                </button>

                <a
                  href={buildWhatsAppUrl(
                    `Hello The Expert Gym Ludhiana, I am interested in the "${programme.name}" (${programme.durationLabel}) programme.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 w-full items-center justify-center gap-2 border border-[var(--eg-border)] text-xs font-medium tracking-[0.16em] uppercase text-[var(--eg-ink-strong)] transition-colors hover:border-[var(--eg-brass)] hover:text-[var(--eg-brass)]"
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>

              <p className="mt-4 text-[11px] leading-relaxed text-[var(--eg-muted)]">
                Illustrative INR tariff shown. Final coaching package confirmed after your
                complimentary floor assessment in Jamalpur, Ludhiana.
              </p>
            </div>
          </aside>
        </div>

        {/* Related Programmes */}
        {related.length > 0 && (
          <section className="mt-20 border-t border-[var(--eg-border)] pt-14">
            <p className="eg-meta-label text-[var(--eg-brass)]">Continue Exploring</p>
            <h2 className="mt-2 font-display text-3xl uppercase text-[var(--eg-ink-strong)]">
              Similar Training Tracks
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {related.map((item) => (
                <ProgrammeCard key={item.id} programme={item} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Compact Mobile Sticky Bottom Enquire Bar (<= 56px, respects 15% mobile sticky cap) */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex h-14 items-center justify-between border-t border-[var(--eg-border)] bg-[var(--eg-bg)]/95 px-4 backdrop-blur-md lg:hidden">
        <div className="min-w-0">
          <p className="truncate font-display text-sm uppercase text-[var(--eg-ink-strong)]">
            {programme.name}
          </p>
          <p className="font-mono-spec text-[11px] text-[var(--eg-brass)]">
            {formatPrice(programme.priceInr)} · {programme.durationLabel}
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            openTrialModal({
              subject: `Trial Booking — ${programme.name}`,
              defaultGoal: programme.primaryGoal,
            })
          }
          className="h-9 shrink-0 bg-[var(--eg-brass)] px-4 text-xs font-semibold tracking-[0.14em] uppercase text-[#0B0B0C] whitespace-nowrap"
        >
          Book Trial
        </button>
      </div>

      {/* Fullscreen Lightbox */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Programme image lightbox"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/92 p-4 backdrop-blur-sm"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close lightbox"
            className="absolute top-6 right-6 inline-flex h-11 w-11 items-center justify-center border border-white/25 text-[#F7F5F0] hover:border-[#B99A62]"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="max-h-[85vh] max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <img
              src={mainImageSrc}
              alt={currentGalleryItem.alt}
              referrerPolicy="no-referrer"
              className="max-h-[78vh] w-full object-contain"
            />
            <p className="mt-3 text-center text-xs text-[#E9E3D8]">{currentGalleryItem.caption}</p>
          </div>
        </div>
      )}
    </div>
  );
}
