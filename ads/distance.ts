/**
 * Ads stand between the texts of a page (content) and after its questions (footer), never beside the wheel, a game or a
 * button. This many pixels are kept from all of them, on every screen (e2e/tests/regression/ads.spec.ts).
 */
export const AD_DISTANCE = 150;

/** The space before an ad that has no text between it and a tool: AD_DISTANCE, written out for Tailwind. */
export const AD_GAP = 'mt-[150px]';
