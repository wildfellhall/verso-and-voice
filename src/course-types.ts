import type { LearningTrack } from "./learning-types";
export type PracticeRating = "independent" | "support" | "again";
export interface SpellingAttempt {
  word: string;
  response: string;
  correct: boolean;
  supported: boolean;
  date: string;
}
export interface PrimerDraft {
  flowStep?: string;
  returnStep?: string;
  spellDrafts?: Record<string, string>;
  oralTaps?: number;
  teachIndex?: number;
  roundStart?: number;
  step: number;
  item: number;
  spelling: string;
  attempts: SpellingAttempt[];
  helpItems?: number[];
  heardItems?: number[];
  reading?: PracticeRating;
  readingHelp?: boolean;
  writing: string;
  reflection: string;
  checks: string[];
  completed?: string;
  due?: string;
  visits: number;
}
export interface PrimerLesson {
  id: string;
  section: string;
  title: string;
  focus: string;
  newLetters: string[];
  instructionSteps?: string[];
  instruction: string;
  oral: string;
  oralModel: string;
  model: string[];
  spell: string[];
  transfer: string[];
  chain: string[];
  passage: string;
  supportedWords: string[];
  question: string;
  compose: string;
  extension: string;
}
export interface WorkshopSession {
  title: string;
  teaching: string;
  task: string;
  model: string;
  review: string[];
  transfer: string;
}
export interface CourseUnit {
  id: string;
  track: Exclude<LearningTrack, "Primer">;
  title: string;
  skill: string;
  diagnosticSkill:
    "Words" | "Sentences" | "Meaning" | "Vocabulary" | "Argument" | "Revision";
  goal: string;
  books: string[];
  minGrade: number;
  sources: string[];
  support: { teaching: string; task: string; model: string };
  challenge: string;
  sessions: WorkshopSession[];
}
export interface SessionDraft {
  flowStep?: string;
  returnStep?: string;
  supportAssigned?: boolean;
  step?: number;
  response: string;
  revision: string;
  transfer: string;
  reflection: string;
  ratings: Record<string, PracticeRating>;
  modelSeen?: boolean;
  completed?: string;
  due?: string;
  reviewResponse: string;
  reviewRating?: PracticeRating;
  wordIds?: string[];
  supportResponse: string;
  supportReviewed?: boolean;
  bookId?: string;
  projectId?: string;
}
