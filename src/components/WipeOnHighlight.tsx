import React from "react";

type WipeOnHighlightProps = {
  text: string;
  color: string;
  /** 0-1 reveal fraction, computed by the caller (see
   * sequentialHighlightProgress) so the left-panel sentence and the
   * right-panel criteria card can share one number and stay in sync. */
  progress: number;
};

// Wipes a rounded background-color highlight behind `text`, driven by
// an externally-computed progress value. The text itself is always
// fully visible/opaque -- only the highlight color wipes on/off.
//
// No horizontal padding: adjacent highlighted segments in a flowing
// paragraph (the SAQ exemplar response) are only separated by the single
// literal space character between them. Horizontal padding here would
// stack with that space and read as a double/triple/quadruple gap.
export const WipeOnHighlight: React.FC<WipeOnHighlightProps> = ({ text, color, progress }) => {
  const progressPercent = progress * 100;

  return (
    <span
      style={{
        background: `linear-gradient(to right, ${color} ${progressPercent}%, transparent ${progressPercent}%)`,
        borderRadius: 16,
        padding: "2px 0",
        boxDecorationBreak: "clone",
        WebkitBoxDecorationBreak: "clone",
      }}
    >
      {text}
    </span>
  );
};
