import test from "node:test";
import assert from "node:assert/strict";
import { words } from "../src/content.ts";
import { emptyState } from "../src/logic.ts";
import {
  nextVocabularyWord,
  vocabularyOptions,
  vocabularyWritingWords,
  vocabularyTarget,
  finishVocabularyBand,
  vocabularyStartingWords,
} from "../src/vocabulary-placement.ts";
function run(grade, decide, attempt = 0) {
  const answers = [];
  while (true) {
    const w = nextVocabularyWord(grade, answers, words, attempt);
    if (!w) break;
    const correct = decide(w, answers);
    answers.push({
      wordId: w.id,
      band: w.band,
      selected: correct ? vocabularyOptions(w).answer : -1,
      correct,
    });
    assert.ok(answers.length <= 24);
  }
  return { answers, writing: {} };
}
test("expanded vocabulary retains foundations and provides source-linked challenge words with distinct choices", () => {
  assert.equal(words.length, 272);
  assert.equal(new Set(words.map((w) => w.id)).size, 272);
  for (let b = 0; b < 7; b++)
    assert.equal(
      words.filter((w) => w.band === b).length,
      [32, 32, 32, 32, 40, 48, 56][b],
    );
  for (const w of words) {
    const { options, answer } = vocabularyOptions(w);
    assert.equal(options.length, 4);
    assert.equal(new Set(options).size, 4);
    assert.equal(options[answer], w.meaning);
    assert.ok(w.context.toLowerCase().includes(w.word));
    assert.ok(
      [
        "www.merriam-webster.com",
        "dictionary.cambridge.org",
        "plato.stanford.edu",
      ].includes(new URL(w.source).hostname),
    );
    assert.ok(w.parts && w.example);
  }
});
test("all starting grades can reach rare words, and unknown answers stop at foundations", () => {
  for (let grade = 0; grade <= 12; grade++) {
    const high = run(grade, () => true),
      low = run(grade, () => false);
    assert.equal(vocabularyTarget(grade, high.answers), 6);
    assert.equal(vocabularyTarget(grade, low.answers), 0);
    for (const p of [high, low]) {
      assert.ok(p.answers.length >= 6 && p.answers.length <= 24);
      assert.equal(
        new Set(p.answers.map((a) => a.wordId)).size,
        p.answers.length,
      );
      assert.equal(vocabularyWritingWords(grade, p, words).length, 3);
    }
  }
});
test("mixed responses settle without an arbitrary grade floor or ceiling", () => {
  for (let grade = 0; grade <= 12; grade++) {
    const p = run(grade, (w, a) => a.length % 2 === 0);
    assert.equal(p.answers.length, 6);
    assert.ok(new Set(p.answers.map((a) => a.band)).size === 1);
  }
});
test("productive self-review can add support, while grade and XP cannot override it", () => {
  const p = run(0, () => true);
  for (const w of vocabularyWritingWords(0, p, words))
    p.writing[w.id] = {
      response: "My original response",
      mode: "independent",
      rating: "practice",
    };
  assert.equal(finishVocabularyBand(0, p, words), 5);
  for (const w of vocabularyWritingWords(0, p, words))
    p.writing[w.id].rating = "independent";
  assert.equal(finishVocabularyBand(0, p, words), 6);
});
test("starting words retain earlier reviews, missed words and productive practice needs", () => {
  const p = run(12, (w) => w.band < 4);
  p.complete = "2026-12-13";
  p.band = 4;
  p.writing.quiddity = {
    response: "Not sure",
    mode: "independent",
    rating: "practice",
  };
  const state = {
    ...emptyState(),
    profile: { name: "A", grade: 12, interests: [] },
    words: { sprout: { due: "2026-12-14" } },
    vocabularyPlacement: p,
  };
  const list = vocabularyStartingWords(state, words).map((w) => w.id);
  assert.ok(list.includes("sprout") && list.includes("quiddity"));
  for (const a of p.answers.filter((a) => !a.correct && a.band <= 5))
    assert.ok(list.includes(a.wordId));
  assert.equal(state.words.sprout.due, "2026-12-14");
});
test("resuming uses exactly the same question and retakes rotate the finite bank", () => {
  const p = run(8, () => true);
  const partial = p.answers.slice(0, 5);
  assert.equal(
    nextVocabularyWord(8, partial, words).id,
    nextVocabularyWord(8, JSON.parse(JSON.stringify(partial)), words).id,
  );
  assert.notEqual(
    nextVocabularyWord(8, [], words, 0).id,
    nextVocabularyWord(8, [], words, 1).id,
  );
});

test("supported explanations cannot become independent evidence through a rating alone", () => {
  const p = run(11, () => true);
  for (const w of vocabularyWritingWords(11, p, words))
    p.writing[w.id] = {
      response: "With help",
      mode: "supported",
      rating: "independent",
    };
  assert.equal(finishVocabularyBand(11, p, words), 5);
});
test("practice keeps the completed placement while a vocabulary retake is unfinished", () => {
  const p = run(11, () => true);
  p.complete = "2026-12-13";
  p.band = 6;
  const state = {
    ...emptyState(),
    profile: { name: "A", grade: 0, interests: [] },
    vocabularyPlacement: { answers: [], writing: {} },
    vocabularyHistory: [p],
  };
  const list = vocabularyStartingWords(state, words);
  assert.ok(list.some((w) => w.id === "quiddity"));
  assert.ok(list.every((w) => w.band === 6));
});

test("expanded subjects include elementary descriptions and specialized philosophy with reviewed contrasts", async () => {
  const { expandedWords } = await import("../src/word-expansion.ts");
  const { default: sourceReview } = await import(
    "../research/diagnostics/word-expansion-sources.json",
    { with: { type: "json" } }
  );
  const checked = new Set([
    ...sourceReview.cambridgeDirectInspection,
    ...sourceReview.merriamWebsterWebInspection,
    ...Object.keys(sourceReview.stanfordEncyclopediaInspection),
  ]);
  assert.equal(expandedWords.length, 168);
  for (const w of expandedWords) {
    assert.ok(checked.has(w.id), w.id);
    assert.ok(w.topic);
  }
  assert.ok(
    expandedWords.filter((w) => w.topic === "Literary description").length >=
      80,
  );
  assert.ok(words.every((w) => !!w.topic));
  for (const id of [
    "bright",
    "wistful",
    "empirical",
    "lapidary",
    "epistemic",
    "haecceity",
    "supervenience",
  ])
    assert.ok(
      words.some((w) => w.id === id),
      id,
    );
});
