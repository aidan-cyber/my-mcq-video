// src/MultipleChoiceVideo.tsx
import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import type { MCQProps } from "./types";
import timing from "./correct-timing.json";

const mcAudio = staticFile("audio/MC_Q1.mp3");

// Load transcript timing (optional)
let transcriptData: any = null;
try {
  transcriptData = require("./correct-timing.json");
} catch (e) {
  transcriptData = null;
}

export const MultipleChoiceVideo: React.FC<MCQProps> = ({
  question,
  options,
  correctIndex,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const SECTION_DELAY = fps * 1;

  const fade = (start: number) =>
    interpolate(frame, [start, start + fps * 0.2], [0, 1], {
      extrapolateRight: "clamp",
    });

  const slideUp = (start: number) => {
    const progress = spring({
      frame: frame - start,
      fps,
      config: { damping: 12, stiffness: 120 },
    });

    return interpolate(progress, [0, 1], [30, 0], {
      extrapolateRight: "clamp",
    });
  };

  // ------------------------------------------------------------
  // Reveal timings (baseline)
  // ------------------------------------------------------------
  const lastOptionStart =
    SECTION_DELAY + (options.length - 1) * (fps * 0.4);
  
  const REVEAL_CORRECT_AT =
    lastOptionStart + fps * 0.4 + fps * 3; // fallback timing
  
  
  // ------------------------------------------------------------
  // OPTIONAL STEP 4 — transcript synchronized timing
  // ------------------------------------------------------------
  const REVEAL_FRAME = transcriptData?.correct_answer_word_start
    ? Math.round(transcriptData.correct_answer_word_start * fps)
    : REVEAL_CORRECT_AT;
  
  // Reveal when border turns green
  const revealCorrect = frame >= REVEAL_FRAME;
  
  // Tick appears after highlight
  const tickReveal = frame >= REVEAL_FRAME + fps * 0.3;
  
  
  // ------------------------------------------------------------
  // Blue → green fade transition
  // ------------------------------------------------------------
  const revealProgress = interpolate(
    frame,
    [REVEAL_FRAME, REVEAL_FRAME + fps * 0.5],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const lerpColor = (from: string, to: string, t: number) => {
    const f = parseInt(from.slice(1), 16);
    const tInt = parseInt(to.slice(1), 16);

    const r = (f >> 16) + ((tInt >> 16) - (f >> 16)) * t;
    const g =
      ((f >> 8) & 0xff) +
      (((tInt >> 8) & 0xff) - ((f >> 8) & 0xff)) * t;
    const b =
      (f & 0xff) + ((tInt & 0xff) - (f & 0xff)) * t;

    return `rgb(${r}, ${g}, ${b})`;
  };

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#082752",
        color: "white",
        padding: "60px",
        fontFamily: "InterVariable, sans-serif",
      }}
    >
      <Audio src={mcAudio} />

      {/* QUESTION */}
      <div
        style={{
          fontSize: 48,
          fontWeight: 700,
          marginBottom: 50,
          opacity: fade(0),
          transform: `translateY(${slideUp(0)}px)`,
        }}
      >
        {question}
      </div>

      {/* OPTIONS */}
      <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
        {options.map((opt, i) => {
          const start = SECTION_DELAY + i * (fps * 0.4);

          const isCorrect = i === correctIndex;

          // Color transition
          const borderColor = isCorrect
            ? lerpColor("#3581C0", "#45BB48", revealProgress)
            : "#3581C0";

          const bubbleColor = isCorrect
            ? lerpColor("#3581C0", "#45BB48", revealProgress)
            : "#3581C0";

          return (
            <div
              key={i}
              style={{
                backgroundColor: "#1E5489",
                border: `4px solid ${borderColor}`,
                padding: "20px 28px",
                borderRadius: 16,
                opacity: fade(start),
                transform: `translateY(${slideUp(start)}px)`,
                fontSize: 32,
                display: "flex",
                alignItems: "center",
                gap: 18,
                position: "relative",
              }}
            >
              {/* Option bubble */}
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: "50%",
                  backgroundColor: bubbleColor,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 700,
                }}
              >
                {String.fromCharCode(65 + i)}
              </div>

              <span>{opt}</span>

              {/* Tick inside the option box */}
              {isCorrect && (
                <svg
                  width={36}
                  height={36}
                  viewBox="0 0 26 20"
                  fill="none"
                  style={{ marginLeft: "auto" }}
                >
                  <path
                    d="M2 10.5 L9.5 18 L24 2"
                    stroke="#45BB48"
                    strokeWidth={6}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    pathLength={1}
                    strokeDasharray={1}
                    strokeDashoffset={tickReveal ? 0 : 1}
                    style={{
                      transition: "stroke-dashoffset 0.6s ease-out",
                    }}
                  />
                </svg>
              )}
            </div>
          );
        })}
      </div>

      {/* ONE Chili */}
      <div
        style={{
          position: "absolute",
          top: 20,
          right: 20,
          fontSize: 48,
        }}
      >
        {(() => {
          const delay = SECTION_DELAY * 3;

          const fadeIn = interpolate(
            frame,
            [delay, delay + fps * 0.2],
            [0, 1],
            { extrapolateRight: "clamp" }
          );

          const bounceProgress = spring({
            frame: frame - delay,
            fps,
            config: { damping: 12, stiffness: 120 },
          });

          const bounce = interpolate(
            bounceProgress,
            [0, 0.6, 1],
            [20, -8, 0],
            { extrapolateRight: "clamp" }
          );

          return (
            <div style={{ opacity: fadeIn, transform: `translateY(${bounce}px)` }}>
              🌶️
            </div>
          );
        })()}
      </div>

      {/* Logo Bottom Right */}
      <div
        style={{
          position: "absolute",
          bottom: 20,
          right: 20,
          width: 50,
          height: 50,
        }}
      >
        <svg
          viewBox="0 0 189.1 189.1"
          xmlns="http://www.w3.org/2000/svg"
          style={{ width: "100%", height: "100%", fill: "white" }}
        >
          <path d="M189.1,0v53.58C159.51,53.58,135.52,29.56,135.52,0h53.58Z" />
          <path d="M124.49,69.34h64.61v50.43h-69.34c-13.93,0-26.54-5.64-35.65-14.78-9.14-9.14-14.78-21.75-14.78-35.65V0h50.43v64.61c0,2.59,2.11,4.73,4.73,4.73Z" />
          <path d="M55.15,138.68h133.95v50.43H50.43c-13.93,0-26.54-5.64-35.65-14.78-9.14-9.14-14.78-21.75-14.78-35.65V0h50.43v133.95c0,2.59,2.11,4.73,4.73,4.73Z" />
        </svg>
      </div>
    </AbsoluteFill>
  );
};