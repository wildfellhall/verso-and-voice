import entries from "./word-expansion.json" with { type: "json" };
import type { Word } from "./types";

// Each contrast was selected editorially for this particular context. Resolve
// meanings by word ID to keep the studied sense and diagnostic choice in sync.
const meanings = new Map(entries.map((entry) => [entry.word, entry.meaning]));
export const expandedWords: Word[] = entries.map(({ contrasts, ...entry }) => ({
  ...entry,
  id: entry.word,
  topic: entry.topic as Word["topic"],
  minGrade: [0, 2, 4, 6, 8, 9, 10][entry.band],
  maxGrade: 12,
  distractors: contrasts.map((word) => meanings.get(word)!),
}));
