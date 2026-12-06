import type {Programme} from '../data/programmes';

interface FitnessPerformanceIndexProps {
  programme: Programme;
  variant?: 'card' | 'detail';
  className?: string;
}

/**
 * SIGNATURE DETAIL #3 — Fitness Performance Index
 * Styled like a luxury mechanical sports-watch specification sheet.
 */
export function FitnessPerformanceIndex({
  programme,
  variant = 'card',
  className = '',
}: FitnessPerformanceIndexProps) {
  if (variant === 'detail') {
    const specs = [
      {label: 'PROGRAMME', value: programme.category.toUpperCase()},
      {label: 'DURATION', value: programme.durationLabel.toUpperCase()},
      {label: 'FREQUENCY', value: programme.frequencyLabel.toUpperCase()},
      {label: 'SESSION', value: `${programme.sessionMinutes} MINUTES`},
      {label: 'LEVEL', value: programme.level.toUpperCase()},
      {label: 'PRIMARY MUSCLES', value: programme.muscleGroups.slice(0, 2).join(' · ').toUpperCase()},
      {label: 'COACHING', value: programme.coachingLabel.toUpperCase()},
    ];

    return (
      <div
        className={`border border-[var(--eg-border)] bg-[var(--eg-surface)] ${className}`}
        aria-label="Fitness Performance Index Specification"
      >
        <div className="flex items-center justify-between border-b border-[var(--eg-border)] px-5 py-3">
          <span className="eg-meta-label text-[var(--eg-brass)]">
            Fitness Performance Index
          </span>
          <span className="font-mono-spec text-[11px] text-[var(--eg-muted)]">
            SPEC · EG-{String(programme.levelRank).padStart(2, '0')}
          </span>
        </div>

        <dl className="grid grid-cols-1 divide-y divide-[var(--eg-border)] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4">
          {specs.map((spec, idx) => (
            <div
              key={spec.label}
              className={`flex flex-col gap-1.5 px-5 py-4 ${
                idx < specs.length - 1 ? 'sm:border-b sm:border-r border-[var(--eg-border)]' : ''
              }`}
            >
              <dt className="font-mono-spec text-[10px] tracking-[0.18em] text-[var(--eg-muted)]">
                {spec.label}
              </dt>
              <dd className="font-mono-spec text-xs font-medium tracking-[0.06em] text-[var(--eg-ink-strong)]">
                {spec.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    );
  }

  // Compact sports-watch spec grid on Programme Cards
  const compactSpecs = [
    {label: 'DURATION', value: programme.durationLabel},
    {label: 'FREQUENCY', value: programme.frequencyLabel},
    {label: 'SESSION', value: `${programme.sessionMinutes} min`},
    {label: 'INTENSITY', value: programme.level},
    {label: 'FOCUS', value: programme.muscleGroups[0]},
    {label: 'COACHING', value: programme.personalCoaching ? '1-on-1 Ready' : 'Floor Support'},
  ];

  return (
    <dl
      className={`grid grid-cols-2 gap-x-4 gap-y-2.5 border-y border-[var(--eg-border)] py-3.5 sm:grid-cols-3 ${className}`}
      aria-label="Programme specification summary"
    >
      {compactSpecs.map((spec) => (
        <div key={spec.label} className="min-w-0">
          <dt className="font-mono-spec text-[9px] tracking-[0.16em] text-[var(--eg-muted)]">
            {spec.label}
          </dt>
          <dd className="mt-0.5 truncate font-mono-spec text-[11px] text-[var(--eg-ink)]">
            {spec.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
