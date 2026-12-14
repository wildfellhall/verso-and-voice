import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { books } from "../src/books.ts";
import added from "../src/balanced-books.json" with { type: "json" };
import options from "../src/project-options.json" with { type: "json" };
import { plansFor, projectSessions } from "../src/project-plans.ts";
import { rareWords } from "../src/rare-vocabulary.ts";
import { words } from "../src/content.ts";
import {
  nextVocabularyWord,
  vocabularyOptions,
} from "../src/vocabulary-placement.ts";
const clean = (s) =>
  s
    .replace(/\[Illustration[^\]]*\]/g, "")
    .replace(/\[\d+\]/g, "")
    .replaceAll("_", "")
    .replace(/\s+/g, " ")
    .trim();
test("balanced additions retain exact inspected excerpts, rights metadata, and all thirteen genres without storing complete books", () => {
  const records = JSON.parse(
    readFileSync("research/gutenberg/balanced-source-inspection.json", "utf8"),
  );
  assert.equal(added.length, 36);
  assert.equal(new Set(added.map((b) => b.genre)).size, 13);
  assert.equal(added.filter((b) => b.minGrade <= 4).length, 12);
  assert.ok(added.filter((b) => b.minGrade >= 9).length >= 11);
  assert.equal(
    new Set(books.map((b) => b.source.match(/(?:ebooks|epub)\/(\d+)/)[1])).size,
    150,
  );
  for (const b of added) {
    const r = records.find((x) => x.key === b.id);
    assert.equal(r.metadata.copyright, false, b.id);
    assert.equal(r.metadata.readable, true, b.id);
    assert.ok(r.metadata.languages.includes("en"), b.id);
    assert.equal(b.source, r.metadata.source, b.id);
    const excerpts = [
      r.head,
      ...r.snippets.map((s) => s.text),
      ...(r.supplements ?? []).map((s) => s.text),
    ];
    assert.ok(clean(excerpts.join("\n")).includes(clean(b.excerpt)), b.id);
    assert.ok(excerpts.join("").length < r.length, b.id);
  }
});
test("new final choices are book-specific and cannot replace a saved project snapshot", () => {
  const ids = [...added.map((b) => b.id), ...Object.keys(options)];
  const prompts = new Set();
  for (const id of ids) {
    const plan = plansFor(books.find((b) => b.id === id))[0],
      final = plan.sessions.at(-2);
    assert.equal(final.activities.length, 3, id);
    assert.equal(new Set(final.activities.map((a) => a.title)).size, 3, id);
    if (options[id])
      assert.ok(
        final.activities.every((a) => a.audience),
        id,
      );
    assert.equal(final.prompt, final.activities[0].prompt, id);
    for (const a of final.activities) {
      assert.ok(!prompts.has(a.prompt), id);
      prompts.add(a.prompt);
    }
  }
  const saved = {
    bookId: "udolpho",
    plan: {
      mode: "unit",
      title: "My saved plan",
      scope: "Saved scope",
      sessions: [
        {
          title: "Original task",
          reading: "My chosen reading",
          source: "https://www.gutenberg.org/ebooks/3268",
          prompt: "Saved prompt",
          day: 0,
          comparison: "Saved reflection",
          activities: [
            { title: "Original choice", prompt: "My original prompt" },
            { title: "My alternate choice", prompt: "Keep this prompt" },
          ],
        },
      ],
    },
    activities: ["1"],
    responses: { 0: "My writing" },
    completed: [],
  };
  assert.deepEqual(projectSessions(saved), saved.plan.sessions);
  assert.equal(
    projectSessions(saved)[0].activities[Number(saved.activities[0])].prompt,
    "Keep this prompt",
  );
  assert.equal(saved.responses[0], "My writing");
});
test("all new challenge words are reachable in rotating placement without losing earlier word identities", () => {
  const reached = new Set();
  for (let attempt = 0; attempt < 40; attempt++) {
    const answers = [];
    while (true) {
      const w = nextVocabularyWord(12, answers, words, attempt);
      if (!w) break;
      reached.add(w.id);
      answers.push({
        wordId: w.id,
        band: w.band,
        correct: true,
        selected: vocabularyOptions(w).answer,
      });
    }
  }
  for (const w of rareWords.filter((w) => w.band === 6))
    assert.ok(reached.has(w.id), w.id);
  for (const id of ["sprout", "shelter", "gather", "quiddity", "anacoluthon"])
    assert.ok(
      words.some((w) => w.id === id),
      id,
    );
});
