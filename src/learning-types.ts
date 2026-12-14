import type { Course } from "./types";
export type LearningTrack = Course | "Vocabulary";
export interface Criterion {
  id: string;
  label: string;
  help: string;
}
export interface CurriculumStage {
  id: string;
  track: LearningTrack;
  title: string;
  goal: string;
  prerequisite?: string;
  sources: string[];
  books: string[];
  teach: string[];
  model: { task: string; response: string; notice: string };
  practice: string;
  checkpoint: string;
  transfer: string;
  criteria: Criterion[];
  support: string;
  stretch: string;
  readingBook?: string;
  secondBook?: string;
  introductoryUnit?: boolean;
}
export interface StageDraft {
  practice: string;
  response: string;
  transfer: string;
  reflection: string;
  mode: "independent" | "paper" | "supported";
  ratings: Record<string, string>;
  adultNote: string;
}
export interface StageReview extends StageDraft {
  date: string;
  ready: boolean;
}
export interface ReadingRecord {
  page?: number;
  note?: string;
  fontSize?: number;
  spacious?: boolean;
}
