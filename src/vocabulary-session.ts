import type { State, Word, WordReview } from "./types.ts";
import {
  vocabularyStartingWords,
  vocabularyOptions,
} from "./vocabulary-placement.ts";
import { addDays, award, dateKey, reviewInterval } from "./logic.ts";

export type SessionMinutes = 5 | 10 | 15;
export type RecallRating = "again" | "help" | "remember";
export type WordPromptKind =
  "infer" | "recall" | "use" | "connect" | "parts" | "recognize";
export interface WordPrompt {
  id: string;
  wordId: string;
  kind: WordPromptKind;
  retry?: boolean;
}
export interface WordAttempt extends WordPrompt {
  response: string;
  choice?: number;
  correct?: boolean;
  rating: RecallRating;
  supported: boolean;
  at: string;
}
export interface VocabularySession {
  id: string;
  minutes: SessionMinutes;
  totalMs: number;
  remainingMs: number;
  status: "running" | "paused" | "finished";
  pauseReason?: "manual" | "away" | "time";
  started: string;
  ended?: string;
  wordIds: string[];
  queue: WordPrompt[];
  cursor: number;
  response: string;
  choice?: number;
  supported: boolean;
  revealed: boolean;
  rating?: RecallRating;
  attempts: WordAttempt[];
  baseline: Record<string, WordReview>;
}

export function sessionWords(
  state: State,
  bank: Word[],
  minutes: SessionMinutes,
  today = dateKey(),
) {
  const limit = minutes === 5 ? 3 : minutes === 10 ? 5 : 7;
  const due = bank
    .filter((w) => state.words[w.id]?.due <= today)
    .sort((a, b) => state.words[a.id].due.localeCompare(state.words[b.id].due));
  const starting = vocabularyStartingWords(state, bank);
  const fresh = starting.filter((w) => !state.words[w.id]);
  const recent = new Set(state.vocabularySession?.wordIds ?? []);
  // Preserve diagnostic priorities, rotating away from a just-finished set.
  const freshOrder = [
    ...fresh.filter((w) => !recent.has(w.id)),
    ...fresh.filter((w) => recent.has(w.id)),
  ];
  const chosen: Word[] = [];
  const add = (word?: Word) => {
    if (word && !chosen.some((w) => w.id === word.id)) chosen.push(word);
  };
  while (chosen.length < limit && (due.length || freshOrder.length)) {
    add(due.shift() ?? freshOrder.shift());
    if (chosen.length < limit && chosen.length % 3 === 2)
      add(freshOrder.shift());
  }
  // If all reviews are current, offer an optional early return at this level.
  for (const word of [...starting].sort((a, b) =>
    (state.words[a.id]?.due ?? "").localeCompare(state.words[b.id]?.due ?? ""),
  )) {
    if (chosen.length >= limit) break;
    add(word);
  }
  return chosen;
}

export function makeVocabularySession(
  state: State,
  bank: Word[],
  minutes: SessionMinutes,
  id: string,
  now = new Date(),
): VocabularySession {
  const selected = sessionWords(state, bank, minutes, dateKey(now));
  const wordIds = selected.map((w) => w.id);
  let ordinal = 0;
  const prompt = (wordId: string, kind: WordPromptKind): WordPrompt => ({
    id: `${id}:${ordinal++}`,
    wordId,
    kind,
  });
  const queue = [
    ...selected.map((w) =>
      prompt(w.id, state.words[w.id] ? "recall" : "infer"),
    ),
    ...selected.map((w) => prompt(w.id, "use")),
    ...selected.map((w, i) =>
      prompt(
        w.id,
        i % 3 === 0 && w.distractors?.length === 3
          ? "recognize"
          : i % 3 === 2 && (state.profile?.grade ?? 0) >= 3
            ? "parts"
            : "connect",
      ),
    ),
    ...selected.map((w) => prompt(w.id, "recall")),
  ];
  return {
    id,
    minutes,
    totalMs: minutes * 60000,
    remainingMs: minutes * 60000,
    status: "running",
    started: now.toISOString(),
    wordIds,
    queue,
    cursor: 0,
    response: "",
    supported: false,
    revealed: false,
    attempts: [],
    baseline: Object.fromEntries(
      wordIds
        .filter((id) => state.words[id])
        .map((id) => [id, { ...state.words[id] }]),
    ),
  };
}

export function tickVocabularySession(
  session: VocabularySession,
  elapsedMs: number,
): VocabularySession {
  if (session.status !== "running") return session;
  const remainingMs = Math.max(0, session.remainingMs - Math.max(0, elapsedMs));
  return {
    ...session,
    remainingMs,
    ...(remainingMs === 0
      ? { status: "paused" as const, pauseReason: "time" as const }
      : {}),
  };
}

export function sessionOptions(word: Word, prompt: WordPrompt) {
  const { options, answer } = vocabularyOptions(word);
  const shift =
    [...prompt.id].reduce((n, c) => n + c.charCodeAt(0), 0) % options.length;
  return {
    options: [...options.slice(shift), ...options.slice(0, shift)],
    answer: (answer - shift + options.length) % options.length,
  };
}
const ratingValue = { again: 0, help: 1, remember: 2 };
function weakest(ratings: RecallRating[]): RecallRating {
  return ratings.reduce(
    (a, b) => (ratingValue[a] < ratingValue[b] ? a : b),
    "remember",
  );
}

export function completeWordPrompt(
  state: State,
  bank: Word[],
  now = new Date(),
): State {
  const session = state.vocabularySession;
  const item = session?.queue[session.cursor];
  const word = bank.find((w) => w.id === item?.wordId);
  if (
    !session ||
    session.status === "finished" ||
    !session.revealed ||
    !item ||
    !word ||
    session.attempts.some((a) => a.id === item.id)
  )
    return state;
  const recognition = item.kind === "recognize";
  if (!recognition && !session.rating) return state;
  const correct = recognition
    ? session.choice === sessionOptions(word, item).answer
    : undefined;
  const rating: RecallRating =
    session.supported || correct === false
      ? "again"
      : recognition
        ? "remember"
        : session.rating!;
  const attempt: WordAttempt = {
    ...item,
    response: session.response,
    choice: session.choice,
    correct,
    rating,
    supported: session.supported,
    at: now.toISOString(),
  };
  const attempts = [...session.attempts, attempt];
  const queue = [...session.queue];
  // Retry after at least two other words, never drill an immediate identical answer.
  if (
    rating !== "remember" &&
    attempts.filter((a) => a.wordId === word.id && a.retry).length < 2
  ) {
    const intervening = new Set<string>();
    let insert = -1;
    for (let i = session.cursor + 1; i < queue.length; i++) {
      if (queue[i].wordId !== word.id) intervening.add(queue[i].wordId);
      if (intervening.size >= 2 && queue[i + 1]?.wordId !== word.id) {
        insert = i + 1;
        break;
      }
    }
    const alreadyPending = queue
      .slice(session.cursor + 1)
      .some((p) => p.wordId === word.id && p.retry);
    if (insert >= 0 && !alreadyPending)
      queue.splice(insert, 0, {
        id: `${item.id}:return`,
        wordId: word.id,
        kind: "recall",
        retry: true,
      });
  }
  const today = dateKey(now);
  const previous = state.words[word.id];
  const baseline = session.baseline[word.id];
  const wordAttempts = attempts.filter((a) => a.wordId === word.id);
  const written = wordAttempts.filter((a) => a.kind !== "recognize");
  // Correct recognition alone cannot lengthen a review interval. Within-session
  // repeats use the same starting interval rather than multiplying it each time.
  const independent = written.filter(
    (a) => a.kind === "recall" || a.kind === "use",
  );
  const evidence = [
    ...independent.map((a) => a.rating),
    ...wordAttempts.filter((a) => a.rating !== "remember").map((a) => a.rating),
  ];
  const interval = evidence.length
    ? reviewInterval(baseline?.interval ?? 1, weakest(evidence))
    : (baseline?.interval ?? 1);
  const lastText = (kind: WordPromptKind) =>
    wordAttempts.filter((a) => a.kind === kind && a.response.trim()).at(-1)
      ?.response;
  const review: WordReview = {
    inference:
      lastText("infer") ?? lastText("recall") ?? previous?.inference ?? "",
    associations: lastText("connect") ?? previous?.associations ?? "",
    parts: lastText("parts") ?? previous?.parts ?? "",
    sentence: lastText("use") ?? previous?.sentence ?? "",
    due: evidence.length || !baseline ? addDays(today, interval) : baseline.due,
    interval,
    count:
      (previous?.count ?? 0) +
      (!recognition &&
      !session.attempts.some(
        (a) => a.wordId === word.id && a.kind !== "recognize",
      )
        ? 1
        : 0),
    lastReviewed: written.length ? today : (baseline?.lastReviewed ?? today),
  };
  const done = session.cursor + 1 >= queue.length || session.remainingMs === 0;
  return {
    ...state,
    vocabularySession: {
      ...session,
      queue,
      cursor: session.cursor + 1,
      attempts,
      response: "",
      choice: undefined,
      supported: false,
      revealed: false,
      rating: undefined,
      ...(done ? { status: "finished", ended: now.toISOString() } : {}),
    },
    words: { ...state.words, [word.id]: review },
    xpEvents:
      !recognition && session.response.trim()
        ? award(state.xpEvents, `word-${word.id}-${today}`, 10)
        : state.xpEvents,
  };
}

export const wordPromptLabels: Record<WordPromptKind, string> = {
  infer: "Meaning in context",
  recall: "Recall the meaning",
  use: "Use the word",
  connect: "Word connections",
  parts: "Word parts",
  recognize: "Quick meaning check",
};
