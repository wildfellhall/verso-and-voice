import test from "node:test";
import assert from "node:assert/strict";
import { emptyState, addDays } from "../src/logic.ts";
import { blankSession, blankPrimer } from "../src/course-engine.ts";
import { reconcileDailyPlan, openDeskActivity } from "../src/daily-plan.ts";
import { plansFor, planWithDirection } from "../src/project-plans.ts";
import { books } from "../src/books.ts";
const today = "2026-12-14";
const learner = (course = "Reader") => ({
  ...emptyState(),
  diagnosed: true,
  profile: { name: "Robin", grade: 10, course, interests: [] },
});
const sync = (s) => reconcileDailyPlan(s, today);
const item = (s, slot) => s.dailyPlan.activities.find((a) => a.slot === slot);

test("three stable activities rotate independently on completion, never on XP or draft changes", () => {
  let s = sync(learner());
  const original = structuredClone(s.dailyPlan.activities),
    a = original[0],
    key = a.target.replace("~", ":");
  assert.equal(original.length, 3);
  s = sync({
    ...s,
    xpEvents: { arbitrary: 999 },
    courseWork: {
      [key]: {
        ...blankSession(),
        response: "Still working",
        flowStep: "respond",
      },
    },
  });
  assert.deepEqual(s.dailyPlan.activities, original);
  s = sync({
    ...s,
    courseWork: {
      [key]: {
        ...s.courseWork[key],
        completed: today,
        due: addDays(today, 3),
        flowStep: "done",
      },
    },
  });
  assert.notEqual(item(s, "learning").target, a.target);
  assert.deepEqual(s.dailyPlan.activities.slice(1), original.slice(1));
  assert.equal(s.dailyPlan.completed.length, 1);
  assert.strictEqual(sync(s), s);
  assert.deepEqual(s.xpEvents, { arbitrary: 999 });
  const tomorrow = reconcileDailyPlan(s, addDays(today, 1));
  assert.equal(tomorrow.dailyPlan.completed.length, 0);
  assert.deepEqual(tomorrow.dailyPlan.activities, s.dailyPlan.activities);
});
test("book setup becomes the first reading session and completing it advances only the project slot", () => {
  let s = sync(learner());
  const pick = item(s, "project");
  assert.equal(pick.kind, "choose-project");
  assert.match(openDeskActivity(s, pick).id, /\?plan=1$/);
  const plan = plansFor(books.find((b) => b.id === pick.target))[0];
  const p = {
    id: "p",
    bookId: pick.target,
    plan,
    format: "curated",
    start: today,
    pace: 1,
    phase: 0,
    responses: {},
    reflections: {},
    completed: [],
  };
  s = sync({ ...s, projects: [p] });
  assert.equal(item(s, "project").phase, 0);
  s = sync({ ...s, projects: [{ ...p, completed: ["0"], phase: 1 }] });
  assert.equal(item(s, "project").phase, 1);
  assert.equal(s.dailyPlan.completed.length, 2);
  assert.equal(
    openDeskActivity(
      { ...s, projects: [{ ...s.projects[0], phase: 0 }] },
      item(s, "project"),
    ).state.projects[0].phase,
    1,
  );
  s = sync({ ...s, projects: [] });
  assert.equal(item(s, "project").kind, "choose-project");
});
test("Primer review reopens instruction with old attempts intact and rotates after a new visit", () => {
  let s = learner("Primer");
  s.primerWork = {
    "p-01": {
      ...blankPrimer(),
      completed: today,
      due: today,
      visits: 1,
      flowStep: "done",
      writing: "Saved sentence",
      attempts: [{ word: "mat", correct: false, supported: false }],
    },
  };
  s = sync(s);
  const a = item(s, "learning");
  assert.equal(a.mode, "return");
  const opened = openDeskActivity(s, a).state;
  assert.equal(opened.primerWork["p-01"].flowStep, "teach:0");
  assert.equal(opened.primerWork["p-01"].roundStart, 1);
  assert.equal(opened.primerWork["p-01"].writing, "Saved sentence");
  s = sync({
    ...opened,
    primerWork: {
      "p-01": {
        ...opened.primerWork["p-01"],
        completed: today,
        visits: 2,
        due: addDays(today, 3),
        flowStep: "done",
      },
    },
  });
  assert.equal(item(s, "learning").target, "p-02");
  assert.equal(s.dailyPlan.completed.length, 1);
});
test("spaced course review opens the return step, preserves the original work and does not complete until review is saved", () => {
  let s = sync(learner());
  const target = item(s, "learning").target,
    key = target.replace("~", ":");
  delete s.dailyPlan;
  s.courseWork = {
    [key]: {
      ...blankSession(),
      completed: "earlier",
      due: today,
      flowStep: "done",
      response: "First response",
      reviewRating: "independent",
    },
  };
  s = sync(s);
  const a = item(s, "learning");
  assert.equal(a.mode, "return");
  s = sync(openDeskActivity(s, a).state);
  assert.equal(s.courseWork[key].flowStep, "return");
  assert.equal(s.courseWork[key].response, "First response");
  assert.equal(s.courseWork[key].reviewRating, undefined);
  assert.equal(s.dailyPlan.completed.length, 0);
  s = sync({
    ...s,
    courseWork: {
      [key]: { ...s.courseWork[key], flowStep: "done", due: addDays(today, 7) },
    },
  });
  assert.equal(s.dailyPlan.completed.length, 1);
  assert.notEqual(item(s, "learning").target, target);
});
test("vocabulary only rotates after a finished session containing actual attempts", () => {
  let s = sync(learner());
  s = sync({
    ...s,
    vocabularySession: { id: "empty", status: "finished", attempts: [] },
  });
  assert.equal(s.dailyPlan.completed.length, 0);
  s = sync({
    ...s,
    vocabularySession: {
      id: "work",
      status: "running",
      attempts: [{ wordId: "sprout" }],
    },
  });
  assert.equal(s.dailyPlan.completed.length, 0);
  s = sync({
    ...s,
    vocabularySession: { ...s.vocabularySession, status: "finished" },
  });
  assert.equal(s.dailyPlan.completed.length, 1);
  s = sync({
    ...s,
    vocabularySessions: [s.vocabularySession],
    vocabularySession: { id: "next", status: "paused", attempts: [] },
  });
  assert.equal(s.dailyPlan.completed.length, 1);
});
test("chosen projects build through book-specific reading milestones without modifying saved plans", () => {
  for (const id of [
    "peter",
    "alice",
    "udolpho",
    "gulliver",
    "republic",
    "hamlet",
  ]) {
    const original = plansFor(books.find((b) => b.id === id))[0],
      snapshot = JSON.stringify(original);
    const developed = planWithDirection(original, 1),
      choice = developed.sessions.at(-2).activities[1];
    assert.ok(choice.audience);
    for (const stage of developed.sessions.slice(0, -2)) {
      assert.ok(stage.projectPreparation);
      assert.match(
        stage.activities[2].title,
        new RegExp(choice.title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")),
      );
      assert.ok(stage.activities[2].prompt.includes(stage.projectPreparation));
    }
    assert.equal(JSON.stringify(original), snapshot);
    assert.deepEqual(planWithDirection(developed, 1), developed);
  }
});
test("reopening a finished word session and removing projects never creates false completions", () => {
  let s = sync({
    ...learner(),
    vocabularySession: {
      id: "earlier",
      status: "finished",
      attempts: [{ wordId: "sprout" }],
    },
  });
  s = sync({
    ...s,
    vocabularySession: { ...s.vocabularySession, status: "running" },
  });
  assert.equal(s.dailyPlan.completed.length, 0);
  s = sync({
    ...s,
    vocabularySession: { ...s.vocabularySession, status: "finished" },
  });
  assert.equal(s.dailyPlan.completed.length, 0);
});
test("focused practice remains on the desk until the final Continue, even after checking its review box", () => {
  let s = sync(learner());
  const target = item(s, "learning").target,
    key = target.replace("~", ":");
  delete s.dailyPlan;
  s.courseWork = {
    [key]: {
      ...blankSession(),
      completed: "earlier",
      due: addDays(today, 1),
      ratings: { "I put the important events in a useful order.": "again" },
      flowStep: "support",
    },
  };
  s = sync(s);
  const a = item(s, "learning");
  assert.equal(a.mode, "support");
  s = sync({
    ...s,
    courseWork: {
      [key]: {
        ...s.courseWork[key],
        supportReviewed: true,
        flowStep: "support-compare",
      },
    },
  });
  assert.equal(item(s, "learning").mode, "support");
  assert.equal(s.dailyPlan.completed.length, 0);
  s = sync({
    ...s,
    courseWork: { [key]: { ...s.courseWork[key], flowStep: "done" } },
  });
  assert.equal(s.dailyPlan.completed.length, 1);
});
