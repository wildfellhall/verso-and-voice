import test from "node:test";
import assert from "node:assert/strict";
import { books } from "../src/books.ts";
import {
  plansFor,
  projectComplete,
  completedCount,
  nextPhase,
  projectDate,
  projectSessions,
  suggestedDates,
  validDate,
  validSchedule,
} from "../src/project-plans.ts";
const project = (bookId, mode = "unit") => ({
  id: "test",
  bookId,
  plan: plansFor(books.find((b) => b.id === bookId)).find(
    (p) => p.mode === mode,
  ),
  format: "curated",
  start: "2026-12-20",
  pace: 1,
  phase: 0,
  responses: {},
  reflections: {},
  completed: [],
});
test("a long reading unit stays active after four sessions and completes at its own length", () => {
  const p = project("moby-dick");
  p.completed = ["0", "1", "2", "3"];
  assert.equal(projectSessions(p).length, 9);
  assert.equal(projectComplete(p), false);
  assert.equal(nextPhase(p), 4);
  p.completed = projectSessions(p).map((_, i) => String(i));
  assert.equal(projectComplete(p), true);
  assert.equal(completedCount(p), 9);
  p.completed.push("0", "999");
  assert.equal(completedCount(p), 9);
});
test("book-specific dates cross calendar boundaries and edits override defaults", () => {
  const p = project("garden");
  const dates = suggestedDates(p.plan, "2026-12-20");
  assert.equal(dates[0], "2026-12-23");
  assert.equal(dates.at(-1), "2027-01-12");
  p.sessionDates = dates;
  p.sessionDates[0] = "2026-12-25";
  assert.equal(projectDate(p, 0), "2026-12-25");
  assert.equal(validSchedule(dates, 7), true);
  assert.equal(validSchedule([...dates].reverse(), 7), false);
  assert.equal(validDate("2027-02-29"), false);
  assert.equal(validDate("2028-02-29"), true);
  assert.equal(validDate("2026-13-01"), false);
});
test("legacy four-session projects retain their original progress and date semantics", () => {
  const p = {
    id: "legacy",
    bookId: "garden",
    format: "art",
    start: "2026-12-20",
    pace: 2,
    phase: 2,
    completed: ["0", "1"],
    responses: { 0: "My old writing" },
    reflections: {},
  };
  assert.equal(projectSessions(p).length, 4);
  assert.equal(projectSessions(p)[0].title, "Read & notice");
  assert.equal(projectDate(p, 2), "2026-12-24");
  assert.equal(projectComplete(p), false);
  assert.equal(nextPhase(p), 2);
  p.completed.push("2", "3");
  assert.equal(projectComplete(p), true);
  assert.equal(p.responses["0"], "My old writing");
});
test("every catalog work has two complete, independently scheduled plans", () => {
  assert.equal(books.length, 150);
  assert.equal(new Set(books.map((b) => b.id)).size, books.length);
  const unitTitles = new Set();
  for (const book of books) {
    const plans = plansFor(book);
    assert.deepEqual(
      plans.map((p) => p.mode),
      ["unit", "passage"],
      book.id,
    );
    unitTitles.add(plans[0].title);
    assert.equal(plans[1].sessions.length, 4, book.id);
    for (const plan of plans) {
      assert.ok(
        validSchedule(suggestedDates(plan, "2026-12-20"), plan.sessions.length),
        book.id,
      );
      for (const session of plan.sessions) {
        for (const field of ["title", "reading", "prompt", "comparison"])
          assert.ok(session[field].trim().length > 0, `${book.id}: ${field}`);
        assert.equal(session.source, book.source);
        assert.ok(session.activities.length >= 2);
        assert.ok(session.activities.every((a) => a.title && a.prompt));
      }
    }
  }
  assert.equal(unitTitles.size, books.length);
});
