import { ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react';
import { useRef, useState } from 'react';
import { type PageRoute, PROCESS_STEPS, SITE } from '../data/siteContent';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useSectionProgress } from '../hooks/useScrollParallax';
import { computeParallaxOffset } from '../utils/scrollStory';
import { ItineraryParallaxSection } from '../components/ItineraryParallaxSection';
import { ResilientImage } from '../components/ResilientImage';
import { ServicesSection } from '../components/ServicesSection';

interface ServicesPageProps {
  onNavigateRoute: (route: PageRoute, hash?: string) => void;
  onOpenQuote: () => void;
}

export function ServicesPage({ onNavigateRoute, onOpenQuote }: ServicesPageProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const reducedMotion = useReducedMotion();
  const progress = useSectionProgress(heroRef, reducedMotion);
  const [filmPlaying, setFilmPlaying] = useState(true);

  const bgY = computeParallaxOffset(progress, -46, reducedMotion);
  const textY = computeParallaxOffset(progress, 24, reducedMotion);

  const toggleFilm = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      void v.play().catch(() => {});
      setFilmPlaying(true);
    } else {
      v.pause();
      setFilmPlaying(false);
    }
  };

  return (
    <div className="page-enter">
      {/* Page 2 Hero: Private Jet Charter */}
      <section
        ref={heroRef}
        aria-labelledby="services-page-heading"
        className="relative overflow-hidden bg-[#021d12] pt-28 pb-20 sm:pt-36 sm:pb-28"
      >
        <div
          aria-hidden="true"
          className="parallax-layer absolute inset-0 opacity-40"
          style={{ transform: `translate3d(0, ${bgY}px, 0) scale(1.08)` }}
        >
          <ResilientImage
            src={SITE.assets.privateCharterOpening}
            alt="Private jet aircraft exterior overview"
            loading="eager"
            className="h-full w-full object-cover"
            fallbackLabel="Elite Jet Services"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#021d12] via-[#021d12]/65 to-[#021d12]/80" />
        </div>

        <div
          className="parallax-layer relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10"
          style={{ transform: `translate3d(0, ${textY}px, 0)` }}
        >
          <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#e6cd8a]">
            Services · Private jet charter
          </p>
          <h1
            id="services-page-heading"
            className="mt-4 max-w-3xl font-display font-medium tracking-tight text-[#fbf3e3] text-balance leading-[1.08]"
            style={{ fontSize: 'clamp(2.4rem, 5vw, 4.1rem)' }}
          >
            Private travel planned around your itinerary, schedule and priorities.
          </h1>
          <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[#b7c4a6]">
            Every charter request starts with your trip: where you need to travel, when, and who is traveling. Your itinerary and trip details form the starting point for the quote request.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onOpenQuote}
              className="rounded-md bg-[#e6cd8a] px-6 py-3 text-sm font-semibold text-[#021d12] hover:bg-[#f0dba1] transition-colors cursor-pointer"
            >
              Request a quote
            </button>
            <a
              href={SITE.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#fbf3e3] hover:text-[#e6cd8a] transition-colors"
            >
              Boynton Beach directions
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Interactive Charter Overview Tabs (Inverse Warm Ivory) */}
      <ServicesSection onOpenQuote={onOpenQuote} />

      {/* 1080p Muted Looping Cabin Film + 4-Step Quote Process */}
      <section className="bg-[#05261a] py-24 sm:py-32 border-t border-[#fbf3e3]/10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12 items-center pb-20 border-b border-[#fbf3e3]/15">
            <div className="lg:col-span-7">
              <div className="relative overflow-hidden rounded-lg border border-[#fbf3e3]/15 bg-[#021d12] aspect-video">
                <video
                  ref={videoRef}
                  src={SITE.heroVideo1080p}
                  poster={SITE.heroPoster}
                  autoPlay={!reducedMotion}
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label="Continuous 1080p private aircraft cabin walkthrough"
                  className="h-full w-full object-cover"
                />
                <div className="absolute bottom-3 right-3">
                  <button
                    type="button"
                    onClick={toggleFilm}
                    aria-label={filmPlaying ? 'Pause walkthrough video' : 'Play walkthrough video'}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#fbf3e3]/25 bg-[#021d12]/75 px-3 py-1.5 text-xs font-medium text-[#fbf3e3] backdrop-blur-sm hover:bg-[#0b3321] transition-colors cursor-pointer"
                  >
                    {filmPlaying && !reducedMotion ? (
                      <>
                        <Pause className="h-3.5 w-3.5 text-[#e6cd8a]" aria-hidden="true" />
                        Pause
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5 text-[#e6cd8a]" aria-hidden="true" />
                        Play
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#e6cd8a]">
                How the request works
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#fbf3e3] text-balance">
                Before you request a quote
              </h2>
              <ul className="mt-6 space-y-3 text-sm leading-relaxed text-[#b7c4a6]">
                <li>· Enter trip and contact details once in the request form.</li>
                <li>· Submitting a request is not final pricing and does not confirm aircraft availability.</li>
                <li>· The website does not book a flight or take payment.</li>
                <li>· You choose when to submit the request form.</li>
              </ul>
              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => onNavigateRoute('/', 'location')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#e6cd8a] hover:text-[#f0dba1] transition-colors cursor-pointer"
                >
                  Prepare your itinerary now
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          <ol className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((step) => (
              <li key={step.number} className="border-t border-[#e6cd8a]/40 pt-6">
                <span className="font-display text-4xl font-medium text-[#e6cd8a] tabular-nums">
                  {step.number}
                </span>
                <h3 className="mt-4 font-display text-xl font-medium text-[#fbf3e3]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#b7c4a6]">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ItineraryParallaxSection onOpenQuote={onOpenQuote} />
    </div>
  );
}
