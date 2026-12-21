import { type RefObject, useEffect, useState } from 'react';
import { computeViewportProgress } from '../utils/scrollStory';

/**
 * Tracks a section's normalized scroll progress (0..1) through the viewport
 * using passive scroll listeners + requestAnimationFrame.
 */
export function useSectionProgress(
  ref: RefObject<HTMLElement | null>,
  disabled: boolean
): number {
  const [progress, setProgress] = useState(0.5);

  useEffect(() => {
    if (disabled) {
      setProgress(0.5);
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const next = computeViewportProgress(rect.top, rect.height, window.innerHeight);
      setProgress((prev) => (Math.abs(prev - next) > 0.0015 ? next : prev));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [ref, disabled]);

  return progress;
}
