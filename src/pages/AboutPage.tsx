import { ArrowRight, ArrowUpRight, ChevronDown } from 'lucide-react';
import { useRef, useState } from 'react';
import {
  FAQ_ITEMS,
  type PageRoute,
  PHILOSOPHY_PILLARS,
  SITE,
} from '../data/siteContent';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useSectionProgress } from '../hooks/useScrollParallax';
import { computeParallaxOffset } from '../utils/scrollStory';
import { ManifestoSection } from '../components/ManifestoSection';
import { ResilientImage } from '../components/ResilientImage';

interface AboutPageProps {
  onNavigateRoute: (route: PageRoute, hash?: string) => void;
  onOpenQuote: () => void;
}

export function AboutPage({ onNavigateRoute, onOpenQuote }: AboutPageProps) {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);
  const aboutRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();
  const progress = useSectionProgress(aboutRef, reducedMotion);

  const portraitY = computeParallaxOffset(progress, -42, reducedMotion);
  const copyY = computeParallaxOffset(progress, 22, reducedMotion);

  return (
    <div className="page-enter">
      {/* Page 3 Hero: About Elite Jet */}
      <section
        ref={aboutRef}
        aria-labelledby="about-page-heading"
        className="relative overflow-hidden bg-[#0b3321] pt-28 pb-24 sm:pt-36 sm:pb-32"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5 overflow-hidden rounded-lg border border-[#fbf3e3]/15 bg-[#021d12]">
              <div
                className="parallax-layer aspect-[3/4] w-full"
                style={{ transform: `translate3d(0, ${portraitY}px, 0) scale(1.08)` }}
              >
                <ResilientImage
                  src={SITE.assets.aboutCabin}
                  alt="Warm private jet cabin interior framed along the aisle"
                  loading="eager"
                  className="h-full w-full object-cover"
                  fallbackLabel="About Elite Jet"
                />
              </div>
            </div>

            <div
              className="parallax-layer lg:col-span-7"
              style={{ transform: `translate3d(0, ${copyY}px, 0)` }}
            >
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#e6cd8a]">
                About Elite Jet
              </p>
              <h1
                id="about-page-heading"
                className="mt-4 font-display font-medium tracking-tight text-[#fbf3e3] text-balance leading-[1.08]"
                style={{ fontSize: 'clamp(2.4rem, 5vw, 4rem)' }}
              >
                Learn how to request a private charter quote.
              </h1>
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#b7c4a6] max-w-2xl">
                Each request begins with the itinerary and details the traveler chooses to share — route, dates, passenger count, and trip preferences — entered once in the request form.
              </p>

              <div className="mt-10 divide-y divide-[#fbf3e3]/15 border-t border-b border-[#fbf3e3]/15">
                {PHILOSOPHY_PILLARS.map((pillar) => (
                  <div key={pillar.index} className="grid grid-cols-[2.5rem_1fr] gap-4 py-5">
                    <span className="font-display text-base text-[#e6cd8a] tabular-nums">
                      {pillar.index}
                    </span>
                    <div>
                      <h2 className="font-display text-lg font-medium text-[#fbf3e3]">
                        {pillar.title}
                      </h2>
                      <p className="mt-1 text-sm leading-relaxed text-[#b7c4a6]">
                        {pillar.body}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onOpenQuote}
                  className="rounded-md bg-[#e6cd8a] px-6 py-3 text-sm font-semibold text-[#021d12] hover:bg-[#f0dba1] transition-colors cursor-pointer"
                >
                  Request a quote
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateRoute('/private-jet-charter')}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#fbf3e3] hover:text-[#e6cd8a] transition-colors cursor-pointer"
                >
                  Explore charter services
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ManifestoSection />

      {/* Good to know FAQ + Boynton Beach & Official Instagram Channels */}
      <section className="bg-[#fbf3e3] text-[#021d12] py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-14 lg:grid-cols-12 items-start">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#a3822b]">
                Good to know
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#021d12]">
                A few quick answers
              </h2>

              <div className="mt-8 divide-y divide-[#e6dac0] border-t border-b border-[#e6dac0]">
                {FAQ_ITEMS.map((item) => {
                  const isOpen = openFaqId === item.id;
                  return (
                    <div key={item.id}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`${item.id}-about-panel`}
                        onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                        className="flex w-full items-center justify-between gap-4 py-5 text-left text-base font-semibold text-[#021d12] hover:text-[#a3822b] transition-colors cursor-pointer"
                      >
                        <span>{item.question}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[#a3822b] transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <div
                          id={`${item.id}-about-panel`}
                          className="panel-reveal pb-5 pr-8 text-sm leading-relaxed text-[#3a5042]"
                        >
                          {item.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl border border-[#e6dac0] bg-[#05261a] text-[#fbf3e3] p-8">
                <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#e6cd8a]">
                  Official channels
                </p>
                <h3 className="mt-2 font-display text-2xl font-medium text-[#fbf3e3]">
                  {SITE.legalEntity}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#b7c4a6]">
                  {SITE.address}
                </p>

                <div className="mt-6 space-y-3 border-t border-[#fbf3e3]/15 pt-6 text-sm">
                  <a
                    href={SITE.mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between text-[#fbf3e3] hover:text-[#e6cd8a] transition-colors"
                  >
                    <span>Open Google Maps directions</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href={SITE.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between text-[#fbf3e3] hover:text-[#e6cd8a] transition-colors"
                  >
                    <span>Instagram ({SITE.instagramHandle})</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href={SITE.whatsappBase}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between text-[#fbf3e3] hover:text-[#e6cd8a] transition-colors"
                  >
                    <span>Chat on WhatsApp</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="flex items-center justify-between text-[#fbf3e3] hover:text-[#e6cd8a] transition-colors"
                  >
                    <span>{SITE.email}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
