export const TEAM_CARD_STAGGER_MS = 52;
export const TEAM_HEADER_DELAY_MS = 0;
export const TEAM_EXCO_HEADING_DELAY_MS = 90;
export const TEAM_EXCO_BASE_DELAY_MS = 140;
export const TEAM_STANDING_HEADING_DELAY_MS = 320;
export const TEAM_STANDING_BASE_DELAY_MS = 370;
export const TEAM_MAX_CARD_DELAY_MS = 760;

export function getGroupHeadingDelayMs(
  groupId: 'exco' | 'standing-committee',
  reducedMotion = false
): number {
  if (reducedMotion) return 0;
  return groupId === 'exco'
    ? TEAM_EXCO_HEADING_DELAY_MS
    : TEAM_STANDING_HEADING_DELAY_MS;
}

export function getCardEntranceDelayMs(
  groupId: 'exco' | 'standing-committee',
  index: number,
  reducedMotion = false
): number {
  if (reducedMotion || index < 0) return 0;
  const baseDelay =
    groupId === 'exco'
      ? TEAM_EXCO_BASE_DELAY_MS
      : TEAM_STANDING_BASE_DELAY_MS;
  return Math.min(baseDelay + index * TEAM_CARD_STAGGER_MS, TEAM_MAX_CARD_DELAY_MS);
}
