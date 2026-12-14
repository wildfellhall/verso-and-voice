import { books } from "./books.ts";
import { primerLessons } from "./primer-data.ts";
import { courseUnits } from "./course-units.ts";
import { addDays, dateKey } from "./logic.ts";
import type { State } from "./types.ts";
import type { LearningTrack } from "./learning-types.ts";
import type {
  CourseUnit,
  PrimerDraft,
  SessionDraft,
  SpellingAttempt,
} from "./course-types.ts";
export const blankPrimer = (): PrimerDraft => ({
  step: 0,
  item: 0,
  spelling: "",
  attempts: [],
  writing: "",
  reflection: "",
  checks: [],
  visits: 0,
  roundStart: 0,
});
export const blankSession = (): SessionDraft => ({
  response: "",
  revision: "",
  transfer: "",
  reflection: "",
  ratings: {},
  reviewResponse: "",
  supportResponse: "",
});
export const sessionKey = (unit: string, index: number) => `${unit}:${index}`;
export function checkSpelling(
  word: string,
  response: string,
  supported = false,
  date = new Date().toISOString(),
): SpellingAttempt {
  return {
    word,
    response,
    correct: word.toLowerCase() === response.trim().toLowerCase(),
    supported,
    date,
  };
}
export function primerReady(id: string, draft: PrimerDraft) {
  const lesson = primerLessons.find((l) => l.id === id);
  if (!lesson) return false;
  const round = draft.attempts.slice(draft.roundStart ?? 0);
  return (
    lesson.transfer.every((word) => {
      const a = round.find((a) => a.word.toLowerCase() === word.toLowerCase());
      return a?.correct && !a.supported;
    }) &&
    draft.reading === "independent" &&
    !draft.readingHelp &&
    !!draft.writing.trim() &&
    draft.checks.length === 2
  );
}
export function primerNext(state: State, today = dateKey()) {
  const active = primerLessons.find((l) => {
    const d = state.primerWork?.[l.id];
    return (
      d && !d.completed && (d.step > 0 || d.attempts.length > 0 || d.writing)
    );
  });
  if (active)
    return {
      lesson: active,
      reason: "Continue your saved lesson",
      review: false,
    };
  const review = primerLessons.find((l) => {
    const d = state.primerWork?.[l.id];
    return d?.completed && d.due && d.due <= today;
  });
  if (review)
    return {
      lesson: review,
      reason: primerReady(review.id, state.primerWork![review.id])
        ? "Return to an earlier pattern"
        : "Extra practice from your last attempt",
      review: true,
    };
  const next =
    primerLessons.find((l) => !state.primerWork?.[l.id]?.completed) ??
    primerLessons.at(-1)!;
  return {
    lesson: next,
    reason: "Your next sound and spelling lesson",
    review: false,
  };
}
export function finishPrimer(
  id: string,
  draft: PrimerDraft,
  today = dateKey(),
): PrimerDraft {
  return {
    ...draft,
    completed: new Date().toISOString(),
    visits: draft.visits + 1,
    due: addDays(
      today,
      primerReady(id, draft) ? Math.min(14, 3 * (draft.visits + 1)) : 1,
    ),
  };
}
export const unitsFor = (track: LearningTrack) =>
  courseUnits.filter((u) => u.track === track);
export function needsSupport(
  state: State,
  unit: CourseUnit,
  draft?: SessionDraft,
) {
  if (draft && Object.values(draft.ratings).some((x) => x !== "independent"))
    return true;
  const relevant = state.answers
    .filter((a) => a.skill === unit.diagnosticSkill)
    .slice(-3);
  return relevant.length >= 2 && relevant.filter((a) => !a.correct).length >= 2;
}
export function sessionReady(draft: SessionDraft, criteria: string[]) {
  return (
    !!draft.response.trim() &&
    !!draft.revision.trim() &&
    !!draft.transfer.trim() &&
    !!draft.reflection.trim() &&
    criteria.every((c) => draft.ratings[c] === "independent")
  );
}
export function nextCourse(
  state: State,
  track: LearningTrack,
  today = dateKey(),
) {
  const units = unitsFor(track).filter(
    (u) =>
      u.minGrade <=
      Math.max(state.profile?.grade ?? 0, track === "Reader" ? 3 : 0),
  );
  // A saved draft always outranks a recommendation. Explanations keep the selection inspectable.
  for (const u of units) {
    const index = u.sessions.findIndex((_, i) => {
      const d = state.courseWork?.[sessionKey(u.id, i)];
      return d && !d.completed && (d.response || d.revision || d.transfer);
    });
    if (index >= 0)
      return {
        unit: u,
        index,
        reason: "Continue your saved work",
        review: false,
      };
  }
  for (const u of units) {
    const index = u.sessions.findIndex((_, i) => {
      const d = state.courseWork?.[sessionKey(u.id, i)];
      return d?.completed && d.due && d.due <= today;
    });
    if (index >= 0)
      return {
        unit: u,
        index,
        reason: "A spaced return to an earlier skill",
        review: true,
      };
  }
  for (const u of units) {
    const index = u.sessions.findIndex((session, i) => {
      const d = state.courseWork?.[sessionKey(u.id, i)];
      return (
        d?.completed &&
        !d.supportReviewed &&
        session.review.some(
          (c) => d.ratings[c] && d.ratings[c] !== "independent",
        )
      );
    });
    if (index >= 0)
      return {
        unit: u,
        index,
        reason: "Focused practice from your self-review",
        review: true,
      };
  }
  // Keep a multi-lesson unit coherent once begun; within that unit support changes by skill.
  for (const u of units) {
    if (
      u.sessions.some(
        (_, i) => state.courseWork?.[sessionKey(u.id, i)]?.completed,
      )
    ) {
      const index = u.sessions.findIndex(
        (_, i) => !state.courseWork?.[sessionKey(u.id, i)]?.completed,
      );
      if (index >= 0)
        return {
          unit: u,
          index,
          reason: "Build on the previous lesson",
          review: false,
        };
    }
  }
  const scored = units
    .map((u, order) => ({
      unit: u,
      order,
      priority:
        state.answers.filter((a) => a.skill === u.diagnosticSkill && !a.correct)
          .length *
          4 +
        u.books.reduce((n, id) => {
          const b = books.find((b) => b.id === id);
          return (
            n +
            (b
              ? [...b.interests, ...(b.topics ?? [])].filter((topic) =>
                  state.profile?.interests.includes(topic),
                ).length
              : 0)
          );
        }, 0),
    }))
    .sort((a, b) => b.priority - a.priority || a.order - b.order);
  for (const { unit } of scored) {
    const index = unit.sessions.findIndex(
      (_, i) => !state.courseWork?.[sessionKey(unit.id, i)]?.completed,
    );
    if (index >= 0)
      return {
        unit,
        index,
        reason: needsSupport(state, unit)
          ? `Practice selected from your ${unit.diagnosticSkill.toLowerCase()} check-in`
          : "Begin a new unit",
        review: false,
      };
  }
  return undefined;
}
export function spellingHint(expected: string, actual: string) {
  const clean = actual.trim().toLowerCase(),
    target = expected.toLowerCase();
  if (clean === target)
    return "Your spelling matches. Read the whole word once more.";
  const index = [...target].findIndex((c, i) => clean[i] !== c);
  return clean.length > target.length && index === -1
    ? "You have extra letters at the end. Listen again and check the ending."
    : `Listen again. Check ${index === 0 ? "the beginning" : index === target.length - 1 ? "the ending" : "the middle"} of your word. Say it slowly, then try again.`;
}
