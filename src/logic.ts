import type { Answer, Course, Question, State, Skill } from "./types.ts";
export const emptyState = (): State => ({
  version: 1,
  profile: null,
  answers: [],
  sample: "",
  sampleMode: "independent",
  diagnosed: false,
  lessons: {},
  words: {},
  projects: [],
  xpEvents: {},
  largeText: false,
});
export const initialBand = (grade: number) =>
  grade === 0 ? 0 : grade <= 2 ? 1 : grade <= 5 ? 2 : grade <= 8 ? 3 : 4;
export const diagnosticSkills: Skill[] = [
  "Words",
  "Sentences",
  "Meaning",
  "Vocabulary",
  "Argument",
  "Revision",
];
export const DIAGNOSTIC_LENGTH = 30;
export const EXTENSION_LENGTH = 6;
// Transparent provisional branching, independently within each strand.
export function strandBand(grade: number, answers: Answer[], skill: Skill) {
  return answers
    .filter((a) => a.skill === skill)
    .reduce(
      (band, a) => Math.max(0, Math.min(6, a.band + (a.correct ? 1 : -1))),
      initialBand(grade),
    );
}
export function nextQuestion(
  grade: number,
  answers: Answer[],
  bank: Question[],
  extension = false,
) {
  if (answers.length >= DIAGNOSTIC_LENGTH + (extension ? EXTENSION_LENGTH : 0))
    return undefined;
  // Balance counts also when continuing an older, partly completed 12-item check.
  const skill = [...diagnosticSkills].sort(
    (a, b) =>
      answers.filter((x) => x.skill === a).length -
      answers.filter((x) => x.skill === b).length,
  )[0];
  const target = strandBand(grade, answers, skill);
  const band =
    answers.length >= DIAGNOSTIC_LENGTH ? Math.min(6, target + 1) : target;
  return bank
    .filter(
      (q) => q.skill === skill && !answers.some((a) => a.questionId === q.id),
    )
    .sort((a, b) => Math.abs(a.band - band) - Math.abs(b.band - band))[0];
}
export function suggestedCourse(grade: number, answers: Answer[]): Course {
  // Recognition in a single strand must not place the whole reading course.
  const supported = (skill: Skill, band: number) =>
    answers.filter((a) => a.skill === skill && a.band >= band && a.correct)
      .length >= 2;
  if (!supported("Words", 1) || !supported("Meaning", 1)) return "Primer";
  return grade >= 5 &&
    supported("Meaning", 3) &&
    supported("Sentences", 3) &&
    supported("Argument", 3)
    ? "Cultivator"
    : "Reader";
}
export function dateKey(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}
export function addDays(date: string, days: number) {
  const d = new Date(date + "T12:00:00");
  d.setDate(d.getDate() + days);
  return dateKey(d);
}
export function reviewInterval(
  previous: number,
  rating: "again" | "help" | "remember",
) {
  return rating === "again"
    ? 1
    : rating === "help"
      ? Math.max(1, Math.round(previous * 1.3))
      : Math.max(3, Math.round(previous * 2.2));
}
export function award(
  events: Record<string, number>,
  id: string,
  amount: number,
) {
  return id in events ? events : { ...events, [id]: amount };
}
export function totalXp(events: Record<string, number>) {
  return Object.values(events).reduce((a, b) => a + b, 0);
}
export function loadState(): State {
  try {
    const raw = localStorage.getItem("literacy-garden-v1");
    if (!raw) return emptyState();
    const s = JSON.parse(raw);
    if (
      s.version !== 1 ||
      !Array.isArray(s.answers) ||
      typeof s.lessons !== "object" ||
      !Array.isArray(s.projects)
    )
      return emptyState();
    return { ...emptyState(), ...s };
  } catch {
    return emptyState();
  }
}
