import {useEffect, useState} from 'react';
import {Bookmark, Menu, Moon, Scale, Sun, X} from 'lucide-react';
import {useClub} from '../context/ClubContext';
import {useRouter} from '../context/RouterContext';
import {CLUB_INFO} from '../data/club';
import {MagneticButton} from './MagneticButton';

const NAV_LINKS = [
  {label: 'Programmes', to: '/programmes'},
  {label: 'Services', to: '/services'},
  {label: 'About', to: '/about'},
  {label: 'Journal', to: '/journal'},
  {label: 'Contact', to: '/contact'},
];

export function Header() {
  const {path, navigate} = useRouter();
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
    openTrialModal,
  } = useClub();

  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHomeHero = path === '/';

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 36);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, [path]);

  useEffect(() => {
    setMobileOpen(false);
  }, [path]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const isActive = (to: string) => {
    if (to === '/programmes') return path === '/programmes' || path.startsWith('/programmes/');
    if (to === '/journal') return path === '/journal' || path.startsWith('/journal/');
    return path === to;
  };

  // Transparent over home dark hero; frosted glass on scroll or inner pages
  const overDarkHero = isHomeHero && !scrolled && !mobileOpen;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          overDarkHero
            ? 'border-b border-white/10 bg-transparent text-[#F7F5F0]'
            : 'border-b border-[var(--eg-border)] bg-[var(--eg-glass)] text-[var(--eg-ink-strong)] backdrop-blur-md'
        }`}
      >
        {/* Strict 3-Zone Top Bar Contract separated by gap-8 */}
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-8 px-5 sm:px-8 lg:h-[72px] lg:px-12">
          {/* Zone 1: Single text wordmark */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigate('/');
            }}
            className="font-display text-xl font-semibold tracking-[0.16em] uppercase whitespace-nowrap shrink-0 transition-colors hover:text-[var(--eg-brass)]"
          >
            THE EXPERT GYM
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-8 lg:flex"
          >
            {NAV_LINKS.map((item) => {
              const active = isActive(item.to);
              return (
                <a
                  key={item.to}
                  href={item.to}
                  data-active={active}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(item.to);
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={`eg-link-underline text-xs font-medium tracking-[0.16em] uppercase whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'text-[var(--eg-brass)]'
                      : overDarkHero
                        ? 'text-[#E9E3D8]/90 hover:text-[#F7F5F0]'
                        : 'text-[var(--eg-ink)] hover:text-[var(--eg-ink-strong)]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary CTA (desktop) / menu toggle (mobile) */}
          <div className="flex items-center gap-3 shrink-0">
            <MagneticButton
              type="button"
              onClick={() => openTrialModal({subject: 'Complimentary Club Trial'})}
              className="hidden h-10 items-center justify-center bg-[var(--eg-brass)] px-5 text-xs font-semibold tracking-[0.16em] uppercase text-[#0B0B0C] transition-opacity hover:opacity-90 whitespace-nowrap shrink-0 lg:inline-flex"
            >
              Book a Free Trial
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className={`inline-flex h-11 w-11 items-center justify-center border transition-colors lg:hidden ${
                overDarkHero
                  ? 'border-white/25 text-[#F7F5F0]'
                  : 'border-[var(--eg-border)] text-[var(--eg-ink-strong)]'
              }`}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Hairline brass scroll progress indicator */}
        <div aria-hidden="true" className="h-[1.5px] w-full bg-transparent">
          <div
            className="h-full bg-[var(--eg-brass)] transition-[width] duration-75"
            style={{width: `${progress}%`}}
          />
        </div>
      </header>

      {/* Full-screen Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-30 flex flex-col justify-between overflow-y-auto bg-[var(--eg-bg)] px-6 pt-24 pb-8 lg:hidden"
        >
          <nav className="flex flex-col divide-y divide-[var(--eg-border)] border-y border-[var(--eg-border)]">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigate('/');
              }}
              className={`flex items-center justify-between py-4 font-display text-2xl tracking-[0.08em] uppercase ${
                path === '/' ? 'text-[var(--eg-brass)]' : 'text-[var(--eg-ink-strong)]'
              }`}
            >
              <span>Home</span>
              <span className="font-mono-spec text-xs text-[var(--eg-muted)]">00</span>
            </a>
            {NAV_LINKS.map((item, idx) => (
              <a
                key={item.to}
                href={item.to}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(item.to);
                }}
                className={`flex items-center justify-between py-4 font-display text-2xl tracking-[0.08em] uppercase ${
                  isActive(item.to) ? 'text-[var(--eg-brass)]' : 'text-[var(--eg-ink-strong)]'
                }`}
              >
                <span>{item.label}</span>
                <span className="font-mono-spec text-xs text-[var(--eg-muted)]">
                  0{idx + 1}
                </span>
              </a>
            ))}
          </nav>

          {/* Mobile Club Preferences & Saved / Compare Shortcuts */}
          <div className="mt-8 space-y-5">
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setSavedDrawerOpen(true);
                }}
                className="flex h-11 items-center justify-center gap-2 border border-[var(--eg-border)] text-xs tracking-[0.14em] uppercase text-[var(--eg-ink-strong)]"
              >
                <Bookmark className="h-3.5 w-3.5 text-[var(--eg-brass)]" />
                <span>Saved ({savedIds.length})</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setCompareDrawerOpen(true);
                }}
                className="flex h-11 items-center justify-center gap-2 border border-[var(--eg-border)] text-xs tracking-[0.14em] uppercase text-[var(--eg-ink-strong)]"
              >
                <Scale className="h-3.5 w-3.5 text-[var(--eg-brass)]" />
                <span>Compare ({compareIds.length})</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-y border-[var(--eg-border)] py-4">
              <button
                type="button"
                onClick={toggleTheme}
                className="inline-flex h-10 items-center gap-2 border border-[var(--eg-border)] px-3 text-xs tracking-[0.14em] uppercase text-[var(--eg-ink)]"
              >
                {theme === 'dark' ? <Sun className="h-3.5 w-3.5 text-[var(--eg-brass)]" /> : <Moon className="h-3.5 w-3.5 text-[var(--eg-brass)]" />}
                <span>{theme === 'dark' ? 'Light Theme' : 'Dark Theme'}</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setCurrency(currency === 'INR' ? 'USD' : 'INR')}
                  className="h-10 border border-[var(--eg-border)] px-3 font-mono-spec text-xs text-[var(--eg-ink)]"
                >
                  {currency}
                </button>
                <button
                  type="button"
                  onClick={() => setWeightUnit(weightUnit === 'KG' ? 'LB' : 'KG')}
                  className="h-10 border border-[var(--eg-border)] px-3 font-mono-spec text-xs text-[var(--eg-ink)]"
                >
                  {weightUnit}
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openTrialModal({subject: 'Complimentary Club Trial'});
              }}
              className="flex h-12 w-full items-center justify-center bg-[var(--eg-brass)] text-xs font-semibold tracking-[0.18em] uppercase text-[#0B0B0C]"
            >
              Book a Free Trial
            </button>

            <p className="text-center text-xs text-[var(--eg-muted)]">
              {CLUB_INFO.addressLine2} · {CLUB_INFO.phoneDisplay}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
