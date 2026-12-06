import {ArrowUpRight} from 'lucide-react';
import {EditorialImage} from '../components/EditorialImage';
import {useClub} from '../context/ClubContext';
import {useRouter} from '../context/RouterContext';
import {SERVICES} from '../data/club';

export function ServicesPage() {
  const {openTrialModal} = useClub();
  const {navigate} = useRouter();

  const anchoredServices = SERVICES.filter((s) => s.featuredOnServicesPage);

  return (
    <div className="pt-24 pb-24 lg:pt-32 lg:pb-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <header className="border-b border-[var(--eg-border)] pb-10">
          <p className="eg-meta-label text-[var(--eg-brass)]">The Expert Gym · Services</p>
          <h1 className="eg-section-title mt-3 max-w-4xl font-display font-semibold uppercase text-[var(--eg-ink-strong)]">
            Structured Coaching Disciplines. Zero Guesswork.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--eg-muted)] sm:text-base">
            Explore our core training services below. Each discipline is backed by written
            programming, calibrated club zones, and clear weekly commitment expectations.
          </p>
        </header>

        {/* Sticky Anchored Section Navigator */}
        <nav
          aria-label="Jump to service discipline"
          className="eg-no-scrollbar sticky top-16 z-20 flex items-center gap-2 overflow-x-auto border-b border-[var(--eg-border)] bg-[var(--eg-bg)]/95 py-4 backdrop-blur-md lg:top-[72px]"
        >
          {anchoredServices.map((service) => (
            <a
              key={service.id}
              href={`#${service.id}`}
              onClick={(e) => {
                e.preventDefault();
                const el = document.getElementById(service.id);
                el?.scrollIntoView({behavior: 'smooth', block: 'start'});
              }}
              className="h-9 shrink-0 border border-[var(--eg-border)] px-3.5 leading-9 text-xs tracking-[0.14em] uppercase text-[var(--eg-ink)] transition-colors hover:border-[var(--eg-brass)] hover:text-[var(--eg-brass)] whitespace-nowrap"
            >
              {service.number}. {service.title}
            </a>
          ))}
        </nav>

        {/* Anchored Editorial Service Sections */}
        <div className="divide-y divide-[var(--eg-border)]">
          {anchoredServices.map((service, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <section
                key={service.id}
                id={service.id}
                className="grid scroll-mt-36 grid-cols-1 items-stretch gap-10 py-16 lg:grid-cols-12 lg:py-24"
              >
                <div className={`lg:col-span-6 ${reverse ? 'lg:order-2' : ''}`}>
                  <EditorialImage
                    src={service.image}
                    alt={`${service.title} at The Expert Gym Ludhiana`}
                    className="aspect-[4/3] h-full w-full border border-[var(--eg-border)] lg:aspect-auto lg:min-h-[420px]"
                  />
                </div>

                <div
                  className={`flex flex-col justify-between lg:col-span-6 ${reverse ? 'lg:order-1' : ''}`}
                >
                  <div>
                    <p className="font-mono-spec text-xs tracking-[0.2em] uppercase text-[var(--eg-brass)]">
                      DISCIPLINE {service.number}
                    </p>
                    <h2 className="mt-2 font-display text-3xl font-semibold uppercase text-[var(--eg-ink-strong)] sm:text-4xl">
                      {service.title}
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-[var(--eg-ink)]">
                      {service.description}
                    </p>

                    <dl className="mt-8 space-y-5 border-t border-[var(--eg-border)] pt-6">
                      <div>
                        <dt className="eg-meta-label text-[var(--eg-brass)]">Who It Is For</dt>
                        <dd className="mt-1.5 text-sm leading-relaxed text-[var(--eg-muted)]">
                          {service.whoItIsFor}
                        </dd>
                      </div>
                      <div>
                        <dt className="eg-meta-label text-[var(--eg-brass)]">Training Approach</dt>
                        <dd className="mt-1.5 text-sm leading-relaxed text-[var(--eg-muted)]">
                          {service.trainingApproach}
                        </dd>
                      </div>
                      <div>
                        <dt className="eg-meta-label text-[var(--eg-brass)]">
                          Expected Commitment
                        </dt>
                        <dd className="mt-1.5 font-mono-spec text-xs text-[var(--eg-ink-strong)]">
                          {service.expectedCommitment}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-4 pt-4">
                    <button
                      type="button"
                      onClick={() =>
                        openTrialModal({
                          subject: `Service Consultation — ${service.title}`,
                          defaultGoal: service.title,
                        })
                      }
                      className="h-11 bg-[var(--eg-brass)] px-6 text-xs font-semibold tracking-[0.16em] uppercase text-[#0B0B0C] transition-opacity hover:opacity-90 whitespace-nowrap"
                    >
                      Enquire About {service.title}
                    </button>

                    <button
                      type="button"
                      onClick={() => navigate('/programmes')}
                      className="eg-link-underline inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.14em] uppercase text-[var(--eg-ink-strong)] hover:text-[var(--eg-brass)] whitespace-nowrap"
                    >
                      <span>View Related Programmes</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
