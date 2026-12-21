import { ArrowRight } from 'lucide-react';
import { useRef } from 'react';
import { type PageRoute, PROCESS_STEPS, SITE } from '../data/siteContent';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useSectionProgress } from '../hooks/useScrollParallax';
import { computeParallaxOffset, computeSplitOffset } from '../utils/scrollStory';
import { ResilientImage } from './ResilientImage';

interface SplitShowcaseSectionProps {
  onNavigateRoute: (route: PageRoute, hash?: string) => void;
  onOpenQuote: () => void;
}

export function SplitShowcaseSection({
  onNavigateRoute,
  onOpenQuote,
}: SplitShowcaseSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();
  const progress = useSectionProgress(sectionRef, reducedMotion);

  // Reference 00:09-00:21 split headline parting transition
  const splitPx = computeSplitOffset(progress, 96, reducedMotion);
  const centerPlaneY = computeParallaxOffset(progress, -38, reducedMotion);
  const leftColY = computeParallaxOffset(progress, -34, reducedMotion);
  const rightColY = computeParallaxOffset(progress, 34, reducedMotion);

  const leftCards = [PROCESS_STEPS[0], PROCESS_STEPS[2]];
  const rightCards = [PROCESS_STEPS[1], PROCESS_STEPS[3]];

  return (
    <section
      id="process"
      ref={sectionRef}
      aria-labelledby="split-showcase-heading"
      className="relative scroll-mt-16 overflow-hidden bg-[#fbf3e3] text-[#021d12] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Reference Split-Headline Parting Reveal */}
        <div className="text-center">
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#a3822b]">
            How it works
          </p>
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-10 overflow-hidden py-2">
            <span
              className="parallax-layer font-display font-medium tracking-tight text-[#021d12] leading-none"
              style={{
                fontSize: 'clamp(2.5rem, 6vw, 5.25rem)',
                transform: `translate3d(-${splitPx}px, 0, 0)`,
              }}
            >
              ITINERARY
            </span>
            <span
              aria-hidden="true"
              className="hidden sm:inline-block h-px w-10 bg-[#a3822b]/60"
            />
            <span
              className="parallax-layer font-display font-medium tracking-tight text-[#021d12] leading-none"
              style={{
                fontSize: 'clamp(2.5rem, 6vw, 5.25rem)',
                transform: `translate3d(${splitPx}px, 0, 0)`,
              }}
            >
              FIRST
            </span>
          </div>
          <h2 id="split-showcase-heading" className="sr-only">
            Itinerary First — Request a quote in one place
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#3a5042]">
            Planning starts with where and when you need to travel, rather than a fixed commercial-airline timetable.
          </p>
        </div>

        {/* Reference Center Blueprint Axis + Staggered Left/Right 01-04 Gallery */}
        <div className="mt-16 grid gap-10 lg:grid-cols-12 items-start">
          {/* Left staggered column (01 & 03) */}
          <div
            className="parallax-layer lg:col-span-4 space-y-8"
            style={{ transform: `translate3d(0, ${leftColY}px, 0)` }}
          >
            {leftCards.map((step, i) => (
              <article
                key={step.number}
                className="overflow-hidden rounded-lg border border-[#e6dac0] bg-white"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#05261a]">
                  <ResilientImage
                    src={i === 0 ? SITE.assets.privateCharterOpening : SITE.assets.homeCabin}
                    alt={step.title}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                    fallbackLabel={step.title}
                  />
                </div>
                <div className="p-6">
                  <p className="text-xs font-semibold text-[#a3822b] tabular-nums">{step.number}</p>
                  <h3 className="mt-2 font-display text-xl font-medium text-[#021d12]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#3a5042]">
                    {step.body}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Center architectural jet planform axis (reference 00:12-00:21) */}
          <div className="lg:col-span-4 flex flex-col items-center justify-center py-4 lg:py-12">
            <div
              className="parallax-layer flex flex-col items-center text-center"
              style={{ transform: `translate3d(0, ${centerPlaneY}px, 0)` }}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 240 360"
                className="h-72 sm:h-96 w-auto text-[#05261a]"
                fill="none"
              >
                <path
                  d="M120 18C129 18 135 34 136 62V128L224 196V214L136 184V274L176 308V324L132 308L120 338L108 308L64 324V308L104 274V184L16 214V196L104 128V62C105 34 111 18 120 18Z"
                  stroke="currentColor"
                  strokeOpacity="0.24"
                  strokeWidth="1.25"
                />
                <path
                  d="M120 44V314M104 148H136M104 176H136M104 204H136M104 232H136"
                  stroke="#a3822b"
                  strokeOpacity="0.45"
                  strokeWidth="1"
                  strokeDasharray="3 4"
                />
                <circle cx="120" cy="64" r="3" fill="#a3822b" />
                <circle cx="120" cy="252" r="3" fill="#a3822b" />
              </svg>

              <p className="mt-6 max-w-xs text-xs leading-relaxed text-[#3a5042]">
                One clear quote request. Final pricing and aircraft availability are confirmed separately.
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={onOpenQuote}
                  className="rounded-md bg-[#05261a] px-5 py-2.5 text-xs font-semibold text-[#fbf3e3] hover:bg-[#0b3321] transition-colors cursor-pointer"
                >
                  Request a quote
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateRoute('/private-jet-charter')}
                  className="editorial-link inline-flex items-center gap-1.5 text-xs font-semibold text-[#021d12] hover:text-[#a3822b] transition-colors cursor-pointer"
                >
                  Explore services
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Right staggered column (02 & 04, offset downward) */}
          <div
            className="parallax-layer lg:col-span-4 space-y-8 lg:mt-16"
            style={{ transform: `translate3d(0, ${rightColY}px, 0)` }}
          >
            {rightCards.map((step, i) => (
              <article
                key={step.number}
                className="overflow-hidden rounded-lg border border-[#e6dac0] bg-white"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#05261a]">
                  <ResilientImage
                    src={i === 0 ? SITE.assets.privateCharterFlight : SITE.assets.heroAircraft}
                    alt={step.title}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                    fallbackLabel={step.title}
                  />
                </div>
                <div className="p-6">
                  <p className="text-xs font-semibold text-[#a3822b] tabular-nums">{step.number}</p>
                  <h3 className="mt-2 font-display text-xl font-medium text-[#021d12]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#3a5042]">
                    {step.body}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
