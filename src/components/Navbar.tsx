import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { SITE } from '../data/siteContent';

interface NavbarProps {
  onOpenQuote: () => void;
  onNavigate: (sectionId: string) => void;
}

const NAV_LINKS = [
  { id: 'experience', label: 'Experience' },
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About us' },
  { id: 'process', label: 'Process' },
  { id: 'location', label: 'Location' },
] as const;

export function Navbar({ onOpenQuote, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [scrollRatio, setScrollRatio] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const y = window.scrollY;
      setScrolled(y > 48);
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setScrollRatio(maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0);
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#05261a]/95 backdrop-blur-md border-b border-[#fbf3e3]/15'
          : 'bg-gradient-to-b from-[#021d12]/80 via-[#021d12]/35 to-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-5 sm:px-8 lg:px-10">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('top');
          }}
          className="font-display text-xl font-semibold tracking-tight text-[#fbf3e3] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e6cd8a]"
        >
          {SITE.brand}
        </a>

        {/* Zone 2: Concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#fbf3e3]/85"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(link.id);
              }}
              className="editorial-link whitespace-nowrap shrink-0 py-1 hover:text-[#fbf3e3] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e6cd8a]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action + mobile drawer trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenQuote}
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-[#e6cd8a] px-4 py-2 text-xs font-semibold tracking-wide text-[#021d12] whitespace-nowrap shrink-0 hover:bg-[#f0dba1] active:scale-[0.98] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fbf3e3]"
          >
            Request a quote
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-md border border-[#fbf3e3]/25 text-[#fbf3e3] hover:bg-[#0b3321] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Hairline scroll progress bar */}
      <div
        aria-hidden="true"
        className="scroll-progress-bar h-[1.5px] w-full bg-[#e6cd8a]/85"
        style={{ transform: `scaleX(${scrollRatio})` }}
      />

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="md:hidden panel-reveal bg-[#05261a] border-t border-[#fbf3e3]/15 px-5 py-5"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.id);
                }}
                className="flex min-h-[44px] items-center border-b border-[#fbf3e3]/10 text-base font-medium text-[#fbf3e3] hover:text-[#e6cd8a] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenQuote();
            }}
            className="mt-5 flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#e6cd8a] px-4 py-2.5 text-sm font-semibold text-[#021d12] hover:bg-[#f0dba1] transition-colors cursor-pointer"
          >
            Request a quote
          </button>
        </nav>
      )}
    </header>
  );
}
