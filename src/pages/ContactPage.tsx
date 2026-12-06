import {ArrowUpRight, Clock, MapPin, MessageSquare, Phone} from 'lucide-react';
import {FreeTrialForm} from '../components/FreeTrialForm';
import {buildWhatsAppUrl, CLUB_INFO} from '../data/club';

export function ContactPage() {
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    'Jamalpur, Sector 39, Chandigarh Road, Ludhiana, Punjab 141010'
  )}`;

  return (
    <div className="pt-24 pb-24 lg:pt-32 lg:pb-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <header className="border-b border-[var(--eg-border)] pb-10">
          <p className="eg-meta-label text-[var(--eg-brass)]">Contact & Club Concierge</p>
          <h1 className="eg-section-title mt-3 font-display font-semibold uppercase text-[var(--eg-ink-strong)]">
            Visit The Expert Gym in Jamalpur, Ludhiana
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--eg-muted)] sm:text-base">
            Book a complimentary floor tour, enquire about personal coaching slots, or connect with
            our reception directly via phone or WhatsApp.
          </p>
        </header>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left 5 Columns: Direct Info, Quick Actions & Architectural Map Embed Placeholder */}
          <div className="space-y-6 lg:col-span-5">
            <div className="border border-[var(--eg-border)] bg-[var(--eg-surface)] p-6 sm:p-8">
              <p className="eg-meta-label text-[var(--eg-brass)]">Club Address</p>
              <address className="mt-3 flex items-start gap-3 text-base not-italic leading-relaxed text-[var(--eg-ink-strong)]">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[var(--eg-brass)]" />
                <span>
                  {CLUB_INFO.addressLine1}
                  <br />
                  {CLUB_INFO.addressLine2}
                </span>
              </address>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={CLUB_INFO.phoneHref}
                  className="inline-flex h-11 flex-1 items-center justify-center gap-2 border border-[var(--eg-border)] bg-[var(--eg-bg)] px-4 font-mono-spec text-xs text-[var(--eg-ink-strong)] transition-colors hover:border-[var(--eg-brass)] hover:text-[var(--eg-brass)] whitespace-nowrap"
                >
                  <Phone className="h-3.5 w-3.5 text-[var(--eg-brass)]" />
                  <span>Call Reception</span>
                </a>
                <a
                  href={buildWhatsAppUrl(
                    'Hello The Expert Gym Ludhiana, I have an enquiry regarding membership and trial timings.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 flex-1 items-center justify-center gap-2 bg-[var(--eg-brass)] px-4 text-xs font-semibold tracking-[0.14em] uppercase text-[#0B0B0C] transition-opacity hover:opacity-90 whitespace-nowrap"
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  <span>WhatsApp Us</span>
                </a>
              </div>

              <div className="mt-7 border-t border-[var(--eg-border)] pt-6">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-[var(--eg-brass)]" />
                  <p className="eg-meta-label text-[var(--eg-brass)]">Opening Hours</p>
                </div>

                <div className="mt-4 space-y-2.5 text-sm">
                  {CLUB_INFO.hours.map((row) => (
                    <div key={row.days} className="flex items-center justify-between gap-4">
                      <span className="text-[var(--eg-muted)]">{row.days}</span>
                      <span className="font-mono-spec text-[var(--eg-ink-strong)]">{row.time}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-xs text-[var(--eg-muted)]">{CLUB_INFO.hoursNote}</p>
              </div>

              <div className="mt-6 flex items-center gap-6 border-t border-[var(--eg-border)] pt-5 text-xs tracking-[0.14em] uppercase">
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

            {/* Architectural Google Maps Embed Placeholder for Jamalpur, Ludhiana */}
            <div className="relative overflow-hidden border border-[var(--eg-border)] bg-[var(--eg-surface)] p-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, var(--eg-border) 1px, transparent 1px), linear-gradient(to bottom, var(--eg-border) 1px, transparent 1px)',
                  backgroundSize: '28px 28px',
                }}
              />
              <div className="relative z-10">
                <div className="flex items-center justify-between">
                  <span className="eg-meta-label text-[var(--eg-brass)]">
                    Location Map · Embed Placeholder
                  </span>
                  <span className="font-mono-spec text-[11px] text-[var(--eg-muted)]">
                    {CLUB_INFO.coordinates}
                  </span>
                </div>

                {/* Architectural Vector Plot */}
                <div className="my-5 flex aspect-[16/9] flex-col items-center justify-center border border-[var(--eg-brass-hairline)] bg-[var(--eg-bg)]/85 p-5 text-center backdrop-blur-sm">
                  <div className="flex h-11 w-11 items-center justify-center border border-[var(--eg-brass)] bg-[var(--eg-brass-soft)] text-[var(--eg-brass)]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <p className="mt-3 font-display text-xl uppercase text-[var(--eg-ink-strong)]">
                    Jamalpur · Chandigarh Road Corridor
                  </p>
                  <p className="mt-1 font-mono-spec text-[11px] text-[var(--eg-muted)]">
                    SECTOR 39, LUDHIANA, PUNJAB 141010 · AMPLE MEMBER PARKING
                  </p>
                </div>

                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 w-full items-center justify-center gap-2 border border-[var(--eg-border)] bg-[var(--eg-bg)] text-xs tracking-[0.14em] uppercase text-[var(--eg-ink-strong)] hover:border-[var(--eg-brass)] hover:text-[var(--eg-brass)]"
                >
                  <span>Open Directions in Google Maps</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right 7 Columns: Validated Enquiry & Free Trial Booking Form */}
          <div className="border border-[var(--eg-border)] bg-[var(--eg-surface)] p-6 sm:p-10 lg:col-span-7">
            <p className="eg-meta-label text-[var(--eg-brass)]">Direct Enquiry & Free Trial</p>
            <h2 className="mt-2 font-display text-3xl uppercase text-[var(--eg-ink-strong)] sm:text-4xl">
              Book Your Visit or Ask Our Coaches
            </h2>
            <p className="mt-3 mb-8 text-sm leading-relaxed text-[var(--eg-muted)]">
              Submit your preferred date, time slot, and training objective. Reception responds
              within one business day.
            </p>

            <FreeTrialForm
              subject="Contact Page Enquiry & Free Trial"
              submitLabel="Send Enquiry & Book Trial"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
