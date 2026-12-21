import type { StoryChapter } from '../data/siteContent';

export function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  if (value <= 0) return 0;
  if (value >= 1) return 1;
  return value;
}

/**
 * Progress of a tall sticky scroll-scrub container (e.g. hero video).
 * Returns 0 when the container top hits viewport top, 1 when the bottom hits viewport bottom.
 */
export function computeStickyProgress(
  rectTop: number,
  containerHeight: number,
  viewportHeight: number
): number {
  const scrollable = containerHeight - viewportHeight;
  if (scrollable <= 0) return 0;
  return clamp01(-rectTop / scrollable);
}

/**
 * Progress of a normal section passing through the viewport.
 * Returns 0 as its top enters the bottom of the viewport, 1 as its bottom exits the top.
 */
export function computeViewportProgress(
  rectTop: number,
  elementHeight: number,
  viewportHeight: number
): number {
  const totalTravel = elementHeight + viewportHeight;
  if (totalTravel <= 0) return 0;
  return clamp01((viewportHeight - rectTop) / totalTravel);
}

/**
 * Returns the index of the active story chapter for normalized progress 0..1.
 */
export function getActiveChapterIndex(
  progress: number,
  chapters: readonly Pick<StoryChapter, 'start' | 'end'>[]
): number {
  if (chapters.length === 0) return 0;
  const p = clamp01(progress);
  for (let i = 0; i < chapters.length; i++) {
    const isLast = i === chapters.length - 1;
    if (p >= chapters[i].start && (isLast ? p <= chapters[i].end : p < chapters[i].end)) {
      return i;
    }
  }
  return chapters.length - 1;
}

/**
 * Smooth opacity curve for a story chapter overlay across [start, end].
 * Keeps first chapter visible at 0 and last chapter visible at 1 so resting states are crisp.
 */
export function getChapterOpacity(
  progress: number,
  start: number,
  end: number,
  isFirst: boolean,
  isLast: boolean,
  fadeSpan = 0.036
): number {
  const p = clamp01(progress);
  const gap = 0.008;
  const effectiveStart = isFirst ? start : start + gap;
  const effectiveEnd = isLast ? end : end - gap;

  if (p < effectiveStart || p > effectiveEnd) return 0;

  let fadeIn = 1;
  if (!isFirst) {
    fadeIn = clamp01((p - effectiveStart) / fadeSpan);
  }

  let fadeOut = 1;
  if (!isLast) {
    fadeOut = clamp01((effectiveEnd - p) / fadeSpan);
  }

  return Math.min(fadeIn, fadeOut);
}

/**
 * Maps normalized progress 0..1 to integer frame index 0..(totalFrames - 1).
 */
export function getFrameIndexForProgress(progress: number, totalFrames: number): number {
  if (totalFrames <= 1) return 0;
  return Math.min(totalFrames - 1, Math.max(0, Math.round(clamp01(progress) * (totalFrames - 1))));
}

/**
 * Converts 0-based frame index to 1-based padded JPEG URL in /assets/hero/frames/.
 */
export function getFrameUrl(frameIndex: number, totalFrames = 120): string {
  const clamped = Math.min(totalFrames - 1, Math.max(0, Math.floor(frameIndex)));
  const num = String(clamped + 1).padStart(3, '0');
  return `/assets/hero/frames/f_${num}.jpg`;
}

/**
 * Computes subtle vertical translate3d offset in pixels for parallax layers.
 * Centers around 0 at progress = 0.5 and freezes at 0 when reducedMotion is true.
 */
export function computeParallaxOffset(
  progress: number,
  rangePx: number,
  reducedMotion: boolean
): number {
  if (reducedMotion || !Number.isFinite(rangePx)) return 0;
  const centered = clamp01(progress) - 0.5;
  return Math.round(centered * rangePx * 100) / 100;
}

/**
 * Builds an encoded Google Maps directions URL for the given street address.
 */
export function buildGoogleMapsDirectionsUrl(address: string): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address.trim())}`;
}

export interface QuoteFormValues {
  fullName: string;
  email: string;
  from: string;
  to: string;
  departureDate: string;
  passengers: string;
  notes: string;
}

export type QuoteFormErrors = Partial<Record<keyof QuoteFormValues, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateQuoteForm(values: QuoteFormValues): {
  valid: boolean;
  errors: QuoteFormErrors;
} {
  const errors: QuoteFormErrors = {};

  if (!values.fullName.trim()) {
    errors.fullName = 'Please enter your full name.';
  }
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.from.trim()) {
    errors.from = 'Please enter a departure city or airport.';
  }
  if (!values.to.trim()) {
    errors.to = 'Please enter a destination city or airport.';
  }
  if (values.passengers.trim()) {
    const count = Number(values.passengers);
    if (!Number.isInteger(count) || count < 1 || count > 24) {
      errors.passengers = 'Enter a passenger count between 1 and 24.';
    }
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildWhatsAppPrefillUrl(values: QuoteFormValues): string {
  const parts = [
    "Hello Elite Jet, I'd like to request a private charter quote.",
    `Name: ${values.fullName.trim()}`,
    `Route: ${values.from.trim()} to ${values.to.trim()}`,
  ];
  if (values.departureDate.trim()) parts.push(`Date: ${values.departureDate.trim()}`);
  if (values.passengers.trim()) parts.push(`Passengers: ${values.passengers.trim()}`);
  if (values.notes.trim()) parts.push(`Notes: ${values.notes.trim()}`);
  return `https://wa.me/19144338071?text=${encodeURIComponent(parts.join('\n'))}`;
}

export type AppRoute = '/' | '/private-jet-charter' | '/about';

export function normalizeRoute(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/private-jet-charter' || clean === '/services') {
    return '/private-jet-charter';
  }
  if (clean === '/about') {
    return '/about';
  }
  return '/';
}

/**
 * Computes outward horizontal split offset (0..maxPx) for parted display headlines
 * inspired by the reference site's "ROOM TO <-> BREATHE" transition.
 */
export function computeSplitOffset(
  progress: number,
  maxPx: number,
  reducedMotion: boolean
): number {
  if (reducedMotion || !Number.isFinite(maxPx)) return 0;
  const p = clamp01((clamp01(progress) - 0.12) / 0.52);
  return Math.round(p * maxPx * 100) / 100;
}

/**
 * Maps section scroll progress (0..1) to an integer index in a vertical rolling list.
 */
export function getRollingFocusIndex(progress: number, count: number): number {
  if (count <= 1) return 0;
  const p = clamp01((clamp01(progress) - 0.15) / 0.7);
  return Math.min(count - 1, Math.max(0, Math.round(p * (count - 1))));
}

