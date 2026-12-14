import { books } from "./books.ts";
import { recommendationScore } from "./interests.ts";
import {
  blankPrimer,
  nextCourse,
  primerNext,
  sessionKey,
} from "./course-engine.ts";
import { dateKey } from "./logic.ts";
import {
  nextPhase,
  projectComplete,
  projectDate,
  projectSessions,
} from "./project-plans.ts";
import type { State, View } from "./types.ts";

export type DeskActivity = {
  slot: "learning" | "project" | "vocabulary";
  kind:
    | "primer"
    | "course"
    | "project"
    | "choose-project"
    | "vocabulary"
    | "choose-course";
  target: string;
  phase?: number;
  mode?: "lesson" | "return" | "support";
  track?: string;
  title: string;
  context: string;
  instruction: string;
  baseline: string;
};
export type DailyPlan = {
  date: string;
  activities: DeskActivity[];
  completed: { title: string; context: string }[];
};

function evidence(state: State, item: DeskActivity): string {
  if (item.kind === "primer")
    return String(state.primerWork?.[item.target]?.visits ?? 0);
  if (item.kind === "course") {
    const draft = state.courseWork?.[item.target.replace("~", ":")];
    if (item.mode === "return") return draft?.due ?? "";
    if (item.mode === "support")
      return draft?.supportReviewed && draft.flowStep === "done"
        ? "reviewed"
        : "";
    return draft?.completed ?? "";
  }
  if (item.kind === "project")
    return state.projects
      .find((p) => p.id === item.target)
      ?.completed.includes(String(item.phase))
      ? "complete"
      : "";
  if (item.kind === "choose-project")
    return state.projects
      .map((p) => p.id)
      .sort()
      .join("|");
  if (item.kind === "vocabulary") {
    const sessions = [
      ...(state.vocabularySessions ?? []),
      ...(state.vocabularySession ? [state.vocabularySession] : []),
    ];
    return sessions
      .filter((s) => s.status === "finished" && s.attempts.length > 0)
      .map((s) => s.id)
      .sort()
      .join("|");
  }
  return "";
}
function completedSince(state: State, item: DeskActivity) {
  const current = evidence(state, item);
  if (item.kind === "vocabulary" || item.kind === "choose-project") {
    const earlier = new Set(item.baseline.split("|"));
    return current.split("|").some((id) => id && !earlier.has(id));
  }
  if (item.kind === "primer") return Number(current) > Number(item.baseline);
  return !!current && current !== item.baseline;
}
function learning(state: State, today: string): DeskActivity {
  const track =
    state.activeTrack === "Vocabulary"
      ? (state.profile?.course ?? "Reader")
      : (state.activeTrack ?? state.profile?.course ?? "Primer");
  const base = { slot: "learning" as const, baseline: "", track };
  if (track === "Primer") {
    const next = primerNext(state, today);
    if (!state.primerWork?.[next.lesson.id]?.completed || next.review)
      return {
        ...base,
        kind: "primer",
        target: next.lesson.id,
        title: next.lesson.title,
        context: "Primer",
        instruction: next.lesson.focus,
        mode: next.review ? "return" : "lesson",
      };
  } else {
    const next = nextCourse(state, track, today);
    if (next) {
      const draft = state.courseWork?.[sessionKey(next.unit.id, next.index)];
      const mode = next.review
        ? draft?.due && draft.due <= today
          ? "return"
          : "support"
        : "lesson";
      return {
        ...base,
        kind: "course",
        target: `${next.unit.id}~${next.index}`,
        mode,
        title: next.unit.sessions[next.index].title,
        context: `${track} · ${next.unit.title}`,
        instruction:
          mode === "return"
            ? "Return to an earlier skill with a fresh response."
            : mode === "support"
              ? "Practice the part you identified in your self-review."
              : next.reason === "Continue your saved work"
                ? "Continue from your saved step. Your writing is waiting."
                : next.unit.sessions[next.index].task,
      };
    }
  }
  return {
    ...base,
    kind: "choose-course",
    target: track,
    title: "Choose your next course",
    context: track,
    instruction: "Explore another unit or revisit a skill.",
  };
}
function project(state: State): DeskActivity {
  const active = state.projects
    .filter((p) => !projectComplete(p))
    .sort((a, b) => projectDate(a).localeCompare(projectDate(b)));
  const current = active[0];
  if (current) {
    const phase = nextPhase(current),
      session = projectSessions(current)[phase];
    return {
      slot: "project",
      kind: "project",
      target: current.id,
      phase,
      title: session.title,
      context:
        books.find((b) => b.id === current.bookId)?.title ??
        "Your book project",
      instruction: session.reading,
      baseline: "",
    };
  }
  const grade = state.profile?.grade ?? 0;
  const candidates = books.filter((b) => b.minGrade <= Math.max(1, grade));
  const ranked = candidates
    .map((book, order) => ({
      book,
      order,
      score:
        (state.savedBooks?.includes(book.id) ? 100 : 0) +
        (state.reading?.[book.id] ? 50 : 0) +
        recommendationScore(book, state.profile) * 6 +
        Math.min(book.minGrade, grade) * 0.2 -
        (state.projects.some((p) => p.bookId === book.id) ? 200 : 0),
    }))
    .sort((a, b) => b.score - a.score || a.order - b.order);
  const book = ranked[0]?.book ?? books[0];
  return {
    slot: "project",
    kind: "choose-project",
    target: book.id,
    title: book.title,
    context: "Choose your next book project",
    instruction:
      "Choose a project direction. The reading plan is prepared for you.",
    baseline: "",
  };
}
function makeActivity(state: State, slot: DeskActivity["slot"], today: string) {
  const item: DeskActivity =
    slot === "learning"
      ? learning(state, today)
      : slot === "project"
        ? project(state)
        : {
            slot,
            kind: "vocabulary",
            target: "session",
            title:
              state.vocabularySession &&
              state.vocabularySession.status !== "finished"
                ? "Continue your word session"
                : "Practice your next set of words",
            context: "Vocabulary",
            instruction:
              "Written recall, word connections, and original sentences. Choose 5, 10, or 15 minutes.",
            baseline: "",
          };
  return { ...item, baseline: evidence(state, item) };
}
function validActivity(state: State, item: DeskActivity, today: string) {
  if (item.slot === "learning") {
    const draft = state.courseWork?.[item.target.replace("~", ":")];
    const recommended = learning(state, today);
    if (
      item.track === recommended.track &&
      item.mode === "support" &&
      draft?.completed &&
      ["support", "support-compare"].includes(draft.flowStep ?? "")
    )
      return true;
    return (
      item.track === recommended.track &&
      item.target === recommended.target &&
      item.mode === recommended.mode
    );
  }
  if (item.kind === "project")
    return state.projects.some((p) => p.id === item.target);
  return true;
}

/** Reconcile completion evidence; opening a page, XP and elapsed time never complete a task. */
export function reconcileDailyPlan(state: State, today = dateKey()): State {
  if (!state.diagnosed) return state;
  const previous = state.dailyPlan;
  const completed = previous?.date === today ? [...previous.completed] : [];
  const activities = (["learning", "project", "vocabulary"] as const).map(
    (slot) => {
      const item = previous?.activities.find((a) => a.slot === slot);
      if (item && completedSince(state, item)) {
        if (previous?.date === today)
          completed.push({ title: item.title, context: item.context });
        return makeActivity(state, slot, today);
      }
      if (
        !item ||
        !validActivity(state, item, today) ||
        item.kind === "choose-course"
      )
        return makeActivity(state, slot, today);
      // Refresh the next-word copy when a student starts a session elsewhere, keeping its completion baseline.
      if (slot === "vocabulary")
        return { ...makeActivity(state, slot, today), baseline: item.baseline };
      return item;
    },
  );
  const dailyPlan = { date: today, activities, completed };
  return JSON.stringify(dailyPlan) === JSON.stringify(previous)
    ? state
    : { ...state, dailyPlan };
}

export function openDeskActivity(
  state: State,
  item: DeskActivity,
): { state: State; view: View; id?: string } {
  if (item.kind === "primer") {
    const d = state.primerWork?.[item.target];
    if (d?.completed)
      state = {
        ...state,
        primerWork: {
          ...state.primerWork,
          [item.target]: {
            ...d,
            completed: undefined,
            flowStep: "teach:0",
            step: 0,
            item: 0,
            teachIndex: 0,
            spelling: "",
            spellDrafts: {},
            oralTaps: 0,
            roundStart: d.attempts.length,
            helpItems: [],
            heardItems: [],
            reading: undefined,
            readingHelp: false,
            checks: [],
          },
        },
      };
    else if (!d)
      state = {
        ...state,
        primerWork: { ...state.primerWork, [item.target]: blankPrimer() },
      };
    return { state, view: "lesson", id: item.target };
  }
  if (item.kind === "course") {
    const key = item.target.replace("~", ":"),
      d = state.courseWork?.[key];
    if (
      d?.completed &&
      item.mode !== "lesson" &&
      (d.flowStep === "done" || !d.flowStep)
    )
      state = {
        ...state,
        courseWork: {
          ...state.courseWork,
          [key]: {
            ...d,
            flowStep: item.mode === "return" ? "return" : "support",
            ...(item.mode === "return"
              ? { reviewRating: undefined }
              : { supportAssigned: true }),
          },
        },
      };
    return { state, view: "workshop", id: item.target };
  }
  if (item.kind === "project")
    return {
      state: {
        ...state,
        projects: state.projects.map((p) =>
          p.id === item.target
            ? { ...p, phase: item.phase ?? nextPhase(p) }
            : p,
        ),
      },
      view: "project",
      id: item.target,
    };
  if (item.kind === "choose-project")
    return { state, view: "library", id: `${item.target}?plan=1` };
  if (item.kind === "vocabulary")
    return { state, view: "vocabulary", id: "session" };
  return { state, view: "courses", id: item.target };
}
