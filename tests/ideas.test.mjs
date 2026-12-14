import contexts from "../research/gutenberg/source-contexts.json" with { type: "json" };
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { books, genres } from "../src/books.ts";
import {
  topicsFor,
  recommendationScore,
  specificInterests,
} from "../src/interests.ts";
import { plansFor, projectSessions } from "../src/project-plans.ts";
const added = JSON.parse(readFileSync("src/ideas-books.json", "utf8"));
const source = JSON.parse(
  readFileSync("research/gutenberg/ideas-source-inspection.json", "utf8"),
);
const norm = (s) => s.replace(/\s+/g, " ").trim();
test("new literary selections preserve inspected wording and distinguish source status from editorial guidance", () => {
  assert.equal(added.length, 14);
  for (const book of added) {
    const record = source.find((r) => r.key === book.id);
    assert.equal(record.metadata.copyright, false, book.id);
    assert.ok(record.metadata.languages.includes("en"));
    assert.ok(norm(record.selection).includes(norm(book.excerpt)), book.id);
    assert.ok(book.source.includes(`/epub/${record.id}/`));
    assert.ok(book.minGrade >= 8, book.id);
    assert.ok(genres.includes(book.genre));
    assert.ok(book.location.length && book.note.length);
    assert.ok(!existsSync(`public/texts/${record.id}.txt`));
    assert.ok(!existsSync(`research/gutenberg/${record.id}.txt`));
  }
  const gulliver = books.find((b) => b.id === "gulliver");
  assert.ok(
    norm(contexts.find((entry) => entry.edition === 829).context).includes(
      norm(gulliver.excerpt),
    ),
  );
  assert.equal(gulliver.genre, "Satire");
});
test("philosophical and political interests recommend across perspectives and keep old interest values", () => {
  assert.equal(new Set(specificInterests).size, 54);
  for (const title of [
    "Philosophy & ethics",
    "Gothic & suspense",
    "Power & authority",
    "Liberty & rights",
    "Satire & irony",
  ])
    assert.ok(specificInterests.includes(title));
  const p = {
    name: "Reader",
    grade: 11,
    course: "Cultivator",
    interests: ["Power & authority"],
  };
  const choices = [
    "leviathan",
    "social-contract",
    "the-prince",
    "republic",
  ].map((id) => books.find((b) => b.id === id));
  for (const b of choices) {
    assert.ok(topicsFor(b).includes("Power & authority"));
    assert.ok(
      recommendationScore(b, p) >
        recommendationScore(
          books.find((x) => x.id === "peter"),
          p,
        ),
    );
  }
  for (const b of books)
    for (const topic of topicsFor(b))
      assert.ok(specificInterests.includes(topic), `${b.id}: ${topic}`);
});
test("Udolpho spans all four volumes, selected philosophical units state their scope, and saved plans survive curatorial revision", () => {
  const udolpho = plansFor(books.find((b) => b.id === "udolpho"))[0];
  for (const volume of ["I", "II", "III", "IV"])
    assert.ok(
      udolpho.sessions.some((s) => s.reading.startsWith(`Volume ${volume},`)),
    );
  assert.equal(udolpho.sessions.length, 10);
  assert.equal(udolpho.sessions.at(-1).day, 80);
  const republic = plansFor(books.find((b) => b.id === "republic"))[0];
  assert.match(republic.scope, /Selected Books/);
  assert.ok(republic.sessions.some((s) => s.reading === "Book VII"));
  const old = {
    mode: "passage",
    title: "Earlier Gulliver plan",
    scope: "Selected passage",
    sessions: [
      {
        title: "Saved activity",
        reading: "Part I, Chapter I",
        prompt: "My earlier prompt",
        activities: [],
        comparison: "",
        source: "",
        day: 0,
      },
    ],
  };
  assert.deepEqual(
    projectSessions({ bookId: "gulliver", plan: old }),
    old.sessions,
  );
});
