import { ArrowUpRight } from 'lucide-react';
import { type PageRoute, SITE } from '../data/siteContent';

interface FooterProps {
  onNavigateRoute: (route: PageRoute, hash?: string) => void;
  onOpenDialog: (type: 'quote' | 'privacy' | 'terms') => void;
}

export function Footer({ onNavigateRoute, onOpenDialog }: FooterProps) {
  return (
    <footer className="bg-[#021d12] text-[#fbf3e3] border-t border-[#fbf3e3]/12 pt-20 pb-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12 pb-16 border-b border-[#fbf3e3]/12">
          <div className="lg:col-span-5">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigateRoute('/');
              }}
              aria-label="Elite Jet home"
              className="inline-block"
            >
              <img
                src={SITE.assets.brandLogo}
                alt={SITE.brand}
                width={188}
                height={34}
                className="h-7 w-auto object-contain"
              />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#b7c4a6]">
              Private jet charter planned around your itinerary, timing, and priorities.
            </p>
            <p className="mt-4 text-xs leading-relaxed text-[#b7c4a6]/80">
              {SITE.address}
            </p>
          </div>

          <nav aria-label="Explore" className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-[0.12em] uppercase text-[#e6cd8a]">
              Pages
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#b7c4a6]">
              <li>
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateRoute('/');
                  }}
                  className="hover:text-[#fbf3e3] transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/private-jet-charter"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateRoute('/private-jet-charter');
                  }}
                  className="hover:text-[#fbf3e3] transition-colors"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateRoute('/about');
                  }}
                  className="hover:text-[#fbf3e3] transition-colors"
                >
                  About us
                </a>
              </li>
              <li>
                <a
                  href="/#location"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateRoute('/', 'location');
                  }}
                  className="hover:text-[#fbf3e3] transition-colors"
                >
                  Directions &amp; quote
                </a>
              </li>
            </ul>
          </nav>

          <nav aria-label="Connect" className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.12em] uppercase text-[#e6cd8a]">
              Connect
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#b7c4a6]">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenDialog('quote')}
                  className="hover:text-[#fbf3e3] transition-colors cursor-pointer"
                >
                  Request a quote
                </button>
              </li>
              <li>
                <a
                  href={SITE.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#fbf3e3] transition-colors"
                >
                  Google Maps directions
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={SITE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#fbf3e3] transition-colors"
                >
                  Instagram ({SITE.instagramHandle})
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE.email}`} className="hover:text-[#fbf3e3] transition-colors">
                  {SITE.email}
                </a>
              </li>
              <li>
                <a
                  href={SITE.whatsappBase}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#fbf3e3] transition-colors"
                >
                  Chat on WhatsApp
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </nav>

          <nav aria-label="Privacy and terms" className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-[0.12em] uppercase text-[#e6cd8a]">
              Privacy and terms
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#b7c4a6]">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenDialog('privacy')}
                  className="hover:text-[#fbf3e3] transition-colors cursor-pointer"
                >
                  Privacy notice
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenDialog('terms')}
                  className="hover:text-[#fbf3e3] transition-colors cursor-pointer"
                >
                  Terms of use
                </button>
              </li>
              <li>
                <a
                  href={SITE.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#fbf3e3] transition-colors"
                >
                  elitejetllc.com
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="pt-10 pb-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <p className="font-display text-5xl sm:text-7xl lg:text-8xl font-medium tracking-tight text-[#fbf3e3]/90 leading-none select-none">
            {SITE.brand}
          </p>
          <p className="text-xs text-[#b7c4a6]/75">
            © 2026 {SITE.legalEntity}. Quote requests do not confirm aircraft availability.
          </p>
        </div>
      </div>
    </footer>
  );
}
