import {useEffect, useRef, useState} from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  MapPin,
  Phone,
} from 'lucide-react';
import {CoachCard} from '../components/CoachCard';
import {DayNightHero} from '../components/DayNightHero';
import {EditorialImage} from '../components/EditorialImage';
import {FreeTrialForm} from '../components/FreeTrialForm';
import {ProgrammeCard} from '../components/ProgrammeCard';
import {useClub} from '../context/ClubContext';
import {useRouter} from '../context/RouterContext';
import {
  buildWhatsAppUrl,
  CLUB_INFO,
  COACHES,
  ILLUSTRATIVE_CLUB_STATS,
  MEMBERSHIP_TIERS,
  SAMPLE_TESTIMONIALS,
  SERVICES,
  TRAINING_ZONES,
  TRANSFORMATION_STORIES,
} from '../data/club';
import {JOURNAL_ARTICLES} from '../data/journal';
import {PROGRAMMES} from '../data/programmes';

function AnimatedCounter({value, suffix}: {value: number; suffix: string}) {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const animatedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(value);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !animatedRef.current) {
          animatedRef.current = true;
          const start = performance.now();
          const duration = 1100;
          const isDecimal = !Number.isInteger(value);

          const tick = (now: number) => {
            const t = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            const cur = value * eased;
            setDisplay(isDecimal ? Number(cur.toFixed(1)) : Math.round(cur));
            if (t < 1) window.requestAnimationFrame(tick);
          };
          window.requestAnimationFrame(tick);
        }
      },
      {threshold: 0.3}
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return (
    <span ref={ref} className="font-display text-4xl font-semibold tabular-nums text-[var(--eg-ink-strong)] sm:text-5xl">
      {Number.isInteger(value) ? display.toLocaleString('en-IN') : display.toFixed(1)}
      <span className="text-[var(--eg-brass)]">{suffix}</span>
    </span>
  );
}

export function HomePage() {
  const {navigate} = useRouter();
  const {formatPrice, openTrialModal} = useClub();

  const collectionRef = useRef<HTMLDivElement>(null);
  const [openServiceId, setOpenServiceId] = useState<string>(SERVICES[0].id);
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [activePhase, setActivePhase] = useState<Record<string, 'before' | 'after'>>({});

  const featuredProgrammes = PROGRAMMES.filter((p) => p.featured);
  const journalHighlights = JOURNAL_ARTICLES.slice(0, 3);
  const activeTestimonial = SAMPLE_TESTIMONIALS[testimonialIdx];

  const scrollCollection = (dir: -1 | 1) => {
    const el = collectionRef.current;
    if (!el) return;
    el.scrollBy({left: dir * 420, behavior: 'smooth'});
  };

  return (
    <div>
      {/* 1. DAY-TO-NIGHT CINEMATIC HERO */}
      <DayNightHero />

      {/* 2. THE TRAINING COLLECTION (Horizontal Editorial Showcase) */}
      <section className="border-b border-[var(--eg-border)] py-24 lg:py-36">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eg-meta-label text-[var(--eg-brass)]">The Training Collection</p>
              <h2 className="eg-section-title mt-3 font-display font-semibold uppercase text-[var(--eg-ink-strong)]">
                Structured Tracks. Measurable Output.
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden items-center gap-2 sm:flex">
                <button
                  type="button"
                  onClick={() => scrollCollection(-1)}
                  aria-label="Scroll programmes left"
                  className="inline-flex h-11 w-11 items-center justify-center border border-[var(--eg-border)] text-[var(--eg-ink)] transition-colors hover:border-[var(--eg-brass)] hover:text-[var(--eg-brass)]"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollCollection(1)}
                  aria-label="Scroll programmes right"
                  className="inline-flex h-11 w-11 items-center justify-center border border-[var(--eg-border)] text-[var(--eg-ink)] transition-colors hover:border-[var(--eg-brass)] hover:text-[var(--eg-brass)]"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => navigate('/programmes')}
                className="inline-flex h-11 items-center gap-2 border border-[var(--eg-border)] px-5 text-xs font-medium tracking-[0.16em] uppercase text-[var(--eg-ink-strong)] transition-colors hover:border-[var(--eg-brass)] hover:text-[var(--eg-brass)] whitespace-nowrap"
              >
                <span>All 12 Programmes</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div
            ref={collectionRef}
            className="eg-no-scrollbar mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4"
          >
            {featuredProgrammes.map((programme) => (
              <div
                key={programme.id}
                className="w-[88vw] max-w-[400px] shrink-0 snap-start sm:w-[390px]"
              >
                <ProgrammeCard programme={programme} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. BRAND STATEMENT & ANIMATED KEY NUMBERS */}
      <section className="border-b border-[var(--eg-border)] bg-[var(--eg-surface)] py-24 lg:py-36">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <p className="eg-meta-label text-[var(--eg-brass)]">Club Philosophy</p>
              <p className="mt-3 font-mono-spec text-xs text-[var(--eg-muted)]">
                JAMALPUR · LUDHIANA
              </p>
            </div>

            <div className="lg:col-span-9">
              <blockquote className="font-display text-3xl leading-[1.14] font-normal tracking-wide uppercase text-[var(--eg-ink-strong)] sm:text-4xl lg:text-5xl">
                Strength is built quietly. Through repetition, discipline, and consistency. We
                believe the right environment changes the way you train. The right guidance changes
                the way you progress. At The Expert Gym, every session has a purpose.
              </blockquote>
            </div>
          </div>

          <div className="eg-brass-rule my-14 opacity-70" />

          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <p className="eg-meta-label text-[var(--eg-muted)]">
              Club Scale — Illustrative Demo Metrics
            </p>
            <p className="font-mono-spec text-[11px] text-[var(--eg-muted)]">
              FIGURES SUBJECT TO LIVE CLUB AUDIT
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-px border border-[var(--eg-border)] bg-[var(--eg-border)] md:grid-cols-5">
            {ILLUSTRATIVE_CLUB_STATS.map((stat) => (
              <div key={stat.label} className="bg-[var(--eg-bg)] p-6">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                <p className="mt-3 text-xs font-medium tracking-[0.12em] uppercase text-[var(--eg-ink-strong)]">
                  {stat.label}
                </p>
                <p className="mt-1 text-[11px] text-[var(--eg-muted)]">{stat.context}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. TRAINING ZONES (7 Asymmetric Image-Led Tiles) */}
      <section className="border-b border-[var(--eg-border)] py-24 lg:py-36">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eg-meta-label text-[var(--eg-brass)]">Architecture of Training</p>
              <h2 className="eg-section-title mt-3 font-display font-semibold uppercase text-[var(--eg-ink-strong)]">
                Seven Dedicated Performance Zones
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[var(--eg-muted)]">
              Each zone is acoustically and spatially isolated so heavy barbell sets, private
              coaching, conditioning turf, and recovery never collide.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-6">
            {TRAINING_ZONES.map((zone, idx) => {
              const spanClass =
                idx === 0
                  ? 'md:col-span-4 min-h-[360px]'
                  : idx === 1
                    ? 'md:col-span-2 min-h-[360px]'
                    : idx === 2 || idx === 3 || idx === 4
                      ? 'md:col-span-2 min-h-[320px]'
                      : 'md:col-span-3 min-h-[300px]';

              return (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() =>
                    navigate(`/programmes?category=${encodeURIComponent(zone.programmeCategory)}`)
                  }
                  className={`group relative flex flex-col justify-end overflow-hidden border border-[var(--eg-border)] bg-[#161514] p-6 text-left transition-colors hover:border-[#B99A62] ${spanClass}`}
                >
                  <div className="pointer-events-none absolute inset-0">
                    <EditorialImage
                      src={zone.image}
                      alt={zone.name}
                      className="h-full w-full"
                      imgClassName={`transition-transform duration-700 ease-out group-hover:scale-105 ${zone.imagePosition ?? 'object-center'}`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0C]/92 via-[#0B0B0C]/45 to-[#0B0B0C]/20 transition-opacity duration-300 group-hover:via-[#0B0B0C]/65" />
                  </div>

                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-spec text-[11px] tracking-[0.2em] text-[#B99A62]">
                        ZONE {zone.number}
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 text-[#B99A62] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="mt-2 font-display text-2xl font-medium tracking-wide uppercase text-[#F7F5F0] sm:text-3xl">
                      {zone.name}
                    </h3>
                    <p className="mt-1 font-mono-spec text-[11px] tracking-[0.1em] text-[#E9E3D8]/75">
                      {zone.shortSpec}
                    </p>

                    <div className="mt-3 max-h-0 overflow-hidden opacity-0 transition-all duration-300 group-hover:max-h-40 group-hover:opacity-100 group-focus-visible:max-h-40 group-focus-visible:opacity-100">
                      <p className="text-xs leading-relaxed text-[#E9E3D8]/90">{zone.description}</p>
                      <p className="mt-2 font-mono-spec text-[10px] tracking-[0.14em] uppercase text-[#B99A62]">
                        {zone.equipmentHighlights.join(' · ')}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. SERVICES (10 Numbered Editorial Accordions) */}
      <section className="border-b border-[var(--eg-border)] bg-[var(--eg-surface)] py-24 lg:py-36">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="eg-meta-label text-[var(--eg-brass)]">Disciplines & Coaching</p>
              <h2 className="eg-section-title mt-3 font-display font-semibold uppercase text-[var(--eg-ink-strong)]">
                Ten Services Built for Long-Term Progress
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[var(--eg-muted)]">
                Every service at The Expert Gym follows documented progressions, clean movement
                standards, and honest accountability.
              </p>
              <button
                type="button"
                onClick={() => navigate('/services')}
                className="mt-7 inline-flex h-11 items-center gap-2 border border-[var(--eg-border)] px-5 text-xs font-medium tracking-[0.16em] uppercase text-[var(--eg-ink-strong)] hover:border-[var(--eg-brass)] hover:text-[var(--eg-brass)]"
              >
                <span>Explore Full Service Guide</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="divide-y divide-[var(--eg-border)] border-y border-[var(--eg-border)] lg:col-span-8">
              {SERVICES.map((service) => {
                const isOpen = openServiceId === service.id;
                return (
                  <div key={service.id}>
                    <button
                      type="button"
                      onClick={() => setOpenServiceId(isOpen ? '' : service.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[var(--eg-brass)]"
                    >
                      <div className="flex items-baseline gap-5">
                        <span className="font-mono-spec text-xs text-[var(--eg-brass)]">
                          {service.number}.
                        </span>
                        <span className="font-display text-xl font-medium tracking-wide uppercase text-[var(--eg-ink-strong)] sm:text-2xl">
                          {service.title}
                        </span>
                      </div>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[var(--eg-muted)] transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[var(--eg-brass)]' : ''
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="grid grid-cols-1 gap-6 pb-7 pl-9 sm:grid-cols-12">
                        <div className="sm:col-span-8">
                          <p className="text-sm leading-relaxed text-[var(--eg-ink)]">
                            {service.description}
                          </p>
                          <p className="mt-3 font-mono-spec text-xs text-[var(--eg-muted)]">
                            COMMITMENT — {service.expectedCommitment}
                          </p>
                        </div>
                        <div className="flex flex-col justify-end gap-2 sm:col-span-4 sm:items-end">
                          <button
                            type="button"
                            onClick={() => navigate(`/services#${service.id}`)}
                            className="eg-link-underline text-xs font-medium tracking-[0.14em] uppercase text-[var(--eg-brass)]"
                          >
                            Read Full Breakdown
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              openTrialModal({
                                subject: `Service Enquiry — ${service.title}`,
                                defaultGoal: service.title,
                              })
                            }
                            className="eg-link-underline text-xs tracking-[0.14em] uppercase text-[var(--eg-ink-strong)]"
                          >
                            Enquire Now
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. MEMBERSHIP & PRIVATE COACHING (INR / USD Toggleable) */}
      <section id="memberships" className="border-b border-[var(--eg-border)] py-24 lg:py-36">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eg-meta-label text-[var(--eg-brass)]">Membership & Private Coaching</p>
              <h2 className="eg-section-title mt-3 font-display font-semibold uppercase text-[var(--eg-ink-strong)]">
                Transparent Club Access
              </h2>
            </div>
            <p className="max-w-md font-mono-spec text-xs leading-relaxed text-[var(--eg-muted)]">
              ILLUSTRATIVE DEMO PRICING — Actual membership tariffs and personal training packages
              are confirmed in person at our Jamalpur reception.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {MEMBERSHIP_TIERS.map((tier) => (
              <div
                key={tier.id}
                className={`flex flex-col justify-between border p-7 transition-colors ${
                  tier.highlight
                    ? 'border-[var(--eg-brass)] bg-[var(--eg-surface)]'
                    : 'border-[var(--eg-border)] bg-[var(--eg-surface)] hover:border-[var(--eg-brass-hairline)]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="eg-meta-label text-[var(--eg-brass)]">
                      {tier.highlight ? 'Flagship Commitment' : 'Club Tier'}
                    </span>
                    <span className="font-mono-spec text-[11px] text-[var(--eg-muted)]">
                      {tier.billingPeriod}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-medium uppercase text-[var(--eg-ink-strong)]">
                    {tier.name}
                  </h3>

                  <div className="mt-5 flex items-baseline gap-2 border-y border-[var(--eg-border)] py-4">
                    <span className="font-mono-spec text-3xl font-medium text-[var(--eg-ink-strong)]">
                      {formatPrice(tier.priceInr)}
                    </span>
                    {tier.effectiveMonthlyInr && (
                      <span className="font-mono-spec text-xs text-[var(--eg-muted)]">
                        ({formatPrice(tier.effectiveMonthlyInr)}/mo eff.)
                      </span>
                    )}
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[var(--eg-muted)]">
                    {tier.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5 text-sm text-[var(--eg-ink)]">
                    {tier.includes.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--eg-brass)]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => openTrialModal({subject: `${tier.name} Consultation`})}
                  className={`mt-8 h-11 w-full text-xs font-semibold tracking-[0.16em] uppercase transition-colors ${
                    tier.highlight
                      ? 'bg-[var(--eg-brass)] text-[#0B0B0C] hover:opacity-90'
                      : 'border border-[var(--eg-border)] text-[var(--eg-ink-strong)] hover:border-[var(--eg-brass)] hover:text-[var(--eg-brass)]'
                  }`}
                >
                  {tier.ctaLabel}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. TRANSFORMATION STORIES (Clearly Labelled Illustrative Profiles) */}
      <section className="border-b border-[var(--eg-border)] bg-[var(--eg-surface)] py-24 lg:py-36">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eg-meta-label text-[var(--eg-brass)]">
                Member Progression · Illustrative Demo Case Studies
              </p>
              <h2 className="eg-section-title mt-3 font-display font-semibold uppercase text-[var(--eg-ink-strong)]">
                Disciplined Execution Over Time
              </h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-[var(--eg-muted)]">
              The profiles below are fictional illustrative examples demonstrating our structured
              tracking methodology. Individual results depend on adherence, sleep, and nutrition.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {TRANSFORMATION_STORIES.map((story) => {
              const phase = activePhase[story.id] ?? 'after';
              return (
                <article
                  key={story.id}
                  className="flex flex-col justify-between border border-[var(--eg-border)] bg-[var(--eg-bg)]"
                >
                  <div>
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <EditorialImage
                        src={story.image}
                        alt={`${story.memberLabel} training visual`}
                        className="h-full w-full"
                        imgClassName={`transition-all duration-500 ${
                          phase === 'before' ? 'grayscale brightness-75 contrast-90' : 'contrast-110'
                        }`}
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

                      {/* Interactive Baseline / Audit Phase Toggle */}
                      <div className="absolute top-3 right-3 flex border border-white/20 bg-black/70 backdrop-blur-md">
                        <button
                          type="button"
                          onClick={() =>
                            setActivePhase((prev) => ({...prev, [story.id]: 'before'}))
                          }
                          className={`px-3 py-1.5 font-mono-spec text-[10px] tracking-[0.14em] uppercase ${
                            phase === 'before'
                              ? 'bg-[#B99A62] text-[#0B0B0C] font-medium'
                              : 'text-[#E9E3D8]'
                          }`}
                        >
                          Week 01
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setActivePhase((prev) => ({...prev, [story.id]: 'after'}))
                          }
                          className={`px-3 py-1.5 font-mono-spec text-[10px] tracking-[0.14em] uppercase ${
                            phase === 'after'
                              ? 'bg-[#B99A62] text-[#0B0B0C] font-medium'
                              : 'text-[#E9E3D8]'
                          }`}
                        >
                          Audit
                        </button>
                      </div>

                      <div className="absolute inset-x-4 bottom-3">
                        <p className="font-mono-spec text-[10px] tracking-[0.16em] uppercase text-[#B99A62]">
                          {phase === 'before' ? 'Illustrative Starting Baseline' : 'Illustrative Completed Audit'}
                        </p>
                        <p className="mt-0.5 text-xs text-[#F7F5F0]">
                          {phase === 'before' ? story.beforeCaption : story.afterCaption}
                        </p>
                      </div>
                    </div>

                    <div className="p-6">
                      <p className="font-mono-spec text-[10px] tracking-[0.16em] uppercase text-[var(--eg-brass)]">
                        {story.programmeCategory} · {story.duration}
                      </p>
                      <h3 className="mt-1.5 font-display text-2xl uppercase text-[var(--eg-ink-strong)]">
                        {story.memberLabel}
                      </h3>

                      <dl className="mt-4 grid grid-cols-3 gap-2 border-y border-[var(--eg-border)] py-3.5">
                        {story.metrics.map((m) => (
                          <div key={m.label}>
                            <dt className="text-[10px] leading-tight text-[var(--eg-muted)]">
                              {m.label}
                            </dt>
                            <dd className="mt-1 font-mono-spec text-sm font-medium text-[var(--eg-ink-strong)]">
                              {m.value}
                            </dd>
                          </div>
                        ))}
                      </dl>

                      <p className="mt-4 text-sm italic leading-relaxed text-[var(--eg-ink)]">
                        “{story.testimonial}”
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. THE COACHES */}
      <section className="border-b border-[var(--eg-border)] py-24 lg:py-36">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eg-meta-label text-[var(--eg-brass)]">Coaching Faculty</p>
              <h2 className="eg-section-title mt-3 font-display font-semibold uppercase text-[var(--eg-ink-strong)]">
                Coaches Who Measure Every Rep
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/about')}
              className="eg-link-underline w-fit text-xs font-medium tracking-[0.16em] uppercase text-[var(--eg-ink-strong)] hover:text-[var(--eg-brass)]"
            >
              Read Full Team Credentials
            </button>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {COACHES.map((coach) => (
              <CoachCard key={coach.id} coach={coach} />
            ))}
          </div>
        </div>
      </section>

      {/* 9. TESTIMONIALS (Quiet Large-Quote Carousel) */}
      <section className="border-b border-[var(--eg-border)] bg-[var(--eg-surface)] py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="flex items-center justify-between gap-4">
            <p className="eg-meta-label text-[var(--eg-brass)]">
              Member Perspectives · Sample Testimonials
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setTestimonialIdx(
                    (i) => (i - 1 + SAMPLE_TESTIMONIALS.length) % SAMPLE_TESTIMONIALS.length
                  )
                }
                aria-label="Previous testimonial"
                className="inline-flex h-10 w-10 items-center justify-center border border-[var(--eg-border)] text-[var(--eg-ink)] hover:border-[var(--eg-brass)] hover:text-[var(--eg-brass)]"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setTestimonialIdx((i) => (i + 1) % SAMPLE_TESTIMONIALS.length)
                }
                aria-label="Next testimonial"
                className="inline-flex h-10 w-10 items-center justify-center border border-[var(--eg-border)] text-[var(--eg-ink)] hover:border-[var(--eg-brass)] hover:text-[var(--eg-brass)]"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="mt-10 max-w-4xl">
            <blockquote className="font-display text-3xl leading-[1.18] font-normal tracking-wide uppercase text-[var(--eg-ink-strong)] sm:text-4xl lg:text-[42px]">
              “{activeTestimonial.quote}”
            </blockquote>

            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono-spec text-xs uppercase">
              <span className="font-medium text-[var(--eg-ink-strong)]">
                {activeTestimonial.member}
              </span>
              <span aria-hidden="true" className="text-[var(--eg-brass)]">·</span>
              <span className="text-[var(--eg-brass)]">{activeTestimonial.programme}</span>
              <span aria-hidden="true" className="text-[var(--eg-muted)]">·</span>
              <span className="text-[var(--eg-muted)]">{activeTestimonial.experience}</span>
            </div>
          </div>

          <div className="mt-8 flex items-center gap-2">
            {SAMPLE_TESTIMONIALS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTestimonialIdx(idx)}
                aria-label={`Read testimonial ${idx + 1}`}
                className={`h-1 transition-all ${
                  idx === testimonialIdx
                    ? 'w-10 bg-[var(--eg-brass)]'
                    : 'w-4 bg-[var(--eg-border)] hover:bg-[var(--eg-muted)]'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 10. FITNESS JOURNAL */}
      <section className="border-b border-[var(--eg-border)] py-24 lg:py-36">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eg-meta-label text-[var(--eg-brass)]">The Fitness Journal</p>
              <h2 className="eg-section-title mt-3 font-display font-semibold uppercase text-[var(--eg-ink-strong)]">
                Notes on Strength, Nutrition & Longevity
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/journal')}
              className="inline-flex h-11 items-center gap-2 border border-[var(--eg-border)] px-5 text-xs font-medium tracking-[0.16em] uppercase text-[var(--eg-ink-strong)] hover:border-[var(--eg-brass)] hover:text-[var(--eg-brass)] whitespace-nowrap"
            >
              <span>Read All Articles</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {journalHighlights.map((article) => (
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
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-medium leading-tight uppercase text-[var(--eg-ink-strong)]">
                      <button
                        type="button"
                        onClick={() => navigate(`/journal/${article.slug}`)}
                        className="text-left transition-colors hover:text-[var(--eg-brass)]"
                      >
                        {article.title}
                      </button>
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[var(--eg-muted)]">
                      {article.summary}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6">
                  <button
                    type="button"
                    onClick={() => navigate(`/journal/${article.slug}`)}
                    className="eg-link-underline inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.16em] uppercase text-[var(--eg-ink-strong)] hover:text-[var(--eg-brass)]"
                  >
                    <span>Read Dispatch</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 11. CLOSING CTA + FREE TRIAL BOOKING FORM */}
      <section className="py-24 lg:py-36">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 border border-[var(--eg-border)] bg-[var(--eg-surface)] p-6 sm:p-10 lg:grid-cols-12 lg:p-14">
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <p className="eg-meta-label text-[var(--eg-brass)]">Complimentary Club Trial</p>
                <h2 className="eg-section-title mt-3 font-display font-semibold uppercase text-[var(--eg-ink-strong)]">
                  YOUR NEXT CHAPTER STARTS HERE.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[var(--eg-muted)]">
                  Experience the floor in person. Meet a coach, test the calibrated strength racks,
                  and walk away with a clear recommendation tailored to your current level and
                  schedule.
                </p>
              </div>

              <div className="mt-8 space-y-3 border-t border-[var(--eg-border)] pt-6 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--eg-brass)]" />
                  <span>{CLUB_INFO.fullAddress}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-[var(--eg-brass)]" />
                  <a
                    href={CLUB_INFO.phoneHref}
                    className="font-mono-spec hover:text-[var(--eg-brass)]"
                  >
                    {CLUB_INFO.phoneDisplay}
                  </a>
                </div>
                <div className="pt-2">
                  <a
                    href={buildWhatsAppUrl('Hello The Expert Gym, I want to schedule my complimentary trial session in Jamalpur, Ludhiana.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="eg-link-underline text-xs font-medium tracking-[0.16em] uppercase text-[var(--eg-brass)]"
                  >
                    Prefer WhatsApp? Message Concierge Directly
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <FreeTrialForm subject="Homepage Free Trial Request" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
