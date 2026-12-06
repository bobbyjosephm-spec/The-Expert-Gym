import {useState} from 'react';
import {AlertCircle, ArrowUpRight} from 'lucide-react';
import {useClub} from '../context/ClubContext';
import {useRouter} from '../context/RouterContext';
import {PROGRAMMES, type TrainingGoal} from '../data/programmes';

export function FitnessCalculators() {
  const {weightUnit, setWeightUnit} = useClub();
  const {navigate} = useRouter();

  // Educational BMI inputs (internally store height in cm, weight displayed in active unit)
  const [heightCm, setHeightCm] = useState(175);
  const [weightKg, setWeightKg] = useState(76);

  // Training Goal Estimator state
  const [goal, setGoal] = useState<TrainingGoal>('Build Strength');
  const [daysPerWeek, setDaysPerWeek] = useState(4);

  const displayedWeight =
    weightUnit === 'KG' ? Math.round(weightKg) : Math.round(weightKg * 2.20462);

  const handleWeightInput = (raw: number) => {
    if (Number.isNaN(raw)) return;
    if (weightUnit === 'KG') {
      setWeightKg(Math.max(35, Math.min(200, raw)));
    } else {
      const convertedKg = raw / 2.20462;
      setWeightKg(Math.max(35, Math.min(200, convertedKg)));
    }
  };

  const heightM = heightCm / 100;
  const bmi = heightM > 0 ? weightKg / (heightM * heightM) : 0;

  const bmiBand =
    bmi < 18.5
      ? {label: 'Below 18.5 — Underweight Reference', note: 'Focus on structured strength progression and adequate daily caloric surplus.'}
      : bmi < 25
        ? {label: '18.5 to 24.9 — Standard Reference Band', note: 'A balanced baseline; body composition still depends on lean muscle ratio.'}
        : bmi < 30
          ? {label: '25.0 to 29.9 — Elevated Reference Band', note: 'Common among muscular strength athletes; evaluate alongside waist measurement.'}
          : {label: '30.0+ — High Reference Band', note: 'Prioritise joint-friendly strength foundations, daily walking, and sustainable habits.'};

  // Goal & Weekly Commitment Estimator logic (educational, zero guaranteed claims)
  const weeklyHours = ((daysPerWeek * 55) / 60).toFixed(1);
  const splitRecommendation =
    daysPerWeek <= 3
      ? '3 Full-Body Compound Sessions · High recovery margin for busy schedules.'
      : daysPerWeek === 4
        ? 'Upper / Lower Strength Split · Ideal balance of progressive load and recovery.'
        : 'Push / Pull / Legs + Dedicated Conditioning · Best suited for consistent sleepers and experienced lifters.';

  const conditioningGuidance =
    goal === 'Lose Fat'
      ? 'Pair resistance sessions with 2 Zone-2 aerobic blocks and consistent daily step habits.'
      : goal === 'Build Strength'
        ? 'Keep cardio low-impact (Zone-2 RowErg or incline walking) so barbell recovery stays sharp.'
        : goal === 'Gain Muscle'
          ? 'Emphasise controlled eccentric tension, progressive logbook tracking, and 7–8 hours sleep.'
          : 'Alternate high-output turf/ergometer days with dedicated mobility and tissue-prep work.';

  const suggestedTracks = PROGRAMMES.filter(
    (p) => p.goals.includes(goal) && Math.abs(p.frequencyDays - daysPerWeek) <= 1
  ).slice(0, 2);

  return (
    <section
      aria-label="Interactive Fitness Assessment Tools"
      className="grid grid-cols-1 gap-6 lg:grid-cols-2"
    >
      {/* 1. Educational BMI Calculator */}
      <div className="border border-[var(--eg-border)] bg-[var(--eg-surface)] p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--eg-border)] pb-4">
          <div>
            <p className="eg-meta-label text-[var(--eg-brass)]">Educational Reference Tool</p>
            <h3 className="mt-1 font-display text-2xl uppercase text-[var(--eg-ink-strong)]">
              Body Mass Index (BMI) Calculator
            </h3>
          </div>

          <div
            role="group"
            aria-label="Weight unit selector"
            className="flex border border-[var(--eg-border)]"
          >
            {(['KG', 'LB'] as const).map((unit) => (
              <button
                key={unit}
                type="button"
                onClick={() => setWeightUnit(unit)}
                className={`px-3 py-1.5 font-mono-spec text-xs transition-colors ${
                  weightUnit === unit
                    ? 'bg-[var(--eg-brass)] font-medium text-[#0B0B0C]'
                    : 'text-[var(--eg-muted)] hover:text-[var(--eg-ink-strong)]'
                }`}
              >
                {unit}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 space-y-5">
          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="bmi-height" className="eg-meta-label text-[var(--eg-muted)]">
                Height (cm)
              </label>
              <span className="font-mono-spec text-sm text-[var(--eg-ink-strong)]">
                {heightCm} cm ({Math.floor(heightCm / 30.48)}&prime;
                {Math.round((heightCm % 30.48) / 2.54)}&Prime;)
              </span>
            </div>
            <input
              id="bmi-height"
              type="range"
              min={140}
              max={210}
              value={heightCm}
              onChange={(e) => setHeightCm(Number(e.target.value))}
              className="mt-2.5 h-1.5 w-full cursor-pointer accent-[var(--eg-brass)]"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="bmi-weight" className="eg-meta-label text-[var(--eg-muted)]">
                Bodyweight ({weightUnit})
              </label>
              <span className="font-mono-spec text-sm text-[var(--eg-ink-strong)]">
                {displayedWeight} {weightUnit.toLowerCase()}
              </span>
            </div>
            <input
              id="bmi-weight"
              type="range"
              min={weightUnit === 'KG' ? 40 : 88}
              max={weightUnit === 'KG' ? 150 : 330}
              value={displayedWeight}
              onChange={(e) => handleWeightInput(Number(e.target.value))}
              className="mt-2.5 h-1.5 w-full cursor-pointer accent-[var(--eg-brass)]"
            />
          </div>

          <div className="border border-[var(--eg-border)] bg-[var(--eg-bg)] p-5">
            <div className="flex items-baseline justify-between gap-4">
              <span className="eg-meta-label text-[var(--eg-muted)]">Calculated Index</span>
              <span className="font-mono-spec text-3xl font-medium text-[var(--eg-brass)]">
                {bmi.toFixed(1)}
              </span>
            </div>
            <p className="mt-2 font-mono-spec text-xs text-[var(--eg-ink-strong)]">
              {bmiBand.label}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--eg-muted)]">
              {bmiBand.note}
            </p>
          </div>

          <div className="flex items-start gap-2.5 border-t border-[var(--eg-border)] pt-4 text-xs leading-relaxed text-[var(--eg-muted)]">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--eg-brass)]" />
            <p>
              <strong className="text-[var(--eg-ink)]">Important Limitation:</strong> BMI is a
              simple height-to-weight ratio and cannot distinguish skeletal muscle mass from body
              fat, bone density, or waist distribution. Strength athletes frequently register higher
              BMI scores while maintaining low body fat. Consult our coaches or a medical clinician
              for comprehensive body-composition assessment.
            </p>
          </div>
        </div>
      </div>

      {/* 2. Training Goal & Cadence Estimator */}
      <div className="border border-[var(--eg-border)] bg-[var(--eg-surface)] p-6 sm:p-8">
        <div className="border-b border-[var(--eg-border)] pb-4">
          <p className="eg-meta-label text-[var(--eg-brass)]">Programming Estimator</p>
          <h3 className="mt-1 font-display text-2xl uppercase text-[var(--eg-ink-strong)]">
            Training Goal & Weekly Cadence Planner
          </h3>
        </div>

        <div className="mt-6 space-y-5">
          <div>
            <label htmlFor="est-goal" className="mb-2 block eg-meta-label text-[var(--eg-muted)]">
              Primary Training Focus
            </label>
            <select
              id="est-goal"
              value={goal}
              onChange={(e) => setGoal(e.target.value as TrainingGoal)}
              className="h-11 w-full border border-[var(--eg-border)] bg-[var(--eg-bg)] px-3.5 text-sm text-[var(--eg-ink-strong)] focus:border-[var(--eg-brass)] focus:outline-none"
            >
              {(
                [
                  'Build Strength',
                  'Gain Muscle',
                  'Lose Fat',
                  'Improve Conditioning',
                  'Athletic Performance',
                  'Mobility & Longevity',
                  'Foundational Fitness',
                ] as TrainingGoal[]
              ).map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs">
              <span className="eg-meta-label text-[var(--eg-muted)]">
                Realistic Days Per Week
              </span>
              <span className="font-mono-spec text-sm text-[var(--eg-ink-strong)]">
                {daysPerWeek} Days / Week (~{weeklyHours} hrs)
              </span>
            </div>

            <div className="mt-2.5 grid grid-cols-4 gap-2">
              {[3, 4, 5, 6].map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDaysPerWeek(d)}
                  className={`h-10 border font-mono-spec text-xs transition-colors ${
                    daysPerWeek === d
                      ? 'border-[var(--eg-brass)] bg-[var(--eg-brass)] font-medium text-[#0B0B0C]'
                      : 'border-[var(--eg-border)] bg-[var(--eg-bg)] text-[var(--eg-ink)] hover:border-[var(--eg-brass-hairline)]'
                  }`}
                >
                  {d} Days
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3 border border-[var(--eg-border)] bg-[var(--eg-bg)] p-5">
            <div>
              <p className="font-mono-spec text-[10px] tracking-[0.16em] uppercase text-[var(--eg-brass)]">
                Suggested Weekly Architecture
              </p>
              <p className="mt-1 text-sm text-[var(--eg-ink-strong)]">{splitRecommendation}</p>
            </div>
            <div>
              <p className="font-mono-spec text-[10px] tracking-[0.16em] uppercase text-[var(--eg-muted)]">
                Conditioning & Recovery Alignment
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[var(--eg-muted)]">
                {conditioningGuidance}
              </p>
            </div>
          </div>

          {suggestedTracks.length > 0 && (
            <div>
              <p className="eg-meta-label text-[var(--eg-muted)]">Matching Club Programmes</p>
              <div className="mt-2.5 space-y-2">
                {suggestedTracks.map((track) => (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => navigate(`/programmes/${track.slug}`)}
                    className="flex w-full items-center justify-between border border-[var(--eg-border)] bg-[var(--eg-bg)] px-4 py-3 text-left transition-colors hover:border-[var(--eg-brass)]"
                  >
                    <div>
                      <p className="font-display text-base uppercase text-[var(--eg-ink-strong)]">
                        {track.name}
                      </p>
                      <p className="font-mono-spec text-[11px] text-[var(--eg-muted)]">
                        {track.durationLabel} · {track.frequencyLabel} · {track.level}
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[var(--eg-brass)]" />
                  </button>
                ))}
              </div>
            </div>
          )}

          <p className="text-[11px] leading-relaxed text-[var(--eg-muted)]">
            Note: Estimates outline training cadence only. Sustainable physique and strength
            outcomes vary individually and are never guaranteed on a fixed timeline.
          </p>
        </div>
      </div>
    </section>
  );
}
