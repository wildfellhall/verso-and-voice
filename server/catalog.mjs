import { XMLParser } from "fast-xml-parser";
const parser = new XMLParser({
  ignoreAttributes: false,
  removeNSPrefix: true,
  parseTagValue: false,
  trimValues: true,
});
const list = (value) =>
  value === undefined ? [] : Array.isArray(value) ? value : [value];
const text = (value) =>
  typeof value === "string" ? value : (value?.["#text"] ?? "");
function parse(xml) {
  if (/<!DOCTYPE|<!ENTITY/i.test(xml))
    throw Error("Unsupported XML declaration");
  return parser.parse(xml);
}
export function metadataFromRdf(xml, id) {
  const raw = list(parse(xml)?.RDF?.ebook).find(
    (b) => b["@_about"] === `ebooks/${id}`,
  );
  if (!raw || !text(raw.title)) throw Error("Incomplete book record");
  const rights = text(raw.rights),
    languages = list(raw.language).map((l) => text(l.Description?.value));
  return {
    id: Number(id),
    title: text(raw.title),
    author:
      list(raw.creator)
        .map((c) => text(c.agent?.name))
        .filter(Boolean)
        .join("; ") || "Author not listed",
    languages,
    subjects: list(raw.subject)
      .map((s) => text(s.Description?.value))
      .filter(Boolean),
    copyright: /^Public domain in the USA\.?$/i.test(rights)
      ? false
      : rights
        ? true
        : null,
    readable: />text\/plain(?:;[^<]*)?</.test(xml),
    source: `https://www.gutenberg.org/ebooks/${id}`,
  };
}
export function searchFromOpds(xml, page) {
  const feed = parse(xml)?.feed;
  if (!feed) throw Error("Incomplete search feed");
  const results = list(feed.entry).flatMap((entry) => {
    const id = text(entry.id).match(
      /^https?:\/\/(?:www\.)?gutenberg\.org\/ebooks\/([1-9]\d{0,6})\.opds$/,
    )?.[1];
    if (!id) return [];
    return [
      {
        id: Number(id),
        title: text(entry.title),
        author: text(entry.content) || "Author not listed",
        languages: [],
        subjects: [],
        copyright: null,
        readable: false,
        discoveryOnly: true,
        source: `https://www.gutenberg.org/ebooks/${id}`,
      },
    ];
  });
  return {
    count: feed.totalResults ? Number(feed.totalResults) : null,
    page,
    more: list(feed.link).some((link) => link["@_rel"] === "next"),
    results,
  };
}
