import test from "node:test";
import assert from "node:assert/strict";
import { books } from "../src/books.ts";
import contexts from "../research/gutenberg/source-contexts.json" with { type: "json" };
const normalize = (text) =>
  text
    .replace(/[‘’]/g, String.fromCharCode(39))
    .replace(/[“”]/g, String.fromCharCode(34))
    .replaceAll("—", "--")
    .replaceAll("_", "")
    .replace(/\[Illustration[^\]]*\]/g, "")
    .replace(/\s+/g, " ")
    .trim();
test("literary quotations match bounded extracts from the recorded Gutenberg editions", () => {
  assert.equal(contexts.length, 100);
  for (const entry of contexts) {
    const book = books.find((b) => b.id === entry.id);
    assert.ok(
      normalize(entry.context).includes(normalize(book.excerpt)),
      `${entry.id}: quotation differs from source`,
    );
    assert.equal(Number(book.source.match(/epub\/(\d+)/)[1]), entry.edition);
    assert.equal(
      entry.source,
      `https://www.gutenberg.org/ebooks/${entry.edition}`,
    );
  }
});
test("scholarly formatting changes remain explicit in source evidence", () => {
  assert.match(
    contexts.find((e) => e.id === "tempest").normalization,
    /line numbers removed/,
  );
  assert.match(
    contexts.find((e) => e.id === "iliad").normalization,
    /footnote markers removed/,
  );
});
