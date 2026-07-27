import { Composition } from "remotion";
import { MultipleChoiceVideo } from "./MultipleChoiceVideo";
import { ShortAnswerVideo } from "./ShortAnswer/ShortAnswerVideo";
import questionsData from "./data/questions.json";
import type { QuestionData } from "./types";

const fps = 50;

// Placeholder attribution copy -- no real per-question author is tracked
// yet. Replace with real copy/data once the production team has one.
const WRITTEN_BY_PLACEHOLDER = "Written by the Edrolo Team";

// Statically imported (not fetched at render time): fetching public/
// JSON from inside a headless-Chromium render tab was unreliable -- it
// succeeded for the one-off "Getting compositions" metadata tab, but
// hung indefinitely in the separate tabs Remotion opens to render actual
// frames. A static import has no such race.
const questions = questionsData as QuestionData[];

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {questions.map((question) => {
        const durationInFrames = Math.round(question.durationInSeconds * fps);

        return question.type === "multiple_choice" ? (
          <Composition
            key={question.id}
            id={question.id}
            component={MultipleChoiceVideo}
            durationInFrames={durationInFrames}
            fps={fps}
            width={1920}
            height={1080}
            defaultProps={{
              question: question.question,
              options: question.options,
              audioFileName: question.audioFileName,
              triggerFrames: question.triggerFrames,
              writtenBy: WRITTEN_BY_PLACEHOLDER,
            }}
          />
        ) : (
          <Composition
            key={question.id}
            id={question.id}
            component={ShortAnswerVideo}
            durationInFrames={durationInFrames}
            fps={fps}
            width={1920}
            height={1080}
            defaultProps={{
              question: question.question,
              marks: question.marks,
              taskWord: question.taskWord,
              sampleAnswer: question.sampleAnswer,
              sampleAnswerBySerial: question.sampleAnswerBySerial,
              rubric: question.rubric,
              audioFileName: question.audioFileName,
              triggerFrames: question.triggerFrames,
              writtenBy: WRITTEN_BY_PLACEHOLDER,
            }}
          />
        );
      })}
    </>
  );
};
