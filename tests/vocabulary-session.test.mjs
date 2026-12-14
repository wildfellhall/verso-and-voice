import test from "node:test";
import assert from "node:assert/strict";
import { words } from "../src/content.ts";
import { emptyState } from "../src/logic.ts";
import {
  makeVocabularySession,
  sessionWords,
  tickVocabularySession,
  completeWordPrompt,
  sessionOptions,
} from "../src/vocabulary-session.ts";
const now = new Date("2026-12-14T12:00:00");
const state = () => ({
  ...emptyState(),
  profile: { name: "Mina", grade: 10, course: "Cultivator", interests: [] },
});
const review = {
  inference: "An earlier meaning.",
  associations: "An association.",
  parts: "A root.",
  sentence: "An earlier sentence.",
  due: "2026-12-13",
  interval: 10,
  count: 2,
  lastReviewed: "2026-12-03",
};
function begin(s = state()) {
  return {
    ...s,
    vocabularySession: makeVocabularySession(s, words, 5, "test", now),
  };
}
function answer(s, rating = "remember", supported = false) {
  return completeWordPrompt(
    {
      ...s,
      vocabularySession: {
        ...s.vocabularySession,
        response: "An independent written explanation.",
        revealed: true,
        rating,
        supported,
      },
    },
    words,
    now,
  );
}

test("session selection prioritizes due words at any level and respects placement for new words", () => {
  const s = state();
  s.words.lambent = { ...review };
  s.words.gather = { ...review, due: "2026-12-12" };
  for (const [duration, count] of [
    [5, 3],
    [10, 5],
    [15, 7],
  ]) {
    const selected = sessionWords(s, words, duration, "2026-12-14");
    assert.equal(selected.length, count);
    assert.equal(new Set(selected.map((w) => w.id)).size, count);
    assert.equal(selected[0].id, "gather");
    assert.equal(selected[1].id, "lambent");
  }
  s.vocabularyPlacement = {
    complete: "2026-12-14",
    band: 6,
    answers: [],
    writing: {},
  };
  s.profile.grade = 2;
  const rare = sessionWords({ ...s, words: {} }, words, 10, "2026-12-14");
  assert.ok(rare.every((w) => w.band === 6));
});
test("sets alternate words, include original usage and delayed recall, and keep recognition a minority", () => {
  const session = begin().vocabularySession;
  assert.equal(session.wordIds.length, 3);
  assert.equal(session.queue.filter((q) => q.kind === "recognize").length, 1);
  for (const id of session.wordIds) {
    const tasks = session.queue.filter((q) => q.wordId === id);
    assert.ok(tasks.some((q) => q.kind === "use"));
    assert.equal(tasks.at(-1).kind, "recall");
  }
  assert.ok(
    session.queue.every(
      (q, i) => i === 0 || q.wordId !== session.queue[i - 1].wordId,
    ),
  );
});
test("a supported answer returns after other words and cannot claim independent recall", () => {
  let s = begin();
  const first = s.vocabularySession.queue[0];
  s = answer(s, "remember", true);
  const session = s.vocabularySession;
  assert.equal(session.attempts[0].rating, "again");
  const retry = session.queue.findIndex(
    (q) => q.retry && q.wordId === first.wordId,
  );
  assert.ok(retry > 2);
  assert.ok(
    new Set(session.queue.slice(1, retry).map((q) => q.wordId)).size >= 2,
  );
  assert.equal(s.words[first.wordId].interval, 1);
});
test("repeated answers use one interval baseline and one participation award while retaining legacy drafts", () => {
  const initial = state();
  initial.words.lambent = { ...review };
  initial.wordDrafts = {
    lambent: {
      inference: "An unfinished old draft",
      associations: "",
      parts: "",
      sentence: "",
    },
  };
  let s = begin(initial);
  const session = s.vocabularySession;
  s.vocabularySession = {
    ...session,
    queue: [
      { id: "a", wordId: "lambent", kind: "recall" },
      { id: "b", wordId: "lambent", kind: "use" },
    ],
  };
  s = answer(s);
  assert.equal(s.words.lambent.interval, 22);
  assert.equal(s.words.lambent.count, 3);
  assert.equal(completeWordPrompt(s, words, now), s);
  // Individual practice completed while this session was paused must survive.
  s.words.lambent.count = 4;
  s = answer(s);
  assert.equal(s.words.lambent.interval, 22);
  assert.equal(s.words.lambent.count, 4);
  assert.equal(
    Object.values(s.xpEvents).reduce((a, b) => a + b, 0),
    10,
  );
  assert.equal(s.wordDrafts.lambent.inference, "An unfinished old draft");
  assert.equal(s.words.lambent.parts, "A root.");
  assert.equal(initial.words.lambent.interval, 10);
});
test("correct recognition alone does not increase a review interval or award writing XP", () => {
  const s = begin({ ...state(), words: { lambent: { ...review } } });
  const prompt = { id: "meaning", wordId: "lambent", kind: "recognize" };
  const word = words.find((w) => w.id === "lambent");
  s.vocabularySession = {
    ...s.vocabularySession,
    queue: [prompt],
    revealed: true,
    choice: sessionOptions(word, prompt).answer,
  };
  const result = completeWordPrompt(s, words, now);
  assert.equal(result.words.lambent.interval, 10);
  assert.equal(result.words.lambent.due, review.due);
  assert.equal(result.words.lambent.count, 2);
  assert.deepEqual(result.xpEvents, {});
});
test("time expires without submitting or replacing a draft, and paused time never decreases", () => {
  const s = begin();
  const before = {
    ...s.vocabularySession,
    remainingMs: 1000,
    response: "A sentence still being written.",
  };
  const expired = tickVocabularySession(before, 1500);
  assert.equal(expired.status, "paused");
  assert.equal(expired.pauseReason, "time");
  assert.equal(expired.remainingMs, 0);
  assert.equal(expired.response, before.response);
  assert.equal(expired.cursor, 0);
  assert.equal(expired.attempts.length, 0);
  assert.equal(tickVocabularySession(expired, 60000), expired);
  const finished = answer({ ...s, vocabularySession: expired });
  assert.equal(finished.vocabularySession.status, "finished");
  assert.equal(finished.vocabularySession.attempts.length, 1);
});
