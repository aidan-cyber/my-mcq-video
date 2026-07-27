import React from "react";
import { AbsoluteFill } from "remotion";

// Light gray graph-paper grid, approximating the reference video's
// background. Not pixel-matched to the original After Effects asset
// (we don't have that file) -- see docs/video-rendering-rules.md.
export const GridBackground: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#F7F6F2",
        backgroundImage:
          "linear-gradient(#DEDCD4 1px, transparent 1px), linear-gradient(90deg, #DEDCD4 1px, transparent 1px)",
        backgroundSize: "32px 32px",
      }}
    />
  );
};
