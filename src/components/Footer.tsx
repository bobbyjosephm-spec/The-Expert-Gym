import React, {useState} from 'react';
import {ArrowUpRight, Check, Moon, Sun, X} from 'lucide-react';
import {useClub} from '../context/ClubContext';
import {useRouter} from '../context/RouterContext';
import {buildWhatsAppUrl, CLUB_INFO} from '../data/club';

export function Footer() {
  const {navigate} = useRouter();
  const {theme, toggleTheme, currency, setCurrency, weightUnit, setWeightUnit} = useClub();

  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setEmailError('Enter a valid email address.');
      return;
    }
    setEmailError('');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="border-t border-[var(--eg-border)] bg-[var(--eg-surface)] text-[var(--eg-ink)]">
      <div className="mx-auto max-w-[1440px] px-5 pt-20 pb-12 sm:px-8 lg:px-12 lg:pt-28">
        {/* Monumental Editorial Wordmark */}
        <div className="border-b border-[var(--eg-border)] pb-12 lg:pb-16">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="eg-meta-label text-[var(--eg-brass)]">
                Jamalpur · Ludhiana, Punjab
              </p>
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/');
                }}
                className="mt-3 block font-display text-5xl font-semibold tracking-[0.06em] uppercase text-[var(--eg-ink-strong)] sm:text-7xl lg:text-8xl"
              >
                THE EXPERT GYM
              </a>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[var(--eg-muted)]">
              {CLUB_INFO.tagline} A private strength and performance-training club built for
              measurable progression and enduring discipline.
            </p>
          </div>
        </div>

        {/* Footer 4-Column Structural Grid */}
        <div className="grid grid-cols-1 gap-12 py-14 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Navigation */}
          <div className="lg:col-span-2">
            <h3 className="eg-meta-label text-[var(--eg-brass)]">Club Directory</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {[
                {label: 'Home', to: '/'},
                {label: 'Training Collection', to: '/programmes'},
                {label: 'Services', to: '/services'},
                {label: 'About the Club', to: '/about'},
                {label: 'Fitness Journal', to: '/journal'},
                {label: 'Contact & Visit', to: '/contact'},
              ].map((link) => (
                <li key={link.to}>
                  <a
                    href={link.to}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(link.to);
                    }}
                    className="eg-link-underline text-[var(--eg-ink)] transition-colors hover:text-[var(--eg-brass)]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Location & Hours */}
          <div className="lg:col-span-3">
            <h3 className="eg-meta-label text-[var(--eg-brass)]">Location & Hours</h3>
            <address className="mt-5 space-y-1 text-sm not-italic leading-relaxed text-[var(--eg-ink)]">
              <p>{CLUB_INFO.addressLine1}</p>
              <p>{CLUB_INFO.addressLine2}</p>
            </address>

            <div className="mt-5 space-y-2 border-t border-[var(--eg-border)] pt-4">
              {CLUB_INFO.hours.map((row) => (
                <div key={row.days} className="flex items-center justify-between gap-4 text-xs">
                  <span className="text-[var(--eg-muted)]">{row.days}</span>
                  <span className="font-mono-spec text-[var(--eg-ink-strong)]">{row.time}</span>
                </div>
              ))}
              <p className="pt-1 text-[11px] text-[var(--eg-muted)]">{CLUB_INFO.hoursNote}</p>
            </div>
          </div>

          {/* Column 3: Direct Contact & Channels */}
          <div className="lg:col-span-3">
            <h3 className="eg-meta-label text-[var(--eg-brass)]">Direct Concierge</h3>
            <div className="mt-5 space-y-3 text-sm">
              <a
                href={CLUB_INFO.phoneHref}
                className="block font-mono-spec text-[var(--eg-ink-strong)] transition-colors hover:text-[var(--eg-brass)]"
              >
                {CLUB_INFO.phoneDisplay}
              </a>
              <a
                href={`mailto:${CLUB_INFO.email}`}
                className="block text-[var(--eg-muted)] transition-colors hover:text-[var(--eg-ink-strong)]"
              >
                {CLUB_INFO.email}
              </a>

              <div className="flex flex-wrap items-center gap-4 pt-3 text-xs tracking-[0.14em] uppercase">
                <a
                  href={buildWhatsAppUrl('Hello The Expert Gym Ludhiana, I would like membership details.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="eg-link-underline inline-flex items-center gap-1 text-[var(--eg-brass)]"
                >
                  <span>WhatsApp</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
                <a
                  href={CLUB_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="eg-link-underline inline-flex items-center gap-1 text-[var(--eg-ink)] hover:text-[var(--eg-brass)]"
                >
                  <span>Instagram</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
                <a
                  href={CLUB_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="eg-link-underline inline-flex items-center gap-1 text-[var(--eg-ink)] hover:text-[var(--eg-brass)]"
                >
                  <span>Facebook</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>

          {/* Column 4: Editorial Dispatches Newsletter */}
          <div className="lg:col-span-4">
            <h3 className="eg-meta-label text-[var(--eg-brass)]">Training Dispatches</h3>
            <p className="mt-5 text-sm leading-relaxed text-[var(--eg-muted)]">
              Receive monthly strength programming essays, Ludhiana workshop notices, and seasonal
              nutrition notes. Never spam.
            </p>

            {subscribed ? (
              <div
                role="status"
                className="mt-4 flex items-center gap-2 border border-[var(--eg-brass-hairline)] bg-[var(--eg-bg)] px-4 py-3 text-xs text-[var(--eg-ink-strong)]"
              >
                <Check className="h-4 w-4 text-[var(--eg-brass)]" />
                <span>Subscribed to monthly training dispatches.</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletter} noValidate className="mt-4">
                <div className="flex flex-col gap-2 sm:flex-row">
                  <label htmlFor="eg-newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="eg-newsletter-email"
                    type="email"
                    placeholder="your@email.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (emailError) setEmailError('');
                    }}
                    className="h-11 flex-1 border border-[var(--eg-border)] bg-[var(--eg-bg)] px-3.5 text-sm text-[var(--eg-ink-strong)] placeholder:text-[var(--eg-muted)]/60 focus:border-[var(--eg-brass)] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="h-11 bg-[var(--eg-ink-strong)] px-5 text-xs font-medium tracking-[0.16em] uppercase text-[var(--eg-bg)] transition-colors hover:bg-[var(--eg-brass)] hover:text-[#0B0B0C] whitespace-nowrap shrink-0"
                  >
                    Subscribe
                  </button>
                </div>
                {emailError && (
                  <p role="alert" className="mt-1.5 text-xs text-red-400">
                    {emailError}
                  </p>
                )}
              </form>
            )}

            {/* Club Display Preferences */}
            <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-[var(--eg-border)] pt-5">
              <button
                type="button"
                onClick={toggleTheme}
                className="inline-flex h-9 items-center gap-1.5 border border-[var(--eg-border)] px-3 text-[11px] tracking-[0.14em] uppercase text-[var(--eg-ink)] hover:border-[var(--eg-brass)]"
              >
                {theme === 'dark' ? (
                  <Sun className="h-3.5 w-3.5 text-[var(--eg-brass)]" />
                ) : (
                  <Moon className="h-3.5 w-3.5 text-[var(--eg-brass)]" />
                )}
                <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
              </button>

              <button
                type="button"
                onClick={() => setCurrency(currency === 'INR' ? 'USD' : 'INR')}
                className="inline-flex h-9 items-center border border-[var(--eg-border)] px-3 font-mono-spec text-[11px] text-[var(--eg-ink)] hover:border-[var(--eg-brass)]"
                aria-label="Toggle display currency between INR and USD"
              >
                CURRENCY: {currency}
              </button>

              <button
                type="button"
                onClick={() => setWeightUnit(weightUnit === 'KG' ? 'LB' : 'KG')}
                className="inline-flex h-9 items-center border border-[var(--eg-border)] px-3 font-mono-spec text-[11px] text-[var(--eg-ink)] hover:border-[var(--eg-brass)]"
                aria-label="Toggle weight unit between KG and LB"
              >
                UNITS: {weightUnit}
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Quiet Legal Strip */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-[var(--eg-border)] pt-8 text-xs text-[var(--eg-muted)] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {CLUB_INFO.name}, Ludhiana. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setLegalModal('privacy')}
              className="transition-colors hover:text-[var(--eg-ink-strong)]"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setLegalModal('terms')}
              className="transition-colors hover:text-[var(--eg-ink-strong)]"
            >
              Terms & Conditions
            </button>
          </div>
        </div>
      </div>

      {/* Privacy Policy & Terms Modal */}
      {legalModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={legalModal === 'privacy' ? 'Privacy Policy' : 'Terms and Conditions'}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="max-h-[82vh] w-full max-w-2xl overflow-y-auto border border-[var(--eg-border)] bg-[var(--eg-bg)] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[var(--eg-border)] pb-4">
              <h3 className="font-display text-2xl uppercase text-[var(--eg-ink-strong)]">
                {legalModal === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                aria-label="Close legal notice"
                className="inline-flex h-9 w-9 items-center justify-center border border-[var(--eg-border)] text-[var(--eg-ink)] hover:border-[var(--eg-brass)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-[var(--eg-muted)]">
              {legalModal === 'privacy' ? (
                <>
                  <p>
                    The Expert Gym respects member privacy. Information submitted via trial booking
                    or coaching enquiry forms (name, phone number, fitness goals, and preferred
                    appointment times) is used solely to coordinate your club visit and programme
                    consultation at our Jamalpur, Ludhiana facility.
                  </p>
                  <p>
                    Saved programme selections and display preferences (Dark/Light theme, currency,
                    weight unit) are stored locally in your browser using localStorage and are never
                    sold to third-party advertisers.
                  </p>
                  <p>
                    To request updates or deletion of enquiry records, contact{' '}
                    <span className="text-[var(--eg-ink-strong)]">{CLUB_INFO.email}</span>.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    All membership fees, personal training packages, and programme durations shown
                    on this website represent illustrative demo pricing in INR and are subject to
                    confirmation at reception upon physical registration.
                  </p>
                  <p>
                    Members are required to follow floor safety protocols, re-rack weights after
                    use, and disclose any relevant medical or orthopaedic conditions prior to
                    strenuous resistance training.
                  </p>
                  <p>
                    Training calculators (such as the educational BMI and goal estimators) provide
                    general fitness information only and do not constitute medical diagnosis or
                    guaranteed physical outcomes.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
