import {ArrowLeft, ArrowRight} from 'lucide-react';
import {useRouter} from '../context/RouterContext';

export function NotFoundPage() {
  const {navigate} = useRouter();

  return (
    <section className="flex min-h-[78vh] items-center justify-center px-5 pt-28 pb-20">
      <div className="mx-auto max-w-2xl border border-[var(--eg-border)] bg-[var(--eg-surface)] p-10 text-center sm:p-16">
        <p className="font-mono-spec text-xs tracking-[0.26em] uppercase text-[var(--eg-brass)]">
          ERROR 404 · OFF PLATFORM
        </p>
        <h1 className="mt-4 font-display text-5xl font-semibold uppercase text-[var(--eg-ink-strong)] sm:text-6xl">
          THIS REP DOESN&apos;T COUNT.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-[var(--eg-muted)]">
          Looks like you&apos;ve lost your way. Let&apos;s get back to training.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex h-12 items-center gap-2 bg-[var(--eg-brass)] px-6 text-xs font-semibold tracking-[0.16em] uppercase text-[#0B0B0C] hover:opacity-90 whitespace-nowrap"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Return to Homepage</span>
          </button>

          <button
            type="button"
            onClick={() => navigate('/programmes')}
            className="inline-flex h-12 items-center gap-2 border border-[var(--eg-border)] px-6 text-xs font-medium tracking-[0.16em] uppercase text-[var(--eg-ink-strong)] hover:border-[var(--eg-brass)] hover:text-[var(--eg-brass)] whitespace-nowrap"
          >
            <span>Explore Programmes</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
