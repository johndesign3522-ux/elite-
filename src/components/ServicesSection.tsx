import { ArrowRight } from 'lucide-react';
import { useRef, useState } from 'react';
import { CHARTER_TABS, type CharterTabItem } from '../data/siteContent';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useSectionProgress } from '../hooks/useScrollParallax';
import { computeParallaxOffset } from '../utils/scrollStory';
import { ResilientImage } from './ResilientImage';

interface ServicesSectionProps {
  onOpenQuote: () => void;
}

export function ServicesSection({ onOpenQuote }: ServicesSectionProps) {
  const [activeId, setActiveId] = useState<CharterTabItem['id']>('priorities');
  const sectionRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();
  const progress = useSectionProgress(sectionRef, reducedMotion);

  const activeTab = CHARTER_TABS.find((tab) => tab.id === activeId) ?? CHARTER_TABS[0];
  const imgParallaxY = computeParallaxOffset(progress, -38, reducedMotion);
  const textParallaxY = computeParallaxOffset(progress, 20, reducedMotion);

  return (
    <section
      id="services"
      ref={sectionRef}
      aria-labelledby="services-heading"
      className="relative scroll-mt-16 [color-scheme:light] overflow-hidden bg-[#fbf3e3] text-[#021d12] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between border-b border-[#e6dac0] pb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#a3822b]">
              Services
            </p>
            <h2
              id="services-heading"
              className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#021d12] text-balance"
            >
              Private Jet Charter
            </h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#3a5042]">
              Private travel planned around your itinerary, schedule, and priorities.
            </p>
          </div>

          {/* Interactive segmented filter tabs */}
          <div
            role="tablist"
            aria-label="Private charter overview"
            className="flex flex-wrap gap-1.5 rounded-lg bg-[#f0e6d0] p-1.5 border border-[#e6dac0]"
          >
            {CHARTER_TABS.map((tab) => {
              const selected = tab.id === activeId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveId(tab.id)}
                  className={`rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#07301f] ${
                    selected
                      ? 'bg-[#05261a] text-[#fbf3e3]'
                      : 'text-[#3a5042] hover:text-[#021d12] hover:bg-[#e6dac0]/60'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Smooth tab panel with asymmetric 2-column parallax layout */}
        <div
          key={activeTab.id}
          role="tabpanel"
          className="panel-reveal mt-12 grid gap-12 lg:grid-cols-12 items-stretch"
        >
          <div
            className="parallax-layer lg:col-span-6 flex flex-col justify-between"
            style={{ transform: `translate3d(0, ${textParallaxY}px, 0)` }}
          >
            <div>
              <h3 className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-[#021d12] text-balance">
                {activeTab.heading}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-[#3a5042]">
                {activeTab.lead}
              </p>

              <dl className="mt-10 divide-y divide-[#e6dac0] border-t border-b border-[#e6dac0]">
                {activeTab.points.map((point) => (
                  <div key={point.index} className="grid grid-cols-[2.5rem_1fr] gap-4 py-6">
                    <dt className="font-display text-lg font-medium text-[#a3822b] tabular-nums">
                      {point.index}
                    </dt>
                    <dd>
                      <h4 className="font-display text-lg font-semibold text-[#021d12]">
                        {point.title}
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#3a5042]">
                        {point.body}
                      </p>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={onOpenQuote}
                className="inline-flex items-center gap-2 rounded-md bg-[#05261a] px-6 py-3 text-sm font-semibold text-[#fbf3e3] hover:bg-[#0b3321] active:scale-[0.98] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#07301f]"
              >
                Request a quote
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="text-xs text-[#3a5042]">
                Final pricing and aircraft availability are confirmed separately.
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col">
            <div className="relative flex-1 min-h-[320px] sm:min-h-[420px] overflow-hidden rounded-lg border border-[#e6dac0] bg-[#05261a]">
              <div
                className="parallax-layer absolute inset-0"
                style={{ transform: `translate3d(0, ${imgParallaxY}px, 0) scale(1.09)` }}
              >
                <ResilientImage
                  src={activeTab.imageSrc}
                  alt={activeTab.imageAlt}
                  className="h-full w-full object-cover"
                  fallbackLabel="Elite Jet Charter"
                />
              </div>
            </div>
            <p className="mt-3 text-xs text-[#3a5042]">{activeTab.imageCaption}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
