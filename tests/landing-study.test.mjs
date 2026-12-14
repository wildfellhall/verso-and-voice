import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

// Node's JSON import attributes differ from Vite's; use a stripped data import
// to exercise the actual pure helpers without duplicating their implementation.
const reading = JSON.parse(readFileSync("src/landing-reading.json", "utf8"));
const { stripTypeScriptTypes } = await import("node:module");
let code = readFileSync("src/landing-study.ts", "utf8").replace(
  'import reading from "./landing-reading.json";',
  `const reading = ${JSON.stringify(reading)};`,
);
code = stripTypeScriptTypes(code);
const { sourcePhrase, passageParts } = await import(
  `data:text/javascript;base64,${Buffer.from(code).toString("base64")}`
);

test("Udolpho landing quotation matches inspected source context and names the correct chapter", () => {
  const source = JSON.parse(
    readFileSync("research/gutenberg/landing-udolpho-register.json", "utf8"),
  );
  assert.ok(
    source.sourceContext.replace(/\s+/g, " ").includes(reading.passage),
  );
  assert.equal(reading.location, "Volume II, Chapter V");
  assert.equal(reading.source, "https://www.gutenberg.org/ebooks/3268");
  assert.ok(reading.passage.includes("almost expected"));
});
test("freely chosen evidence keeps source wording and rejects text outside the excerpt", () => {
  assert.equal(
    sourcePhrase("SOVEREIGN   of the scene"),
    "sovereign of the scene",
  );
  assert.equal(sourcePhrase("a dragon on the tower"), null);
  assert.equal(sourcePhrase(""), null);
  assert.equal(sourcePhrase("x".repeat(241)), null);
});
test("overlapping evidence highlights preserve the entire original passage", () => {
  const parts = passageParts([
    "sovereign of the scene",
    "the scene, and to frown",
    "almost expected",
  ]);
  assert.equal(parts.map((p) => p.text).join(""), reading.passage);
  assert.equal(parts.filter((p) => p.marked).length, 2);
  assert.equal(
    parts.filter((p) => p.marked)[0].text,
    "sovereign of the scene, and to frown",
  );
});
