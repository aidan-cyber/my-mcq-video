import { interpolate } from "remotion";

const WIPE_DURATION_FRAMES = 30;

// "One-at-a-time" rule: a criteria point wipes on when its window starts,
// then immediately wipes back off the instant the next point's window
// starts (i.e. at this point's own endFrame, since windows are built
// back-to-back) -- except the last point, which stays lit for the rest
// of the video. Shared by the left-panel exemplar sentence and the
// right-panel criteria card so both always show the same value.
export const sequentialHighlightProgress = (
  frame: number,
  window: { startFrame: number; endFrame: number },
  isLast: boolean
): number => {
  const wipeIn = interpolate(frame, [window.startFrame, window.startFrame + WIPE_DURATION_FRAMES], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  if (isLast) {
    return wipeIn;
  }
  const wipeOut = interpolate(frame, [window.endFrame, window.endFrame + WIPE_DURATION_FRAMES], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return Math.max(0, wipeIn - wipeOut);
};
