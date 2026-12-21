import { ArrowRight } from 'lucide-react';
import { useRef } from 'react';
import { SITE } from '../data/siteContent';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useSectionProgress } from '../hooks/useScrollParallax';
import { computeParallaxOffset, getRollingFocusIndex } from '../utils/scrollStory';

interface ItineraryParallaxSectionProps {
  onOpenQuote: () => void;
}

const PRIORITY_ITEMS = [
  'Itinerary first',
  'Your timing',
  'Routing flexibility',
  'One clear request',
  'Separate confirmation',
];

export function ItineraryParallaxSection({ onOpenQuote }: ItineraryParallaxSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();
  const progress = useSectionProgress(sectionRef, reducedMotion);

  const activeIdx = reducedMotion ? 0 : getRollingFocusIndex(progress, PRIORITY_ITEMS.length);
  const wheelY = reducedMotion ? 0 : -activeIdx * 52;

  // Counter-parallax for the two floating itinerary cards (reference 00:33-00:38)
  const cardLeftY = computeParallaxOffset(progress, -44, reducedMotion);
  const cardRightY = computeParallaxOffset(progress, 32, reducedMotion);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="itinerary-parallax-heading"
      className="relative overflow-hidden bg-[#05261a] text-[#fbf3e3] py-24 sm:py-32 border-t border-[#fbf3e3]/10"
    >
      {/* Subtle globe meridian backdrop (reference 00:25-00:40) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 800 800"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[640px] w-[640px] -translate-x-1/2 -translate-y-1/2 opacity-[0.07]"
        fill="none"
      >
        <circle cx="400" cy="400" r="320" stroke="#e6cd8a" strokeWidth="1.2" />
        <ellipse cx="400" cy="400" rx="160" ry="320" stroke="#e6cd8a" strokeWidth="1" />
        <ellipse cx="400" cy="400" rx="320" ry="120" stroke="#e6cd8a" strokeWidth="1" />
        <path d="M80 400H720M400 80V720" stroke="#e6cd8a" strokeWidth="0.8" strokeDasharray="5 6" />
      </svg>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Reference 00:22-00:32: Rolling vertical priorities wheel */}
        <div className="grid gap-10 lg:grid-cols-12 items-center pb-20 border-b border-[#fbf3e3]/12">
          <div className="lg:col-span-5 flex items-center gap-4">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#e6cd8a]">
              Plan around
            </p>
            <ArrowRight className="h-4 w-4 text-[#e6cd8a]" aria-hidden="true" />
            <h2 id="itinerary-parallax-heading" className="sr-only">
              Private charter planning priorities
            </h2>
          </div>

          <div className="lg:col-span-7 relative h-[156px] overflow-hidden">
            <ul
              className="transition-transform duration-300 ease-out space-y-2"
              style={{ transform: `translate3d(0, ${52 + wheelY}px, 0)` }}
            >
              {PRIORITY_ITEMS.map((item, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <li
                    key={item}
                    className={`h-[44px] flex items-center font-display text-2xl sm:text-4xl tracking-tight transition-opacity duration-300 ${
                      isActive ? 'text-[#fbf3e3] opacity-100' : 'text-[#b7c4a6] opacity-28'
                    }`}
                  >
                    {item}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Reference 00:33-00:38: Two counter-parallax ivory itinerary pass cards */}
        <div className="mt-20 grid gap-8 lg:grid-cols-12 items-start">
          <article
            className="parallax-layer lg:col-span-6 rounded-xl bg-[#fbf3e3] text-[#021d12] p-8 sm:p-10 border border-[#e6dac0]"
            style={{ transform: `translate3d(0, ${cardLeftY}px, 0)` }}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#e6dac0] pb-6">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#a3822b]">
                  Client-led approach
                </p>
                <p className="mt-2 font-display text-4xl sm:text-5xl font-medium text-[#021d12]">
                  {SITE.brand}
                </p>
              </div>
              <span className="font-display text-xs tracking-widest uppercase text-[#3a5042] tabular-nums">
                FL 33472
              </span>
            </div>

            <p className="mt-6 text-base leading-relaxed text-[#3a5042]">
              Private charter planning starts with your itinerary, not a fixed airline timetable — giving you more control over the timing and routing of your trip.
            </p>

            <div className="mt-8 flex items-center justify-between text-xs text-[#3a5042] border-t border-[#e6dac0] pt-5">
              <span>Boynton Beach, Florida</span>
              <a
                href={SITE.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#021d12] underline underline-offset-4 hover:text-[#a3822b]"
              >
                Google Maps directions
              </a>
            </div>
          </article>

          <article
            className="parallax-layer lg:col-span-6 lg:mt-14 rounded-xl bg-white text-[#021d12] p-8 sm:p-10 border border-[#e6dac0]"
            style={{ transform: `translate3d(0, ${cardRightY}px, 0)` }}
          >
            <div className="flex items-center justify-between text-xs font-semibold tracking-[0.14em] uppercase text-[#a3822b]">
              <span>One-step inquiry</span>
              <span>JetInsight</span>
            </div>

            <div className="mt-6 flex items-center justify-between gap-4 border-b border-[#e6dac0] pb-6">
              <div>
                <p className="font-display text-2xl sm:text-3xl font-medium text-[#021d12]">
                  Your origin
                </p>
                <p className="mt-1 text-xs text-[#3a5042]">Route &amp; departure window</p>
              </div>
              <ArrowRight className="h-5 w-5 text-[#a3822b] shrink-0" aria-hidden="true" />
              <div className="text-right">
                <p className="font-display text-2xl sm:text-3xl font-medium text-[#021d12]">
                  Destination
                </p>
                <p className="mt-1 text-xs text-[#3a5042]">Passenger count &amp; notes</p>
              </div>
            </div>

            <p className="mt-6 text-sm leading-relaxed text-[#3a5042]">
              Submitting a quote request asks for follow-up. Final pricing and aircraft availability are confirmed separately.
            </p>

            <div className="mt-7">
              <button
                type="button"
                onClick={onOpenQuote}
                className="rounded-md bg-[#05261a] px-5 py-2.5 text-xs font-semibold text-[#fbf3e3] hover:bg-[#0b3321] transition-colors cursor-pointer"
              >
                Request a quote
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
