import type { OnlineBook } from "./online-books";
import type {
  LearningTrack,
  StageDraft,
  StageReview,
  ReadingRecord,
} from "./learning-types";
import type { PrimerDraft, SessionDraft } from "./course-types";
import type { Annotation, AnnotationSource } from "./annotation-tools";
import type { FormattedWriting } from "./StudyTools";
import type { VocabularySession } from "./vocabulary-session";
export type Course = "Primer" | "Reader" | "Cultivator";
export type View =
  | "home"
  | "onboarding"
  | "diagnostic"
  | "results"
  | "dashboard"
  | "courses"
  | "stage"
  | "workshop"
  | "primer"
  | "lesson"
  | "vocabulary"
  | "library"
  | "catalog"
  | "reading"
  | "projects"
  | "project"
  | "notebook"
  | "settings";
export type Skill =
  "Words" | "Sentences" | "Meaning" | "Vocabulary" | "Argument" | "Revision";
export interface Question {
  id: string;
  band: number;
  skill: Skill;
  prompt: string;
  options: string[];
  answer: number;
  explanation: string;
  passage?: string;
}
export interface Answer {
  questionId: string;
  selected: number;
  correct: boolean;
  band: number;
  skill: Skill;
}
export interface Profile {
  name: string;
  grade: number;
  interests: string[];
  course?: Course;
}
export interface LessonDraft {
  response: string;
  reflection: string;
  checks: string[];
  mode: string;
  completed?: string;
}
export interface WordReview {
  inference: string;
  associations: string;
  parts: string;
  sentence: string;
  due: string;
  interval: number;
  count: number;
  lastReviewed: string;
}
export interface PlanActivity {
  audience?: string;
  title: string;
  prompt: string;
}
export interface PlanSession {
  projectPreparation?: string;
  title: string;
  reading: string;
  source: string;
  excerpt?: string;
  prompt: string;
  activities: PlanActivity[];
  comparison: string;
  day: number;
}
export interface BookPlan {
  mode: "unit" | "passage";
  title: string;
  scope: string;
  sessions: PlanSession[];
}
export interface PendingPlan {
  bookId: string;
  mode: "unit" | "passage";
  startDate?: string;
  dates: string[];
  activities: string[];
}
export interface Project {
  activitySteps?: Record<string, string>;
  plan?: BookPlan;
  sessionDates?: string[];
  id: string;
  bookId: string;
  format: string;
  activities?: string[];
  start: string;
  pace: number;
  phase: number;
  responses: Record<string, string>;
  reflections: Record<string, string>;
  completed: string[];
}
export interface LandingStudyDraft {
  evidence: string[];
  interpretation: string;
  revision: string;
  step: 0 | 1 | 2;
}
export interface State {
  dailyPlan?: import("./daily-plan").DailyPlan;
  vocabularySession?: VocabularySession;
  vocabularySessions?: VocabularySession[];
  annotations?: Record<string, AnnotationSource>;
  annotationDrafts?: Record<string, Annotation>;
  writingFormats?: Record<string, FormattedWriting>;
  diagnosticExtension?: boolean;
  diagnosticRetaking?: boolean;
  diagnosticHistory?: {
    answers: Answer[];
    sample: string;
    sampleMode: string;
    course?: Course;
  }[];
  vocabularyPlacement?: VocabularyPlacement;
  vocabularyHistory?: VocabularyPlacement[];
  landingDraft?: string;
  udolphoStudy?: LandingStudyDraft;
  externalBooks?: Record<string, OnlineBook>;
  primerWork?: Record<string, PrimerDraft>;
  courseWork?: Record<string, SessionDraft>;
  courseCursor?: Record<string, number>;
  audioRate?: number;
  audioVoice?: string;
  version: 1;
  profile: Profile | null;
  answers: Answer[];
  sample: string;
  sampleMode: string;
  diagnosed: boolean;
  lessons: Record<string, LessonDraft>;
  words: Record<string, WordReview>;
  wordDrafts?: Record<
    string,
    {
      inference: string;
      associations: string;
      parts: string;
      sentence: string;
      revealed?: boolean;
      flowStep?: string;
      recall?: "again" | "help" | "remember";
    }
  >;
  projects: Project[];
  xpEvents: Record<string, number>;
  largeText: boolean;
  pendingPlan?: PendingPlan;
  activeTrack?: LearningTrack;
  curriculumDrafts?: Record<string, StageDraft>;
  curriculumReviews?: Record<string, StageReview>;
  savedBooks?: string[];
  reading?: Record<string, ReadingRecord>;
}
export interface Lesson {
  id: string;
  title: string;
  subtitle: string;
  minutes: number;
  letters: string[];
  instruction: string;
  adult: string;
  practice: string[];
  passage?: string;
  source?: string;
  prompt: string;
  model: string;
  compare: string;
  checks: string[];
  challenge: string;
}
export type Genre =
  | "Novels"
  | "Stories"
  | "Poetry"
  | "Fables"
  | "Myths"
  | "Plays"
  | "Memoir"
  | "Nature writing"
  | "Essays"
  | "Satire"
  | "Philosophy"
  | "Political writing"
  | "Gothic fiction";
export interface Book {
  topics?: string[];
  genre: Genre;
  id: string;
  title: string;
  author: string;
  year: string;
  minGrade: number;
  course: "Reader" | "Cultivator";
  color: string;
  motif: string;
  interests: string[];
  description: string;
  note: string;
  excerpt: string;
  source: string;
  location: string;
  question: string;
}
export interface Word {
  topic?:
    | "Everyday"
    | "Literary description"
    | "Academic"
    | "Philosophy"
    | "Rhetoric";
  band?: number;
  distractors?: string[];
  id: string;
  word: string;
  minGrade: number;
  maxGrade: number;
  context: string;
  meaning: string;
  parts: string;
  example: string;
  source: string;
}
export interface VocabularyAnswer {
  wordId: string;
  band: number;
  selected: number;
  correct: boolean;
}
export interface VocabularyWriting {
  response: string;
  mode: string;
  revealed?: boolean;
  rating?: "independent" | "support" | "practice";
  adult?: string;
}
export interface VocabularyPlacement {
  answers: VocabularyAnswer[];
  writing: Record<string, VocabularyWriting>;
  complete?: string;
  band?: number;
}
