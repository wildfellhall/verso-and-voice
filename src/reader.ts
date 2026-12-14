export function readingSections(raw: string, preserveLines = false): string[] {
  const normalized = raw.replace(/\r\n/g, "\n");
  const start = normalized.match(/\*\*\*\s*START OF[^\n]*\n/);
  const content = start
    ? normalized.slice(start.index! + start[0].length)
    : normalized;
  const end = content.search(/\*\*\*\s*END OF/);
  const body = (end < 0 ? content : content.slice(0, end)).trim();
  const paragraphs = body.split(/\n\s*\n/),
    sections: string[] = [];
  let section = "";
  for (const original of paragraphs) {
    const paragraph = preserveLines
      ? original.replace(/^[ \t]+/gm, "")
      : original.replace(/\n/g, " ").replace(/[ \t]+/g, " ");
    if (section.length + paragraph.length > 6500 && section) {
      sections.push(section.trim());
      section = "";
    }
    section += paragraph + "\n\n";
  }
  if (section.trim()) sections.push(section.trim());
  return sections;
}
export const matchingSections = (sections: string[], query: string) =>
  query.trim()
    ? sections.flatMap((text, i) =>
        text.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase())
          ? [i]
          : [],
      )
    : [];
export const clampSection = (page: number, count: number) =>
  Math.max(
    0,
    Math.min(
      Number.isFinite(page) ? Math.floor(page) : 0,
      Math.max(0, count - 1),
    ),
  );
