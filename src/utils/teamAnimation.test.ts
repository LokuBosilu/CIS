import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getRevealStaggerDelayMs,
  getShadeOverlayDelayMs,
  sortIntersectingIndices,
  TEAM_CARD_STAGGER_MS,
  TEAM_MAX_BATCH_STAGGER_MS,
  TEAM_SHADE_SETTLE_OFFSET_MS,
} from './teamAnimation';

test('batch stagger increments cleanly and caps at max batch stagger delay', () => {
  assert.equal(getRevealStaggerDelayMs(0), 0);
  assert.equal(getRevealStaggerDelayMs(1), TEAM_CARD_STAGGER_MS);
  assert.equal(getRevealStaggerDelayMs(2), TEAM_CARD_STAGGER_MS * 2);
  assert.equal(getRevealStaggerDelayMs(10), TEAM_MAX_BATCH_STAGGER_MS);
  assert.equal(getRevealStaggerDelayMs(-1), 0);
});

test('shade overlay delay trails card entrance slightly for smooth settle', () => {
  assert.equal(getShadeOverlayDelayMs(0), TEAM_SHADE_SETTLE_OFFSET_MS);
  assert.equal(
    getShadeOverlayDelayMs(130),
    130 + TEAM_SHADE_SETTLE_OFFSET_MS
  );
});

test('reduced motion clears all stagger and shade delays immediately', () => {
  assert.equal(getRevealStaggerDelayMs(3, true), 0);
  assert.equal(getShadeOverlayDelayMs(130, true), 0);
});

test('sortIntersectingIndices filters non-intersecting entries and sorts ascending', () => {
  const ordered = sortIntersectingIndices([
    { index: 3, isIntersecting: true },
    { index: 1, isIntersecting: false },
    { index: 0, isIntersecting: true },
    { index: 2, isIntersecting: true },
    { index: -1, isIntersecting: true },
  ]);
  assert.deepEqual(ordered, [0, 2, 3]);
});
