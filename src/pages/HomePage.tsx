import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { type PageRoute, SITE } from '../data/siteContent';
import { ItineraryParallaxSection } from '../components/ItineraryParallaxSection';
import { LocationAndInquirySection } from '../components/LocationAndInquirySection';
import { ManifestoSection } from '../components/ManifestoSection';
import { ResilientImage } from '../components/ResilientImage';
import { ScrollVideoHero } from '../components/ScrollVideoHero';
import { SplitShowcaseSection } from '../components/SplitShowcaseSection';

interface HomePageProps {
  onNavigateRoute: (route: PageRoute, hash?: string) => void;
  onOpenQuote: () => void;
  onJumpToSection: (id: string) => void;
}

export function HomePage({
  onNavigateRoute,
  onOpenQuote,
  onJumpToSection,
}: HomePageProps) {
  return (
    <>
      <ScrollVideoHero
        onOpenQuote={onOpenQuote}
        onJumpToSection={(id) => {
          if (id === 'services') {
            onNavigateRoute('/private-jet-charter');
          } else {
            onJumpToSection(id);
          }
        }}
      />

      <ManifestoSection />

      <SplitShowcaseSection
        onNavigateRoute={onNavigateRoute}
        onOpenQuote={onOpenQuote}
      />

      <ItineraryParallaxSection onOpenQuote={onOpenQuote} />

      {/* Reference 00:43-00:53 Asymmetric Page Directory Grid (links cleanly to the 3 pages) */}
      <section
        aria-labelledby="pages-overview-heading"
        className="bg-[#021d12] text-[#fbf3e3] py-24 sm:py-28 border-t border-[#fbf3e3]/10"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between border-b border-[#fbf3e3]/12 pb-8">
            <div>
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#e6cd8a]">
                Explore Elite Jet
              </p>
              <h2
                id="pages-overview-heading"
                className="mt-2 font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#fbf3e3]"
              >
                Three focused pages, one trip-first approach
              </h2>
            </div>
            <a
              href={SITE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#e6cd8a] hover:text-[#f0dba1] transition-colors whitespace-nowrap"
            >
              Follow {SITE.instagramHandle}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-12 items-stretch">
            {/* Large 2-row featured card -> Services Page */}
            <article className="lg:col-span-7 flex flex-col justify-between overflow-hidden rounded-xl border border-[#fbf3e3]/15 bg-[#05261a]">
              <div className="aspect-[16/10] overflow-hidden">
                <ResilientImage
                  src={SITE.assets.privateCharterFlight}
                  alt="Private jet aircraft cruising above clouds"
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                  fallbackLabel="Private Jet Charter Services"
                />
              </div>
              <div className="p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                <div>
                  <p className="text-xs font-medium text-[#e6cd8a]">Page 02 · Services</p>
                  <h3 className="mt-2 font-display text-2xl sm:text-3xl font-medium text-[#fbf3e3]">
                    Private Jet Charter
                  </h3>
                  <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#b7c4a6]">
                    When private charter fits your plans, how the quote request works, and what to know before submitting.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigateRoute('/private-jet-charter')}
                  className="inline-flex h-11 items-center gap-2 rounded-md bg-[#e6cd8a] px-5 text-xs font-semibold text-[#021d12] whitespace-nowrap shrink-0 hover:bg-[#f0dba1] transition-colors cursor-pointer"
                >
                  Open Services
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>

            {/* Right stacked card -> About Page */}
            <article className="lg:col-span-5 flex flex-col justify-between overflow-hidden rounded-xl border border-[#fbf3e3]/15 bg-[#0b3321]">
              <div className="aspect-[16/10] lg:aspect-[4/3] overflow-hidden">
                <ResilientImage
                  src={SITE.assets.aboutCabin}
                  alt="Interior cabin view of Elite Jet"
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                  fallbackLabel="About Elite Jet"
                />
              </div>
              <div className="p-8 flex flex-col justify-between gap-6 flex-1">
                <div>
                  <p className="text-xs font-medium text-[#e6cd8a]">Page 03 · About us</p>
                  <h3 className="mt-2 font-display text-2xl font-medium text-[#fbf3e3]">
                    A clear, client-led approach
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#b7c4a6]">
                    Learn how planning begins around your route and timing, read quick FAQ answers, and connect with Elite Jet LLC.
                  </p>
                </div>
                <div>
                  <button
                    type="button"
                    onClick={() => onNavigateRoute('/about')}
                    className="inline-flex h-11 items-center gap-2 rounded-md border border-[#e6cd8a]/50 px-5 text-xs font-semibold text-[#fbf3e3] whitespace-nowrap hover:border-[#e6cd8a] hover:bg-[#05261a] transition-colors cursor-pointer"
                  >
                    Open About us
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <LocationAndInquirySection />
    </>
  );
}
