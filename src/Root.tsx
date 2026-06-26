import {
  Composition,
  delayRender,
  continueRender,
  staticFile,
} from "remotion";
import { MultipleChoiceVideo } from "./MultipleChoiceVideo";
import { ShortAnswerVideo } from "./ShortAnswer/ShortAnswerVideo";
import { useEffect, useState } from "react";
import { getAudioDurationInSeconds } from "@remotion/media-utils";

const fps = 50;

export const RemotionRoot: React.FC = () => {
  const [durations, setDurations] = useState<{
    mc: number | null;
    sa: number | null;
  }>({ mc: null, sa: null });

  const handle = delayRender("Loading audio durations");

  useEffect(() => {
    async function load() {
      try {
        const mcPath = staticFile("/audio/MC_Q1.mp3");
        const saPath = staticFile("/audio/SA_Q1.mp3");

        console.log("MC PATH:", mcPath);
        console.log("SA PATH:", saPath);

        const mcSeconds = await getAudioDurationInSeconds(mcPath);
        const saSeconds = await getAudioDurationInSeconds(saPath);

        setDurations({
          mc: Math.round(mcSeconds * fps),
          sa: Math.round(saSeconds * fps),
        });
      } catch (err) {
        console.error("Audio load error:", err);
      } finally {
        continueRender(handle);
      }
    }
    load();
      console.log("Loading:", staticFile("/audio/MC_Q1.mp3"));
  }, []);

  if (durations.mc === null || durations.sa === null) return null;

  return (
    <>
      <Composition
        id="MCQ-Q1"
        component={MultipleChoiceVideo}
        durationInFrames={durations.mc}
        fps={fps}
        width={1920}
        height={1080}
        defaultProps={{
          question: "In a complex ecological system, what would most likely happen if a keystone predator were removed?",
          options: [
            "The ecosystem would remain unchanged because other species would immediately replace its role",
            "Only the predator population would be affected, while the rest of the ecosystem would stay stable",
            "Producer populations would disappear because they depend directly on predators for energy",
            "Prey populations could increase rapidly, causing cascading effects throughout the food web"
          ],
          correctIndex: 3,
        }}
      />

      <Composition
        id="ShortAnswer-Q1"
        component={ShortAnswerVideo}
        durationInFrames={durations.sa}
        fps={fps}
        width={1920}
        height={1080}
        defaultProps={{
          question: "A 30 year old female starts an exercise program to improve flexibility and strength. Identify two fitness tests that would be most appropriate to use to monitor improvements and justify your choice.",
          sampleAnswer: "To monitor improvements in flexibility, the sit-and-reach test is appropriate. It measures the flexibility of the lower back and hamstrings, which is important for reducing injury risk and improving movement efficiency in activities like yoga or dance. To assess strength, the 1RM (one-repetition maximum) bench press is suitable. It measures the maximum amount of weight a person can lift once, helping track gains in muscular strength over time. For example, a 30-year-old female aiming to build upper body strength could use this test to adjust her resistance training program and progressively increase load as her strength improves.",
          rubric: [
            "Identifies sun as the initial energy source",
            "Describes role of producers",
            "Mentions consumers and trophic levels",
            "Notes energy loss between levels",
          ],
        }}
      />
    </>
  );
};