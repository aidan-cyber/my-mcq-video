import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";

const WIPE_DURATION_FRAMES = 24;
const HIGHLIGHT_COLOR = "#3B6B38";
// Approximates an After Effects "Easy Ease" with 40%/40% influence -- a
// moderate, symmetric ease-in/ease-out. Symmetric curves are their own
// time-reversal, so the same easing serves both the wipe-on and the
// "exact inverse" wipe-off.
const GRAPH_INFLUENCE_EASING = Easing.bezier(0.4, 0.0, 0.6, 1.0);

type KeyVerbHighlightProps = {
  text: string;
  target: string;
  triggerFrame: number;
  /** If omitted, the highlight persists for the rest of the video. If
   * provided, it wipes off (the "exact inverse" of the wipe-on) starting
   * at this frame. */
  fadeOutAtFrame?: number;
};

// Replaces the old red-circle key-word treatment: a solid highlight
// wipes on behind/over the target word (not a hand-drawn oval -- see
// docs/video-rendering-rules.md for why we approximate this way).
export const KeyVerbHighlight: React.FC<KeyVerbHighlightProps> = ({
  text,
  target,
  triggerFrame,
  fadeOutAtFrame,
}) => {
  const frame = useCurrentFrame();
  const matchIndex = text.indexOf(target);

  if (matchIndex === -1) {
    return <>{text}</>;
  }

  const before = text.slice(0, matchIndex);
  const after = text.slice(matchIndex + target.length);

  const wipeIn = interpolate(
    frame,
    [triggerFrame, triggerFrame + WIPE_DURATION_FRAMES],
    [0, 1],
    { easing: GRAPH_INFLUENCE_EASING, extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const wipeOut =
    fadeOutAtFrame === undefined
      ? 0
      : interpolate(frame, [fadeOutAtFrame, fadeOutAtFrame + WIPE_DURATION_FRAMES], [0, 1], {
          easing: GRAPH_INFLUENCE_EASING,
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
  const progress = Math.max(0, wipeIn - wipeOut);
  const progressPercent = progress * 100;

  return (
    <>
      {before}
      <span
        style={{
          background: `linear-gradient(to right, ${HIGHLIGHT_COLOR} ${progressPercent}%, transparent ${progressPercent}%)`,
          borderRadius: 12,
          padding: "0 4px",
          boxDecorationBreak: "clone",
          WebkitBoxDecorationBreak: "clone",
        }}
      >
        {target}
      </span>
      {after}
    </>
  );
};
