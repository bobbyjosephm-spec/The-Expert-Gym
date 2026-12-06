import {useEffect, useRef, useState} from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  Moon,
  Scale,
  Sun,
  Trash2,
  X,
} from 'lucide-react';
import {useClub} from '../context/ClubContext';
import {useRouter} from '../context/RouterContext';
import {CLUB_GALLERY} from '../data/media';
import {PROGRAMMES} from '../data/programmes';
import {EditorialImage} from './EditorialImage';
import {FreeTrialForm} from './FreeTrialForm';
import {PerformanceLevelGauge} from './PerformanceLevelGauge';

export function OverlaysAndTools() {
  return (
    <>
      <Preloader />
      <DesktopCursor />
      <DesktopUtilityDock />
      <SavedDrawer />
      <CompareDrawer />
      <StepInsideGalleryModal />
      <TrialBookingModal />
      <ToastBanner />
    </>
  );
}

/**
 * Brief architectural EG Monogram Preloader (skips automatically if reduced-motion is preferred).
 */
function Preloader() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    try {
      if (window.sessionStorage.getItem('eg_preloader_seen')) return false;
    } catch {
      return false;
    }
    return true;
  });

  useEffect(() => {
    if (!visible) return;
    const t = window.setTimeout(() => {
      setVisible(false);
      try {
        window.sessionStorage.setItem('eg_preloader_seen', '1');
      } catch {
        // ignore
      }
    }, 850);
    return () => window.clearTimeout(t);
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-[#0B0B0C] transition-opacity duration-500"
      role="status"
      aria-label="Loading The Expert Gym"
    >
      <div className="flex h-20 w-20 items-center justify-center border border-[#B99A62]/70">
        <span className="font-display text-3xl font-semibold tracking-[0.2em] text-[#F7F5F0]">
          EG
        </span>
      </div>
      <p className="mt-5 font-mono-spec text-[11px] tracking-[0.3em] uppercase text-[#B99A62]">
        THE EXPERT GYM · LUDHIANA
      </p>
      <button
        type="button"
        onClick={() => setVisible(false)}
        className="mt-6 text-[10px] tracking-[0.2em] uppercase text-[#92908D] hover:text-[#F7F5F0]"
      >
        Enter
      </button>
    </div>
  );
}

/**
 * Subtle custom brass ring cursor on desktop fine pointers only.
 */
function DesktopCursor() {
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ring = ringRef.current;
    if (!ring) return;

    let rafId = 0;
    let targetX = -100;
    let targetY = -100;
    let curX = -100;
    let curY = -100;
    let active = false;

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest('a, button, input, select, textarea, [role="slider"]')
      );
      ring.dataset.interactive = interactive ? 'true' : 'false';
      if (!active) {
        active = true;
        ring.style.opacity = '1';
      }
    };

    const onLeave = () => {
      active = false;
      ring.style.opacity = '0';
    };

    const tick = () => {
      curX += (targetX - curX) * 0.2;
      curY += (targetY - curY) * 0.2;
      ring.style.transform = `translate3d(${curX}px, ${curY}px, 0) translate(-50%, -50%)`;
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, {passive: true});
    document.addEventListener('mouseleave', onLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[65] hidden h-7 w-7 rounded-full border border-[#B99A62]/60 opacity-0 transition-[width,height,border-color,opacity] duration-150 lg:block data-[interactive=true]:h-10 data-[interactive=true]:w-10 data-[interactive=true]:border-[#B99A62]"
    />
  );
}

/**
 * Compact Desktop Utility Dock (bottom-left) for Theme, INR/USD, KG/LB, Saved, and Compare.
 * Keeps the top Header strictly faithful to the 3-zone contract and leaves bottom-right clear for the voice widget.
 */
function DesktopUtilityDock() {
  const {
    theme,
    toggleTheme,
    currency,
    setCurrency,
    weightUnit,
    setWeightUnit,
    savedIds,
    compareIds,
    setSavedDrawerOpen,
    setCompareDrawerOpen,
  } = useClub();

  return (
    <aside
      aria-label="Club display preferences and saved tools"
      className="fixed left-6 bottom-6 z-30 hidden items-center divide-x divide-[var(--eg-border)] border border-[var(--eg-border)] bg-[var(--eg-glass)] backdrop-blur-md lg:flex"
    >
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
        title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
        className="flex h-10 w-10 items-center justify-center text-[var(--eg-ink)] transition-colors hover:text-[var(--eg-brass)]"
      >
        {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      </button>

      <button
        type="button"
        onClick={() => setCurrency(currency === 'INR' ? 'USD' : 'INR')}
        title="Switch currency (INR / USD)"
        className="flex h-10 items-center px-3 font-mono-spec text-[11px] text-[var(--eg-ink)] transition-colors hover:text-[var(--eg-brass)]"
      >
        {currency}
      </button>

      <button
        type="button"
        onClick={() => setWeightUnit(weightUnit === 'KG' ? 'LB' : 'KG')}
        title="Switch weight unit (KG / LB)"
        className="flex h-10 items-center px-3 font-mono-spec text-[11px] text-[var(--eg-ink)] transition-colors hover:text-[var(--eg-brass)]"
      >
        {weightUnit}
      </button>

      <button
        type="button"
        onClick={() => setSavedDrawerOpen(true)}
        className="flex h-10 items-center gap-1.5 px-3.5 text-[11px] tracking-[0.12em] uppercase text-[var(--eg-ink)] transition-colors hover:text-[var(--eg-brass)]"
      >
        <Bookmark className="h-3.5 w-3.5 text-[var(--eg-brass)]" />
        <span>Saved</span>
        <span className="font-mono-spec text-[var(--eg-brass)]">{savedIds.length}</span>
      </button>

      <button
        type="button"
        onClick={() => setCompareDrawerOpen(true)}
        className="flex h-10 items-center gap-1.5 px-3.5 text-[11px] tracking-[0.12em] uppercase text-[var(--eg-ink)] transition-colors hover:text-[var(--eg-brass)]"
      >
        <Scale className="h-3.5 w-3.5 text-[var(--eg-brass)]" />
        <span>Compare</span>
        <span className="font-mono-spec text-[var(--eg-brass)]">{compareIds.length}/3</span>
      </button>
    </aside>
  );
}

/**
 * Saved Programmes Slide-Over Drawer (localStorage persisted).
 */
function SavedDrawer() {
  const {savedDrawerOpen, setSavedDrawerOpen, savedIds, toggleSaved, formatPrice} = useClub();
  const {navigate} = useRouter();

  if (!savedDrawerOpen) return null;

  const savedProgrammes = PROGRAMMES.filter((p) => savedIds.includes(p.id));

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Saved fitness programmes"
      className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm"
      onClick={() => setSavedDrawerOpen(false)}
    >
      <div
        className="flex h-full w-full max-w-md flex-col border-l border-[var(--eg-border)] bg-[var(--eg-bg)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[var(--eg-border)] px-6 py-5">
          <div>
            <p className="eg-meta-label text-[var(--eg-brass)]">Personal Shortlist</p>
            <h3 className="mt-1 font-display text-2xl uppercase text-[var(--eg-ink-strong)]">
              Saved Programmes ({savedProgrammes.length})
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setSavedDrawerOpen(false)}
            aria-label="Close saved drawer"
            className="inline-flex h-10 w-10 items-center justify-center border border-[var(--eg-border)] text-[var(--eg-ink)] hover:border-[var(--eg-brass)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {savedProgrammes.length === 0 ? (
            <div className="border border-[var(--eg-border)] bg-[var(--eg-surface)] p-6 text-center">
              <p className="font-display text-xl uppercase text-[var(--eg-ink-strong)]">
                No Programmes Saved Yet
              </p>
              <p className="mt-2 text-sm text-[var(--eg-muted)]">
                Bookmark any training track to keep it handy while planning your schedule.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSavedDrawerOpen(false);
                  navigate('/programmes');
                }}
                className="mt-5 h-10 bg-[var(--eg-brass)] px-5 text-xs font-semibold tracking-[0.16em] uppercase text-[#0B0B0C]"
              >
                Explore Training Collection
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {savedProgrammes.map((prog) => (
                <div
                  key={prog.id}
                  className="flex items-start justify-between gap-4 border border-[var(--eg-border)] bg-[var(--eg-surface)] p-4"
                >
                  <div className="min-w-0 flex-1">
                    <p className="font-mono-spec text-[10px] tracking-[0.16em] uppercase text-[var(--eg-brass)]">
                      {prog.category} · {prog.level}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSavedDrawerOpen(false);
                        navigate(`/programmes/${prog.slug}`);
                      }}
                      className="mt-1 block text-left font-display text-lg uppercase text-[var(--eg-ink-strong)] hover:text-[var(--eg-brass)]"
                    >
                      {prog.name}
                    </button>
                    <p className="mt-1 font-mono-spec text-xs text-[var(--eg-muted)]">
                      {prog.durationLabel} · {prog.frequencyLabel} · {formatPrice(prog.priceInr)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleSaved(prog.id)}
                    aria-label={`Remove ${prog.name} from saved`}
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[var(--eg-border)] text-[var(--eg-muted)] hover:border-red-400 hover:text-red-400"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * Programme Compare Drawer — side-by-side comparison of up to 3 programmes.
 */
function CompareDrawer() {
  const {
    compareDrawerOpen,
    setCompareDrawerOpen,
    compareIds,
    removeCompare,
    clearCompare,
    formatPrice,
    openTrialModal,
  } = useClub();
  const {navigate} = useRouter();

  if (!compareDrawerOpen) return null;

  const items = PROGRAMMES.filter((p) => compareIds.includes(p.id));

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Compare fitness programmes"
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={() => setCompareDrawerOpen(false)}
    >
      <div
        className="flex max-h-[88vh] w-full max-w-5xl flex-col border border-[var(--eg-border)] bg-[var(--eg-bg)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[var(--eg-border)] px-6 py-5">
          <div>
            <p className="eg-meta-label text-[var(--eg-brass)]">Side-by-Side Specification</p>
            <h3 className="mt-1 font-display text-2xl uppercase text-[var(--eg-ink-strong)]">
              Compare Programmes ({items.length} / 3)
            </h3>
          </div>
          <div className="flex items-center gap-2">
            {items.length > 0 && (
              <button
                type="button"
                onClick={clearCompare}
                className="h-9 border border-[var(--eg-border)] px-3 text-xs tracking-[0.14em] uppercase text-[var(--eg-muted)] hover:text-[var(--eg-ink-strong)]"
              >
                Clear All
              </button>
            )}
            <button
              type="button"
              onClick={() => setCompareDrawerOpen(false)}
              aria-label="Close compare drawer"
              className="inline-flex h-10 w-10 items-center justify-center border border-[var(--eg-border)] text-[var(--eg-ink)] hover:border-[var(--eg-brass)]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="overflow-auto p-6">
          {items.length === 0 ? (
            <div className="border border-[var(--eg-border)] bg-[var(--eg-surface)] p-10 text-center">
              <p className="font-display text-2xl uppercase text-[var(--eg-ink-strong)]">
                Select Up to Three Programmes to Compare
              </p>
              <p className="mx-auto mt-2 max-w-md text-sm text-[var(--eg-muted)]">
                Use the scale icon on any programme card to inspect duration, price, weekly
                frequency, coaching availability, and difficulty side by side.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCompareDrawerOpen(false);
                  navigate('/programmes');
                }}
                className="mt-6 h-11 bg-[var(--eg-brass)] px-6 text-xs font-semibold tracking-[0.16em] uppercase text-[#0B0B0C]"
              >
                Browse Programmes
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {items.map((prog) => (
                <div
                  key={prog.id}
                  className="flex flex-col justify-between border border-[var(--eg-border)] bg-[var(--eg-surface)] p-5"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-mono-spec text-[10px] tracking-[0.16em] uppercase text-[var(--eg-brass)]">
                          {prog.category}
                        </p>
                        <h4 className="mt-1 font-display text-xl uppercase text-[var(--eg-ink-strong)]">
                          {prog.name}
                        </h4>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeCompare(prog.id)}
                        aria-label={`Remove ${prog.name} from comparison`}
                        className="inline-flex h-8 w-8 items-center justify-center border border-[var(--eg-border)] text-[var(--eg-muted)] hover:text-red-400"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <dl className="mt-5 divide-y divide-[var(--eg-border)] border-y border-[var(--eg-border)] text-xs">
                      <div className="flex items-center justify-between py-2.5">
                        <dt className="text-[var(--eg-muted)]">Price</dt>
                        <dd className="font-mono-spec font-medium text-[var(--eg-ink-strong)]">
                          {formatPrice(prog.priceInr)}
                        </dd>
                      </div>
                      <div className="flex items-center justify-between py-2.5">
                        <dt className="text-[var(--eg-muted)]">Duration</dt>
                        <dd className="font-mono-spec text-[var(--eg-ink)]">{prog.durationLabel}</dd>
                      </div>
                      <div className="flex items-center justify-between py-2.5">
                        <dt className="text-[var(--eg-muted)]">Frequency</dt>
                        <dd className="font-mono-spec text-[var(--eg-ink)]">{prog.frequencyLabel}</dd>
                      </div>
                      <div className="flex items-center justify-between py-2.5">
                        <dt className="text-[var(--eg-muted)]">Session Length</dt>
                        <dd className="font-mono-spec text-[var(--eg-ink)]">
                          {prog.sessionMinutes} min
                        </dd>
                      </div>
                      <div className="flex items-center justify-between py-2.5">
                        <dt className="text-[var(--eg-muted)]">Difficulty</dt>
                        <dd className="font-mono-spec text-[var(--eg-brass)]">{prog.level}</dd>
                      </div>
                      <div className="flex items-center justify-between py-2.5">
                        <dt className="text-[var(--eg-muted)]">Coaching</dt>
                        <dd className="text-right text-[var(--eg-ink)]">{prog.coachingLabel}</dd>
                      </div>
                    </dl>

                    <div className="mt-4">
                      <PerformanceLevelGauge level={prog.level} variant="detail" />
                    </div>

                    <div className="mt-4">
                      <p className="eg-meta-label text-[var(--eg-muted)]">Key Objectives</p>
                      <ul className="mt-2 space-y-1.5 text-xs text-[var(--eg-ink)]">
                        {prog.objectives.slice(0, 2).map((obj) => (
                          <li key={obj} className="flex items-start gap-2">
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--eg-brass)]" />
                            <span>{obj}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setCompareDrawerOpen(false);
                        navigate(`/programmes/${prog.slug}`);
                      }}
                      className="h-10 border border-[var(--eg-border)] text-xs tracking-[0.14em] uppercase text-[var(--eg-ink-strong)] hover:border-[var(--eg-brass)]"
                    >
                      Inspect Full Programme
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setCompareDrawerOpen(false);
                        openTrialModal({
                          subject: `Trial — ${prog.name}`,
                          defaultGoal: prog.primaryGoal,
                        });
                      }}
                      className="h-10 bg-[var(--eg-brass)] text-xs font-semibold tracking-[0.14em] uppercase text-[#0B0B0C]"
                    >
                      Book Free Trial
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * Step Inside — Immersive Full-Screen Architectural Gym Gallery Modal
 */
function StepInsideGalleryModal() {
  const {galleryOpen, setGalleryOpen, openTrialModal} = useClub();
  const [index, setIndex] = useState(0);
  const [altLighting, setAltLighting] = useState(false);

  useEffect(() => {
    if (!galleryOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setGalleryOpen(false);
      if (e.key === 'ArrowRight') {
        setAltLighting(false);
        setIndex((i) => (i + 1) % CLUB_GALLERY.length);
      }
      if (e.key === 'ArrowLeft') {
        setAltLighting(false);
        setIndex((i) => (i - 1 + CLUB_GALLERY.length) % CLUB_GALLERY.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [galleryOpen, setGalleryOpen]);

  if (!galleryOpen) return null;

  const slide = CLUB_GALLERY[index];
  const displaySrc = altLighting && slide.nightSrc ? slide.nightSrc : slide.src;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Step Inside The Expert Gym Gallery"
      className="fixed inset-0 z-[60] flex flex-col bg-[#0B0B0C] text-[#F7F5F0]"
    >
      {/* Top Gallery Header */}
      <div className="flex items-center justify-between border-b border-white/10 px-6 py-4 sm:px-10">
        <div>
          <p className="font-mono-spec text-[11px] tracking-[0.22em] uppercase text-[#B99A62]">
            Step Inside · Jamalpur, Ludhiana
          </p>
          <p className="font-display text-lg tracking-wider uppercase text-[#F7F5F0]">
            0{index + 1} / 0{CLUB_GALLERY.length} — {slide.title}
          </p>
        </div>

        <div className="flex items-center gap-3">
          {slide.nightSrc && (
            <button
              type="button"
              onClick={() => setAltLighting((prev) => !prev)}
              className="inline-flex h-10 items-center gap-2 border border-[#B99A62]/50 px-4 font-mono-spec text-[11px] tracking-[0.14em] uppercase text-[#B99A62] hover:bg-[#B99A62] hover:text-[#0B0B0C]"
            >
              {altLighting ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
              <span>{altLighting ? 'Switch Lighting' : 'Toggle Day / Night'}</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setGalleryOpen(false)}
            aria-label="Exit immersive gallery"
            className="inline-flex h-10 w-10 items-center justify-center border border-white/20 text-[#F7F5F0] hover:border-[#B99A62] hover:text-[#B99A62]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Main Stage */}
      <div className="relative flex flex-1 items-center justify-center overflow-hidden p-4 sm:p-8">
        <div className="relative h-full max-h-[66vh] w-full max-w-6xl overflow-hidden border border-white/10">
          <EditorialImage
            src={displaySrc}
            alt={slide.title}
            className="h-full w-full"
            imgClassName="transition-all duration-500"
            priority
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

          <div className="absolute inset-x-0 bottom-0 flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-end sm:p-8">
            <div className="max-w-2xl">
              <p className="font-mono-spec text-[10px] tracking-[0.2em] uppercase text-[#B99A62]">
                {slide.zone}
              </p>
              <h3 className="mt-1 font-display text-3xl uppercase text-[#F7F5F0] sm:text-4xl">
                {slide.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#E9E3D8]/85">{slide.caption}</p>
            </div>
            <button
              type="button"
              onClick={() => {
                setGalleryOpen(false);
                openTrialModal({subject: `Private Club Tour — ${slide.title}`});
              }}
              className="h-11 shrink-0 bg-[#B99A62] px-5 text-xs font-semibold tracking-[0.16em] uppercase text-[#0B0B0C] hover:opacity-90 whitespace-nowrap"
            >
              Book In-Person Tour
            </button>
          </div>
        </div>

        {/* Left / Right Controls */}
        <button
          type="button"
          onClick={() => {
            setAltLighting(false);
            setIndex((i) => (i - 1 + CLUB_GALLERY.length) % CLUB_GALLERY.length);
          }}
          aria-label="Previous gallery photograph"
          className="absolute left-6 inline-flex h-12 w-12 items-center justify-center border border-white/20 bg-black/60 text-[#F7F5F0] backdrop-blur-md hover:border-[#B99A62] hover:text-[#B99A62]"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => {
            setAltLighting(false);
            setIndex((i) => (i + 1) % CLUB_GALLERY.length);
          }}
          aria-label="Next gallery photograph"
          className="absolute right-6 inline-flex h-12 w-12 items-center justify-center border border-white/20 bg-black/60 text-[#F7F5F0] backdrop-blur-md hover:border-[#B99A62] hover:text-[#B99A62]"
        >
          <ArrowRight className="h-5 w-5" />
        </button>
      </div>

      {/* Thumbnails Strip */}
      <div className="border-t border-white/10 px-6 py-4">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 overflow-x-auto eg-no-scrollbar">
          <div className="flex items-center gap-3">
            {CLUB_GALLERY.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setAltLighting(false);
                  setIndex(idx);
                }}
                className={`relative h-14 w-24 shrink-0 overflow-hidden border transition-all ${
                  idx === index
                    ? 'border-[#B99A62] opacity-100'
                    : 'border-white/15 opacity-50 hover:opacity-85'
                }`}
              >
                <img
                  src={item.src}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
          <span className="hidden font-mono-spec text-[10px] tracking-[0.18em] uppercase text-[#92908D] md:inline">
            {slide.spec}
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * Global Free Trial Booking Modal
 */
function TrialBookingModal() {
  const {trialModal, closeTrialModal} = useClub();

  if (!trialModal.open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Book a Free Trial"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={closeTrialModal}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-[var(--eg-border)] bg-[var(--eg-bg)] p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-6 flex items-start justify-between gap-4 border-b border-[var(--eg-border)] pb-5">
          <div>
            <p className="eg-meta-label text-[var(--eg-brass)]">
              Jamalpur, Ludhiana · Private Club Visit
            </p>
            <h3 className="mt-1 font-display text-3xl uppercase text-[var(--eg-ink-strong)]">
              {trialModal.subject ?? 'Book a Free Trial'}
            </h3>
          </div>
          <button
            type="button"
            onClick={closeTrialModal}
            aria-label="Close booking form"
            className="inline-flex h-10 w-10 items-center justify-center border border-[var(--eg-border)] text-[var(--eg-ink)] hover:border-[var(--eg-brass)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <FreeTrialForm
          subject={trialModal.subject ?? 'Complimentary Club Trial'}
          defaultGoal={trialModal.defaultGoal}
        />
      </div>
    </div>
  );
}

function ToastBanner() {
  const {toastMessage} = useClub();
  if (!toastMessage) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 left-1/2 z-[65] -translate-x-1/2 border border-[var(--eg-brass-hairline)] bg-[var(--eg-surface)] px-5 py-3 text-xs tracking-[0.14em] uppercase text-[var(--eg-ink-strong)] backdrop-blur-md lg:bottom-20"
    >
      {toastMessage}
    </div>
  );
}
