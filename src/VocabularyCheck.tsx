import { useEffect, useRef, useState } from "react";
import { Button, Heading, Progress, Source } from "./ui";
import { words } from "./content";
import { dateKey } from "./logic";
import { vocabularyBands } from "./vocabulary-data";
import {
  finishVocabularyBand,
  nextVocabularyWord,
  vocabularyOptions,
  vocabularyStartingWords,
  vocabularyTarget,
  vocabularyWritingWords,
  VOCABULARY_MAX,
} from "./vocabulary-placement";
import type { State, VocabularyPlacement, VocabularyWriting } from "./types";
type Props = {
  state: State;
  update: (fn: (s: State) => State) => void;
  close: () => void;
};
export default function VocabularyCheck({ state, update, close }: Props) {
  const placement = state.vocabularyPlacement!;
  const grade = state.profile?.grade ?? 0;
  const word = nextVocabularyWord(
    grade,
    placement.answers,
    words,
    state.vocabularyHistory?.length ?? 0,
  );
  const writingWords = vocabularyWritingWords(grade, placement, words);
  const writingWord = writingWords.find(
    (w) => !placement.writing[w.id]?.rating,
  );
  const [selected, setSelected] = useState<number | null>(null);
  const focus = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    focus.current?.focus({ preventScroll: true });
  }, [word?.id, writingWord?.id, placement.complete]);
  const change = (fn: (p: VocabularyPlacement) => VocabularyPlacement) =>
    update((s) => ({ ...s, vocabularyPlacement: fn(s.vocabularyPlacement!) }));
  const setWriting = (patch: Partial<VocabularyWriting>) => {
    if (writingWord)
      change((p) => ({
        ...p,
        writing: {
          ...p.writing,
          [writingWord.id]: {
            ...(p.writing[writingWord.id] ?? {
              response: "",
              mode: "independent",
            }),
            ...patch,
          },
        },
      }));
  };
  const draft = writingWord
    ? (placement.writing[writingWord.id] ?? {
        response: "",
        mode: "independent",
      })
    : undefined;
  const result = placement.complete;
  const next = word ? vocabularyOptions(word) : undefined;
  return (
    <div className="narrow diagnostic vocabulary-check">
      <div className="between">
        <p className="eyebrow">Vocabulary placement</p>
        <button className="plain-link" onClick={close}>
          {result ? "Back to vocabulary" : "Save & leave"}
        </button>
      </div>
      {result ? (
        <>
          <Heading title="Your starting words">
            Begin with {vocabularyBands[placement.band ?? 0].toLowerCase()}.
            Your word practice can move beyond this set.
          </Heading>
          <section className="placement-result">
            <p>
              {placement.answers.length} context questions ·{" "}
              {writingWords.length} explanations reviewed
            </p>
            <h2>{vocabularyBands[placement.band ?? 0]}</h2>
            <p>
              {vocabularyStartingWords(state, words)
                .filter((w) => !state.words[w.id])
                .slice(0, 8)
                .map((w) => w.word)
                .join(" · ") || "Your saved words are ready to revisit."}
            </p>
            {placement.answers.some((a) => a.band === 6) && (
              <p>
                You reached the rare-word collection. This is the upper edge of
                this bank, not a limit on your vocabulary.
              </p>
            )}
            <Button onClick={close}>Use my starting words</Button>
          </section>
          <details className="support">
            <summary>How this starting set was chosen</summary>
            <p>
              Pairs of context responses moved the questions up or down. Your
              final context band was{" "}
              {vocabularyBands[
                vocabularyTarget(grade, placement.answers)
              ].toLowerCase()}
              . If two of your three self-reviews needed support, the suggested
              starting set moved one band lower. Missed words and words you
              wanted to practice are included; earlier review dates are
              preserved.
            </p>
            <p>
              These are editorial groupings, not measured frequency levels, a
              vocabulary-size estimate, or a validated score. Written
              explanations are self-reviewed, not automatically graded. The
              check does not measure listening vocabulary or pronunciation.
            </p>
          </details>
          <details className="support">
            <summary>Review recognition and independent use</summary>
            {placement.answers.map((a) => {
              const w = words.find((x) => x.id === a.wordId);
              if (!w) return null;
              return (
                <article className="review-answer" key={w.id}>
                  <h3>{w.word}</h3>
                  <p>{w.context}</p>
                  <p>
                    Your choice:{" "}
                    {vocabularyOptions(w).options[a.selected] ??
                      "I’m not sure yet"}
                  </p>
                  <p>{w.meaning}</p>
                  <Source href={w.source}>Dictionary entry</Source>
                </article>
              );
            })}
            {writingWords.map((w) => (
              <article className="review-answer" key={w.id}>
                <h3>{w.word} · independent use</h3>
                <p className="preserve">{placement.writing[w.id]?.response}</p>
                <p>
                  Response: {placement.writing[w.id]?.mode}. Self-review:{" "}
                  {placement.writing[w.id]?.rating}.
                </p>
                {placement.writing[w.id]?.adult && (
                  <p>Adult observation: {placement.writing[w.id]?.adult}</p>
                )}
              </article>
            ))}
          </details>
          {!!state.vocabularyHistory?.length && (
            <details className="support">
              <summary>Earlier vocabulary checks</summary>
              {state.vocabularyHistory.map((p, i) => (
                <article className="review-answer" key={i}>
                  <h3>
                    Check {i + 1} · {vocabularyBands[p.band ?? 0]}
                  </h3>
                  <p>
                    {p.complete} · {p.answers.length} context questions
                  </p>
                  {Object.entries(p.writing).map(([id, w]) => (
                    <div key={id}>
                      <strong>{id}</strong>
                      <p className="preserve">{w.response}</p>
                      <p>
                        Self-review: {w.rating}. Response: {w.mode}.
                      </p>
                    </div>
                  ))}
                </article>
              ))}
            </details>
          )}
          <details className="support">
            <summary>Try another placement check</summary>
            <p>
              The bank is finite, so some words may recur. Familiarity can
              affect a later result. Your earlier check and all word reviews
              will be kept.
            </p>
            <Button
              secondary
              onClick={() => {
                update((s) => ({
                  ...s,
                  vocabularyHistory: [
                    ...(s.vocabularyHistory ?? []),
                    s.vocabularyPlacement!,
                  ],
                  vocabularyPlacement: { answers: [], writing: {} },
                }));
                setSelected(null);
              }}
            >
              Start another vocabulary check
            </Button>
          </details>
        </>
      ) : word && next ? (
        <>
          <Progress
            value={placement.answers.length}
            max={VOCABULARY_MAX}
            label="Vocabulary context questions"
          />
          <div className="diagnostic-meta">
            <span>
              Word {placement.answers.length + 1} · up to {VOCABULARY_MAX}
            </span>
            <span>Meaning in context</span>
          </div>
          <div className="panel question-panel">
            <h1 tabIndex={-1} ref={focus}>
              What does “{word.word}” mean here?
            </h1>
            <blockquote>{word.context}</blockquote>
            <fieldset className="vocabulary-options">
              <legend className="sr-only">Choose a meaning</legend>
              {[...next.options, "I’m not sure yet"].map((option, i) => {
                const value = i === next.options.length ? -1 : i;
                return (
                  <label
                    key={option}
                    className={selected === value ? "selected" : ""}
                  >
                    <input
                      type="radio"
                      name="vocabulary-answer"
                      value={value}
                      checked={selected === value}
                      onChange={() => setSelected(value)}
                    />
                    <span>{option}</span>
                  </label>
                );
              })}
            </fieldset>
            <div className="between">
              <p className="muted small">
                Choose “not sure” rather than look it up.
              </p>
              <Button
                disabled={selected === null}
                onClick={() => {
                  if (selected === null) return;
                  change((p) => ({
                    ...p,
                    answers: [
                      ...p.answers,
                      {
                        wordId: word.id,
                        band: word.band!,
                        selected,
                        correct: selected === next.answer,
                      },
                    ],
                  }));
                  setSelected(null);
                }}
              >
                Continue
              </Button>
            </div>
          </div>
          <details className="support">
            <summary>About this check</summary>
            <p>
              Expect 6–24 context questions and three short explanations. The
              check can stop earlier when responses settle around a band. There
              is no time limit; your place is saved.
            </p>
            <p>
              For a young learner, read directions aloud and record their own
              words at the writing step. Reading item text aloud changes what is
              being sampled; this check assumes the learner reads that text
              independently. It does not diagnose a reading difficulty.
            </p>
          </details>
        </>
      ) : writingWord && draft ? (
        <>
          <p className="eyebrow">
            Independent use · {writingWords.indexOf(writingWord) + 1} of{" "}
            {writingWords.length}
          </p>
          <h1 tabIndex={-1} ref={focus}>
            Explain “{writingWord.word}”
          </h1>
          <p>
            Explain the meaning in your own words and give a different example.
            A reading partner can write down what you say. If you do not know
            yet, say so.
          </p>
          <div className="panel">
            {!draft.revealed ? (
              <>
                <label>
                  Your explanation and example
                  <textarea
                    rows={5}
                    value={draft.response}
                    onChange={(e) => setWriting({ response: e.target.value })}
                  />
                </label>
                <label>
                  How did you respond?
                  <select
                    value={draft.mode}
                    onChange={(e) => setWriting({ mode: e.target.value })}
                  >
                    <option value="independent">I wrote independently</option>
                    <option value="dictated">
                      I spoke; someone recorded my words
                    </option>
                    <option value="supported">
                      I needed help with the meaning
                    </option>
                  </select>
                </label>
                <div className="button-row">
                  <Button
                    disabled={!draft.response.trim()}
                    onClick={() => setWriting({ revealed: true })}
                  >
                    Compare my explanation
                  </Button>
                  <button
                    className="plain-link"
                    onClick={() =>
                      setWriting({
                        response: "I do not know this word yet.",
                        revealed: true,
                      })
                    }
                  >
                    I do not know this word yet
                  </button>
                </div>
              </>
            ) : (
              <>
                <h2>Your first explanation</h2>
                <p className="preserve">{draft.response}</p>
                <div className="model-answer">
                  <h3>Compare the meaning and use</h3>
                  <p>{writingWord.meaning}</p>
                  <p>{writingWord.example}</p>
                  <Source href={writingWord.source}>Dictionary entry</Source>
                </div>
                <p>
                  Does your explanation preserve this meaning? Does your example
                  make the meaning clear? A different example can work equally
                  well.
                </p>
                <label>
                  Adult observation (optional)
                  <textarea
                    rows={2}
                    value={draft.adult ?? ""}
                    onChange={(e) => setWriting({ adult: e.target.value })}
                  />
                </label>
                <p className="small muted">
                  This is your self-review. Your writing is not automatically
                  scored.
                </p>
                <div className="placement-ratings">
                  <Button
                    secondary
                    disabled={draft.response === "I do not know this word yet."}
                    onClick={() =>
                      setWriting({
                        rating:
                          draft.mode === "supported"
                            ? "support"
                            : "independent",
                      })
                    }
                  >
                    My meaning and example fit
                  </Button>
                  <Button
                    secondary
                    onClick={() => setWriting({ rating: "support" })}
                  >
                    Partly; I needed help
                  </Button>
                  <Button
                    secondary
                    onClick={() => setWriting({ rating: "practice" })}
                  >
                    I want to practice this word
                  </Button>
                </div>
              </>
            )}
          </div>
        </>
      ) : (
        <>
          <Heading title="Your check is ready">
            Your context responses and self-reviewed explanations will shape the
            starting collection.
          </Heading>
          <Button
            onClick={() =>
              change((p) => ({
                ...p,
                complete: dateKey(),
                band: finishVocabularyBand(grade, p, words),
              }))
            }
          >
            See my starting words
          </Button>
        </>
      )}
    </div>
  );
}
