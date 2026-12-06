import React, {useCallback, useRef, useState} from 'react';
import {ArrowRight, Eye, MoveHorizontal, Search} from 'lucide-react';
import {useClub} from '../context/ClubContext';
import {useRouter} from '../context/RouterContext';
import {CLUB_MEDIA} from '../data/media';
import {PROGRAMME_CATEGORIES, TRAINING_GOALS} from '../data/programmes';
import {MagneticButton} from './MagneticButton';

/**
 * SIGNATURE DETAIL #1 — Day-to-Night Interactive Fitness Hero
 * Drag the brass architectural curtain horizontally (mouse, touch, or keyboard)
 * to transition between natural morning daylight and evening performance illumination.
 */
export function DayNightHero() {
  const {navigate} = useRouter();
  const {setGalleryOpen, openTrialModal} = useClub();

  // Position percentage from left (0 = full Night, 100 = full Day)
  const [splitPercent, setSplitPercent] = useState(46);
  const [dragging, setDragging] = useState(false);
  const containerRef = useRef<HTMLElement>(null);

  // Floating glass search form state
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedGoal, setSelectedGoal] = useState<string>('All');
  const [selectedMembership, setSelectedMembership] = useState<string>('Any');
  const [personalTraining, setPersonalTraining] = useState<string>('any');

  const updateFromClientX = useCallback((clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setSplitPercent(Math.max(4, Math.min(96, raw)));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragging) {
      e.currentTarget.releasePointerCapture(e.pointerId);
      setDragging(false);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (selectedCategory !== 'All') params.set('category', selectedCategory);
    if (selectedGoal !== 'All') params.set('goal', selectedGoal);
    if (personalTraining === 'pt') params.set('coaching', '1');
    if (selectedMembership === 'Personal Training') params.set('coaching', '1');
    const query = params.toString();
    navigate(query ? `/programmes?${query}` : '/programmes');
  };

  return (
    <section
      ref={containerRef}
      aria-label="The Expert Gym Ludhiana Hero"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#0B0B0C] pt-24 pb-10 text-[#F7F5F0] select-none"
    >
      {/* LAYER 1: Evening / After-Dark Gym Photography (Full Base) */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src={CLUB_MEDIA.heroNight}
          alt="The Expert Gym Ludhiana training floor after dark with recessed brass architectural lighting"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center"
        />
      </div>

      {/* LAYER 2: Morning Daylight Gym Photography (Clipped by Split Percentage) */}
      <div
        className="pointer-events-none absolute inset-0 will-change-[clip-path]"
        style={{clipPath: `inset(0 ${100 - splitPercent}% 0 0)`}}
      >
        <img
          src={CLUB_MEDIA.heroDay}
          alt="The Expert Gym Ludhiana training floor in natural morning daylight"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center"
        />
      </div>

      {/* Measured cinematic vignette & contrast scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B0B0C]/78 via-[#0B0B0C]/42 to-[#0B0B0C]/92"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_38%,rgba(11,11,12,0.72)_100%)]"
      />

      {/* Interactive Vertical Brass Curtain Line & Draggable Handle */}
      <div
        role="slider"
        tabIndex={0}
        aria-label="Drag to transition between daylight and evening gym lighting"
        aria-valuemin={4}
        aria-valuemax={96}
        aria-valuenow={Math.round(splitPercent)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') setSplitPercent((p) => Math.max(4, p - 6));
          if (e.key === 'ArrowRight') setSplitPercent((p) => Math.min(96, p + 6));
        }}
        style={{left: `${splitPercent}%`}}
        className="group absolute inset-y-0 z-20 -ml-5 flex w-10 cursor-ew-resize items-center justify-center touch-none focus:outline-none"
      >
        <span className="h-full w-px bg-[#B99A62]/85 transition-colors group-hover:bg-[#B99A62]" />
        <div
          className={`absolute top-[34%] flex h-11 w-11 items-center justify-center border border-[#B99A62] bg-[#0B0B0C]/85 text-[#B99A62] backdrop-blur-md transition-transform duration-150 ${
            dragging ? 'scale-110 bg-[#B99A62] text-[#0B0B0C]' : 'group-hover:scale-105'
          }`}
        >
          <MoveHorizontal className="h-4 w-4" aria-hidden="true" />
        </div>
      </div>

      {/* Top Subtle Lighting Mode Switcher */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <div className="flex items-center gap-3 font-mono-spec text-[11px] tracking-[0.2em] uppercase text-[#E9E3D8]/85">
          <span>JAMALPUR · LUDHIANA</span>
          <span aria-hidden="true" className="text-[#B99A62]">·</span>
          <span className="hidden sm:inline">OPENING HOURS — 05:00 AM</span>
        </div>

        <div
          className="flex items-center border border-white/15 bg-[#0B0B0C]/65 backdrop-blur-md"
          role="group"
          aria-label="Hero lighting preview presets"
        >
          {[
            {label: 'Daylight', value: 92},
            {label: 'Split', value: 48},
            {label: 'After Dark', value: 8},
          ].map((preset) => {
            const active = Math.abs(splitPercent - preset.value) < 12;
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => setSplitPercent(preset.value)}
                className={`px-3 py-2 font-mono-spec text-[10px] tracking-[0.16em] uppercase transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-[#B99A62] text-[#0B0B0C] font-medium'
                    : 'text-[#E9E3D8]/80 hover:text-[#F7F5F0]'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Center Editorial Headline Stage */}
      <div className="relative z-20 mx-auto my-auto flex w-full max-w-[1440px] flex-col items-start px-5 py-12 sm:px-8 lg:px-12">
        <p className="eg-meta-label text-[#B99A62]">
          Private Strength & Performance Club · Punjab
        </p>

        <h1 className="eg-hero-title mt-4 max-w-4xl font-display font-semibold uppercase text-[#F7F5F0]">
          BUILT THROUGH DISCIPLINE.
        </h1>

        <p className="mt-5 max-w-xl text-base leading-relaxed text-[#E9E3D8]/90 sm:text-lg">
          Training is not about where you start. It is about what you build. Your training
          environment matters — your commitment matters more.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3.5">
          <MagneticButton
            type="button"
            onClick={() => navigate('/programmes')}
            className="inline-flex h-12 items-center gap-2.5 bg-[#B99A62] px-7 text-xs font-semibold tracking-[0.18em] uppercase text-[#0B0B0C] transition-opacity hover:opacity-90 whitespace-nowrap"
          >
            <span>Explore Training</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </MagneticButton>

          <button
            type="button"
            onClick={() => openTrialModal({subject: 'Complimentary Club Trial'})}
            className="inline-flex h-12 items-center border border-[#F7F5F0]/45 bg-[#0B0B0C]/45 px-7 text-xs font-medium tracking-[0.18em] uppercase text-[#F7F5F0] backdrop-blur-sm transition-colors hover:border-[#B99A62] hover:text-[#B99A62] whitespace-nowrap"
          >
            Book a Free Trial
          </button>

          <button
            type="button"
            onClick={() => setGalleryOpen(true)}
            className="inline-flex h-12 items-center gap-2 border border-white/15 bg-[#0B0B0C]/55 px-5 text-xs tracking-[0.16em] uppercase text-[#E9E3D8] backdrop-blur-sm transition-colors hover:border-[#B99A62] hover:text-[#B99A62] whitespace-nowrap"
          >
            <Eye className="h-4 w-4 text-[#B99A62]" aria-hidden="true" />
            <span>Step Inside</span>
          </button>
        </div>

        <p className="mt-4 hidden font-mono-spec text-[10px] tracking-[0.18em] uppercase text-[#E9E3D8]/60 sm:block">
          Drag the vertical brass divider to preview daylight vs. after-dark training atmosphere
        </p>
      </div>

      {/* Bottom Floating Frosted-Glass Programme Search Panel */}
      <div className="relative z-20 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <form
          onSubmit={handleSearchSubmit}
          aria-label="Find your training programme"
          className="grid grid-cols-1 divide-y divide-white/10 border border-[#B99A62]/30 bg-[#0B0B0C]/78 backdrop-blur-xl sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-12 lg:divide-x"
        >
          <div className="p-4 lg:col-span-3">
            <label
              htmlFor="hero-programme"
              className="block font-mono-spec text-[10px] tracking-[0.18em] uppercase text-[#B99A62]"
            >
              Fitness Programme
            </label>
            <select
              id="hero-programme"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="mt-1.5 w-full bg-transparent text-sm text-[#F7F5F0] focus:outline-none"
            >
              <option value="All" className="bg-[#161514] text-[#F7F5F0]">
                All 12 Training Tracks
              </option>
              {PROGRAMME_CATEGORIES.map((cat) => (
                <option key={cat} value={cat} className="bg-[#161514] text-[#F7F5F0]">
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="p-4 lg:col-span-3">
            <label
              htmlFor="hero-goal"
              className="block font-mono-spec text-[10px] tracking-[0.18em] uppercase text-[#B99A62]"
            >
              Training Goal
            </label>
            <select
              id="hero-goal"
              value={selectedGoal}
              onChange={(e) => setSelectedGoal(e.target.value)}
              className="mt-1.5 w-full bg-transparent text-sm text-[#F7F5F0] focus:outline-none"
            >
              <option value="All" className="bg-[#161514] text-[#F7F5F0]">
                Any Objective
              </option>
              {TRAINING_GOALS.map((goal) => (
                <option key={goal} value={goal} className="bg-[#161514] text-[#F7F5F0]">
                  {goal}
                </option>
              ))}
            </select>
          </div>

          <div className="p-4 lg:col-span-2">
            <label
              htmlFor="hero-membership"
              className="block font-mono-spec text-[10px] tracking-[0.18em] uppercase text-[#B99A62]"
            >
              Membership Type
            </label>
            <select
              id="hero-membership"
              value={selectedMembership}
              onChange={(e) => setSelectedMembership(e.target.value)}
              className="mt-1.5 w-full bg-transparent text-sm text-[#F7F5F0] focus:outline-none"
            >
              <option value="Any" className="bg-[#161514] text-[#F7F5F0]">
                All Memberships
              </option>
              <option value="Monthly" className="bg-[#161514] text-[#F7F5F0]">
                Monthly Access
              </option>
              <option value="Quarterly" className="bg-[#161514] text-[#F7F5F0]">
                Quarterly / Half-Year
              </option>
              <option value="Annual" className="bg-[#161514] text-[#F7F5F0]">
                Annual Flagship
              </option>
              <option value="Personal Training" className="bg-[#161514] text-[#F7F5F0]">
                Private 1-on-1 Coaching
              </option>
            </select>
          </div>

          <div className="p-4 lg:col-span-2">
            <label
              htmlFor="hero-coaching"
              className="block font-mono-spec text-[10px] tracking-[0.18em] uppercase text-[#B99A62]"
            >
              Personal Training
            </label>
            <select
              id="hero-coaching"
              value={personalTraining}
              onChange={(e) => setPersonalTraining(e.target.value)}
              className="mt-1.5 w-full bg-transparent text-sm text-[#F7F5F0] focus:outline-none"
            >
              <option value="any" className="bg-[#161514] text-[#F7F5F0]">
                Open & Coached
              </option>
              <option value="pt" className="bg-[#161514] text-[#F7F5F0]">
                1-on-1 Coach Ready
              </option>
            </select>
          </div>

          <div className="flex items-stretch p-3 lg:col-span-2">
            <button
              type="submit"
              className="flex h-full min-h-[48px] w-full items-center justify-center gap-2 bg-[#F7F5F0] px-4 text-xs font-semibold tracking-[0.16em] uppercase text-[#0B0B0C] transition-colors hover:bg-[#B99A62] whitespace-nowrap"
            >
              <Search className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Find Track</span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
