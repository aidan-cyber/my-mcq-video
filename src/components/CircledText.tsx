import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

const REVEAL_DURATION_FRAMES = 20;

type CircledTextProps = {
  text: string;
  target: string;
  triggerFrame: number;
  /** If omitted, the circle is drawn once and stays for the rest of the
   * video (used for the MCQ keyword). If provided, the circle fades out
   * starting at this frame over 15 frames (used for the SAQ task word). */
  fadeOutAtFrame?: number;
};

// Wraps the first occurrence of `target` within `text` in a red oval
// outline that draws on. A literal hand-drawn SVG stroke around
// arbitrary, reflowable text would need font-metrics measurement; this
// approximates the same visual intent (draw attention to one word) with
// a rounded-rectangle clip-path wipe instead. See
// docs/video-rendering-rules.md for context on this substitution.
export const CircledText: React.FC<CircledTextProps> = ({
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

  const revealProgress = interpolate(
    frame,
    [triggerFrame, triggerFrame + REVEAL_DURATION_FRAMES],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const fadeOpacity =
    fadeOutAtFrame === undefined
      ? 1
      : interpolate(frame, [fadeOutAtFrame, fadeOutAtFrame + 15], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

  const rightInset = 100 - revealProgress * 100;

  return (
    <>
      {before}
      <span style={{ position: "relative", display: "inline-block", margin: "0 4px" }}>
        {target}
        <span
          style={{
            position: "absolute",
            top: -8,
            left: -10,
            right: -10,
            bottom: -8,
            border: "4px solid #E03030",
            borderRadius: 999,
            opacity: fadeOpacity,
            clipPath: `inset(0 ${rightInset}% 0 0)`,
          }}
        />
      </span>
      {after}
    </>
  );
};
