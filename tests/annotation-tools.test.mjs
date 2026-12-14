import test from "node:test";
import assert from "node:assert/strict";
import {
  anchorRange,
  passageSegments,
  phraseRanges,
} from "../src/annotation-tools.ts";
const note = (text, start, end, kind = "margin") => ({
  id: String(start),
  kind,
  start,
  end,
  quote: text.slice(start, end),
  prefix: text.slice(Math.max(0, start - 32), start),
  suffix: text.slice(end, end + 32),
  note: "A question.",
});
test("annotations retain the selected occurrence in repeated text and overlapping highlights", () => {
  const text = "Mist, then mist. Mist again.";
  const a = note(text, 17, 21),
    b = { ...note(text, 17, 27, "highlight"), id: "overlap" };
  const parts = passageSegments(text, [a, b]);
  assert.equal(parts.map((p) => p.text).join(""), text);
  assert.deepEqual(
    parts.find((p) => p.start === 17).items.map((a) => a.id),
    ["17", "overlap"],
  );
  assert.equal(parts.find((p) => p.start === 0).items.length, 0);
  assert.deepEqual(
    phraseRanges(text, "Mist").map((r) => r.start),
    [0, 17],
  );
});
test("changed passages recover unique anchored quotations but do not invent missing anchors", () => {
  const text = "The windows reveal a mountain.";
  const a = note(text, 21, 29);
  const shifted = "A preface. " + text;
  assert.equal(anchorRange(shifted, a).start, 32);
  assert.equal(anchorRange("The windows reveal a river.", a), null);
  const ambiguous = {
    ...a,
    quote: "mountain",
    start: 99,
    end: 107,
    prefix: "missing",
    suffix: "missing",
  };
  assert.equal(anchorRange("mountain and mountain", ambiguous), null);
});
test("search and annotation ranges coexist without changing the source, including Unicode", () => {
  const text = "A 🌙 over the sea. A sea of mist.";
  const parts = passageSegments(text, [note(text, 2, 4, "highlight")], "sea");
  assert.equal(parts.map((p) => p.text).join(""), text);
  assert.equal(parts.filter((p) => p.found).length, 2);
  assert.equal(parts.find((p) => p.items.length).text, "🌙");
});
