import assert from 'node:assert/strict';
import test from 'node:test';
import { SITE, STORY_CHAPTERS } from '../data/siteContent';
import {
  buildGoogleMapsDirectionsUrl,
  buildWhatsAppPrefillUrl,
  clamp01,
  computeParallaxOffset,
  computeSplitOffset,
  computeStickyProgress,
  computeViewportProgress,
  getActiveChapterIndex,
  getChapterOpacity,
  getFrameIndexForProgress,
  getFrameUrl,
  getRollingFocusIndex,
  normalizeRoute,
  validateQuoteForm,
} from './scrollStory';

test('clamp01 clamps bounds and handles non-finite numbers', () => {
  assert.equal(clamp01(-0.5), 0);
  assert.equal(clamp01(0), 0);
  assert.equal(clamp01(0.42), 0.42);
  assert.equal(clamp01(1.8), 1);
  assert.equal(clamp01(Number.NaN), 0);
});

test('computeStickyProgress maps container top accurately to 0..1', () => {
  assert.equal(computeStickyProgress(200, 4000, 1000), 0);
  assert.equal(computeStickyProgress(0, 4000, 1000), 0);
  assert.equal(computeStickyProgress(-1500, 4000, 1000), 0.5);
  assert.equal(computeStickyProgress(-3000, 4000, 1000), 1);
  assert.equal(computeStickyProgress(-4200, 4000, 1000), 1);
  assert.equal(computeStickyProgress(-100, 800, 1000), 0);
});

test('computeViewportProgress tracks section entering and leaving viewport', () => {
  assert.equal(computeViewportProgress(1000, 500, 1000), 0);
  assert.equal(computeViewportProgress(250, 500, 1000), 0.5);
  assert.equal(computeViewportProgress(-500, 500, 1000), 1);
});

test('getActiveChapterIndex walks all 5 story chapters smoothly', () => {
  assert.equal(getActiveChapterIndex(0, STORY_CHAPTERS), 0);
  assert.equal(getActiveChapterIndex(0.25, STORY_CHAPTERS), 1);
  assert.equal(getActiveChapterIndex(0.5, STORY_CHAPTERS), 2);
  assert.equal(getActiveChapterIndex(0.75, STORY_CHAPTERS), 3);
  assert.equal(getActiveChapterIndex(0.95, STORY_CHAPTERS), 4);
  assert.equal(getActiveChapterIndex(1, STORY_CHAPTERS), 4);
});

test('getChapterOpacity keeps first chapter visible at 0 and last at 1', () => {
  assert.equal(getChapterOpacity(0, 0, 0.21, true, false), 1);
  assert.equal(getChapterOpacity(1, 0.83, 1, false, true), 1);
  assert.equal(getChapterOpacity(0.5, 0, 0.21, true, false), 0);
  const mid = getChapterOpacity(0.52, 0.42, 0.65, false, false);
  assert.equal(mid, 1);

  // Verify zero simultaneous overlap across the full 0..1 scroll range
  for (let step = 0; step <= 1000; step++) {
    const p = step / 1000;
    const visibleCount = STORY_CHAPTERS.filter(
      (ch, idx) =>
        getChapterOpacity(p, ch.start, ch.end, idx === 0, idx === STORY_CHAPTERS.length - 1, 0.036) >
        0
    ).length;
    assert.ok(visibleCount <= 1, `Expected at most 1 visible chapter at progress=${p}, got ${visibleCount}`);
  }
});

test('frame index and padded URL helpers match 120 extracted frames', () => {
  assert.equal(getFrameIndexForProgress(0, 120), 0);
  assert.equal(getFrameIndexForProgress(0.5, 120), 60);
  assert.equal(getFrameIndexForProgress(1, 120), 119);
  assert.equal(getFrameUrl(0), '/assets/hero/frames/f_001.jpg');
  assert.equal(getFrameUrl(59), '/assets/hero/frames/f_060.jpg');
  assert.equal(getFrameUrl(119), '/assets/hero/frames/f_120.jpg');
});

test('computeParallaxOffset respects reducedMotion preference', () => {
  assert.equal(computeParallaxOffset(0, -40, true), 0);
  assert.equal(computeParallaxOffset(1, 60, true), 0);
  assert.equal(computeParallaxOffset(0.5, 40, false), 0);
  assert.equal(computeParallaxOffset(0, 40, false), -20);
  assert.equal(computeParallaxOffset(1, 40, false), 20);
});

test('URL builders encode Boynton Beach address and WhatsApp itinerary safely', () => {
  const mapsUrl = buildGoogleMapsDirectionsUrl(SITE.address);
  assert.ok(mapsUrl.startsWith('https://www.google.com/maps/dir/?api=1&destination='));
  assert.ok(mapsUrl.includes('Boynton%20Beach'));

  const waUrl = buildWhatsAppPrefillUrl({
    fullName: 'Jordan Lee',
    email: 'jordan@example.com',
    from: 'KPBI',
    to: 'KTEB',
    departureDate: '2026-12-30',
    passengers: '4',
    notes: 'Morning departure',
  });
  assert.ok(waUrl.startsWith('https://wa.me/19144338071?text='));
  assert.ok(decodeURIComponent(waUrl).includes('KPBI to KTEB'));
});

test('validateQuoteForm catches empty/invalid fields and accepts valid entries', () => {
  const empty = validateQuoteForm({
    fullName: '',
    email: 'not-an-email',
    from: '',
    to: '',
    departureDate: '',
    passengers: '30',
    notes: '',
  });
  assert.equal(empty.valid, false);
  assert.ok(empty.errors.fullName);
  assert.ok(empty.errors.email);
  assert.ok(empty.errors.from);
  assert.ok(empty.errors.to);
  assert.ok(empty.errors.passengers);

  const ok = validateQuoteForm({
    fullName: 'Jordan Lee',
    email: 'jordan@example.com',
    from: 'Palm Beach (KPBI)',
    to: 'Teterboro (KTEB)',
    departureDate: '2026-12-30',
    passengers: '6',
    notes: '',
  });
  assert.equal(ok.valid, true);
  assert.deepEqual(ok.errors, {});
});

test('normalizeRoute maps 3 canonical Elite Jet pages cleanly', () => {
  assert.equal(normalizeRoute('/'), '/');
  assert.equal(normalizeRoute('/private-jet-charter'), '/private-jet-charter');
  assert.equal(normalizeRoute('/private-jet-charter/'), '/private-jet-charter');
  assert.equal(normalizeRoute('/services'), '/private-jet-charter');
  assert.equal(normalizeRoute('/about'), '/about');
  assert.equal(normalizeRoute('/about/'), '/about');
  assert.equal(normalizeRoute('/unknown'), '/');
});

test('computeSplitOffset and getRollingFocusIndex follow scroll progress and reduced motion', () => {
  assert.equal(computeSplitOffset(0.5, 96, true), 0);
  assert.equal(computeSplitOffset(0, 96, false), 0);
  assert.ok(computeSplitOffset(0.65, 96, false) > 90);
  assert.equal(getRollingFocusIndex(0, 5), 0);
  assert.equal(getRollingFocusIndex(0.5, 5), 2);
  assert.equal(getRollingFocusIndex(1, 5), 4);
});
