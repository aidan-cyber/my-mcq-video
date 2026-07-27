// Distinct accent colors for sequential criteria highlighting. Cycles if
// a question has more criteria than colors (rare -- most have 2-4).
// Per the reference video, each criteria's highlight accumulates rather
// than being wiped off when the next one starts -- see
// docs/video-rendering-rules.md.
export const HIGHLIGHT_PALETTE = ["#8FD98F", "#8FCBEF", "#F5D68A", "#F2A8C0"];

export const highlightColorForIndex = (index: number): string =>
  HIGHLIGHT_PALETTE[index % HIGHLIGHT_PALETTE.length];
