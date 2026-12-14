import contexts from "../research/gutenberg/source-contexts.json" with { type: "json" };
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { books } from "../src/books.ts";
import {
  stages,
  evidence,
  trackStages,
  blankStage,
  saveStageReview,
  reviewReady,
  reviewedCount,
  nextStage,
} from "../src/curriculum.ts";
import { emptyState, award } from "../src/logic.ts";
import {
  specificInterests,
  topicsFor,
  matchedInterests,
  recommendationScore,
} from "../src/interests.ts";
import {
  readingSections,
  matchingSections,
  clampSection,
} from "../src/reader.ts";
const readyDraft = (stage) => ({
  ...blankStage(),
  response: "Independent first response",
  transfer: "Independent transfer",
  reflection: "Evidence from both tasks",
  ratings: Object.fromEntries(stage.criteria.map((c) => [c.id, "independent"])),
});

test("advancement requires two responses, reflection, independent evidence, and preceding reviews; XP cannot substitute", () => {
  const state = emptyState(),
    [first, second] = trackStages("Primer");
  state.xpEvents = award({}, "participation", 9999);
  assert.equal(reviewedCount(state, "Primer"), 0);
  const draft = readyDraft(first);
  for (const key of ["response", "transfer", "reflection"])
    assert.equal(reviewReady(first, { ...draft, [key]: " " }), false, key);
  assert.equal(reviewReady(first, { ...draft, mode: "supported" }), false);
  assert.equal(
    reviewReady(first, {
      ...draft,
      ratings: { ...draft.ratings, [first.criteria[0].id]: "supported" },
    }),
    false,
  );
  assert.equal(reviewReady(first, { ...draft, mode: "paper" }), true);
  state.curriculumReviews = {
    [second.id]: saveStageReview(second, readyDraft(second), "2026-12-13"),
  };
  assert.equal(reviewedCount(state, "Primer"), 0);
  assert.equal(nextStage(state, "Primer").id, first.id);
  state.curriculumReviews[first.id] = saveStageReview(
    first,
    draft,
    "2026-12-13",
  );
  draft.ratings[first.criteria[0].id] = "working";
  assert.equal(
    state.curriculumReviews[first.id].ratings[first.criteria[0].id],
    "independent",
    "saved reviews retain their own evidence",
  );
  assert.equal(reviewedCount(state, "Primer"), 2);
  assert.equal(nextStage(state, "Primer").id, trackStages("Primer")[2].id);
});
test("curriculum source references and prerequisites resolve without cycles", () => {
  assert.equal(stages.length, 16);
  assert.equal(new Set(stages.map((s) => s.id)).size, 16);
  for (const stage of stages) {
    for (const source of stage.sources)
      assert.ok(evidence[source], `${stage.id}: ${source}`);
    for (const id of [
      ...stage.books,
      stage.readingBook,
      stage.secondBook,
    ].filter(Boolean))
      assert.ok(
        books.some((b) => b.id === id),
        `${stage.id}: ${id}`,
      );
    const seen = new Set([stage.id]);
    let current = stage;
    while (current.prerequisite) {
      assert.ok(!seen.has(current.prerequisite));
      seen.add(current.prerequisite);
      current = stages.find((s) => s.id === current.prerequisite);
      assert.equal(current?.track, stage.track);
    }
  }
});
test("specific interests distinguish books and preserve older broad preferences", () => {
  assert.equal(new Set(specificInterests).size, 54);
  const birdBook = books.find((b) => b.id === "burgess-birds"),
    novel = books.find((b) => b.id === "pride");
  const profile = {
    name: "Reader",
    grade: 9,
    course: "Reader",
    interests: ["Birds"],
  };
  assert.deepEqual(matchedInterests(birdBook, profile), ["Birds"]);
  assert.ok(
    recommendationScore(birdBook, profile) >
      recommendationScore(novel, profile),
  );
  for (const b of books)
    for (const topic of topicsFor(b))
      assert.ok(specificInterests.includes(topic), `${b.id}: ${topic}`);
  const legacy = books.find((b) => b.interests.length);
  assert.ok(
    recommendationScore(legacy, { ...profile, interests: legacy.interests }) >
      0,
  );
});
test("all 36 added quotations match the retained source after documented formatting changes", () => {
  const added = JSON.parse(readFileSync("src/learning-books.json", "utf8"));
  const normalize = (s) =>
    s
      .replace(/[‘’]/g, String.fromCharCode(39))
      .replace(/[“”]/g, String.fromCharCode(34))
      .replaceAll("—", "--")
      .replaceAll("_", "")
      .replace(/\[Illustration[^\]]*\]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  for (const book of added) {
    const pg = book.source.match(/epub\/(\d+)/)[1];
    const record = contexts.find((entry) => entry.edition === Number(pg));
    const raw = [record.context, ...(record.priorContexts ?? [])].join("\n");
    assert.ok(normalize(raw).includes(normalize(book.excerpt)), book.id);
  }
});
test("full-text reader retains body wording, preserves verse lines, searches, and clamps saved places", () => {
  const text =
    "Notice\n*** START OF THE PROJECT GUTENBERG EBOOK EXAMPLE ***\nTitle\n\nA sentence with\na wrapped line.\n\nA second paragraph.\n*** END OF THE PROJECT GUTENBERG EBOOK EXAMPLE ***\nLicense";
  assert.deepEqual(readingSections(text), [
    "Title\n\nA sentence with a wrapped line.\n\nA second paragraph.",
  ]);
  assert.ok(readingSections(text, true)[0].includes("with\na wrapped"));
  assert.deepEqual(
    matchingSections(readingSections(text), " WITH A WRAPPED "),
    [0],
  );
  assert.deepEqual(
    matchingSections(["first", "second", "FIRST AGAIN"], "first"),
    [0, 2],
  );
  assert.deepEqual(matchingSections(["test"], ""), []);
  assert.equal(clampSection(999, 3), 2);
  assert.equal(clampSection(-1, 3), 0);
  assert.equal(clampSection(NaN, 0), 0);
  // Large deterministic input exercises pagination without bundling a novel.
  const original =
      "*** START OF THE PROJECT GUTENBERG EBOOK TEST FIXTURE ***\n" +
      Array.from(
        { length: 180 },
        (_, i) =>
          `Paragraph ${i}. ` +
          "A deliberately wrapped\nline for pagination. ".repeat(110),
      ).join("\n\n") +
      "\n*** END OF THE PROJECT GUTENBERG EBOOK TEST FIXTURE ***\n",
    sections = readingSections(original);
  assert.ok(sections.length > 100);
  assert.equal(
    sections.join(" ").replace(/\s+/g, " ").trim(),
    original
      .split(/\*\*\*\s*START OF[^\n]*\n/)[1]
      .split(/\*\*\*\s*END OF/)[0]
      .replace(/\s+/g, " ")
      .trim(),
  );
});
test("source provenance keeps archive checksums and Gutenberg boundary notices", () => {
  assert.equal(contexts.length, 100);
  for (const entry of contexts) {
    assert.match(entry.archiveSha256, /^[0-9a-f]{64}$/);
    assert.ok(entry.archiveBytes > Buffer.byteLength(entry.context));
    assert.match(entry.startMarker, /START OF.*GUTENBERG/);
    assert.match(entry.endMarker, /END OF.*GUTENBERG/);
    assert.ok(entry.location);
  }
});
