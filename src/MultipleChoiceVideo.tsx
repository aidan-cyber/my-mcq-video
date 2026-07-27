// src/MultipleChoiceVideo.tsx
import React from "react";
import { AbsoluteFill, Audio, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import type { MCQProps } from "./types";
import { GridBackground } from "./components/GridBackground";
import { Logo } from "./components/Logo";
import { Footer } from "./components/Footer";
import { AnimatedBanner } from "./components/AnimatedBanner";
import { estimateBannerHeight } from "./components/estimateBannerHeight";

const SPRING_CONFIG = { stiffness: 150, damping: 15, mass: 1 };

const OPTION_DEFAULT_BG = "#E5E4E1";
const OPTION_CORRECT_BG = "#CBF0D1";
const BADGE_DEFAULT_BG = "#6B6B6B";
const BADGE_CORRECT_BG = "#6FE972";
const BANNER_REST_Y = 59.1;
const BANNER_TO_OPTIONS_GAP = 40;

export const MultipleChoiceVideo: React.FC<MCQProps> = ({
  question,
  options,
  audioFileName,
  triggerFrames,
  writtenBy,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const optionsTop = BANNER_REST_Y + estimateBannerHeight(question) + BANNER_TO_OPTIONS_GAP;

  // Options enter shortly after the banner's own fade/move-in completes --
  // not gated on narration timing (the banner no longer waits on the
  // narrator to reach the options-discussion point before making room).
  const optionsEntranceStart = fps * 1;

  return (
    <AbsoluteFill style={{ fontFamily: "InterVariable, sans-serif" }}>
      <GridBackground />
      <Audio src={staticFile(`audio/${audioFileName}`)} />

      <AnimatedBanner question={question} mode="fade-center-to-top" />

      <div
        style={{
          position: "absolute",
          top: optionsTop,
          left: 0,
          width: "62%",
          display: "flex",
          flexDirection: "column",
          gap: 32,
          paddingLeft: 100,
        }}
      >
        {options.map((option, i) => {
          const letter = String.fromCharCode(65 + i);
          const staggerDelay = optionsEntranceStart + i * 8;
          const cardOpacity = interpolate(frame, [staggerDelay, staggerDelay + 10], [0, 1], {
            extrapolateRight: "clamp",
          });

          const window = triggerFrames.options[i];
          const attack = spring({
            frame: frame - window.startFrame,
            fps,
            config: SPRING_CONFIG,
          });
          const release =
            frame >= window.endFrame
              ? spring({ frame: frame - window.endFrame, fps, config: SPRING_CONFIG })
              : 0;
          const scale = 1 + 0.1 * attack - 0.1 * release;

          const isRevealedCorrect = option.isCorrect && frame >= window.startFrame;
          const isEliminated = !option.isCorrect && frame >= window.endFrame;
          const cardBg = isRevealedCorrect ? OPTION_CORRECT_BG : OPTION_DEFAULT_BG;
          const badgeBg = isRevealedCorrect ? BADGE_CORRECT_BG : BADGE_DEFAULT_BG;

          return (
            <div
              key={i}
              style={{
                position: "relative",
                opacity: cardOpacity * (isEliminated ? 0.4 : 1),
                transform: `scale(${scale})`,
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: -18,
                  left: 24,
                  backgroundColor: badgeBg,
                  color: "white",
                  fontSize: 24,
                  fontWeight: 700,
                  borderRadius: 999,
                  padding: "6px 16px",
                }}
              >
                {letter}
              </div>
              <div
                style={{
                  backgroundColor: cardBg,
                  borderRadius: 16,
                  padding: "24px 32px",
                  fontSize: 30,
                  lineHeight: "42px",
                  color: "#1A1A1A",
                }}
              >
                {option.text}
              </div>
            </div>
          );
        })}
      </div>

      <Footer writtenBy={writtenBy} />
      <Logo />
    </AbsoluteFill>
  );
};
