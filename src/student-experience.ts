const titles: Record<string, string> = {
  "reader-retell": "Tell the story in your own words",
  "reader-inference": "Read between the lines",
  "reader-paragraph": "Build a paragraph",
  "reader-creation": "Make something from your reading",
  "cultivator-close": "Look closely at language",
  "cultivator-argument": "Build an interpretation",
  "cultivator-synthesis": "Connect two readings",
  "cultivator-project": "Develop your book project",
};
export const friendlyStageTitle = (id: string, fallback: string) =>
  titles[id] ?? fallback;
