// Estimates banner text layout from its character count, so callers can
// adapt without a fixed assumption -- while avoiding a DOM-measurement
// race we hit when this used a ref + useLayoutEffect (the very first
// synchronous measurement sometimes landed before the absolutely-
// positioned container's width had settled, producing a wildly inflated
// height). A deterministic character-count estimate has no such timing
// hazard. See docs/video-rendering-rules.md.
//
// Callers pass the full displayed text (question + " (N marks)" for SAQ,
// concatenated) so the estimate reflects what's actually on one flowing
// line, rather than assuming a mark count always forces its own line.

export const BANNER_MAX_FONT_SIZE = 40;
const BANNER_LINE_HEIGHT = 48;
const BANNER_VERTICAL_PADDING = 28 * 2;
const BANNER_HORIZONTAL_PADDING = 48 * 2;
const BANNER_CONTENT_WIDTH = 1720 - BANNER_HORIZONTAL_PADDING;
// Bold ~40px Inter averages notably wider than half the font size per
// character; 24px/char is a reasonable estimate for mixed-case English.
const AVG_CHAR_WIDTH_AT_MAX_FONT_SIZE = 24;
const CHARS_PER_LINE_AT_MAX_FONT_SIZE = Math.floor(
  BANNER_CONTENT_WIDTH / AVG_CHAR_WIDTH_AT_MAX_FONT_SIZE
);

export const estimateLineCount = (text: string): number =>
  Math.max(1, Math.ceil(text.length / CHARS_PER_LINE_AT_MAX_FONT_SIZE));

export const estimateBannerHeight = (text: string): number =>
  estimateLineCount(text) * BANNER_LINE_HEIGHT + BANNER_VERTICAL_PADDING;

// SAQ question stem must never overflow its box -- shrink font size
// instead of growing the box once the text would exceed maxLines at the
// default size.
export const estimateQuestionFontSize = (
  text: string,
  maxLines: number,
  minFontSize = 24
): number => {
  const maxCharsForTargetLines = CHARS_PER_LINE_AT_MAX_FONT_SIZE * maxLines;
  if (text.length <= maxCharsForTargetLines) {
    return BANNER_MAX_FONT_SIZE;
  }
  const scale = maxCharsForTargetLines / text.length;
  return Math.max(minFontSize, Math.round(BANNER_MAX_FONT_SIZE * scale));
};
