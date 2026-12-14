import reading from "./landing-reading.json";
import type { LandingStudyDraft } from "./types";

export { reading };
export const emptyStudy = (): LandingStudyDraft => ({
  evidence: [],
  interpretation: "",
  revision: "",
  step: 0,
});

export function sourcePhrase(candidate: string): string | null {
  const phrase = candidate.replace(/\s+/g, " ").trim();
  if (phrase.length < 3 || phrase.length > 240) return null;
  const at = reading.passage.toLowerCase().indexOf(phrase.toLowerCase());
  return at < 0 ? null : reading.passage.slice(at, at + phrase.length);
}

export function passageParts(evidence: string[]) {
  const ranges: [number, number][] = [];
  for (const phrase of evidence) {
    if (!phrase) continue;
    let at = reading.passage.indexOf(phrase);
    while (at >= 0) {
      ranges.push([at, at + phrase.length]);
      at = reading.passage.indexOf(phrase, at + phrase.length);
    }
  }
  ranges.sort((a, b) => a[0] - b[0]);
  const merged: [number, number][] = [];
  for (const range of ranges) {
    const last = merged.at(-1);
    if (last && range[0] <= last[1]) last[1] = Math.max(last[1], range[1]);
    else merged.push([...range]);
  }
  let cursor = 0;
  const parts: { text: string; marked: boolean }[] = [];
  for (const [start, end] of merged) {
    if (start > cursor)
      parts.push({ text: reading.passage.slice(cursor, start), marked: false });
    parts.push({ text: reading.passage.slice(start, end), marked: true });
    cursor = end;
  }
  parts.push({ text: reading.passage.slice(cursor), marked: false });
  return parts;
}

// Original interpretive examples, not quotations from Radcliffe or answer keys.
export const readings = [
  {
    title: "Fear fills the gaps",
    text: "As visibility diminishes, Emily’s expectations become more vivid. The banditti belong to what she ‘almost expected’ rather than anything she has seen. In this reading, Radcliffe makes uncertainty itself a source of fear.",
  },
  {
    title: "A landscape of power",
    text: "The castle becomes a ‘sovereign’ defending its ‘reign.’ That language turns a building into an authority that can exclude or threaten. The atmosphere may anticipate a struggle over power, rather than merely expose Emily’s fear.",
  },
];
