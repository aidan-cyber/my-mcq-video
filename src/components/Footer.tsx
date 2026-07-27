import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";

type FooterProps = {
  writtenBy: string;
};

// "Written by ..." attribution, bottom-right. Fades in ~1s starting
// shortly after frame 0 (AE reference: approx 0:00:00:30 -> 0:00:01:40).
export const Footer: React.FC<FooterProps> = ({ writtenBy }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = interpolate(frame, [fps * 0.5, fps * 1.5], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        bottom: 24,
        right: 32,
        fontSize: 20,
        fontWeight: 500,
        fontStyle: "italic",
        color: "#5B5B5B",
        opacity,
      }}
    >
      {writtenBy}
    </div>
  );
};
