import { useCallback, useEffect, useRef, useState } from 'react';
import { Footer } from './components/Footer';
import { type ActiveDialogType, LegalDialog } from './components/LegalDialog';
import { Navbar } from './components/Navbar';
import { type PageRoute, SITE } from './data/siteContent';
import { useReducedMotion } from './hooks/useReducedMotion';
import { AboutPage } from './pages/AboutPage';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { normalizeRoute } from './utils/scrollStory';

const PAGE_TITLES: Record<PageRoute, string> = {
  '/': 'Elite Jet | Private Jet Charter — Fly Private, On Your Terms',
  '/private-jet-charter': 'Services · Private Jet Charter | Elite Jet',
  '/about': 'About Elite Jet | Private Jet Charter',
};

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() =>
    typeof window !== 'undefined' ? normalizeRoute(window.location.pathname) : '/'
  );
  const [curtainKey, setCurtainKey] = useState(0);
  const [transitioning, setTransitioning] = useState(false);
  const [dialogType, setDialogType] = useState<ActiveDialogType>(null);
  const reducedMotion = useReducedMotion();
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    document.title = PAGE_TITLES[route];
  }, [route]);

  useEffect(() => {
    const onPopState = () => {
      setRoute(normalizeRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => {
      window.removeEventListener('popstate', onPopState);
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const jumpToSection = useCallback(
    (sectionId: string) => {
      if (sectionId === 'top') {
        window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
        return;
      }
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
      }
    },
    [reducedMotion]
  );

  const navigateRoute = useCallback(
    (nextRoute: PageRoute, hash?: string) => {
      const targetUrl = hash ? `${nextRoute}#${hash}` : nextRoute;

      if (nextRoute === route) {
        if (window.location.pathname !== nextRoute || window.location.hash !== (hash ? `#${hash}` : '')) {
          window.history.pushState({}, '', targetUrl);
        }
        jumpToSection(hash ?? 'top');
        return;
      }

      if (reducedMotion) {
        window.history.pushState({}, '', targetUrl);
        setRoute(nextRoute);
        if (hash) {
          window.requestAnimationFrame(() => jumpToSection(hash));
        } else {
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
        return;
      }

      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
      setTransitioning(true);
      setCurtainKey((k) => k + 1);

      const swapTimer = window.setTimeout(() => {
        window.history.pushState({}, '', targetUrl);
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
        setRoute(nextRoute);
        if (hash) {
          window.requestAnimationFrame(() => {
            const target = document.getElementById(hash);
            if (target) target.scrollIntoView({ behavior: 'instant' as ScrollBehavior, block: 'start' });
          });
        }
      }, 260);

      const doneTimer = window.setTimeout(() => {
        setTransitioning(false);
      }, 660);

      timersRef.current.push(swapTimer, doneTimer);
    },
    [route, reducedMotion, jumpToSection]
  );

  return (
    <div className="min-h-screen bg-[#05261a] text-[#fbf3e3]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-[#e6cd8a] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#021d12]"
      >
        Skip to main content
      </a>

      <Navbar
        currentRoute={route}
        onNavigateRoute={navigateRoute}
        onOpenQuote={() => setDialogType('quote')}
      />

      {/* Full-viewport emerald curtain transition between the 3 pages */}
      {transitioning && (
        <div
          key={curtainKey}
          aria-hidden="true"
          className="page-curtain-active pointer-events-none fixed inset-0 z-[55] flex items-center justify-center bg-[#021d12] border-t border-[#e6cd8a]/35"
        >
          <img
            src={SITE.assets.brandLogo}
            alt=""
            className="h-7 w-auto opacity-90"
          />
        </div>
      )}

      <main id="main-content" key={route} data-route={route}>
        {route === '/' && (
          <HomePage
            onNavigateRoute={navigateRoute}
            onOpenQuote={() => setDialogType('quote')}
            onJumpToSection={jumpToSection}
          />
        )}
        {route === '/private-jet-charter' && (
          <ServicesPage
            onNavigateRoute={navigateRoute}
            onOpenQuote={() => setDialogType('quote')}
          />
        )}
        {route === '/about' && (
          <AboutPage
            onNavigateRoute={navigateRoute}
            onOpenQuote={() => setDialogType('quote')}
          />
        )}
      </main>

      <Footer
        onNavigateRoute={navigateRoute}
        onOpenDialog={(type) => setDialogType(type)}
      />

      <LegalDialog
        dialogType={dialogType}
        onClose={() => setDialogType(null)}
        onJumpToInquiry={() => navigateRoute('/', 'location')}
      />
    </div>
  );
}
