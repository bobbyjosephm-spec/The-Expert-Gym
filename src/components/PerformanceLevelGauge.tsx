import type {ExperienceLevel} from '../data/programmes';

const LEVELS: Array<{level: ExperienceLevel; code: string; rank: number}> = [
  {level: 'Elite', code: 'L4', rank: 4},
  {level: 'Advanced', code: 'L3', rank: 3},
  {level: 'Intermediate', code: 'L2', rank: 2},
  {level: 'Beginner', code: 'L1', rank: 1},
];

interface PerformanceLevelGaugeProps {
  level: ExperienceLevel;
  variant?: 'card' | 'detail';
  className?: string;
}

/**
 * SIGNATURE DETAIL #2 — Vertical Performance Level Gauge
 * Inspired by luxury architectural elevator-floor indicators.
 */
export function PerformanceLevelGauge({
  level,
  variant = 'card',
  className = '',
}: PerformanceLevelGaugeProps) {
  const activeRank = LEVELS.find((item) => item.level === level)?.rank ?? 1;

  if (variant === 'detail') {
    return (
      <div
        className={`flex items-stretch gap-4 border border-[var(--eg-border)] bg-[var(--eg-surface)] p-5 ${className}`}
        aria-label={`Performance intensity level: ${level}`}
      >
        <div className="relative flex flex-col items-center justify-between py-1">
          <span
            aria-hidden="true"
            className="absolute inset-y-2 left-1/2 w-px -translate-x-1/2 bg-[var(--eg-border)]"
          />
          {LEVELS.map((item) => {
            const isActive = item.level === level;
            const isBelowOrActive = item.rank <= activeRank;
            return (
              <div key={item.level} className="relative z-10 flex items-center justify-center py-1.5">
                <span
                  className={`block transition-transform duration-300 ${
                    isActive
                      ? 'h-3 w-3 rotate-45 border border-[var(--eg-brass)] bg-[var(--eg-brass)]'
                      : isBelowOrActive
                        ? 'h-2 w-2 border border-[var(--eg-brass)] bg-[var(--eg-surface)]'
                        : 'h-1.5 w-1.5 bg-[var(--eg-border)]'
                  }`}
                />
              </div>
            );
          })}
        </div>

        <div className="flex flex-1 flex-col justify-between gap-2">
          <div className="flex items-center justify-between border-b border-[var(--eg-border)] pb-2">
            <span className="eg-meta-label text-[var(--eg-muted)]">Performance Gauge</span>
            <span className="font-mono-spec text-xs text-[var(--eg-brass)]">
              TIER 0{activeRank} / 04
            </span>
          </div>

          <div className="space-y-2 py-1">
            {LEVELS.map((item) => {
              const isActive = item.level === level;
              return (
                <div
                  key={item.level}
                  className={`flex items-center justify-between text-xs tracking-[0.14em] uppercase transition-colors ${
                    isActive
                      ? 'font-semibold text-[var(--eg-ink-strong)]'
                      : 'text-[var(--eg-muted)] opacity-60'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="font-mono-spec text-[11px] text-[var(--eg-brass)]">
                      {item.code}
                    </span>
                    <span>{item.level}</span>
                  </span>
                  {isActive && (
                    <span className="font-mono-spec text-[10px] tracking-[0.2em] text-[var(--eg-brass)]">
                      ACTIVE
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // Compact vertical elevator gauge for Programme Cards
  return (
    <div
      className={`flex flex-col items-center justify-between border-l border-[var(--eg-border)] pl-3 py-0.5 select-none ${className}`}
      aria-label={`Experience level: ${level}`}
      title={`Training Level: ${level}`}
    >
      <span className="font-mono-spec text-[9px] tracking-[0.16em] uppercase text-[var(--eg-muted)]">
        LVL
      </span>

      <div className="relative my-2 flex flex-col items-center gap-2.5">
        <span
          aria-hidden="true"
          className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-[var(--eg-border)]"
        />
        {LEVELS.map((item) => {
          const isActive = item.level === level;
          const isReached = item.rank <= activeRank;
          return (
            <div key={item.level} className="relative z-10 flex items-center gap-1.5">
              <span
                className={`block transition-all duration-200 ${
                  isActive
                    ? 'h-2.5 w-2.5 rotate-45 bg-[var(--eg-brass)] ring-2 ring-[var(--eg-brass-soft)]'
                    : isReached
                      ? 'h-1.5 w-1.5 bg-[var(--eg-brass)] opacity-55'
                      : 'h-1.5 w-1.5 bg-[var(--eg-border)]'
                }`}
              />
            </div>
          );
        })}
      </div>

      <span className="font-mono-spec text-[9px] font-medium tracking-[0.15em] uppercase text-[var(--eg-brass)] whitespace-nowrap">
        {level.slice(0, 3)}
      </span>
    </div>
  );
}
