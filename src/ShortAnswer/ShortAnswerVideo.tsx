import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import type { ShortAnswerProps } from "./types";
import { GridBackground } from "../components/GridBackground";
import { Logo } from "../components/Logo";
import { Footer } from "../components/Footer";
import { AnimatedBanner } from "../components/AnimatedBanner";
import { WipeOnHighlight } from "../components/WipeOnHighlight";
import { sequentialHighlightProgress } from "../components/sequentialHighlightProgress";
import {
  estimateBannerHeight,
  estimateQuestionFontSize,
} from "../components/estimateBannerHeight";

const BEZIER_X = Easing.bezier(0.43, 0.0, 0.13, 1.0);
const SPRING_CONFIG = { stiffness: 150, damping: 15, mass: 1 };
const PANELS_ENTRANCE_DURATION_FRAMES_FACTOR = 1.5;
const BANNER_REST_Y = 59.1;
const BANNER_TO_PANELS_GAP = 40;
const QUESTION_MAX_LINES = 3;
const HIGHLIGHT_COLOR = "#74C381";

export const ShortAnswerVideo: React.FC<ShortAnswerProps> = ({
  question,
  marks,
  taskWord,
  sampleAnswerBySerial,
  rubric,
  audioFileName,
  triggerFrames,
  writtenBy,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const marksLine = `(${marks} marks)`;
  // Marks flow inline after the question text (not on a forced separate
  // line), so estimate layout off the combined text.
  const displayText = `${question} ${marksLine}`;
  const questionFontSize = estimateQuestionFontSize(displayText, QUESTION_MAX_LINES);
  const panelsTop = BANNER_REST_Y + estimateBannerHeight(displayText) + BANNER_TO_PANELS_GAP;

  const bannerRestFrame = Math.max(triggerFrames.bannerMoveUp, fps * 1) + fps * 1;
  const panelsEntranceEnd = bannerRestFrame + fps * PANELS_ENTRANCE_DURATION_FRAMES_FACTOR;

  const panelsProgress = interpolate(frame, [bannerRestFrame, panelsEntranceEnd], [0, 1], {
    easing: BEZIER_X,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const leftPanelX = interpolate(panelsProgress, [0, 1], [-1920, 0]);
  const rightPanelX = interpolate(panelsProgress, [0, 1], [1920, 0]);

  const criteriaCount = triggerFrames.criteria.length;

  return (
    <AbsoluteFill style={{ fontFamily: "InterVariable, sans-serif" }}>
      <GridBackground />
      <Audio src={staticFile(`audio/${audioFileName}`)} />

      <AnimatedBanner
        question={question}
        moveUpTriggerFrame={triggerFrames.bannerMoveUp}
        extraLine={marksLine}
        fontSize={questionFontSize}
        highlightWord={taskWord ?? undefined}
        highlightTriggerFrame={triggerFrames.taskWordCircle}
        highlightFadeOutAtFrame={triggerFrames.criteria[0]?.startFrame}
      />

      <div
        style={{
          position: "absolute",
          top: panelsTop,
          left: 100,
          width: "52%",
          bottom: 60,
          backgroundColor: "white",
          border: "6px solid #45BB48",
          borderRadius: 12,
          padding: 40,
          fontSize: 24,
          lineHeight: "36px",
          color: "#1A1A1A",
          opacity: panelsProgress,
          transform: `translateX(${leftPanelX}px)`,
        }}
      >
        {sampleAnswerBySerial.map((segment, i) => {
          const window = triggerFrames.criteria[i];
          const progress = window
            ? sequentialHighlightProgress(frame, window, i === criteriaCount - 1)
            : 0;
          return (
            <React.Fragment key={segment.serial}>
              {i > 0 && " "}
              <WipeOnHighlight text={segment.text} color={HIGHLIGHT_COLOR} progress={progress} />
            </React.Fragment>
          );
        })}
      </div>

      <div
        style={{
          position: "absolute",
          top: panelsTop,
          left: "58%",
          right: 100,
          bottom: 60,
          backgroundColor: "#45BB48",
          borderRadius: 12,
          padding: 24,
          display: "flex",
          flexDirection: "column",
          gap: 20,
          opacity: panelsProgress,
          transform: `translateX(${rightPanelX}px)`,
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -18,
            left: 24,
            backgroundColor: "#45BB48",
            color: "white",
            fontSize: 23,
            fontWeight: 700,
            borderRadius: 999,
            padding: "8px 24px",
          }}
        >
          Criteria
        </div>

        {rubric.map((item, i) => {
          const window = triggerFrames.criteria[i];
          const isLast = i === criteriaCount - 1;
          const progress = window ? sequentialHighlightProgress(frame, window, isLast) : 0;

          const attack = spring({ frame: frame - (window?.startFrame ?? 0), fps, config: SPRING_CONFIG });
          const release =
            !isLast && window && frame >= window.endFrame
              ? spring({ frame: frame - window.endFrame, fps, config: SPRING_CONFIG })
              : 0;
          const scale = 1 + 0.05 * attack - 0.05 * release;

          return (
            <div
              key={i}
              style={{
                backgroundColor: "#CBF0D1",
                borderRadius: 12,
                padding: 24,
                fontSize: 24,
                lineHeight: "32px",
                color: "#333",
                transform: `scale(${scale})`,
              }}
            >
              <WipeOnHighlight text={item} color={HIGHLIGHT_COLOR} progress={progress} />
            </div>
          );
        })}
      </div>

      <Footer writtenBy={writtenBy} />
      <Logo />
    </AbsoluteFill>
  );
};
