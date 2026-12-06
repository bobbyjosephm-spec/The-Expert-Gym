import React, {useState} from 'react';
import {CheckCircle2, Loader2, MessageSquare} from 'lucide-react';
import {buildWhatsAppUrl} from '../data/club';

interface FreeTrialFormProps {
  subject?: string;
  defaultGoal?: string;
  compact?: boolean;
  submitLabel?: string;
  onSuccess?: () => void;
}

const GOAL_OPTIONS = [
  'Build Strength',
  'Muscle Building / Hypertrophy',
  'Fat Loss & Body Recomposition',
  'Personal 1-on-1 Coaching',
  'Beginner Onboarding',
  'Functional Conditioning & Endurance',
  'Mobility & Recovery',
];

const TIME_SLOTS = [
  '05:30 AM – 07:00 AM',
  '07:00 AM – 09:00 AM',
  '10:00 AM – 01:00 PM',
  '05:00 PM – 07:00 PM',
  '07:00 PM – 09:30 PM',
];

interface FormValues {
  name: string;
  phone: string;
  goal: string;
  date: string;
  timeSlot: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  goal?: string;
  date?: string;
}

function getTomorrowIso(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
}

export function FreeTrialForm({
  subject = 'Complimentary Club Trial',
  defaultGoal = 'Build Strength',
  compact = false,
  submitLabel = 'Confirm Free Trial Request',
  onSuccess,
}: FreeTrialFormProps) {
  const [values, setValues] = useState<FormValues>({
    name: '',
    phone: '',
    goal: GOAL_OPTIONS.includes(defaultGoal) ? defaultGoal : GOAL_OPTIONS[0],
    date: getTomorrowIso(),
    timeSlot: TIME_SLOTS[1],
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'submitted' | 'error'>('idle');

  const validate = (v: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (!v.name.trim() || v.name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    const digits = v.phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 13) {
      next.phone = 'Enter a valid 10-digit Indian mobile number.';
    }
    if (!v.goal) {
      next.goal = 'Select your primary training goal.';
    }
    if (!v.date) {
      next.date = 'Choose a preferred visit date.';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setStatus('submitting');
    // Simulated client-side booking confirmation (connect to real booking API in production)
    window.setTimeout(() => {
      setStatus('submitted');
      onSuccess?.();
    }, 700);
  };

  if (status === 'submitted') {
    const whatsappText = `Hello The Expert Gym Ludhiana, I booked a trial request (${subject}). Name: ${values.name}, Goal: ${values.goal}, Preferred Date: ${values.date} (${values.timeSlot}).`;
    return (
      <div
        role="status"
        aria-live="polite"
        className="border border-[var(--eg-brass-hairline)] bg-[var(--eg-surface)] p-6 sm:p-8"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--eg-brass)]" aria-hidden="true" />
          <div>
            <p className="eg-meta-label text-[var(--eg-brass)]">Trial Request Recorded</p>
            <h4 className="mt-1 font-display text-2xl uppercase text-[var(--eg-ink-strong)]">
              We Look Forward to Welcoming You, {values.name.split(' ')[0]}
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-[var(--eg-muted)]">
              Our Jamalpur reception team will confirm your{' '}
              <span className="text-[var(--eg-ink-strong)]">{values.date}</span> ({values.timeSlot})
              appointment via phone on{' '}
              <span className="font-mono-spec text-[var(--eg-ink-strong)]">{values.phone}</span>.
              (Demo submission — connect your CRM or booking endpoint for live dispatch.)
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href={buildWhatsAppUrl(whatsappText)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 bg-[var(--eg-brass)] px-4 text-xs font-medium tracking-[0.14em] uppercase text-[#0B0B0C] transition-opacity hover:opacity-90 whitespace-nowrap"
              >
                <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Send Instantly on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setStatus('idle');
                  setValues((prev) => ({...prev, name: '', phone: '', message: ''}));
                }}
                className="inline-flex h-10 items-center border border-[var(--eg-border)] px-4 text-xs tracking-[0.14em] uppercase text-[var(--eg-ink)] hover:border-[var(--eg-brass)] whitespace-nowrap"
              >
                Book Another Slot
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className={`grid grid-cols-1 gap-4 ${compact ? '' : 'sm:grid-cols-2'}`}>
        <div>
          <label
            htmlFor={`eg-name-${subject}`}
            className="mb-1.5 block eg-meta-label text-[var(--eg-muted)]"
          >
            Full Name <span className="text-[var(--eg-brass)]">*</span>
          </label>
          <input
            id={`eg-name-${subject}`}
            type="text"
            required
            autoComplete="name"
            placeholder="e.g. Rohan Sharma"
            value={values.name}
            onChange={(e) => {
              setValues((v) => ({...v, name: e.target.value}));
              if (errors.name) setErrors((err) => ({...err, name: undefined}));
            }}
            aria-invalid={Boolean(errors.name)}
            className="h-11 w-full border border-[var(--eg-border)] bg-[var(--eg-bg)] px-3.5 text-sm text-[var(--eg-ink-strong)] placeholder:text-[var(--eg-muted)]/60 focus:border-[var(--eg-brass)] focus:outline-none"
          />
          {errors.name && (
            <p role="alert" className="mt-1 text-xs text-red-400">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`eg-phone-${subject}`}
            className="mb-1.5 block eg-meta-label text-[var(--eg-muted)]"
          >
            Phone Number <span className="text-[var(--eg-brass)]">*</span>
          </label>
          <input
            id={`eg-phone-${subject}`}
            type="tel"
            required
            autoComplete="tel"
            placeholder="+91 98150 XXXXX"
            value={values.phone}
            onChange={(e) => {
              setValues((v) => ({...v, phone: e.target.value}));
              if (errors.phone) setErrors((err) => ({...err, phone: undefined}));
            }}
            aria-invalid={Boolean(errors.phone)}
            className="h-11 w-full border border-[var(--eg-border)] bg-[var(--eg-bg)] px-3.5 font-mono-spec text-sm text-[var(--eg-ink-strong)] placeholder:font-sans placeholder:text-[var(--eg-muted)]/60 focus:border-[var(--eg-brass)] focus:outline-none"
          />
          {errors.phone && (
            <p role="alert" className="mt-1 text-xs text-red-400">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div className={`grid grid-cols-1 gap-4 ${compact ? '' : 'sm:grid-cols-3'}`}>
        <div>
          <label
            htmlFor={`eg-goal-${subject}`}
            className="mb-1.5 block eg-meta-label text-[var(--eg-muted)]"
          >
            Fitness Goal <span className="text-[var(--eg-brass)]">*</span>
          </label>
          <select
            id={`eg-goal-${subject}`}
            value={values.goal}
            onChange={(e) => setValues((v) => ({...v, goal: e.target.value}))}
            className="h-11 w-full border border-[var(--eg-border)] bg-[var(--eg-bg)] px-3 text-sm text-[var(--eg-ink-strong)] focus:border-[var(--eg-brass)] focus:outline-none"
          >
            {GOAL_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor={`eg-date-${subject}`}
            className="mb-1.5 block eg-meta-label text-[var(--eg-muted)]"
          >
            Preferred Date <span className="text-[var(--eg-brass)]">*</span>
          </label>
          <input
            id={`eg-date-${subject}`}
            type="date"
            min={new Date().toISOString().split('T')[0]}
            value={values.date}
            onChange={(e) => {
              setValues((v) => ({...v, date: e.target.value}));
              if (errors.date) setErrors((err) => ({...err, date: undefined}));
            }}
            className="h-11 w-full border border-[var(--eg-border)] bg-[var(--eg-bg)] px-3 font-mono-spec text-sm text-[var(--eg-ink-strong)] focus:border-[var(--eg-brass)] focus:outline-none"
          />
          {errors.date && (
            <p role="alert" className="mt-1 text-xs text-red-400">
              {errors.date}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`eg-time-${subject}`}
            className="mb-1.5 block eg-meta-label text-[var(--eg-muted)]"
          >
            Preferred Time
          </label>
          <select
            id={`eg-time-${subject}`}
            value={values.timeSlot}
            onChange={(e) => setValues((v) => ({...v, timeSlot: e.target.value}))}
            className="h-11 w-full border border-[var(--eg-border)] bg-[var(--eg-bg)] px-3 text-sm text-[var(--eg-ink-strong)] focus:border-[var(--eg-brass)] focus:outline-none"
          >
            {TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor={`eg-msg-${subject}`}
          className="mb-1.5 block eg-meta-label text-[var(--eg-muted)]"
        >
          Training Notes or Questions (Optional)
        </label>
        <textarea
          id={`eg-msg-${subject}`}
          rows={compact ? 2 : 3}
          placeholder="Share prior training experience, schedule preferences, or injury considerations..."
          value={values.message}
          onChange={(e) => setValues((v) => ({...v, message: e.target.value}))}
          className="w-full border border-[var(--eg-border)] bg-[var(--eg-bg)] p-3.5 text-sm text-[var(--eg-ink-strong)] placeholder:text-[var(--eg-muted)]/60 focus:border-[var(--eg-brass)] focus:outline-none"
        />
      </div>

      {status === 'error' && (
        <p role="alert" className="text-xs text-red-400">
          Something went wrong submitting your request. Please try again or reach us directly on WhatsApp.
        </p>
      )}

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex h-12 items-center justify-center gap-2 bg-[var(--eg-brass)] px-6 text-xs font-semibold tracking-[0.18em] uppercase text-[#0B0B0C] transition-opacity hover:opacity-90 disabled:opacity-60 whitespace-nowrap"
        >
          {status === 'submitting' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Scheduling Visit...</span>
            </>
          ) : (
            <span>{submitLabel}</span>
          )}
        </button>

        <p className="text-xs text-[var(--eg-muted)]">
          No obligation · Complimentary floor tour & assessment
        </p>
      </div>
    </form>
  );
}
