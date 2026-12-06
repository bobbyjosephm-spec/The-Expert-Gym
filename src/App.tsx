import {useEffect} from 'react';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {OverlaysAndTools} from './components/OverlaysAndTools';
import {ClubProvider} from './context/ClubContext';
import {RouterProvider, useRouter} from './context/RouterContext';
import {getArticleBySlug} from './data/journal';
import {getProgrammeById} from './data/programmes';
import {AboutPage} from './pages/AboutPage';
import {ContactPage} from './pages/ContactPage';
import {HomePage} from './pages/HomePage';
import {JournalArticlePage, JournalPage} from './pages/JournalPage';
import {NotFoundPage} from './pages/NotFoundPage';
import {ProgrammeDetailPage} from './pages/ProgrammeDetailPage';
import {ProgrammesPage} from './pages/ProgrammesPage';
import {ServicesPage} from './pages/ServicesPage';

function usePageMeta(path: string) {
  useEffect(() => {
    let title = 'The Expert Gym – Premium Fitness Club in Ludhiana';
    let description =
      'Stronger Every Day. Beyond Every Limit. Private strength training, personal coaching, and transformation programmes in Jamalpur, Ludhiana.';

    if (path === '/programmes') {
      title = 'Training Collection – The Expert Gym Ludhiana';
      description =
        'Explore 12 structured fitness programmes in Jamalpur, Ludhiana across strength, hypertrophy, fat loss, personal training, and elite performance.';
    } else if (path.startsWith('/programmes/')) {
      const slug = path.replace('/programmes/', '').replace(/\/$/, '');
      const prog = getProgrammeById(slug);
      if (prog) {
        title = `${prog.name} – The Expert Gym Ludhiana`;
        description = `${prog.shortDescription} ${prog.durationLabel}, ${prog.frequencyLabel} at The Expert Gym, Jamalpur, Ludhiana.`;
      }
    } else if (path === '/services') {
      title = 'Training Services – The Expert Gym Ludhiana';
      description =
        'Personal training, strength & conditioning, weight management, bodybuilding, functional turf fitness, group squads, and mobility recovery in Ludhiana.';
    } else if (path === '/about') {
      title = 'About the Club & Coaches – The Expert Gym Ludhiana';
      description =
        'Discover the coaching philosophy, seven calibrated training zones, and leadership faculty behind The Expert Gym in Jamalpur, Ludhiana.';
    } else if (path === '/journal') {
      title = 'Fitness Journal – The Expert Gym Ludhiana';
      description =
        'Original essays on progressive overload, practical Punjabi-kitchen protein nutrition, Zone-2 conditioning, and sustainable discipline.';
    } else if (path.startsWith('/journal/')) {
      const slug = path.replace('/journal/', '').replace(/\/$/, '');
      const art = getArticleBySlug(slug);
      if (art) {
        title = `${art.title} – The Expert Gym Journal`;
        description = art.summary;
      }
    } else if (path === '/contact') {
      title = 'Contact & Free Trial – The Expert Gym Ludhiana';
      description =
        'Book a complimentary gym trial in Jamalpur, Ludhiana. View opening hours, phone, WhatsApp concierge, and directions.';
    }

    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', description);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', description);
  }, [path]);
}

function AppShell() {
  const {path} = useRouter();
  const normalized = path.length > 1 ? path.replace(/\/+$/, '') : '/';

  usePageMeta(normalized);

  const renderPage = () => {
    if (normalized === '/') return <HomePage />;
    if (normalized === '/programmes') return <ProgrammesPage />;
    if (normalized.startsWith('/programmes/')) {
      const slug = normalized.slice('/programmes/'.length);
      return <ProgrammeDetailPage slug={slug} />;
    }
    if (normalized === '/services') return <ServicesPage />;
    if (normalized === '/about') return <AboutPage />;
    if (normalized === '/journal') return <JournalPage />;
    if (normalized.startsWith('/journal/')) {
      const slug = normalized.slice('/journal/'.length);
      return <JournalArticlePage slug={slug} />;
    }
    if (normalized === '/contact') return <ContactPage />;
    return <NotFoundPage />;
  };

  return (
    <div className="relative min-h-screen bg-[var(--eg-bg)] text-[var(--eg-ink)]">
      {/* Subtle architectural film-grain texture */}
      <div aria-hidden="true" className="eg-film-grain" />

      {/* Keyboard skip link for WCAG accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[80] focus:bg-[var(--eg-brass)] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:uppercase focus:text-[#0B0B0C]"
      >
        Skip to main content
      </a>

      <Header />
      <main id="main-content">{renderPage()}</main>
      <Footer />
      <OverlaysAndTools />
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <ClubProvider>
        <AppShell />
      </ClubProvider>
    </RouterProvider>
  );
}
