export type AnnotationKind = "highlight" | "margin" | "sticky" | "callout";
export interface Annotation {
  id: string;
  kind: AnnotationKind;
  start: number;
  end: number;
  quote: string;
  prefix: string;
  suffix: string;
  note: string;
}
export interface AnnotationTarget {
  reading?: { bookId: string; section: number };
  project?: { id: string; phase: number };
  course?: { key: string; bookId: string };
}
export interface AnnotationSource {
  target?: AnnotationTarget;
  title: string;
  source: string;
  returnTo: string;
  items: Annotation[];
}
export function phraseRanges(text: string, phrase: string) {
  if (!phrase.trim()) return [];
  const found: { start: number; end: number; quote: string }[] = [];
  let from = 0;
  while (from < text.length) {
    const start = text.indexOf(phrase, from);
    if (start < 0) break;
    found.push({ start, end: start + phrase.length, quote: phrase });
    from = start + 1;
  }
  return found;
}
export function anchorRange(text: string, item: Annotation) {
  if (!item.quote) return null;
  if (text.slice(item.start, item.end) === item.quote)
    return { start: item.start, end: item.end };
  const matches = phraseRanges(text, item.quote);
  const contextual = matches.filter(
    ({ start, end }) =>
      text.slice(Math.max(0, start - item.prefix.length), start) ===
        item.prefix &&
      text.slice(end, end + item.suffix.length) === item.suffix,
  );
  return contextual.length === 1
    ? contextual[0]
    : matches.length === 1
      ? matches[0]
      : null;
}
export function passageSegments(
  text: string,
  items: Annotation[],
  search = "",
) {
  const anchors = items.flatMap((item) => {
    const range = anchorRange(text, item);
    return range ? [{ ...range, item }] : [];
  });
  const matches = search
    ? phraseRanges(text.toLocaleLowerCase(), search.toLocaleLowerCase())
    : [];
  const edges = [
    ...new Set([
      0,
      text.length,
      ...anchors.flatMap((a) => [a.start, a.end]),
      ...matches.flatMap((a) => [a.start, a.end]),
    ]),
  ].sort((a, b) => a - b);
  return edges.slice(0, -1).map((start, i) => ({
    start,
    text: text.slice(start, edges[i + 1]),
    items: anchors
      .filter((a) => a.start <= start && a.end >= edges[i + 1])
      .map((a) => a.item),
    found: matches.some((a) => a.start <= start && a.end >= edges[i + 1]),
  }));
}
