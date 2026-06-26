import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  staticFile,
} from "remotion";
import type { ShortAnswerProps } from "./types";

const saAudio = staticFile("audio/SA_Q1.mp3");

export const ShortAnswerVideo: React.FC<ShortAnswerProps> = ({
  question,
  sampleAnswer,
  rubric,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig(); // keep fps in sync with Composition

  const SECTION_DELAY = fps * 1; // 1 second between each section

  const fade = (start: number) =>
    interpolate(frame, [start, start + fps * 0.2], [0, 1], {
      extrapolateRight: "clamp",
    });

  const slideUp = (start: number) => {
    const progress = spring({
      frame: frame - start,
      fps,
      config: {
        damping: 12,
        stiffness: 120,
      },
    });

    return interpolate(progress, [0, 1], [20, 0], {
      extrapolateRight: "clamp",
    });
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
      {/* This audio file now also drives the composition duration */}
      <Audio src={saAudio} />

      {/* QUESTION */}
      <div
        style={{
          opacity: fade(0),
          transform: `translateY(${slideUp(0)}px)`,
          fontSize: 48,
          fontWeight: 700,
          marginBottom: 40,
        }}
      >
        {question}
      </div>

      {/* SAMPLE ANSWER */}
      <div
        style={{
          opacity: fade(SECTION_DELAY),
          transform: `translateY(${slideUp(SECTION_DELAY)}px)`,
          backgroundColor: "#1E5489",
          padding: 24,
          borderRadius: 16,
          border: "4px solid #3581C0",
          fontSize: 28,
          marginBottom: 40,
        }}
      >
        <strong style={{ color: "#45BB48" }}>Sample Answer:</strong>
        <div style={{ marginTop: 12 }}>{sampleAnswer}</div>
      </div>

      {/* RUBRIC */}
      <div
        style={{
          opacity: fade(SECTION_DELAY * 2),
          transform: `translateY(${slideUp(SECTION_DELAY * 2)}px)`,
        }}
      >
        <strong style={{ fontSize: 34, color: "#45BB48" }}>
          Marking Rubric
        </strong>

        <ul
          style={{
            marginTop: 20,
            fontSize: 26,
            listStyle: "none",
            paddingLeft: 0,
          }}
        >
          {rubric.map((item, i) => (
            <li
              key={i}
              style={{
                marginBottom: 16,
                display: "flex",
                alignItems: "flex-start",
                gap: 12,
                opacity: fade(SECTION_DELAY * 2 + i * 8),
                transform: `translateY(${slideUp(
                  SECTION_DELAY * 2 + i * 8
                )}px)`,
              }}
            >
              <svg width={48} height={48} viewBox="0 0 26 20" fill="none">
                <path
                  d="M2 10.5 L9.5 18 L24 2"
                  stroke="#45BB48"
                  strokeWidth={4}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* LOGO BOTTOM RIGHT */}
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

      {/* CHILLIS TOP RIGHT */}
      <div
        style={{
          position: "absolute",
          top: 20,
          right: 20,
          display: "flex",
          gap: 12,
          fontSize: 48,
        }}
      >
        {[0, 1, 2].map((index) => {
          const delay = SECTION_DELAY * 3 + fps * 0.2 * index;
          const fadeIn = interpolate(
            frame,
            [delay, delay + fps * 0.2],
            [0, 1],
            { extrapolateRight: "clamp" }
          );
          const bounceProgress = spring({
            frame: frame - delay,
            fps,
            config: {
              damping: 12,
              stiffness: 120,
            },
          });
          const bounce = interpolate(
            bounceProgress,
            [0, 0.6, 1],
            [20, -8, 0],
            { extrapolateRight: "clamp" }
          );

          return (
            <div
              key={index}
              style={{
                opacity: fadeIn,
                transform: `translateY(${bounce}px)`,
              }}
            >
              🌶️
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};