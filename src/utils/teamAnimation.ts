export const TEAM_REVEAL_DURATION_MS = 600;
export const TEAM_CARD_STAGGER_MS = 65;
export const TEAM_MAX_BATCH_STAGGER_MS = 260;
export const TEAM_SHADE_SETTLE_OFFSET_MS = 45;

export const TEAM_OBSERVER_OPTIONS: IntersectionObserverInit = {
  threshold: 0.12,
  rootMargin: '0px 0px -32px 0px',
};

export function getRevealStaggerDelayMs(
  batchIndex: number,
  reducedMotion = false
): number {
  if (reducedMotion || batchIndex <= 0) return 0;
  return Math.min(batchIndex * TEAM_CARD_STAGGER_MS, TEAM_MAX_BATCH_STAGGER_MS);
}

export function getShadeOverlayDelayMs(
  cardDelayMs: number,
  reducedMotion = false
): number {
  if (reducedMotion || cardDelayMs < 0) return 0;
  return cardDelayMs + TEAM_SHADE_SETTLE_OFFSET_MS;
}

export interface IntersectingCardEntry {
  index: number;
  isIntersecting: boolean;
}

export function sortIntersectingIndices(
  entries: IntersectingCardEntry[]
): number[] {
  return entries
    .filter((entry) => entry.isIntersecting && entry.index >= 0)
    .map((entry) => entry.index)
    .sort((a, b) => a - b);
}
