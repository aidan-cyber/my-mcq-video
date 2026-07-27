import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { KeyVerbHighlight } from "./KeyVerbHighlight";
import { BANNER_MAX_FONT_SIZE, estimateBannerHeight } from "./estimateBannerHeight";

const BEZIER_Y = Easing.bezier(0.23, 0.0, 0.21, 1.0);
const EASE_OUT = Easing.out(Easing.cubic);
const ENTER_Y = 1117;
const HOLD_Y = 446.1;
const REST_Y = 59.1;
const FRAME_HEIGHT = 1080;

type AnimatedBannerProps = {
  question: string;
  /** "fade-center-to-top": fades in and moves from the vertical center of
   * the frame to its resting position at the top, ease-out, over 1s from
   * frame 0 -- no waiting on narration (MCQ).
   * "three-stage": enter -> hold at center until moveUpTriggerFrame ->
   * move to rest (SAQ, which needs to hold until the narration reaches
   * "Let's take a look at the exemplar response"). */
  mode?: "fade-center-to-top" | "three-stage";
  /** Frame at which the banner moves from its hold position to its
   * resting position near the top (props.triggerFrames.bannerMoveUp).
   * Unused in "fade-center-to-top" mode. */
  moveUpTriggerFrame?: number;
  /** Optional second line under the question (SAQ marks display) --
   * flows inline after the question text, not on its own forced line. */
  extraLine?: string;
  /** Question font size in px (SAQ shrinks this for long questions
   * instead of growing the box -- see estimateQuestionFontSize). */
  fontSize?: number;
  /** Optional word/phrase to highlight within the question text. */
  highlightWord?: string;
  highlightTriggerFrame?: number;
  /** If set, the highlight wipes off at this frame instead of persisting. */
  highlightFadeOutAtFrame?: number;
};

// The question banner, shared by both the MCQ and SAQ templates. Callers
// position content below this using estimateBannerHeight() -- see that
// file for why this isn't measured directly off the DOM.
export const AnimatedBanner: React.FC<AnimatedBannerProps> = ({
  question,
  mode = "three-stage",
  moveUpTriggerFrame = 0,
  extraLine,
  fontSize = BANNER_MAX_FONT_SIZE,
  highlightWord,
  highlightTriggerFrame,
  highlightFadeOutAtFrame,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const displayText = extraLine ? `${question} ${extraLine}` : question;

  let y: number;
  let opacity = 1;

  if (mode === "fade-center-to-top") {
    const enterEnd = fps * 1;
    const bannerHeight = estimateBannerHeight(displayText);
    const centerY = (FRAME_HEIGHT - bannerHeight) / 2;
    y = interpolate(frame, [0, enterEnd], [centerY, REST_Y], {
      easing: EASE_OUT,
      extrapolateRight: "clamp",
    });
    opacity = interpolate(frame, [0, enterEnd], [0, 1], {
      easing: EASE_OUT,
      extrapolateRight: "clamp",
    });
  } else {
    const enterEnd = fps * 1;
    const moveUpStart = Math.max(moveUpTriggerFrame, enterEnd);
    const moveUpEnd = moveUpStart + fps * 1;

    if (frame <= enterEnd) {
      y = interpolate(frame, [0, enterEnd], [ENTER_Y, HOLD_Y], {
        easing: BEZIER_Y,
        extrapolateRight: "clamp",
      });
    } else if (frame < moveUpStart) {
      y = HOLD_Y;
    } else {
      y = interpolate(frame, [moveUpStart, moveUpEnd], [HOLD_Y, REST_Y], {
        easing: BEZIER_Y,
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
    }
  }

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 100,
        right: 100,
        transform: `translateY(${y}px)`,
        opacity,
        backgroundColor: "#45BB48",
        borderRadius: 20,
        padding: "28px 48px",
        boxShadow: "0 8px 0 rgba(0,0,0,0.08)",
      }}
    >
      <div
        style={{
          fontSize,
          fontWeight: 700,
          lineHeight: "48px",
          color: "white",
          textAlign: "center",
        }}
      >
        {highlightWord && highlightTriggerFrame !== undefined ? (
          <KeyVerbHighlight
            text={displayText}
            target={highlightWord}
            triggerFrame={highlightTriggerFrame}
            fadeOutAtFrame={highlightFadeOutAtFrame}
          />
        ) : (
          displayText
        )}
      </div>
    </div>
  );
};
