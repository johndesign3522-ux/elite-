import { ArrowDown, ArrowUpRight, Pause, Play, SlidersHorizontal } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { SITE, STORY_CHAPTERS } from '../data/siteContent';
import { useReducedMotion } from '../hooks/useReducedMotion';
import {
  clamp01,
  computeParallaxOffset,
  computeStickyProgress,
  getActiveChapterIndex,
  getChapterOpacity,
  getFrameIndexForProgress,
  getFrameUrl,
} from '../utils/scrollStory';

interface ScrollVideoHeroProps {
  onOpenQuote: () => void;
  onJumpToSection: (sectionId: string) => void;
}

/**
 * Draw image on canvas using object-cover geometry so frames stay crisp and
 * distortion-free at every aspect ratio (desktop 16:9, tablet, mobile 9:16).
 */
function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  canvasWidth: number,
  canvasHeight: number
) {
  const imgRatio = img.naturalWidth / Math.max(1, img.naturalHeight);
  const canvasRatio = canvasWidth / Math.max(1, canvasHeight);
  let drawWidth = canvasWidth;
  let drawHeight = canvasHeight;
  let offsetX = 0;
  let offsetY = 0;

  if (canvasRatio > imgRatio) {
    drawHeight = canvasWidth / imgRatio;
    offsetY = (canvasHeight - drawHeight) / 2;
  } else {
    drawWidth = canvasHeight * imgRatio;
    offsetX = (canvasWidth - drawWidth) / 2;
  }

  ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
}

export function ScrollVideoHero({ onOpenQuote, onJumpToSection }: ScrollVideoHeroProps) {
  const reducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Frame cache stored outside React state so 60fps scrubbing never causes re-renders
  const framesRef = useRef<Map<number, HTMLImageElement>>(new Map());
  const targetProgressRef = useRef(0);
  const smoothProgressRef = useRef(0);
  const lastDrawnFrameRef = useRef(-1);
  const lastReportedProgressRef = useRef(-1);

  const [progress, setProgress] = useState(0);
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const [playMode, setPlayMode] = useState<'scroll' | 'film'>('scroll');
  const [videoPlaying, setVideoPlaying] = useState(true);
  const [posterReady, setPosterReady] = useState(false);

  const renderFrame = useCallback((frameIdx: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cache = framesRef.current;
    let img = cache.get(frameIdx);

    // Fallback to nearest loaded frame for instant responsiveness while streaming
    if (!img) {
      let bestDist = Infinity;
      for (const [k, v] of cache.entries()) {
        const d = Math.abs(k - frameIdx);
        if (d < bestDist) {
          bestDist = d;
          img = v;
        }
      }
    }

    if (!img || !img.complete || img.naturalWidth === 0) return;
    drawCoverImage(ctx, img, canvas.width, canvas.height);
    lastDrawnFrameRef.current = frameIdx;
  }, []);

  // Size canvas cleanly for devicePixelRatio
  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.max(1, Math.round(window.innerWidth * dpr));
    const height = Math.max(1, Math.round(window.innerHeight * dpr));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      const currentFrame = getFrameIndexForProgress(smoothProgressRef.current, SITE.totalFrames);
      renderFrame(currentFrame);
    }
  }, [renderFrame]);

  // Progressive frame loader: anchor frames first, then remaining sequence
  useEffect(() => {
    let cancelled = false;
    const cache = framesRef.current;

    const loadSingle = (index: number): Promise<void> =>
      new Promise((resolve) => {
        if (cache.has(index) || cancelled) {
          resolve();
          return;
        }
        const img = new Image();
        img.decoding = 'async';
        img.onload = () => {
          if (!cancelled) {
            cache.set(index, img);
            if (index === 0) {
              setPosterReady(true);
              renderFrame(0);
            }
            const targetIdx = getFrameIndexForProgress(smoothProgressRef.current, SITE.totalFrames);
            if (Math.abs(targetIdx - index) <= 2) {
              renderFrame(targetIdx);
            }
          }
          resolve();
        };
        img.onerror = () => resolve();
        img.src = getFrameUrl(index, SITE.totalFrames);
      });

    // Load poster frame immediately
    const initial = new Image();
    initial.decoding = 'async';
    initial.onload = () => {
      if (!cancelled) {
        cache.set(0, initial);
        setPosterReady(true);
        renderFrame(0);
      }
    };
    initial.src = SITE.heroPoster;

    if (reducedMotion) {
      return () => {
        cancelled = true;
      };
    }

    const anchors = STORY_CHAPTERS.map((c) => Math.max(0, c.anchorFrame - 1));
    const coarse = Array.from({ length: 16 }, (_, i) =>
      Math.round((i / 15) * (SITE.totalFrames - 1))
    );
    const priorityOrder = Array.from(new Set([...anchors, ...coarse]));
    const remaining: number[] = [];
    for (let i = 0; i < SITE.totalFrames; i++) {
      if (!priorityOrder.includes(i)) remaining.push(i);
    }

    const runQueue = async () => {
      await Promise.all(priorityOrder.map((idx) => loadSingle(idx)));
      // Stream remaining frames in gentle batches so initial paint stays instant
      const batchSize = 8;
      for (let i = 0; i < remaining.length; i += batchSize) {
        if (cancelled) break;
        const batch = remaining.slice(i, i + batchSize);
        await Promise.all(batch.map((idx) => loadSingle(idx)));
      }
    };

    void runQueue();

    return () => {
      cancelled = true;
    };
  }, [reducedMotion, renderFrame]);

  // Scroll + lerp RAF loop for butter-smooth bidirectional canvas scrubbing
  useEffect(() => {
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });

    if (reducedMotion) {
      return () => {
        window.removeEventListener('resize', resizeCanvas);
      };
    }

    let rafId = 0;
    let running = true;

    const readTargetProgress = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      targetProgressRef.current = computeStickyProgress(
        rect.top,
        el.offsetHeight,
        window.innerHeight
      );
    };

    const tick = () => {
      if (!running) return;
      readTargetProgress();

      const target = targetProgressRef.current;
      const current = smoothProgressRef.current;
      const delta = target - current;

      if (Math.abs(delta) > 0.0004) {
        const next = clamp01(current + delta * 0.16);
        smoothProgressRef.current = next;

        const frameIdx = getFrameIndexForProgress(next, SITE.totalFrames);
        if (frameIdx !== lastDrawnFrameRef.current) {
          renderFrame(frameIdx);
        }

        if (Math.abs(next - lastReportedProgressRef.current) > 0.0025) {
          lastReportedProgressRef.current = next;
          setProgress(next);
          setActiveChapterIdx(getActiveChapterIndex(next, STORY_CHAPTERS));
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    readTargetProgress();
    smoothProgressRef.current = targetProgressRef.current;
    setProgress(targetProgressRef.current);
    setActiveChapterIdx(getActiveChapterIndex(targetProgressRef.current, STORY_CHAPTERS));
    rafId = window.requestAnimationFrame(tick);

    return () => {
      running = false;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [reducedMotion, renderFrame, resizeCanvas]);

  // Keep 1080p film video synced when toggled into film mode
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (playMode === 'film' && videoPlaying) {
      void v.play().catch(() => {
        // Autoplay may be restricted in some browsers; leave muted poster ready
      });
    } else {
      v.pause();
    }
  }, [playMode, videoPlaying]);

  const jumpToChapter = (chapterIndex: number) => {
    const el = containerRef.current;
    const chapter = STORY_CHAPTERS[chapterIndex];
    if (!el || !chapter) return;

    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    const midProgress =
      chapterIndex === 0
        ? 0
        : chapterIndex === STORY_CHAPTERS.length - 1
          ? 0.96
          : (chapter.start + chapter.end) / 2;

    const sectionTop = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top: sectionTop + scrollable * midProgress,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  const togglePlayMode = () => {
    setPlayMode((prev) => {
      const next = prev === 'scroll' ? 'film' : 'scroll';
      if (next === 'film') setVideoPlaying(true);
      return next;
    });
  };

  // Reduced-motion accessible alternative: clean poster hero + stacked story chapters
  if (reducedMotion) {
    return (
      <section
        id="top"
        aria-label="Elite Jet private aviation walkthrough"
        className="relative bg-[#021d12] pt-20 pb-16"
        data-testid="hero-section"
        data-active-chapter={0}
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="relative overflow-hidden rounded-lg border border-[#fbf3e3]/15 aspect-video">
            <video
              ref={videoRef}
              src={SITE.heroVideo1080p}
              poster={SITE.heroPoster}
              controls
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="Elite Jet private aircraft walkthrough film"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="mt-10 max-w-3xl">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#e6cd8a]">
              Private jet charter
            </p>
            <h1 className="mt-3 font-display text-4xl sm:text-5xl font-medium tracking-tight text-[#fbf3e3] text-balance">
              Fly Private. On your terms.
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-[#b7c4a6]">
              Private jet charter for travelers who value time, flexibility, and control.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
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
                Google Maps directions
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="mt-14 grid gap-8 border-t border-[#fbf3e3]/15 pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {STORY_CHAPTERS.slice(1).map((ch) => (
              <article key={ch.id}>
                <p className="text-xs text-[#e6cd8a] tabular-nums">{ch.numeral} · {ch.label}</p>
                <h2 className="mt-2 font-display text-xl text-[#fbf3e3]">{ch.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#b7c4a6]">{ch.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }

  const activeChapter = STORY_CHAPTERS[activeChapterIdx];
  const bgParallaxScale = 1 + progress * 0.045;
  const bgParallaxY = computeParallaxOffset(progress, -26, false);
  const midGridParallaxY = computeParallaxOffset(progress, 34, false);

  return (
    <section
      id="top"
      ref={containerRef}
      aria-label="Scroll-controlled cabin walkthrough"
      className="relative h-[420vh] bg-[#021d12]"
      data-testid="hero-section"
      data-active-chapter={activeChapterIdx}
      data-scroll-progress={progress.toFixed(3)}
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#021d12]">
        {/* Layer 1 (Back depth): Scroll-scrubbed high-res canvas + 1080p muted looping video */}
        <div
          className="parallax-layer absolute inset-0"
          style={{
            transform: `translate3d(0, ${bgParallaxY}px, 0) scale(${bgParallaxScale.toFixed(4)})`,
          }}
        >
          {/* Initial poster image for instant LCP before canvas first frame */}
          <img
            src={SITE.heroPoster}
            alt="Elite Jet private aircraft boarding airstair at sunset"
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
              posterReady ? 'opacity-0' : 'opacity-100'
            }`}
          />

          <canvas
            ref={canvasRef}
            data-testid="hero-scroll-canvas"
            aria-hidden="true"
            className={`absolute inset-0 h-full w-full transition-opacity duration-500 ${
              playMode === 'scroll' ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          />

          {/* Upscaled 1920x1080 muted looping video (plays seamlessly in Film mode) */}
          <video
            ref={videoRef}
            data-testid="hero-video-1080p"
            src={SITE.heroVideo1080p}
            poster={SITE.heroPoster}
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Elite Jet 1080p cabin walkthrough video"
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
              playMode === 'film' ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          />
        </div>

        {/* Layer 2 (Mid depth): Measured contrast scrims + subtle architectural frame */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#021d12]/88 via-[#021d12]/36 to-[#021d12]/58"
        />
        <div
          aria-hidden="true"
          className="parallax-layer absolute inset-x-0 top-0 bottom-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_38%,rgba(2,29,18,0.62)_100%)]"
          style={{ transform: `translate3d(0, ${midGridParallaxY}px, 0)` }}
        />

        {/* Layer 3 (Front depth): Story chapter titles appearing at each part of the walkthrough */}
        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-between px-5 pt-24 pb-8 sm:px-8 lg:px-10">
          {/* Top quiet spacer & subtle playback mode switch */}
          <div className="flex items-center justify-end">
            <div className="flex items-center gap-2 rounded-md border border-[#fbf3e3]/20 bg-[#021d12]/55 p-1 backdrop-blur-sm">
              <button
                type="button"
                onClick={togglePlayMode}
                aria-label={playMode === 'scroll' ? 'Play seamless looping film' : 'Return to scroll control'}
                className="inline-flex items-center gap-1.5 rounded px-2.5 py-1.5 text-xs font-medium text-[#fbf3e3] hover:bg-[#0b3321] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {playMode === 'scroll' ? (
                  <>
                    <Play className="h-3.5 w-3.5 text-[#e6cd8a]" aria-hidden="true" />
                    Play film
                  </>
                ) : (
                  <>
                    <SlidersHorizontal className="h-3.5 w-3.5 text-[#e6cd8a]" aria-hidden="true" />
                    Scroll mode
                  </>
                )}
              </button>
              {playMode === 'film' && (
                <button
                  type="button"
                  onClick={() => setVideoPlaying((p) => !p)}
                  aria-label={videoPlaying ? 'Pause film' : 'Resume film'}
                  className="inline-flex h-7 w-7 items-center justify-center rounded text-[#fbf3e3] hover:bg-[#0b3321] transition-colors cursor-pointer"
                >
                  {videoPlaying ? (
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
              )}
            </div>
          </div>

          {/* Story Title Overlays — positioned cleanly per chapter */}
          <div className="relative flex-1 flex items-center">
            {STORY_CHAPTERS.map((chapter, idx) => {
              const opacity =
                playMode === 'film'
                  ? idx === 0
                    ? 1
                    : 0
                  : getChapterOpacity(
                      progress,
                      chapter.start,
                      chapter.end,
                      idx === 0,
                      idx === STORY_CHAPTERS.length - 1,
                      0.036
                    );

              const chapterMid = (chapter.start + chapter.end) / 2;
              const relativeDrift = clamp01((progress - chapter.start) / Math.max(0.01, chapter.end - chapter.start));
              const yOffset =
                playMode === 'film'
                  ? 0
                  : Math.round((0.5 - relativeDrift) * 30 + (progress < chapterMid ? (chapterMid - progress) * 20 : 0));

              const alignClasses =
                chapter.align === 'center'
                  ? 'mx-auto text-center items-center'
                  : chapter.align === 'right'
                    ? 'ml-auto text-left md:text-right items-start md:items-end'
                    : 'mr-auto text-left items-start';

              const isVisible = opacity > 0.02;

              return (
                <div
                  key={chapter.id}
                  aria-hidden={!isVisible}
                  className={`absolute inset-x-0 flex flex-col max-w-2xl transition-opacity duration-100 ${alignClasses} ${
                    isVisible ? 'pointer-events-auto' : 'pointer-events-none'
                  }`}
                  style={{
                    opacity,
                    transform: `translate3d(0, ${yOffset}px, 0)`,
                  }}
                >
                  <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#e6cd8a]">
                    {chapter.numeral} · {chapter.eyebrow}
                  </p>

                  {idx === 0 ? (
                    <h1
                      className="mt-3 font-display font-medium tracking-tight text-[#fbf3e3] leading-[1.06]"
                      style={{ fontSize: 'clamp(2.5rem, 5vw, 4.25rem)' }}
                    >
                      Fly Private.
                      <br />
                      On your terms.
                    </h1>
                  ) : (
                    <h2
                      className="mt-3 font-display font-medium tracking-tight text-[#fbf3e3] text-balance leading-[1.08]"
                      style={{ fontSize: 'clamp(2.15rem, 4.4vw, 3.75rem)' }}
                    >
                      {chapter.title}
                    </h2>
                  )}

                  <p className="mt-4 max-w-lg text-base sm:text-lg leading-relaxed text-[#fbf3e3]/90">
                    {chapter.description}
                  </p>

                  {(idx === 0 || idx === STORY_CHAPTERS.length - 1) && (
                    <div
                      className={`mt-7 flex flex-wrap items-center gap-5 ${
                        chapter.align === 'center' ? 'justify-center' : ''
                      }`}
                    >
                      <button
                        type="button"
                        onClick={onOpenQuote}
                        className="rounded-md bg-[#e6cd8a] px-6 py-3 text-sm font-semibold tracking-wide text-[#021d12] whitespace-nowrap hover:bg-[#f0dba1] active:scale-[0.98] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fbf3e3]"
                      >
                        Request a quote
                      </button>

                      {idx === 0 ? (
                        <a
                          href={SITE.mapsDirectionsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="editorial-link inline-flex items-center gap-1.5 text-sm font-medium text-[#fbf3e3] hover:text-[#e6cd8a] transition-colors whitespace-nowrap"
                        >
                          Boynton Beach directions
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onJumpToSection('services')}
                          className="editorial-link inline-flex items-center gap-1.5 text-sm font-medium text-[#fbf3e3] hover:text-[#e6cd8a] transition-colors whitespace-nowrap cursor-pointer"
                        >
                          Explore services
                          <ArrowDown className="h-4 w-4" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Bottom chapter rail & quiet scroll cue */}
          <div className="flex flex-wrap items-end justify-between gap-4 border-t border-[#fbf3e3]/15 pt-4">
            <div className="flex items-center gap-3 text-xs text-[#fbf3e3]/85 tabular-nums">
              <span className="font-semibold text-[#e6cd8a]">{activeChapter.numeral} / 05</span>
              <span aria-hidden="true" className="text-[#fbf3e3]/40">·</span>
              <span>{activeChapter.label}</span>
              <span className="hidden sm:inline text-[#fbf3e3]/55">
                — 10s walkthrough
              </span>
            </div>

            <nav aria-label="Story chapters" className="flex items-center gap-1.5 sm:gap-2">
              {STORY_CHAPTERS.map((chapter, idx) => {
                const isActive = idx === activeChapterIdx;
                return (
                  <button
                    key={chapter.id}
                    type="button"
                    onClick={() => {
                      setPlayMode('scroll');
                      jumpToChapter(idx);
                    }}
                    aria-label={`Jump to chapter ${chapter.numeral}: ${chapter.label}`}
                    aria-current={isActive ? 'step' : undefined}
                    className={`group flex flex-col items-end gap-1 px-1.5 py-1.5 cursor-pointer transition-colors ${
                      isActive ? 'text-[#e6cd8a]' : 'text-[#fbf3e3]/55 hover:text-[#fbf3e3]'
                    }`}
                  >
                    <span className="hidden md:inline text-[11px] font-medium tabular-nums">
                      {chapter.numeral}
                    </span>
                    <span
                      className={`block h-[2px] rounded-full transition-all duration-300 ${
                        isActive ? 'w-7 bg-[#e6cd8a]' : 'w-3.5 bg-[#fbf3e3]/35 group-hover:bg-[#fbf3e3]/70'
                      }`}
                    />
                  </button>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={() =>
                progress < 0.88 ? jumpToChapter(Math.min(STORY_CHAPTERS.length - 1, activeChapterIdx + 1)) : onJumpToSection('experience')
              }
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-[#fbf3e3]/80 hover:text-[#e6cd8a] transition-colors whitespace-nowrap cursor-pointer"
            >
              {progress < 0.88 ? 'Scroll to explore' : 'Continue down'}
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
