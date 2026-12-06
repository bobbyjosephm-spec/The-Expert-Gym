import {ArrowUpRight} from 'lucide-react';
import {useClub} from '../context/ClubContext';
import type {CoachProfile} from '../data/club';
import {EditorialImage} from './EditorialImage';

interface CoachCardProps {
  coach: CoachProfile;
}

export function CoachCard({coach}: CoachCardProps) {
  const {openTrialModal} = useClub();

  return (
    <article className="group flex flex-col border border-[var(--eg-border)] bg-[var(--eg-surface)] transition-colors duration-200 hover:border-[var(--eg-brass-hairline)]">
      <div className="relative aspect-[3/4] w-full overflow-hidden">
        <EditorialImage
          src={coach.image}
          alt={`${coach.name}, ${coach.role} at The Expert Gym Ludhiana`}
          className="h-full w-full"
          imgClassName={`grayscale contrast-110 transition-all duration-700 ease-out group-hover:scale-105 group-hover:contrast-125 ${coach.imagePosition ?? 'object-top'}`}
          fallbackTitle={coach.name}
        />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0C]/90 via-[#0B0B0C]/20 to-transparent" />

        {/* Hover / Focus reveal detail drawer */}
        <div className="absolute inset-x-0 bottom-0 translate-y-2 p-5 opacity-95 transition-all duration-300 group-hover:translate-y-0">
          <p className="font-mono-spec text-[10px] tracking-[0.18em] uppercase text-[#B99A62]">
            {coach.experience}
          </p>
          <h3 className="mt-1 font-display text-2xl font-medium tracking-wide uppercase text-[#F7F5F0]">
            {coach.name}
          </h3>
          <p className="mt-0.5 text-xs tracking-wide text-[#E9E3D8]/85">{coach.role}</p>

          <p className="mt-3 max-h-0 overflow-hidden text-xs leading-relaxed text-[#E9E3D8]/85 opacity-0 transition-all duration-300 group-hover:max-h-24 group-hover:opacity-100">
            {coach.extendedNote}
          </p>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-4 p-5">
        <div className="space-y-2">
          <div className="text-[11px] tracking-[0.14em] uppercase text-[var(--eg-brass)]">
            {coach.specialisation}
          </div>
          <p className="text-sm leading-relaxed text-[var(--eg-muted)]">{coach.bio}</p>
          <p className="font-mono-spec pt-1 text-[11px] text-[var(--eg-muted)]">
            {coach.certifications}
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            openTrialModal({
              subject: `Coaching Enquiry — ${coach.name}`,
              defaultGoal: coach.specialisation,
            })
          }
          className="eg-link-underline inline-flex w-fit items-center gap-2 pt-2 text-xs font-medium tracking-[0.16em] uppercase text-[var(--eg-ink-strong)] hover:text-[var(--eg-brass)]"
        >
          <span>Enquire With Coach</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
