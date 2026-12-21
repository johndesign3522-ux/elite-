import { ChevronDown, Pause, Play } from 'lucide-react';
import { useRef, useState } from 'react';
import {
  FAQ_ITEMS,
  PHILOSOPHY_PILLARS,
  PROCESS_STEPS,
  SITE,
} from '../data/siteContent';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useSectionProgress } from '../hooks/useScrollParallax';
import { computeParallaxOffset } from '../utils/scrollStory';
import { ResilientImage } from './ResilientImage';

interface ProcessAndAboutSectionProps {
  onOpenQuote: () => void;
}

export function ProcessAndAboutSection({ onOpenQuote }: ProcessAndAboutSectionProps) {
  const reducedMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [filmPlaying, setFilmPlaying] = useState(true);
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  const aboutRef = useRef<HTMLElement | null>(null);
  const aboutProgress = useSectionProgress(aboutRef, reducedMotion);
  const portraitY = computeParallaxOffset(aboutProgress, -42, reducedMotion);
  const copyY = computeParallaxOffset(aboutProgress, 22, reducedMotion);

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
    <>
      {/* Ambient 1080p Looping Walkthrough Film + 4-Step Process */}
      <section
        id="process"
        aria-labelledby="process-heading"
        className="scroll-mt-16 bg-[#05261a] py-24 sm:py-32 border-t border-[#fbf3e3]/10"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          {/* 1080p Seamless Muted Looping Video Showcase */}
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
                    aria-label={filmPlaying ? 'Pause cabin walkthrough video' : 'Play cabin walkthrough video'}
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
                Cabin walkthrough
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#fbf3e3] text-balance">
                From tarmac to aft suite, unhurried.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#b7c4a6]">
                A continuous muted walkthrough moving up the boarding airstair, past the walnut galley, through the club cabin and lounge, into the private aft stateroom.
              </p>
              <p className="mt-4 text-xs text-[#b7c4a6]/80">
                1080p seamless loop · Scroll the hero above for frame-by-frame control.
              </p>
            </div>
          </div>

          {/* 4-Step Editorial Process */}
          <div className="mt-20">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#e6cd8a]">
                  How it works
                </p>
                <h2
                  id="process-heading"
                  className="mt-3 font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#fbf3e3]"
                >
                  Request a quote in one place
                </h2>
              </div>
              <button
                type="button"
                onClick={onOpenQuote}
                className="self-start md:self-auto rounded-md border border-[#e6cd8a] px-5 py-2.5 text-sm font-medium text-[#fbf3e3] hover:bg-[#0b3321] transition-colors whitespace-nowrap cursor-pointer"
              >
                Open quote form
              </button>
            </div>

            <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS_STEPS.map((step) => (
                <li
                  key={step.number}
                  className="border-t border-[#e6cd8a]/40 pt-6 flex flex-col justify-between"
                >
                  <div>
                    <span className="font-display text-4xl font-medium text-[#e6cd8a]/90 tabular-nums">
                      {step.number}
                    </span>
                    <h3 className="mt-5 font-display text-xl font-medium text-[#fbf3e3]">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#b7c4a6]">
                      {step.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* About & Philosophy + Good to Know FAQ */}
      <section
        id="about"
        ref={aboutRef}
        aria-labelledby="about-heading"
        className="relative scroll-mt-16 overflow-hidden bg-[#0b3321] py-24 sm:py-32 border-t border-[#fbf3e3]/10"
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
                  className="h-full w-full object-cover"
                  fallbackLabel="Elite Jet Cabin"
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
              <h2
                id="about-heading"
                className="mt-3 font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#fbf3e3] text-balance"
              >
                A clear, client-led approach
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#b7c4a6] max-w-2xl">
                Each request begins with the itinerary and details the traveler chooses to share — route, dates, passenger count, and preferences — entered once in the request form.
              </p>

              <div className="mt-10 divide-y divide-[#fbf3e3]/12 border-t border-b border-[#fbf3e3]/12">
                {PHILOSOPHY_PILLARS.map((pillar) => (
                  <div key={pillar.index} className="grid grid-cols-[2.5rem_1fr] gap-4 py-5">
                    <span className="font-display text-base text-[#e6cd8a] tabular-nums">
                      {pillar.index}
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-medium text-[#fbf3e3]">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#b7c4a6]">
                        {pillar.body}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Good to know FAQ Disclosures */}
              <div className="mt-14">
                <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#e6cd8a]">
                  Good to know
                </p>
                <h3 className="mt-2 font-display text-2xl font-medium text-[#fbf3e3]">
                  A few quick answers
                </h3>

                <div className="mt-6 divide-y divide-[#fbf3e3]/15 border-t border-b border-[#fbf3e3]/15">
                  {FAQ_ITEMS.map((item) => {
                    const isOpen = openFaqId === item.id;
                    return (
                      <div key={item.id}>
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={`${item.id}-panel`}
                          onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                          className="flex w-full items-center justify-between gap-4 py-4 text-left text-base font-medium text-[#fbf3e3] hover:text-[#e6cd8a] transition-colors cursor-pointer"
                        >
                          <span>{item.question}</span>
                          <ChevronDown
                            className={`h-4 w-4 shrink-0 text-[#e6cd8a] transition-transform duration-200 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                        {isOpen && (
                          <div
                            id={`${item.id}-panel`}
                            className="panel-reveal pb-4 pr-8 text-sm leading-relaxed text-[#b7c4a6]"
                          >
                            {item.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
