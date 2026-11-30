import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getCardEntranceDelayMs,
  getGroupHeadingDelayMs,
  TEAM_MAX_CARD_DELAY_MS,
} from './teamAnimation';

test('standing committee heading enters after exco heading', () => {
  const excoHeading = getGroupHeadingDelayMs('exco');
  const standingHeading = getGroupHeadingDelayMs('standing-committee');
  assert.ok(excoHeading < standingHeading);
});

test('cards stagger in ~45-60ms increments and cap at max settle delay', () => {
  const d0 = getCardEntranceDelayMs('exco', 0);
  const d1 = getCardEntranceDelayMs('exco', 1);
  const step = d1 - d0;
  assert.ok(step >= 45 && step <= 60, `Expected 45-60ms step, got ${step}`);

  const standingFirst = getCardEntranceDelayMs('standing-committee', 0);
  const standingLast = getCardEntranceDelayMs('standing-committee', 9);
  assert.ok(standingFirst > d1);
  assert.equal(standingLast, TEAM_MAX_CARD_DELAY_MS);
});

test('reduced motion clears all heading and card delays immediately', () => {
  assert.equal(getGroupHeadingDelayMs('exco', true), 0);
  assert.equal(getGroupHeadingDelayMs('standing-committee', true), 0);
  assert.equal(getCardEntranceDelayMs('standing-committee', 5, true), 0);
});
