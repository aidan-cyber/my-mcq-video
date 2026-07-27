export type MultipleChoiceOption = {
  text: string;
  isCorrect: boolean;
  misconception: string;
};

export type MCQTriggerFrames = {
  bannerMoveUp: number;
  options: { startFrame: number; endFrame: number }[];
};

export type MultipleChoiceQuestionData = {
  id: string;
  type: "multiple_choice";
  question: string;
  options: MultipleChoiceOption[];
  /** Manually-curated word within `question` to circle -- see
   * docs/video-rendering-rules.md ("MCQ keyword circle" open item). */
  highlightTerm?: string;
  narration: string;
  audioFileName: string;
  durationInSeconds: number;
  correctRevealTimeSeconds: number;
  triggerFrames: MCQTriggerFrames;
};

export type SAQTriggerFrames = {
  /** Anchored to the "Let's take a look at the exemplar response" line
   * (same value as exemplarReveal) so the banner move-up and the panels'
   * entrance both track when the narrator actually transitions to the
   * exemplar, not the later per-criteria narration. */
  bannerMoveUp: number;
  exemplarReveal: number;
  taskWordCircle: number;
  criteria: { startFrame: number; endFrame: number }[];
};

export type ShortAnswerQuestionData = {
  id: string;
  type: "short_answer";
  question: string;
  marks: number;
  taskWord: string | null;
  sampleAnswer: string;
  sampleAnswerBySerial: { serial: number; text: string }[];
  rubric: string[];
  narration: string;
  audioFileName: string;
  durationInSeconds: number;
  triggerFrames: SAQTriggerFrames;
};

export type QuestionData = MultipleChoiceQuestionData | ShortAnswerQuestionData;

export type MCQProps = {
  question: string;
  options: MultipleChoiceOption[];
  audioFileName: string;
  triggerFrames: MCQTriggerFrames;
  writtenBy: string;
};
