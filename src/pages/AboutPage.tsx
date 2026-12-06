import {ArrowUpRight, Award, Eye} from 'lucide-react';
import {CoachCard} from '../components/CoachCard';
import {EditorialImage} from '../components/EditorialImage';
import {useClub} from '../context/ClubContext';
import {useRouter} from '../context/RouterContext';
import {CLUB_TIMELINE, COACHES, TRAINING_ZONES} from '../data/club';
import {CLUB_MEDIA} from '../data/media';

const PILLARS = [
  {
    number: '01',
    title: 'Environment Sets the Standard',
    body: 'Calibrated steel, unobstructed platforms, clean acoustics, and controlled lighting remove the friction and noise typical of overcrowded commercial gyms.',
  },
  {
    number: '02',
    title: 'Progression Over Exhaustion',
    body: 'We reject chaotic workouts designed merely to leave you breathless. Every track follows measurable load, tempo, and recovery progressions.',
  },
  {
    number: '03',
    title: 'Respect for Every Starting Point',
    body: 'Whether you are lifting an empty bar for the first time or preparing for a state-level strength total, you receive identical coaching attention.',
  },
];

const CERTIFICATIONS = [
  {title: 'NSCA CSCS Coaching Framework (Demo Placeholder)', scope: 'Barbell Strength & Athletic Periodisation'},
  {title: 'ACE Personal Training Accreditation (Demo Placeholder)', scope: 'Individual Assessment & Programme Design'},
  {title: 'Precision Nutrition Coaching Standard (Demo Placeholder)', scope: 'Habit-Based Indian Dietary Alignment'},
  {title: 'Functional Range Conditioning Standard (Demo Placeholder)', scope: 'Joint Mobility & Active Recovery'},
];

export function AboutPage() {
  const {navigate} = useRouter();
  const {setGalleryOpen, openTrialModal} = useClub();

  return (
    <div className="pt-24 pb-24 lg:pt-32 lg:pb-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Editorial Hero */}
        <header className="grid grid-cols-1 items-stretch gap-10 border-b border-[var(--eg-border)] pb-16 lg:grid-cols-12">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="eg-meta-label text-[var(--eg-brass)]">About The Expert Gym</p>
              <h1 className="eg-section-title mt-3 font-display font-semibold uppercase text-[var(--eg-ink-strong)]">
                Built for Serious Training in Ludhiana.
              </h1>
              <p className="mt-5 text-base leading-relaxed text-[var(--eg-ink)]">
                The Expert Gym was founded in Jamalpur, Ludhiana with a straightforward conviction:
                strength training deserves architectural clarity, calibrated equipment, and coaches
                who take your long-term physical capability seriously.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[var(--eg-muted)]">
                We are not a crowded social lounge or a short-term crash-diet clinic. We are a
                disciplined performance club where business owners, beginners, women lifters, and
                competitive athletes train side by side under clear standards.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => openTrialModal({subject: 'Private Club Tour & Assessment'})}
                className="h-11 bg-[var(--eg-brass)] px-6 text-xs font-semibold tracking-[0.16em] uppercase text-[#0B0B0C]"
              >
                Schedule a Club Tour
              </button>
              <button
                type="button"
                onClick={() => setGalleryOpen(true)}
                className="inline-flex h-11 items-center gap-2 border border-[var(--eg-border)] px-5 text-xs tracking-[0.16em] uppercase text-[var(--eg-ink-strong)] hover:border-[var(--eg-brass)]"
              >
                <Eye className="h-4 w-4 text-[var(--eg-brass)]" />
                <span>Step Inside Gallery</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <EditorialImage
              src={CLUB_MEDIA.heroNight}
              alt="The Expert Gym Ludhiana interior training hall at evening"
              className="aspect-[16/11] h-full w-full border border-[var(--eg-border)] lg:aspect-auto"
              priority
            />
          </div>
        </header>

        {/* Philosophy & Training Approach */}
        <section className="border-b border-[var(--eg-border)] py-20 lg:py-28">
          <div className="max-w-2xl">
            <p className="eg-meta-label text-[var(--eg-brass)]">Fitness Philosophy & Commitment</p>
            <h2 className="eg-section-title mt-3 font-display font-semibold uppercase text-[var(--eg-ink-strong)]">
              Three Non-Negotiable Club Standards
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="border border-[var(--eg-border)] bg-[var(--eg-surface)] p-7"
              >
                <span className="font-mono-spec text-xs text-[var(--eg-brass)]">
                  {pillar.number}.
                </span>
                <h3 className="mt-4 font-display text-2xl uppercase text-[var(--eg-ink-strong)]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--eg-muted)]">
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Facilities Overview */}
        <section className="border-b border-[var(--eg-border)] py-20 lg:py-28">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eg-meta-label text-[var(--eg-brass)]">Jamalpur Facility Architecture</p>
              <h2 className="eg-section-title mt-3 font-display font-semibold uppercase text-[var(--eg-ink-strong)]">
                Purpose-Built Spaces
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/programmes')}
              className="eg-link-underline inline-flex w-fit items-center gap-1.5 text-xs font-medium tracking-[0.16em] uppercase text-[var(--eg-ink-strong)] hover:text-[var(--eg-brass)]"
            >
              <span>Explore Training Programmes</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {TRAINING_ZONES.slice(0, 4).map((zone) => (
              <div
                key={zone.id}
                className="border border-[var(--eg-border)] bg-[var(--eg-surface)] p-6"
              >
                <p className="font-mono-spec text-[11px] text-[var(--eg-brass)]">
                  ZONE {zone.number}
                </p>
                <h3 className="mt-2 font-display text-xl uppercase text-[var(--eg-ink-strong)]">
                  {zone.name}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--eg-muted)]">
                  {zone.description}
                </p>
                <p className="mt-4 border-t border-[var(--eg-border)] pt-3 font-mono-spec text-[10px] uppercase text-[var(--eg-ink)]">
                  {zone.shortSpec}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Coaches & Team */}
        <section className="border-b border-[var(--eg-border)] py-20 lg:py-28">
          <p className="eg-meta-label text-[var(--eg-brass)]">Leadership & Floor Faculty</p>
          <h2 className="eg-section-title mt-3 font-display font-semibold uppercase text-[var(--eg-ink-strong)]">
            The Coaches Behind Your Progression
          </h2>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {COACHES.map((coach) => (
              <CoachCard key={coach.id} coach={coach} />
            ))}
          </div>
        </section>

        {/* Club Timeline & Certifications */}
        <section className="grid grid-cols-1 gap-12 pt-20 lg:grid-cols-12 lg:pt-28">
          <div className="lg:col-span-7">
            <p className="eg-meta-label text-[var(--eg-brass)]">Club Timeline · Illustrative</p>
            <h2 className="mt-3 font-display text-3xl uppercase text-[var(--eg-ink-strong)]">
              Evolution of the Club
            </h2>

            <div className="mt-8 space-y-6 border-l border-[var(--eg-border)] pl-6">
              {CLUB_TIMELINE.map((item) => (
                <div key={item.year} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute top-1.5 -left-[29px] h-2.5 w-2.5 rotate-45 bg-[var(--eg-brass)]"
                  />
                  <p className="font-mono-spec text-xs text-[var(--eg-brass)]">{item.year}</p>
                  <h3 className="mt-1 font-display text-xl uppercase text-[var(--eg-ink-strong)]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--eg-muted)]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <p className="eg-meta-label text-[var(--eg-brass)]">
              Standards & Credentials (Demo Placeholders)
            </p>
            <h2 className="mt-3 font-display text-3xl uppercase text-[var(--eg-ink-strong)]">
              Coaching Certifications
            </h2>

            <div className="mt-8 divide-y divide-[var(--eg-border)] border border-[var(--eg-border)] bg-[var(--eg-surface)]">
              {CERTIFICATIONS.map((cert) => (
                <div key={cert.title} className="flex items-start gap-3 p-5">
                  <Award className="mt-0.5 h-4 w-4 shrink-0 text-[var(--eg-brass)]" />
                  <div>
                    <p className="text-sm font-medium text-[var(--eg-ink-strong)]">{cert.title}</p>
                    <p className="mt-0.5 text-xs text-[var(--eg-muted)]">{cert.scope}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
