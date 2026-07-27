import type { SAQTriggerFrames } from "../types";

export type ShortAnswerProps = {
  question: string;
  marks: number;
  taskWord: string | null;
  sampleAnswer: string;
  sampleAnswerBySerial: { serial: number; text: string }[];
  rubric: string[];
  audioFileName: string;
  triggerFrames: SAQTriggerFrames;
  writtenBy: string;
};
