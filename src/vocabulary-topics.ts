import type { Word } from "./types";
// Editorial subject groupings, not estimates of frequency or reading level.
const everyday = new Set(
  "sprout shelter gather wander sturdy gentle patient curious fragile reluctant generous".split(
    " ",
  ),
);
const academic = new Set(
  "observe predict transform perspective synthesis contrast consequence infer imply ambiguous credible qualify equivocal obfuscate prevaricate assiduous punctilious perspicacious enervate circumlocution".split(
    " ",
  ),
);
const rhetoric = new Set(
  "aporia apophasis catachresis anacoluthon prolepsis synecdoche metonymy chiasmus zeugma litotes anaphora epistrophe asyndeton polysyndeton aposiopesis ekphrasis prosopopoeia encomium jeremiad logomachy bathos".split(
    " ",
  ),
);
const philosophy = new Set("quiddity liminal supererogatory".split(" "));
export function wordTopic(word: Word): NonNullable<Word["topic"]> {
  if (word.topic) return word.topic;
  if (everyday.has(word.id)) return "Everyday";
  if (academic.has(word.id)) return "Academic";
  if (rhetoric.has(word.id)) return "Rhetoric";
  if (philosophy.has(word.id)) return "Philosophy";
  return "Literary description";
}
