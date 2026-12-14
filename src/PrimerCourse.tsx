import { lessons } from "./content";
import { useState } from "react";
import { AudioButton, AudioSettings } from "./AudioGuide";
import { primerLessons, primerLetters } from "./primer-data";
import {
  blankPrimer,
  checkSpelling,
  finishPrimer,
  primerNext,
  primerReady,
  spellingHint,
} from "./course-engine";
import { award } from "./logic";
import { Arrow } from "./art";
import { Button, Heading, Progress, Source } from "./ui";
import type { State, View } from "./types";
import type { PrimerDraft } from "./course-types";
type Props = {
  state: State;
  update: (fn: (s: State) => State) => void;
  go: (view: View, id?: string) => void;
  start: () => void;
};
export function PrimerCourse({ state, update, go, start }: Props) {
  const next = primerNext(state),
    completed = primerLessons.filter(
      (l) => state.primerWork?.[l.id]?.completed,
    ).length;
  return (
    <div className="course-program">
      <Heading
        eyebrow="Primer · Reading and spelling"
        title="Sounds into stories"
      >
        Short lessons. Listen, build, read, and write.
      </Heading>
      <AudioSettings state={state} update={update} />
      <section className="course-next">
        <div>
          <p className="eyebrow">{next.reason}</p>
          <h2>{next.lesson.title}</h2>
          <p>
            {next.lesson.focus} · About 10–15 minutes; pause whenever you need.
          </p>
        </div>
        <Button
          onClick={() =>
            state.diagnosed ? go("lesson", next.lesson.id) : start()
          }
        >
          {state.diagnosed ? "Open my lesson" : "Start check-in"}
          <Arrow />
        </Button>
      </section>
      <div className="course-summary">
        <span>
          {completed} of {primerLessons.length} lessons completed
        </span>
        <Progress
          value={completed}
          max={primerLessons.length}
          label="Primer lessons completed"
        />
        <p>
          Spelling attempts select extra practice. Reading and writing have
          their own review; XP records participation.
        </p>
      </div>
      {[...new Set(primerLessons.map((l) => l.section))].map((section, i) => (
        <section className="course-unit-group" key={section}>
          <div className="course-section-heading">
            <span>{String(i + 1).padStart(2, "0")}</span>
            <h2>{section}</h2>
          </div>
          <ol className="course-lesson-list">
            {primerLessons
              .filter((l) => l.section === section)
              .map((l) => {
                const draft = state.primerWork?.[l.id];
                return (
                  <li key={l.id}>
                    <a href={`#dashboard/lesson/${l.id}`}>
                      <span className="course-ordinal">{l.id.slice(2)}</span>
                      <span>
                        <strong>{l.title}</strong>
                        <small>{l.focus}</small>
                      </span>
                      <span className="course-status">
                        {draft?.completed
                          ? primerReady(l.id, draft)
                            ? "Revisit"
                            : "Practice again"
                          : l.id === next.lesson.id
                            ? "Up next"
                            : "Explore"}
                        <Arrow />
                      </span>
                    </a>
                  </li>
                );
              })}
          </ol>
        </section>
      ))}
      {Object.keys(state.lessons).length > 0 && (
        <details className="legacy-checkpoints">
          <summary>Earlier introductory work</summary>
          <p>
            {lessons.filter((l) => state.lessons[l.id]?.completed).length} of 6
            complete
          </p>
          <div className="lesson-list">
            {lessons.map((l, i) => (
              <button
                className="lesson-row"
                key={l.id}
                disabled={i > 0 && !state.lessons[lessons[i - 1].id]?.completed}
                onClick={() => go("lesson", l.id)}
              >
                {l.title} ·{" "}
                {state.lessons[l.id]?.completed ? "Revisit" : "Continue"}
              </button>
            ))}
          </div>
        </details>
      )}
      <details className="curriculum-evidence">
        <summary>What this sequence covers</summary>
        <p>
          Forty cumulative lessons introduce sound–letter links, short vowels,
          common consonant teams and blends, long-vowel patterns, endings, and
          word parts. New patterns receive listening, reading, spelling, and
          writing practice. Later passages include explicitly supported words;
          hear those before reading.
        </p>
        <p>
          Letters and short word strings are not spoken as if synthetic speech
          were a phoneme recording. The guide uses spoken whole-word anchors and
          mouth directions. Oral reading is self-reviewed; the app does not
          listen to or grade speech.
        </p>
        <Source href="https://ies.ed.gov/ncee/wwc/PracticeGuide/21">
          IES foundational reading guidance
        </Source>
      </details>
    </div>
  );
}
export function PrimerLessonView({
  id,
  state,
  update,
  go,
  start,
}: Props & { id: string }) {
  const lesson = primerLessons.find((l) => l.id === id)!;
  const draft = state.primerWork?.[id] ?? blankPrimer();
  const [oralShown, setOralShown] = useState(false),
    [counters, setCounters] = useState(0),
    [feedback, setFeedback] = useState(""),
    [showModel, setShowModel] = useState(false);
  const change = (patch: Partial<PrimerDraft>) =>
    update((s) => ({
      ...s,
      primerWork: {
        ...s.primerWork,
        [id]: { ...(s.primerWork?.[id] ?? blankPrimer()), ...patch },
      },
    }));
  if (!lesson) return <Heading title="Choose a Primer lesson" />;
  const audio = { rate: state.audioRate, voice: state.audioVoice };
  const teachingSteps = lesson.instructionSteps ?? [lesson.instruction],
    teachingIndex = Math.min(draft.teachIndex ?? 0, teachingSteps.length - 1),
    lastTeaching = teachingIndex === teachingSteps.length - 1;
  const previous = draft.attempts
    .slice(0, draft.roundStart ?? 0)
    .filter((a) => !a.correct || a.supported)
    .map((a) => a.word);
  const queue = [
    ...new Set([...previous.slice(-2), ...lesson.spell, ...lesson.transfer]),
  ];
  const target = queue[draft.item];
  const current = draft.attempts
    .slice(draft.roundStart ?? 0)
    .filter((a) => a.word === target);
  const helped = draft.helpItems?.includes(draft.item) ?? false;
  const heard = draft.heardItems?.includes(draft.item) ?? false;
  const letters = primerLetters(primerLessons.indexOf(lesson));
  const move = (step: number) => {
    window.speechSynthesis?.cancel();
    change({ step });
    setFeedback("");
    window.scrollTo({ top: 0, behavior: "instant" });
  };
  const reveal = () => {
    setShowModel(true);
    change({
      helpItems: [...new Set([...(draft.helpItems ?? []), draft.item])],
    });
  };
  const restart = () =>
    change({
      completed: undefined,
      teachIndex: 0,
      step: 0,
      item: 0,
      spelling: "",
      roundStart: draft.attempts.length,
      helpItems: [],
      heardItems: [],
      reading: undefined,
      readingHelp: false,
      checks: [],
    });
  const complete = () =>
    update((s) => ({
      ...s,
      primerWork: {
        ...s.primerWork,
        [id]: finishPrimer(id, s.primerWork?.[id] ?? draft),
      },
      xpEvents: award(s.xpEvents, `primer-${id}`, 30),
    }));
  if (!state.diagnosed)
    return (
      <div>
        <Heading title={lesson.title}>
          Start your check-in to save a personal learning path.
        </Heading>
        <Button onClick={start}>Start check-in</Button>
      </div>
    );
  return (
    <div className="primer-studio course-studio">
      <div className="activity-heading primer-activity-heading">
        <p className="activity-context">
          Primer / Lesson {Number(id.slice(2))} of {primerLessons.length}
        </p>
        <h1>{lesson.title}</h1>
      </div>
      <details className="lesson-tools">
        <summary>Lesson tools</summary>
        <div className="lesson-tools-content">
          <a className="back-link" href="#dashboard/primer">
            <Arrow back />
            Primer lessons
          </a>
          <p>{lesson.focus}</p>
          <AudioSettings state={state} update={update} />
          <p className="course-source-note">
            Original practice text. Spelling is checked directly; spoken reading
            and original ideas are self-reviewed.
          </p>
        </div>
      </details>
      {draft.completed ? (
        <section className="lesson-finished">
          <h2>Your work is saved</h2>
          <p>
            {primerReady(id, draft)
              ? "You applied this spelling pattern and reviewed your reading and sentence. It will return after a pause."
              : "A new practice round is planned for tomorrow. Your attempts show what to revisit; you can also explore the next lesson."}
          </p>
          <p>Next review: {draft.due}</p>
          <div className="button-row">
            <Button onClick={restart}>Practice this pattern again</Button>
            <Button
              secondary
              onClick={() =>
                go(
                  "lesson",
                  primerLessons[primerLessons.indexOf(lesson) + 1]?.id ??
                    primerLessons[0].id,
                )
              }
            >
              Try the next lesson
              <Arrow />
            </Button>
          </div>
          <details>
            <summary>Read my saved sentence</summary>
            <p className="preserve-lines">{draft.writing}</p>
          </details>
        </section>
      ) : (
        <>
          <details className="activity-progress" key={draft.step}>
            <summary>
              <span>Step {draft.step + 1} of 6</span>{" "}
              {
                ["Listen", "Build", "Spell", "Read", "Write", "Review"][
                  draft.step
                ]
              }{" "}
              <span className="progress-change">View steps</span>
            </summary>
            <nav className="course-stepper" aria-label="Primer lesson steps">
              {["Listen", "Build", "Spell", "Read", "Write", "Review"].map(
                (label, i) => (
                  <button
                    key={label}
                    aria-current={draft.step === i ? "step" : undefined}
                    disabled={i > draft.step}
                    onClick={() => move(i)}
                  >
                    <span>{i + 1}</span>
                    {label}
                  </button>
                ),
              )}
            </nav>
          </details>
          <section
            className="lesson-sheet"
            aria-label="Current lesson activity"
          >
            {draft.step === 0 && (
              <>
                <p className="eyebrow">Listen and say</p>
                <h2>Start with the sounds</h2>
                <AudioButton
                  {...audio}
                  text={teachingSteps[teachingIndex]}
                  label="Hear the instruction"
                />
                <p className="lesson-direction">
                  {teachingSteps[teachingIndex]}
                </p>
                <div className="sound-print" aria-label="New patterns">
                  {lesson.newLetters.map((l) => (
                    <span key={l}>{l.replace("_", " · ")}</span>
                  ))}
                </div>
                {!lastTeaching && (
                  <Button
                    onClick={() => {
                      window.speechSynthesis?.cancel();
                      change({ teachIndex: teachingIndex + 1 });
                    }}
                  >
                    Next sound
                    <Arrow />
                  </Button>
                )}
                {lastTeaching && (
                  <>
                    <p>{lesson.oral}</p>
                    <AudioButton
                      {...audio}
                      text={lesson.oral}
                      label="Hear the sound task"
                    />
                    <div className="sound-counters">
                      <Button
                        secondary
                        onClick={() => setCounters(Math.min(8, counters + 1))}
                      >
                        Tap a sound
                      </Button>
                      <span aria-live="polite">
                        {counters} {counters === 1 ? "tap" : "taps"}
                      </span>
                      <button
                        className="plain-link"
                        onClick={() => setCounters(0)}
                      >
                        Clear taps
                      </button>
                    </div>
                    <Button secondary onClick={() => setOralShown(true)}>
                      Compare the sounds
                    </Button>
                    {oralShown && (
                      <div className="comparison-note">
                        <AudioButton
                          {...audio}
                          text={lesson.oralModel}
                          label="Hear the sound explanation"
                        />
                        <p>{lesson.oralModel}</p>
                      </div>
                    )}
                    <Button onClick={() => move(1)}>
                      Build words
                      <Arrow />
                    </Button>
                  </>
                )}
              </>
            )}
            {draft.step === 1 && (
              <>
                <p className="eyebrow">Blend and change</p>
                <h2>Read each word</h2>
                <AudioButton
                  {...audio}
                  text="Point to each letter or letter team. Make its sound, then slide the sounds together. Try reading each word before you hear it. In the second row, find what changes."
                  label="Hear the instruction"
                />
                <div className="word-reading-list">
                  {lesson.model.map((word) => (
                    <div key={word}>
                      <strong>{word}</strong>
                      <AudioButton
                        {...audio}
                        text={word}
                        label={`Hear ${word}`}
                      />
                    </div>
                  ))}
                </div>
                <h3>What changes?</h3>
                <p className="word-chain">{lesson.chain.join(" → ")}</p>
                <p>
                  Say the change, then read the new word. A letter team can make
                  one sound; a blend keeps its separate sounds.
                </p>
                <Button onClick={() => move(2)}>
                  Listen and spell
                  <Arrow />
                </Button>
              </>
            )}
            {draft.step === 2 && (
              <>
                <p className="eyebrow">
                  Word {draft.item + 1} of {queue.length} ·{" "}
                  {lesson.transfer.includes(target)
                    ? "Apply the pattern"
                    : "Spelling practice"}
                </p>
                <h2>Listen. Say it. Spell it.</h2>
                <AudioButton
                  {...audio}
                  text="Listen to the word. Say it slowly. Tap a letter for each part, or type your spelling. The word stays hidden until you try. You can replay it."
                  label="Hear the instruction"
                />
                <AudioButton
                  {...audio}
                  text={target}
                  label="Hear the word"
                  onListen={() =>
                    change({
                      heardItems: [
                        ...new Set([...(draft.heardItems ?? []), draft.item]),
                      ],
                    })
                  }
                />
                <label className="spelling-entry">
                  Your spelling
                  <input
                    autoComplete="off"
                    autoCorrect="off"
                    spellCheck={false}
                    value={draft.spelling}
                    onChange={(e) => change({ spelling: e.target.value })}
                  />
                </label>
                <div
                  className="spelling-tiles"
                  aria-label="Letters to build your spelling"
                >
                  {letters.map((l) => (
                    <button
                      type="button"
                      aria-label={`Add ${l}`}
                      key={l}
                      onClick={() => change({ spelling: draft.spelling + l })}
                    >
                      {l}
                    </button>
                  ))}
                  <button
                    onClick={() =>
                      change({ spelling: draft.spelling.slice(0, -1) })
                    }
                  >
                    Erase
                  </button>
                </div>
                <div className="button-row">
                  <Button
                    disabled={!draft.spelling.trim() || (!heard && !helped)}
                    onClick={() => {
                      const a = checkSpelling(target, draft.spelling, helped);
                      change({ attempts: [...draft.attempts, a] });
                      setFeedback(spellingHint(target, draft.spelling));
                    }}
                  >
                    Check my spelling
                  </Button>
                  <Button secondary onClick={reveal}>
                    Show the word for practice
                  </Button>
                </div>
                {showModel && (
                  <div className="comparison-note">
                    <strong className="spelling-model">{target}</strong>
                    <p>
                      Say the word, look at every letter, then hide it and try
                      again. This attempt is saved as practice with a model.
                    </p>
                    <button
                      className="plain-link"
                      onClick={() => setShowModel(false)}
                    >
                      Hide the model
                    </button>
                  </div>
                )}
                {feedback && (
                  <div className="spelling-feedback" role="status">
                    <p>{feedback}</p>
                    <AudioButton
                      {...audio}
                      text={feedback}
                      label="Hear the feedback"
                    />
                  </div>
                )}
                {current.length > 0 && (
                  <Button
                    onClick={() => {
                      setFeedback("");
                      setShowModel(false);
                      if (draft.item === queue.length - 1) move(3);
                      else change({ item: draft.item + 1, spelling: "" });
                    }}
                  >
                    {current.at(-1)?.correct
                      ? "Continue"
                      : "Save for review and continue"}
                    <Arrow />
                  </Button>
                )}
              </>
            )}
            {draft.step === 3 && (
              <>
                <p className="eyebrow">Connected reading</p>
                <h2>Read a little at a time</h2>
                <AudioButton
                  {...audio}
                  text="First, hear any words that need support. Then try the passage yourself. Work out the words and read it again smoothly. If you need to hear the passage, that is useful practice too."
                  label="Hear the instruction"
                />
                {lesson.supportedWords.length > 0 && (
                  <details className="support" open>
                    <summary>Words to hear first</summary>
                    <p>
                      These words include patterns beyond this lesson. Listen,
                      notice their spellings, and read them in the passage.
                    </p>
                    <div className="support-word-list">
                      {lesson.supportedWords.map((w) => (
                        <AudioButton {...audio} key={w} text={w} label={w} />
                      ))}
                    </div>
                  </details>
                )}
                <blockquote className="primer-connected-text">
                  {lesson.passage}
                </blockquote>
                <AudioButton
                  {...audio}
                  text={lesson.passage}
                  label="Hear the passage"
                  onListen={() =>
                    change({ readingHelp: true, reading: "support" })
                  }
                />
                <p className="lesson-question">{lesson.question}</p>
                <AudioButton
                  {...audio}
                  text={lesson.question}
                  label="Hear the question"
                />
                <p>Say your answer. Point to the part that helped you.</p>
                <fieldset className="reading-review">
                  <legend>How did the reading go?</legend>
                  {(
                    [
                      ["independent", "I worked out the words myself"],
                      ["support", "I used the spoken passage"],
                      ["again", "I need another try"],
                    ] as const
                  ).map(([value, label]) => (
                    <label key={value}>
                      <input
                        type="radio"
                        name="reading-rating"
                        value={value}
                        checked={draft.reading === value}
                        disabled={value === "independent" && draft.readingHelp}
                        onChange={() => change({ reading: value })}
                      />
                      {label}
                    </label>
                  ))}
                </fieldset>
                <Button disabled={!draft.reading} onClick={() => move(4)}>
                  Make your own sentence
                  <Arrow />
                </Button>
              </>
            )}
            {draft.step === 4 && (
              <>
                <p className="eyebrow">Your own thought</p>
                <h2>Say it, then write it</h2>
                <AudioButton
                  {...audio}
                  text={lesson.compose}
                  label="Hear the writing prompt"
                />
                <p className="lesson-direction">{lesson.compose}</p>
                <label>
                  Your sentence or story
                  <textarea
                    rows={5}
                    value={draft.writing}
                    onChange={(e) => change({ writing: e.target.value })}
                  />
                </label>
                <AudioButton
                  {...audio}
                  text={
                    draft.writing || "Write your idea first, then listen to it."
                  }
                  label="Hear my writing"
                />
                <details className="support">
                  <summary>Words you can use</summary>
                  <p>Tap to add a word, or type your own.</p>
                  <div className="composition-words">
                    {[...new Set(lesson.passage.match(/[A-Za-z]+/g))].map(
                      (w) => (
                        <button
                          key={w}
                          onClick={() =>
                            change({
                              writing:
                                draft.writing +
                                (draft.writing && !draft.writing.endsWith(" ")
                                  ? " "
                                  : "") +
                                w,
                            })
                          }
                        >
                          {w}
                        </button>
                      ),
                    )}
                    <button
                      onClick={() =>
                        change({ writing: draft.writing.trimEnd() + ". " })
                      }
                    >
                      .
                    </button>
                    <button
                      onClick={() =>
                        change({ writing: draft.writing.trimEnd() + "? " })
                      }
                    >
                      ?
                    </button>
                  </div>
                </details>
                <Button
                  disabled={!draft.writing.trim()}
                  onClick={() => move(5)}
                >
                  Look back
                  <Arrow />
                </Button>
              </>
            )}
            {draft.step === 5 && (
              <>
                <p className="eyebrow">Review</p>
                <h2>Check your own work</h2>
                <AudioButton
                  {...audio}
                  text="Read or listen to your sentence. Does it tell a whole idea? Check its beginning, spaces, and ending. You can go back to change it. Then save your lesson."
                  label="Hear the review"
                />
                <blockquote>{draft.writing}</blockquote>
                <div className="checklist">
                  {[
                    "My writing tells my own idea.",
                    "I checked the sounds, spaces, and sentence ending.",
                  ].map((c) => (
                    <label key={c}>
                      <input
                        type="checkbox"
                        checked={draft.checks.includes(c)}
                        onChange={(e) =>
                          change({
                            checks: e.target.checked
                              ? [...draft.checks, c]
                              : draft.checks.filter((x) => x !== c),
                          })
                        }
                      />
                      {c}
                    </label>
                  ))}
                </div>
                <label>
                  Something I noticed or changed (optional)
                  <textarea
                    rows={2}
                    value={draft.reflection}
                    onChange={(e) => change({ reflection: e.target.value })}
                  />
                </label>
                <div className="button-row">
                  <Button secondary onClick={() => move(4)}>
                    Change my writing
                  </Button>
                  <Button
                    disabled={
                      draft.checks.length < 2 ||
                      queue.some(
                        (w) =>
                          !draft.attempts
                            .slice(draft.roundStart ?? 0)
                            .some((a) => a.word === w),
                      ) ||
                      !draft.reading
                    }
                    onClick={complete}
                  >
                    Save this lesson
                    <Arrow />
                  </Button>
                </div>
              </>
            )}
          </section>
          <details className="course-challenge">
            <summary>Try a challenge</summary>
            <p>{lesson.extension}</p>
            <AudioButton
              {...audio}
              text={lesson.extension}
              label="Hear the challenge"
            />
          </details>
        </>
      )}
    </div>
  );
}
