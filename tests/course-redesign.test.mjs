import test from "node:test";
import assert from "node:assert/strict";
import { primerLessons } from "../src/primer-data.ts";
import { courseUnits } from "../src/course-units.ts";
import {
  blankPrimer,
  blankSession,
  checkSpelling,
  finishPrimer,
  primerReady,
  primerNext,
  nextCourse,
  needsSupport,
  sessionReady,
} from "../src/course-engine.ts";
import { emptyState } from "../src/logic.ts";
import { books } from "../src/books.ts";
test("cumulative sequence reserves transfer words and resolves all unit source references", () => {
  assert.equal(primerLessons.length, 40);
  for (const l of primerLessons) {
    assert.equal(l.transfer.length, 2);
    assert.ok(l.instruction && l.oral && l.passage && l.compose);
    for (const word of l.transfer)
      assert.ok(
        ![...l.model, ...l.spell, ...l.chain].includes(word),
        `${l.id}: ${word} already modeled`,
      );
  }
  assert.equal(
    courseUnits
      .filter((u) => u.track === "Reader")
      .reduce((n, u) => n + u.sessions.length, 0),
    48,
  );
  assert.equal(
    courseUnits
      .filter((u) => u.track === "Cultivator")
      .reduce((n, u) => n + u.sessions.length, 0),
    48,
  );
  assert.equal(
    courseUnits
      .filter((u) => u.track === "Vocabulary")
      .reduce((n, u) => n + u.sessions.length, 0),
    35,
  );
  for (const u of courseUnits) {
    for (const id of u.books) assert.ok(books.some((b) => b.id === id));
    assert.equal(
      new Set(u.sessions.map((s) => s.task)).size,
      u.sessions.length,
    );
  }
});
test("a corrected or revealed transfer spelling is practice, not an independent first attempt", () => {
  const l = primerLessons[0],
    d = {
      ...blankPrimer(),
      reading: "independent",
      writing: "Sam sat.",
      checks: ["one", "two"],
      attempts: l.transfer.map((w) => checkSpelling(w, w)),
    };
  assert.ok(primerReady(l.id, d));
  assert.equal(
    primerReady(l.id, {
      ...d,
      attempts: [checkSpelling("at", "ta"), ...d.attempts],
    }),
    false,
  );
  assert.equal(
    primerReady(l.id, {
      ...d,
      attempts: [checkSpelling("at", "at", true), ...d.attempts],
    }),
    false,
  );
  assert.equal(primerReady(l.id, { ...d, readingHelp: true }), false);
  assert.equal(checkSpelling("Sam", "  SAM ").correct, true);
});
test("missed patterns return tomorrow; successful transfer returns later; old attempts remain", () => {
  const d = {
    ...blankPrimer(),
    reading: "again",
    attempts: [checkSpelling("at", "ta")],
  };
  const saved = finishPrimer("p-01", d, "2026-12-13");
  assert.equal(saved.due, "2026-12-14");
  const s = { ...emptyState(), primerWork: { "p-01": saved } };
  assert.equal(primerNext(s, "2026-12-13").lesson.id, "p-02");
  assert.equal(primerNext(s, "2026-12-14").lesson.id, "p-01");
  const retry = {
    ...saved,
    completed: undefined,
    roundStart: 1,
    attempts: [
      ...saved.attempts,
      checkSpelling("at", "at"),
      checkSpelling("Sam", "Sam"),
    ],
    reading: "independent",
    writing: "Sam sat.",
    checks: ["one", "two"],
  };
  assert.ok(primerReady("p-01", retry));
  assert.equal(retry.attempts[0].response, "ta");
  assert.equal(finishPrimer("p-01", retry, "2026-12-14").due, "2026-12-20");
});
test("saved work outranks diagnostic recommendations and unit continuation stays coherent", () => {
  const s = {
    ...emptyState(),
    profile: { grade: 5, name: "Test", interests: [], course: "Reader" },
    answers: [0, 1, 2].map((n) => ({
      questionId: String(n),
      skill: "Argument",
      band: 2,
      selected: 0,
      correct: false,
    })),
  };
  assert.equal(nextCourse(s, "Reader").unit.diagnosticSkill, "Argument");
  s.courseWork = {
    "r-poetry:2": { ...blankSession(), response: "A saved poem" },
  };
  assert.equal(nextCourse(s, "Reader").unit.id, "r-poetry");
  assert.equal(nextCourse(s, "Reader").index, 2);
  s.courseWork = {
    "r-poetry:0": {
      ...blankSession(),
      completed: "2026-12-13",
      due: "2026-12-20",
    },
  };
  assert.equal(nextCourse(s, "Reader", "2026-12-14").index, 1);
  assert.equal(nextCourse(s, "Reader", "2026-12-20").index, 0);
});
test("targeted support follows the learner’s strand and rubric without grading agreement", () => {
  const u = courseUnits[0],
    s = {
      ...emptyState(),
      answers: [1, 2].map((n) => ({
        questionId: String(n),
        skill: "Meaning",
        band: 1,
        selected: 0,
        correct: false,
      })),
    };
  assert.ok(needsSupport(s, u));
  const d = {
    ...blankSession(),
    response: "Claim",
    revision: "Revised claim",
    transfer: "New evidence",
    reflection: "A reason",
    ratings: Object.fromEntries(
      u.sessions[0].review.map((c) => [c, "independent"]),
    ),
  };
  assert.ok(sessionReady(d, u.sessions[0].review));
  d.ratings[u.sessions[0].review[0]] = "again";
  assert.equal(sessionReady(d, u.sessions[0].review), false);
  assert.ok(needsSupport(emptyState(), u, d));
});
test("a younger advanced reader has an open inquiry unit without mature assigned texts", () => {
  const s = {
    ...emptyState(),
    profile: { name: "Test", grade: 5, course: "Cultivator", interests: [] },
  };
  const next = nextCourse(s, "Cultivator");
  assert.ok(next);
  assert.equal(next.unit.id, "c-inquiry");
  assert.ok(
    next.unit.books.every((id) => books.find((b) => b.id === id).minGrade <= 5),
  );
});
test("an unresolved rubric inserts focused practice before advancing, with later lessons available", () => {
  const u = courseUnits[0],
    d = {
      ...blankSession(),
      completed: "2026-12-13",
      due: "2026-12-14",
      ratings: { [u.sessions[0].review[0]]: "again" },
    };
  const s = {
    ...emptyState(),
    profile: { name: "Test", grade: 3, course: "Reader", interests: [] },
    courseWork: { "r-cause:0": d },
  };
  assert.equal(
    nextCourse(s, "Reader", "2026-12-13").reason,
    "Focused practice from your self-review",
  );
  d.supportReviewed = true;
  assert.equal(nextCourse(s, "Reader", "2026-12-13").index, 1);
});
