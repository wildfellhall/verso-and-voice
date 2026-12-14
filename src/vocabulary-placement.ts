import type {
  State,
  VocabularyAnswer,
  VocabularyPlacement,
  Word,
} from "./types.ts";
export const VOCABULARY_MAX = 24;
export function vocabularyStartBand(grade: number) {
  return grade <= 2 ? 0 : grade <= 5 ? 1 : grade <= 8 ? 2 : 3;
}
export function vocabularyTarget(grade: number, answers: VocabularyAnswer[]) {
  let band = vocabularyStartBand(grade);
  for (let i = 0; i + 1 < answers.length; i += 2) {
    const pair = answers.slice(i, i + 2);
    const tested = pair[1].band;
    band = Math.max(
      0,
      Math.min(
        6,
        tested +
          (pair.every((a) => a.correct)
            ? 1
            : pair.every((a) => !a.correct)
              ? -1
              : 0),
      ),
    );
  }
  return band;
}
export function vocabularyOptions(word: Word) {
  const options = [word.meaning, ...(word.distractors ?? [])];
  const answer =
    [...word.id].reduce((n, c) => n + c.charCodeAt(0), 0) % options.length;
  options.splice(0, 1);
  options.splice(answer, 0, word.meaning);
  return { options, answer };
}
export function nextVocabularyWord(
  grade: number,
  answers: VocabularyAnswer[],
  bank: Word[],
  attempt = 0,
) {
  if (answers.length >= VOCABULARY_MAX) return undefined;
  const band = vocabularyTarget(grade, answers);
  // Six probes at the same band provide a stopping boundary; do not force harder
  // words just because a learner has exhausted the easiest available set.
  if (
    answers.length % 2 === 0 &&
    answers.filter((a) => a.band === band).length >= 6
  )
    return undefined;
  const available = bank.filter(
    (w) => w.band === band && w.distractors?.length === 3,
  );
  const offset = (attempt * 3) % available.length;
  return [...available.slice(offset), ...available.slice(0, offset)].find(
    (w) => !answers.some((a) => a.wordId === w.id),
  );
}
export function vocabularyWritingWords(
  grade: number,
  placement: VocabularyPlacement,
  bank: Word[],
) {
  const band = vocabularyTarget(grade, placement.answers);
  const ordered = [...placement.answers].sort(
    (a, b) =>
      Math.abs(a.band - band) - Math.abs(b.band - band) ||
      Number(b.correct) - Number(a.correct),
  );
  return ordered
    .slice(0, 3)
    .map((a) => bank.find((w) => w.id === a.wordId)!)
    .filter(Boolean);
}
export function finishVocabularyBand(
  grade: number,
  placement: VocabularyPlacement,
  bank: Word[],
) {
  const candidate = vocabularyTarget(grade, placement.answers);
  const writing = vocabularyWritingWords(grade, placement, bank);
  const needPractice =
    writing.filter(
      (w) =>
        placement.writing[w.id]?.rating !== "independent" ||
        placement.writing[w.id]?.mode === "supported",
    ).length >= 2;
  return Math.max(0, candidate - (needPractice ? 1 : 0));
}
export function vocabularyStartingWords(state: State, bank: Word[]) {
  const placement = state.vocabularyPlacement?.complete
    ? state.vocabularyPlacement
    : state.vocabularyHistory?.at(-1);
  if (!placement?.complete) {
    const band = vocabularyStartBand(state.profile?.grade ?? 0);
    return bank.filter((w) => w.band === band || !!state.words[w.id]);
  }
  const band = placement.band ?? 0;
  const revisit = new Set(
    placement.answers
      .filter((a) => !a.correct && a.band <= band + 1)
      .map((a) => a.wordId),
  );
  Object.entries(placement.writing).forEach(([id, w]) => {
    if (w.rating !== "independent" || w.mode === "supported") revisit.add(id);
  });
  return bank
    .filter((w) => w.band === band || revisit.has(w.id) || !!state.words[w.id])
    .sort((a, b) => Number(revisit.has(b.id)) - Number(revisit.has(a.id)));
}
