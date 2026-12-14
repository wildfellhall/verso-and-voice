import test from "node:test";
import assert from "node:assert/strict";
import {
  addDays,
  award,
  strandBand,
  diagnosticSkills,
  dateKey,
  initialBand,
  nextQuestion,
  reviewInterval,
  suggestedCourse,
  totalXp,
} from "../src/logic.ts";
import { questions } from "../src/questions.ts";

function run(grade, correct) {
  const answers = [];
  while (answers.length < 30) {
    const q = nextQuestion(grade, answers, questions);
    assert.ok(q);
    answers.push({
      questionId: q.id,
      selected: correct ? q.answer : -1,
      correct,
      band: q.band,
      skill: q.skill,
    });
  }
  return answers;
}
test("advanced beginners receive harder probes without an older-content course assignment", () => {
  const answers = run(0, true);
  assert.equal(initialBand(0), 0);
  assert.ok(answers.some((a) => a.band >= 4));
  assert.equal(new Set(answers.map((a) => a.questionId)).size, 30);
  assert.equal(suggestedCourse(0, answers), "Reader");
  assert.equal(nextQuestion(0, answers, questions), undefined);
});
test("older learners can receive foundational probes and support without a grade floor", () => {
  const answers = run(12, false);
  assert.ok(answers.some((a) => a.band === 0));
  assert.equal(suggestedCourse(12, answers), "Primer");
  assert.equal(new Set(answers.map((a) => a.questionId)).size, 30);
});
test("difficulty responds within a strand without borrowing success from another", () => {
  const answers = [
    { correct: true, band: 4, skill: "Vocabulary" },
    { correct: false, band: 4, skill: "Words" },
  ];
  assert.equal(strandBand(10, answers, "Words"), 3);
  assert.equal(strandBand(10, answers, "Vocabulary"), 5);
  assert.equal(strandBand(10, answers, "Meaning"), 4);
});
test("every starting grade has nonrepeating paths with coverage of all six domains", () => {
  for (let g = 0; g <= 12; g++) {
    for (const correct of [true, false]) {
      const a = run(g, correct);
      assert.equal(new Set(a.map((x) => x.skill)).size, 6);
      assert.equal(new Set(a.map((x) => x.questionId)).size, 30);
    }
  }
});
test("XP is awarded once for a learning event even after revision", () => {
  let events = award({}, "lesson-sounds", 30);
  events = award(events, "lesson-sounds", 30);
  events = award(events, "word-sprout-2026-12-13", 10);
  assert.equal(totalXp(events), 40);
});
test("review dates cross month boundaries and intervals reflect recall", () => {
  assert.equal(addDays("2026-12-30", 3), "2027-01-02");
  assert.equal(addDays("2028-02-28", 1), "2028-02-29");
  assert.equal(reviewInterval(10, "again"), 1);
  assert.equal(reviewInterval(10, "help"), 13);
  assert.equal(reviewInterval(10, "remember"), 22);
  assert.equal(dateKey(new Date(2026, 11, 13, 23)), "2026-12-13");
});
test("all pilot questions have valid keys and unique identifiers", () => {
  assert.equal(new Set(questions.map((q) => q.id)).size, questions.length);
  for (const q of questions) {
    assert.ok(q.answer >= 0 && q.answer < q.options.length);
    assert.ok(q.explanation.length > 10);
  }
});

test("optional extension has one more probe per strand and retains unique questions", () => {
  for (const grade of [0, 5, 12]) {
    const answers = run(grade, true);
    for (let i = 0; i < 6; i++) {
      const q = nextQuestion(grade, answers, questions, true);
      assert.ok(q);
      answers.push({
        ...q,
        questionId: q.id,
        selected: q.answer,
        correct: true,
      });
    }
    assert.equal(new Set(answers.map((a) => a.questionId)).size, 36);
    for (const skill of diagnosticSkills)
      assert.equal(answers.filter((a) => a.skill === skill).length, 6);
    assert.equal(nextQuestion(grade, answers, questions, true), undefined);
  }
});
test("legacy partial sessions rebalance coverage and all old IDs remain reviewable", () => {
  const old = questions
    .filter((q) => !q.id.startsWith("extended-"))
    .slice(0, 12)
    .map((q) => ({ ...q, questionId: q.id, selected: -1, correct: false }));
  while (old.length < 30) {
    const q = nextQuestion(3, old, questions);
    assert.ok(q);
    old.push({ ...q, questionId: q.id, selected: -1, correct: false });
  }
  for (const skill of diagnosticSkills)
    assert.equal(old.filter((a) => a.skill === skill).length, 5);
  assert.equal(
    questions.filter((q) => !q.id.startsWith("extended-")).length,
    40,
  );
});
test("single-strand success cannot override foundational reading needs", () => {
  const answers = run(12, false).map((a) => ({
    ...a,
    correct: a.skill === "Vocabulary",
    band: a.skill === "Vocabulary" ? 6 : a.band,
  }));
  assert.equal(suggestedCourse(12, answers), "Primer");
});
