import type {
  CurriculumStage,
  LearningTrack,
  StageDraft,
  StageReview,
} from "./learning-types";
import type { State } from "./types";
import data from "./curriculum-stages.json" with { type: "json" };
export const stages = data as CurriculumStage[];
export const tracks: LearningTrack[] = [
  "Primer",
  "Reader",
  "Cultivator",
  "Vocabulary",
];
export const evidence = {
  foundations: {
    title: "Foundational reading, K–3",
    url: "https://ies.ed.gov/ncee/WWC/PracticeGuide/21",
    detail:
      "Sound–letter teaching and decoding: strong evidence; daily connected reading: moderate evidence. Applies to the instructional components, not these app checkpoints.",
  },
  comprehension: {
    title: "Reading comprehension, K–3",
    url: "https://ies.ed.gov/ncee/WWC/PracticeGuide/14",
    detail:
      "Explicit comprehension strategies: strong evidence. Text structure: moderate evidence. Use guided discussion and supported reading alongside independent responses.",
  },
  elementary: {
    title: "Elementary writing",
    url: "https://ies.ed.gov/ncee/WWC/PracticeGuide/17",
    detail:
      "Teaching the writing process: strong evidence; spelling and sentence construction: moderate evidence.",
  },
  adolescent: {
    title: "Reading support, grades 4–9",
    url: "https://ies.ed.gov/ncee/WWC/PracticeGuide/29",
    detail:
      "Decoding, purposeful fluency practice, and comprehension routines: strong evidence in intervention contexts. Applying these routines to enrichment is a design judgment.",
  },
  secondary: {
    title: "Secondary writing, grades 6–12",
    url: "https://ies.ed.gov/ncee/WWC/PracticeGuide/22",
    detail:
      "Model–practice–reflect: strong evidence; connecting reading and writing: moderate evidence. Writing assessment to guide instruction: minimal evidence in this guide.",
  },
  retrieval: {
    title: "Practice, retrieval, and spacing",
    url: "https://ies.ed.gov/ncee/WWC/PracticeGuide/1",
    detail:
      "Spacing and retrieval inform returning to vocabulary and earlier skills. The app’s review intervals and advancement rules are editorial choices, not validated thresholds.",
  },
};
export const blankStage = (): StageDraft => ({
  practice: "",
  response: "",
  transfer: "",
  reflection: "",
  mode: "independent",
  ratings: {},
  adultNote: "",
});
export const trackStages = (track: LearningTrack) =>
  stages.filter((s) => s.track === track);
export const stageReady = (state: State, id: string) =>
  !!state.curriculumReviews?.[id]?.ready;
export function prerequisitesReady(
  state: State,
  stage: CurriculumStage,
): boolean {
  if (!stage.prerequisite) return true;
  const prior = stages.find((s) => s.id === stage.prerequisite);
  return (
    !!prior && stageReady(state, prior.id) && prerequisitesReady(state, prior)
  );
}
export function reviewReady(stage: CurriculumStage, draft: StageDraft) {
  return (
    draft.mode !== "supported" &&
    !!draft.response.trim() &&
    !!draft.transfer.trim() &&
    !!draft.reflection.trim() &&
    stage.criteria.every((c) => draft.ratings[c.id] === "independent")
  );
}
export function saveStageReview(
  stage: CurriculumStage,
  draft: StageDraft,
  date: string,
): StageReview {
  return {
    ...draft,
    ratings: { ...draft.ratings },
    date,
    ready: reviewReady(stage, draft),
  };
}
export function nextStage(state: State, track: LearningTrack) {
  return trackStages(track).find((s) => !stageReady(state, s.id));
}
export const reviewedCount = (state: State, track: LearningTrack) =>
  trackStages(track).filter(
    (s) => stageReady(state, s.id) && prerequisitesReady(state, s),
  ).length;
export const trackDescription: Record<LearningTrack, string> = {
  Primer: "Connect sounds and print, build words, and compose sentences.",
  Reader: "Retell, make inferences, and develop connected paragraphs.",
  Cultivator: "Read closely, weigh interpretations, and build sustained work.",
  Vocabulary: "Use context and word parts, then retrieve and apply meanings.",
};
