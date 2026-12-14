import { useEffect, useRef, useState } from "react";
import { AudioButton } from "./AudioGuide";
import { Button, Source } from "./ui";
import { words } from "./content";
import { dateKey } from "./logic";
import {
  completeWordPrompt,
  makeVocabularySession,
  sessionOptions,
  sessionWords,
  tickVocabularySession,
  wordPromptLabels,
  type RecallRating,
  type SessionMinutes,
  type VocabularySession,
} from "./vocabulary-session";
import type { State } from "./types";

const clock = (ms: number) =>
  `${Math.floor(Math.ceil(ms / 1000) / 60)}:${String(Math.ceil(ms / 1000) % 60).padStart(2, "0")}`;
const questions = {
  infer: "What does this word mean here? Explain the clue you used.",
  recall: "Explain this word in your own words before checking the meaning.",
  use: "Write a new sentence that makes the word’s meaning clear.",
  connect:
    "Name a related word or synonym. Explain how the meanings connect or differ.",
  parts:
    "What does a root, word part, or related form help you understand? If the word does not split usefully, explain a related form instead.",
  recognize: "Which meaning fits the word in this sentence?",
};
const responseLabels = {
  infer: "Your meaning and clue",
  recall: "Your meaning from memory",
  use: "Your original sentence",
  connect: "Your word connection",
  parts: "Your word-part explanation",
  recognize: "Your answer",
};

export default function VocabularyTrainer({
  state,
  update,
  close,
}: {
  state: State;
  update: (fn: (s: State) => State) => void;
  close: () => void;
}) {
  const [minutes, setMinutes] = useState<SessionMinutes>(10);
  const [planning, setPlanning] = useState(
    !state.vocabularySession || state.vocabularySession.status === "finished",
  );
  const latestUpdate = useRef(update);
  latestUpdate.current = update;
  const session = state.vocabularySession;
  const heading = useRef<HTMLHeadingElement>(null);
  const feedback = useRef<HTMLHeadingElement>(null);
  const item = session?.queue[session.cursor];
  const word = words.find((w) => w.id === item?.wordId);
  const young = (state.profile?.grade ?? 0) < 3;

  // Returning to a saved session never charges time spent away from the page.
  useEffect(() => {
    latestUpdate.current((s) =>
      s.vocabularySession?.status === "running"
        ? {
            ...s,
            vocabularySession: {
              ...s.vocabularySession,
              status: "paused",
              pauseReason: "away",
            },
          }
        : s,
    );
  }, []);
  useEffect(() => {
    if (session?.status !== "running") return;
    const id = session.id;
    let checkpoint = Date.now();
    const flush = (pause = false) => {
      const now = Date.now(),
        elapsed = now - checkpoint;
      checkpoint = now;
      latestUpdate.current((s) => {
        const current = s.vocabularySession;
        if (current?.id !== id || current.status !== "running") return s;
        const next = tickVocabularySession(current, elapsed);
        return {
          ...s,
          vocabularySession:
            pause && next.remainingMs > 0
              ? { ...next, status: "paused", pauseReason: "away" }
              : next,
        };
      });
    };
    const timer = window.setInterval(() => flush(), 1000);
    const visibility = () => {
      if (document.hidden) flush(true);
    };
    const leave = () => flush(true);
    document.addEventListener("visibilitychange", visibility);
    window.addEventListener("pagehide", leave);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", visibility);
      window.removeEventListener("pagehide", leave);
      flush(true);
    };
  }, [session?.id, session?.status]);
  useEffect(() => {
    if (session?.revealed) {
      feedback.current?.focus({ preventScroll: true });
      feedback.current?.scrollIntoView({ block: "nearest" });
    } else {
      heading.current?.focus({ preventScroll: true });
      heading.current?.scrollIntoView({ block: "nearest" });
    }
  }, [item?.id, session?.revealed, planning]);

  const change = (patch: Partial<VocabularySession>) =>
    update((s) =>
      s.vocabularySession
        ? { ...s, vocabularySession: { ...s.vocabularySession, ...patch } }
        : s,
    );
  const finish = () =>
    change({ status: "finished", ended: new Date().toISOString() });
  const start = () => {
    update((s) => ({
      ...s,
      vocabularySessions: s.vocabularySession
        ? [...(s.vocabularySessions ?? []), s.vocabularySession]
        : s.vocabularySessions,
      vocabularySession: makeVocabularySession(
        s,
        words,
        minutes,
        crypto.randomUUID(),
      ),
    }));
    setPlanning(false);
  };
  const selected = sessionWords(state, words, minutes);
  const due = selected.filter(
    (w) => state.words[w.id]?.due <= dateKey(),
  ).length;
  if (planning || !session)
    return (
      <div className="vocabulary-trainer session-setup">
        <p className="eyebrow">Vocabulary</p>
        <h1 ref={heading} tabIndex={-1}>
          Plan your session
        </h1>
        <p>
          Move between words, write from memory, and return to the ones that
          need practice.
        </p>
        <fieldset className="session-durations">
          <legend>How long would you like to practice?</legend>
          {([5, 10, 15] as const).map((n) => (
            <label key={n} className={minutes === n ? "selected" : ""}>
              <input
                type="radio"
                name="session-duration"
                checked={minutes === n}
                onChange={() => setMinutes(n)}
              />
              <span>
                <strong>{n}</strong> minutes
              </span>
            </label>
          ))}
        </fieldset>
        <p>
          {selected.length} words selected for you
          {due ? `, including ${due} ready for review` : ""}. You can pause,
          finish early, or add time.
        </p>
        <div className="session-actions">
          <Button onClick={start} disabled={!selected.length}>
            Begin session
          </Button>
          <button
            className="plain-link"
            onClick={session ? () => setPlanning(false) : close}
          >
            {session ? "Return to session summary" : "Word collection"}
          </button>
        </div>
      </div>
    );
  if (session.status === "finished" || !item || !word) {
    const practiced = [...new Set(session.attempts.map((a) => a.wordId))];
    const checks = session.attempts.filter((a) => a.kind === "recognize");
    return (
      <div className="vocabulary-trainer session-summary">
        <p className="eyebrow">Vocabulary</p>
        <h1>Session saved</h1>
        <div className="session-totals">
          <p>
            <strong>{clock(session.totalMs - session.remainingMs)}</strong>{" "}
            practice time
          </p>
          <p>
            <strong>{practiced.length}</strong> words practiced
          </p>
          <p>
            <strong>
              {session.attempts.filter((a) => a.kind !== "recognize").length}
            </strong>{" "}
            written checks reviewed
          </p>
        </div>
        {checks.length > 0 && (
          <p>
            {checks.filter((a) => a.correct).length} of {checks.length} quick
            meaning checks correct. Written answers use your own review.
          </p>
        )}
        {(session.response.trim() ||
          session.revealed ||
          session.choice !== undefined) && (
          <p>Your unfinished answer is saved. You can return to it below.</p>
        )}
        <ul className="session-word-summary">
          {practiced.map((id) => (
            <li key={id}>
              <strong>{words.find((w) => w.id === id)?.word}</strong>
              <span>
                {session.attempts.some(
                  (a) => a.wordId === id && a.rating !== "remember",
                )
                  ? "More practice planned"
                  : "Review scheduled"}
              </span>
            </li>
          ))}
        </ul>
        <div className="session-actions">
          <Button onClick={() => setPlanning(true)}>
            Plan another session
          </Button>
          {item && (
            <Button
              secondary
              onClick={() =>
                change({
                  status: "running",
                  ended: undefined,
                  remainingMs: session.remainingMs || 300000,
                  totalMs: session.totalMs + (session.remainingMs ? 0 : 300000),
                  pauseReason: undefined,
                })
              }
            >
              {session.remainingMs
                ? "Return to this session"
                : "Continue for 5 minutes"}
            </Button>
          )}
          <button className="plain-link" onClick={close}>
            Word collection
          </button>
        </div>
        <p className="muted">
          Your answers are in the notebook. XP records participation; speed does
          not change your placement.
        </p>
      </div>
    );
  }
  const paused = session.status === "paused" && session.pauseReason !== "time";
  const expired = session.remainingMs === 0;
  const recognition = item.kind === "recognize";
  const question =
    young && item.kind === "infer"
      ? "What do you think this word means?"
      : young && item.kind === "recall"
        ? "What does this word mean? Try before looking."
        : young && item.kind === "use"
          ? "Write your own short sentence with this word."
          : young && item.kind === "connect"
            ? "What other word does it remind you of? Tell how they go together."
            : questions[item.kind];
  const options = sessionOptions(word, item);
  const canCheck = recognition
    ? session.choice !== undefined
    : !!session.response.trim();
  const reveal = (unsure = false) =>
    change({
      revealed: true,
      ...(unsure ? { supported: true, rating: "again" } : {}),
    });
  return (
    <div className="vocabulary-trainer">
      <div className="session-bar">
        <div>
          <p className="eyebrow">Vocabulary session</p>
          <p>
            {new Set(session.attempts.map((a) => a.wordId)).size} words
            practiced · {session.attempts.length} checks
          </p>
        </div>
        <div className="session-clock">
          <span>Time remaining</span>
          <strong
            role="timer"
            aria-label={`${clock(session.remainingMs)} remaining`}
          >
            {clock(session.remainingMs)}
          </strong>
        </div>
        <div className="session-bar-actions">
          {!expired && !paused && (
            <button
              className="plain-link"
              onClick={() =>
                change({
                  status: "paused",
                  pauseReason: "manual",
                })
              }
            >
              Pause
            </button>
          )}
          <button className="plain-link" onClick={finish}>
            End session
          </button>
        </div>
      </div>
      {expired && (
        <div className="session-time-notice" role="status">
          <p>
            Your session time is up. Finish this answer, end here, or add more
            time.
          </p>
          <Button
            secondary
            onClick={() =>
              change({
                remainingMs: 300000,
                totalMs: session.totalMs + 300000,
                status: "running",
                pauseReason: undefined,
              })
            }
          >
            Add 5 minutes
          </Button>
        </div>
      )}
      {paused ? (
        <section className="session-paused">
          <h1 ref={heading} tabIndex={-1}>
            Session paused
          </h1>
          <p>Your time and answer are saved.</p>
          <div className="session-actions">
            <Button
              onClick={() =>
                change({ status: "running", pauseReason: undefined })
              }
            >
              Resume session
            </Button>
            <button className="plain-link" onClick={close}>
              Word collection
            </button>
          </div>
        </section>
      ) : (
        <section
          className="session-question"
          aria-labelledby="session-word-title"
        >
          <p className="eyebrow">
            {item.retry
              ? "Return to an earlier word"
              : wordPromptLabels[item.kind]}
          </p>
          <h1 ref={heading} id="session-word-title" tabIndex={-1}>
            {word.word}
          </h1>
          {!session.revealed && (
            <>
              <p className="session-prompt">{question}</p>
              <div className="session-context">
                {(item.kind === "infer" || recognition) && (
                  <blockquote>{word.context}</blockquote>
                )}
                <AudioButton
                  text={`${word.word}. ${question}${item.kind === "infer" || recognition ? ` ${word.context}` : ""}`}
                  rate={state.audioRate}
                  voice={state.audioVoice}
                  label="Hear the question"
                />
              </div>
            </>
          )}
          {!session.revealed ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (canCheck) reveal();
              }}
            >
              {recognition ? (
                <fieldset className="session-recognition">
                  <legend>Choose a meaning</legend>
                  {options.options.map((option, i) => (
                    <label key={option}>
                      <input
                        type="radio"
                        name="session-meaning"
                        checked={session.choice === i}
                        onChange={() => change({ choice: i })}
                      />
                      <span>{option}</span>
                    </label>
                  ))}
                </fieldset>
              ) : (
                <label className="session-response">
                  {responseLabels[item.kind]}
                  <textarea
                    rows={4}
                    value={session.response}
                    onChange={(e) => change({ response: e.target.value })}
                  />
                </label>
              )}
              {session.supported && (
                <aside className="session-clue">
                  <p>{word.meaning}</p>
                  <p>{word.parts}</p>
                </aside>
              )}
              <div className="session-actions">
                <Button type="submit" disabled={!canCheck}>
                  Check answer
                </Button>
                <button
                  type="button"
                  className="plain-link"
                  onClick={() => reveal(true)}
                >
                  I’m not sure yet
                </button>
                {!session.supported && (
                  <button
                    type="button"
                    className="plain-link"
                    onClick={() => change({ supported: true })}
                  >
                    Show a clue
                  </button>
                )}
              </div>
            </form>
          ) : (
            <section
              className="session-feedback"
              aria-labelledby="session-feedback-title"
            >
              <h2 ref={feedback} tabIndex={-1} id="session-feedback-title">
                {recognition
                  ? session.choice === options.answer
                    ? "That meaning fits"
                    : "Look at the meaning again"
                  : "Compare your answer"}
              </h2>
              {session.response && (
                <div className="session-own-answer">
                  <span>Your answer</span>
                  <p>{session.response}</p>
                </div>
              )}
              {recognition && session.choice !== undefined && (
                <p>Your choice: {options.options[session.choice]}</p>
              )}
              <p>
                <strong>{word.word}</strong> — {word.meaning}
              </p>
              <blockquote>{word.example}</blockquote>
              <details>
                <summary>Context and word notes</summary>
                <p>{question}</p>
                <p>{word.context}</p>
                <p>{word.parts}</p>
                <Source href={word.source}>Word reference</Source>
              </details>
              {!recognition && (
                <fieldset className="session-self-review">
                  <legend>How did your response compare?</legend>
                  {(
                    [
                      ["again", "Needs more practice"],
                      ["help", "With some help"],
                      ["remember", "Independently"],
                    ] as const
                  ).map(([value, label]) => (
                    <label key={value}>
                      <input
                        type="radio"
                        name="session-rating"
                        checked={session.rating === value}
                        onChange={() =>
                          change({ rating: value as RecallRating })
                        }
                      />
                      {label}
                    </label>
                  ))}
                </fieldset>
              )}
              {session.supported && (
                <p className="muted">
                  You used support, so this word will return for practice.
                </p>
              )}
              <div className="session-actions">
                <Button
                  disabled={!recognition && !session.rating}
                  onClick={() => update((s) => completeWordPrompt(s, words))}
                >
                  {expired || session.cursor + 1 >= session.queue.length
                    ? "Save & finish session"
                    : "Next question"}
                </Button>
              </div>
            </section>
          )}
        </section>
      )}
    </div>
  );
}

export function VocabularySessionNotes({
  session,
  canReturn = false,
}: {
  session: VocabularySession;
  canReturn?: boolean;
}) {
  const unfinished = session.queue[session.cursor];
  const unfinishedWord = words.find((w) => w.id === unfinished?.wordId);
  return (
    <article className="notebook-entry">
      <span className="entry-kind">
        Vocabulary session ·{" "}
        {session.status === "finished" ? "Saved" : "In progress"}
      </span>
      <h2>
        {new Date(session.started).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
        })}{" "}
        · {Math.round(session.totalMs / 60000)}-minute plan
      </h2>
      <details>
        <summary>{session.attempts.length} reviewed answers</summary>
        {session.attempts.map((a) => {
          const word = words.find((w) => w.id === a.wordId);
          return (
            <div className="session-notebook-answer" key={a.id}>
              <h3>
                {word?.word} · {wordPromptLabels[a.kind]}
              </h3>
              <p className="preserve-lines">
                {a.response ||
                  (a.choice !== undefined && word
                    ? sessionOptions(word, a).options[a.choice]
                    : "I was not sure yet.")}
              </p>
              <p className="muted">
                {a.kind === "recognize"
                  ? a.correct
                    ? "Correct meaning"
                    : "Meaning to revisit"
                  : a.rating === "remember"
                    ? "Self-review: independent"
                    : "Self-review: more practice"}
                {a.supported ? " · Support used" : ""}
              </p>
            </div>
          );
        })}
      </details>
      {unfinished &&
        (session.response ||
          session.choice !== undefined ||
          session.revealed) && (
          <div>
            <h3>
              Unfinished answer ·{" "}
              {words.find((w) => w.id === unfinished.wordId)?.word}
            </h3>
            <p className="preserve-lines">
              {session.response ||
                (unfinishedWord && session.choice !== undefined
                  ? sessionOptions(unfinishedWord, unfinished).options[
                      session.choice
                    ]
                  : "A meaning check is in progress.")}
            </p>
          </div>
        )}
      {canReturn && (
        <a href="#dashboard/vocabulary/session">Return to vocabulary session</a>
      )}
    </article>
  );
}
