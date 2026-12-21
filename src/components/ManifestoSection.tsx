import { useRef } from 'react';
import { MANIFESTO_QUOTE, SITE } from '../data/siteContent';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useSectionProgress } from '../hooks/useScrollParallax';
import { computeParallaxOffset } from '../utils/scrollStory';
import { ResilientImage } from './ResilientImage';

export function ManifestoSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();
  const progress = useSectionProgress(sectionRef, reducedMotion);

  const words = MANIFESTO_QUOTE.split(' ');
  const imageY = computeParallaxOffset(progress, -46, reducedMotion);
  const captionY = computeParallaxOffset(progress, 26, reducedMotion);
  const gridY = computeParallaxOffset(progress, -18, reducedMotion);

  return (
    <section
      id="experience"
      ref={sectionRef}
      aria-labelledby="manifesto-heading"
      className="relative scroll-mt-16 overflow-hidden bg-[#05261a] py-24 sm:py-32 lg:py-36"
    >
      {/* Back subtle parallax rule */}
      <div
        aria-hidden="true"
        className="parallax-layer pointer-events-none absolute inset-x-0 top-12 mx-auto h-px max-w-7xl bg-[#fbf3e3]/10"
        style={{ transform: `translate3d(0, ${gridY}px, 0)` }}
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="max-w-4xl">
          <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#e6cd8a]">
            Private jet charter
          </p>
          <h2 id="manifesto-heading" className="sr-only">
            Aviation as a kind of time machine
          </h2>

          {/* Webild-inspired progressive word illumination */}
          <p className="mt-6 font-display text-2xl sm:text-4xl lg:text-[2.75rem] leading-[1.28] tracking-tight text-balance">
            {words.map((word, idx) => {
              const threshold = 0.14 + (idx / words.length) * 0.44;
              const lit = reducedMotion || progress >= threshold;
              return (
                <span
                  key={`${word}-${idx}`}
                  className="transition-opacity duration-300"
                  style={{
                    color: '#fbf3e3',
                    opacity: lit ? 1 : 0.28,
                  }}
                >
                  {word}{' '}
                </span>
              );
            })}
          </p>
        </div>

        {/* 2-layer parallax showcase of authentic Elite Jet aircraft photograph */}
        <div className="mt-16 sm:mt-20 grid gap-8 lg:grid-cols-12 items-end">
          <div className="lg:col-span-9 overflow-hidden rounded-lg border border-[#fbf3e3]/15 bg-[#021d12]">
            <div
              className="parallax-layer aspect-[16/9] sm:aspect-[21/9] w-full scale-[1.08]"
              style={{ transform: `translate3d(0, ${imageY}px, 0) scale(1.08)` }}
            >
              <ResilientImage
                src={SITE.assets.heroAircraft}
                alt="Elite Jet private aircraft parked on the ramp ready for departure"
                className="h-full w-full object-cover"
                fallbackLabel="Elite Jet Aircraft"
              />
            </div>
          </div>

          <div
            className="parallax-layer lg:col-span-3 border-t border-[#e6cd8a]/35 pt-5"
            style={{ transform: `translate3d(0, ${captionY}px, 0)` }}
          >
            <p className="font-display text-lg text-[#fbf3e3]">Your route, your priorities</p>
            <p className="mt-2 text-sm leading-relaxed text-[#b7c4a6]">
              Share the route and timing that matter for your trip, rather than planning around a fixed commercial airline timetable.
            </p>
            <a
              href={SITE.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link mt-4 inline-block text-xs font-medium text-[#e6cd8a] hover:text-[#f0dba1] transition-colors"
            >
              elitejetllc.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
