import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { books } from "../src/books.ts";

const normalize = (text) =>
  text.replaceAll("_", "").replace(/\s+/g, " ").trim();
test("expanded literary quotations match the recorded Gutenberg editions", () => {
  const register = JSON.parse(
    readFileSync(
      new URL("../research/gutenberg/selection-register.json", import.meta.url),
      "utf8",
    ),
  );
  for (const entry of register) {
    const book = books.find((b) => b.id === entry.id);
    const id = entry.source.match(/epub\/(\d+)\//)[1];
    const original = readFileSync(
      new URL(`../research/gutenberg/${id}.txt`, import.meta.url),
      "utf8",
    );
    assert.ok(
      normalize(original).includes(normalize(book.excerpt)),
      `${entry.title}: quotation differs from source`,
    );
  }
});

test("new previews preserve Gutenberg wording, including explicitly normalized scholarly marks", () => {
  const entries = JSON.parse(
    readFileSync(
      new URL(
        "../research/gutenberg/expanded-selection-register.json",
        import.meta.url,
      ),
      "utf8",
    ),
  );
  for (const entry of entries) {
    const book = books.find((b) => b.id === entry.id);
    const pg = entry.source.match(/epub\/(\d+)\//)[1];
    let source = readFileSync(
      new URL(`../research/gutenberg/${pg}.txt`, import.meta.url),
      "utf8",
    );
    if (entry.id === "tempest")
      source = source.replace(/[ \t]+\d+[ \t]*\r?\n/g, "\n");
    if (entry.id === "iliad") source = source.replace(/\[\d+\]/g, "");
    assert.ok(normalize(source).includes(normalize(book.excerpt)), entry.title);
  }
});
