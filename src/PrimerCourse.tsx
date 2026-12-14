import LessonPlayer from "./LessonPlayer";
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
      <details className="overview-disclosure">
        <summary>
          Explore the lesson map · {primerLessons.length} lessons
        </summary>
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
      </details>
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
  const lesson = primerLessons.find((l) => l.id === id);
  const draft = state.primerWork?.[id] ?? blankPrimer();
  const [showModel, setShowModel] = useState(false);
  if (!lesson) return <Heading title="Choose a Primer lesson" />;
  const change = (patch: Partial<PrimerDraft>) =>
    update((s) => ({
      ...s,
      primerWork: {
        ...s.primerWork,
        [id]: { ...(s.primerWork?.[id] ?? blankPrimer()), ...patch },
      },
    }));
  const audio = { rate: state.audioRate, voice: state.audioVoice };
  const teaching = lesson.instructionSteps ?? [lesson.instruction];
  const previous = draft.attempts
    .slice(0, draft.roundStart ?? 0)
    .filter((a) => !a.correct || a.supported)
    .map((a) => a.word);
  const queue = [
    ...new Set([...previous.slice(-2), ...lesson.spell, ...lesson.transfer]),
  ];
  const steps = [
    ...teaching.map((_, i) => `teach:${i}`),
    "oral",
    "oral-compare",
    ...lesson.model.map((_, i) => `blend:${i}`),
    "chain",
    ...queue.map((_, i) => `spell:${i}`),
    ...(lesson.supportedWords.length ? ["supported"] : []),
    "read",
    "understand",
    "reading-review",
    "write",
    "writing-review",
    "reflect",
    "done",
  ];
  const legacy = draft.completed
    ? "done"
    : ([
        `teach:${Math.min(draft.teachIndex ?? 0, teaching.length - 1)}`,
        "blend:0",
        `spell:${Math.min(draft.item, queue.length - 1)}`,
        "read",
        "write",
        "writing-review",
      ][draft.step] ?? "teach:0");
  const step =
    steps.includes(draft.flowStep ?? legacy) || draft.flowStep === "challenge"
      ? (draft.flowStep ?? legacy)
      : "teach:0";
  const returnStep = steps.includes(draft.returnStep ?? "")
    ? draft.returnStep!
    : legacy;
  const position = Math.max(0, steps.indexOf(step)),
    sub = Number(step.split(":")[1]);
  const target = queue[sub];
  const spelling =
    draft.spellDrafts?.[String(sub)] ??
    (draft.item === sub ? draft.spelling : "");
  const attempts = draft.attempts
    .slice(draft.roundStart ?? 0)
    .filter((a) => a.word === target);
  const checked = !!attempts.length && attempts.at(-1)!.response === spelling;
  const helped = draft.helpItems?.includes(sub) ?? false,
    heard = draft.heardItems?.includes(sub) ?? false;
  const letters = primerLetters(primerLessons.indexOf(lesson));
  const spellChange = (value: string) =>
    change({
      item: sub,
      spelling: value,
      spellDrafts: { ...draft.spellDrafts, [String(sub)]: value },
    });
  const move = (flowStep: string) => {
    setShowModel(false);
    const broad =
      flowStep.startsWith("teach") || flowStep.startsWith("oral")
        ? 0
        : flowStep.startsWith("blend") || flowStep === "chain"
          ? 1
          : flowStep.startsWith("spell")
            ? 2
            : ["supported", "read", "understand", "reading-review"].includes(
                  flowStep,
                )
              ? 3
              : flowStep === "write"
                ? 4
                : 5;
    change({
      flowStep,
      step: broad,
      ...(flowStep.startsWith("teach:")
        ? { teachIndex: Number(flowStep.split(":")[1]) }
        : {}),
    });
  };
  const canFinish =
    draft.checks.length >= 2 &&
    !!draft.reading &&
    !!draft.writing.trim() &&
    queue.every((w) =>
      draft.attempts.slice(draft.roundStart ?? 0).some((a) => a.word === w),
    );
  const disabled = step.startsWith("spell:")
    ? !spelling.trim() || (!heard && !helped)
    : step === "reading-review"
      ? !draft.reading
      : step === "write"
        ? !draft.writing.trim()
        : step === "writing-review"
          ? draft.checks.length < 2
          : step === "reflect"
            ? !canFinish
            : false;
  const restart = () =>
    change({
      completed: undefined,
      flowStep: "teach:0",
      teachIndex: 0,
      step: 0,
      item: 0,
      spelling: "",
      spellDrafts: {},
      oralTaps: 0,
      roundStart: draft.attempts.length,
      helpItems: [],
      heardItems: [],
      reading: undefined,
      readingHelp: false,
      checks: [],
    });
  const next = () => {
    if (disabled) return;
    if (step === "challenge") return move(returnStep);
    if (step === "done") {
      const following = primerLessons[primerLessons.indexOf(lesson) + 1];
      return following ? go("lesson", following.id) : go("primer");
    }
    if (step.startsWith("spell:") && !checked) {
      change({
        item: sub,
        spelling,
        attempts: [...draft.attempts, checkSpelling(target, spelling, helped)],
      });
      return;
    }
    if (step === "reflect") {
      update((s) => ({
        ...s,
        primerWork: {
          ...s.primerWork,
          [id]: {
            ...finishPrimer(id, s.primerWork?.[id] ?? draft),
            flowStep: "done",
          },
        },
        xpEvents: award(s.xpEvents, `primer-${id}`, 30),
      }));
      return;
    }
    move(steps[position + 1]);
  };
  const titles: Record<string, string> = {
    oral: "Listen for the sounds",
    "oral-compare": "Compare the sounds",
    chain: "What changes?",
    supported: "Words to hear first",
    read: "Read a little at a time",
    understand: "Think about the reading",
    "reading-review": "How did the reading go?",
    write: "Say it, then write it",
    "writing-review": "Check your own work",
    reflect: "Look back",
    done: "Your work is saved",
    challenge: "Try a challenge",
  };
  const title = step.startsWith("teach:")
    ? "Start with the sounds"
    : step.startsWith("blend:")
      ? "Read this word"
      : step.startsWith("spell:")
        ? "Listen. Say it. Spell it."
        : titles[step];
  if (!state.diagnosed)
    return (
      <>
        <Heading title={lesson.title}>
          Start your check-in to save a personal learning path.
        </Heading>
        <Button onClick={start}>Start check-in</Button>
      </>
    );
  return (
    <LessonPlayer
      context={`Primer / ${lesson.title} · Lesson ${Number(id.slice(2))} of ${primerLessons.length}`}
      title={title}
      stepKey={`${id}:${step}`}
      position={step === "challenge" ? 1 : position + 1}
      total={step === "challenge" ? 1 : steps.length}
      onBack={
        step === "challenge"
          ? () => move(returnStep)
          : position > 0
            ? () => move(steps[position - 1])
            : undefined
      }
      onContinue={next}
      disabled={disabled}
      hint={
        step.startsWith("spell:")
          ? "Hear the word, then add your spelling."
          : step === "write"
            ? "Write your own idea before continuing."
            : "Review this step before continuing."
      }
      nextLabel={
        step === "done"
          ? id === primerLessons.at(-1)?.id
            ? "Return to Primer"
            : "Next lesson"
          : "Continue"
      }
      tools={
        <>
          <a href="#dashboard/primer">Primer lessons</a>
          <p>{lesson.focus}</p>
          <AudioSettings state={state} update={update} />
          <button
            className="plain-link"
            onClick={() =>
              change({
                flowStep: "challenge",
                returnStep: step === "challenge" ? returnStep : step,
              })
            }
          >
            Try a challenge
          </button>
          {draft.completed && (
            <button className="plain-link" onClick={restart}>
              Practice this pattern again
            </button>
          )}
          <p>
            Original practice text. Spelling is checked directly; spoken reading
            and original ideas are self-reviewed.
          </p>
        </>
      }
    >
      {step.startsWith("teach:") && (
        <>
          <AudioButton
            {...audio}
            text={teaching[sub]}
            label="Hear the instruction"
          />
          <p className="lesson-direction">{teaching[sub]}</p>
          <div className="sound-print" aria-label="New patterns">
            {lesson.newLetters.map((l) => (
              <span key={l}>{l.replace("_", " · ")}</span>
            ))}
          </div>
        </>
      )}
      {step === "oral" && (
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
              onClick={() =>
                change({ oralTaps: Math.min(8, (draft.oralTaps ?? 0) + 1) })
              }
            >
              Tap a sound
            </Button>
            <span aria-live="polite">{draft.oralTaps ?? 0} taps</span>
            <button
              className="plain-link"
              onClick={() => change({ oralTaps: 0 })}
            >
              Clear taps
            </button>
          </div>
        </>
      )}
      {step === "oral-compare" && (
        <>
          <p>{lesson.oralModel}</p>
          <AudioButton
            {...audio}
            text={lesson.oralModel}
            label="Hear the sound explanation"
          />
        </>
      )}
      {step.startsWith("blend:") && (
        <>
          <p>
            Point to each letter or letter team. Make its sound, then slide the
            sounds together. Try reading the word before you hear it.
          </p>
          <AudioButton
            {...audio}
            text="Point to each letter or letter team. Make its sound, then slide the sounds together. Try reading the word before you hear it."
            label="Hear the instruction"
          />
          <div className="sound-print">
            <span>{lesson.model[sub]}</span>
          </div>
          <AudioButton
            {...audio}
            text={lesson.model[sub]}
            label={`Hear ${lesson.model[sub]}`}
          />
        </>
      )}
      {step === "chain" && (
        <>
          <p className="word-chain">{lesson.chain.join(" → ")}</p>
          <p>
            Say the change, then read the new word. A letter team can make one
            sound; a blend keeps its separate sounds.
          </p>
          <AudioButton
            {...audio}
            text="Say the change, then read the new word. A letter team can make one sound; a blend keeps its separate sounds."
            label="Hear the instruction"
          />
        </>
      )}
      {step.startsWith("spell:") && (
        <>
          <p className="muted">
            Word {sub + 1} of {queue.length} ·{" "}
            {lesson.transfer.includes(target)
              ? "Apply the pattern"
              : "Spelling practice"}
          </p>
          <AudioButton
            {...audio}
            text="Press Hear the word. Say it slowly, then write it or use the letter buttons. Press Continue to check your spelling."
            label="Hear the instruction"
          />
          <AudioButton
            {...audio}
            text={target}
            label="Hear the word"
            onListen={() =>
              change({
                heardItems: [...new Set([...(draft.heardItems ?? []), sub])],
              })
            }
          />
          <label className="spelling-entry">
            Your spelling
            <input
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              value={spelling}
              onChange={(e) => spellChange(e.target.value)}
            />
          </label>
          <div
            className="spelling-tiles"
            aria-label="Letters to build your spelling"
          >
            {letters.map((l) => (
              <button
                type="button"
                key={l}
                aria-label={`Add ${l}`}
                onClick={() => spellChange(spelling + l)}
              >
                {l}
              </button>
            ))}
            <button onClick={() => spellChange(spelling.slice(0, -1))}>
              Erase
            </button>
          </div>
          <button
            className="plain-link"
            onClick={() => {
              setShowModel(!showModel);
              if (!showModel)
                change({
                  helpItems: [...new Set([...(draft.helpItems ?? []), sub])],
                });
            }}
          >
            {showModel ? "Hide the model" : "Show the word for practice"}
          </button>
          {showModel && (
            <div className="comparison-note">
              <strong className="spelling-model">{target}</strong>
              <p>
                Look at every letter, then hide the word and try again. This is
                saved as practice with a model.
              </p>
            </div>
          )}
          {checked ? (
            <div className="spelling-feedback" role="status">
              <p>{spellingHint(target, spelling)}</p>
              <AudioButton
                {...audio}
                text={spellingHint(target, spelling)}
                label="Hear the feedback"
              />
              <p>
                {attempts.at(-1)?.correct
                  ? "Continue to the next activity."
                  : "You can edit your spelling and try again, or continue and return to this word for practice."}
              </p>
            </div>
          ) : (
            <p className="muted">Continue checks your spelling.</p>
          )}
        </>
      )}
      {step === "supported" && (
        <>
          <p>
            These words include patterns beyond this lesson. Listen, notice
            their spellings, and read them in the passage.
          </p>
          <AudioButton
            {...audio}
            text="These words include patterns beyond this lesson. Listen, notice their spellings, and read them in the passage."
            label="Hear the instruction"
          />
          <div className="support-word-list">
            {lesson.supportedWords.map((w) => (
              <AudioButton {...audio} key={w} text={w} label={w} />
            ))}
          </div>
        </>
      )}
      {step === "read" && (
        <>
          <p>Work out the words, then read the passage again smoothly.</p>
          <AudioButton
            {...audio}
            text="Work out the words, then read the passage again smoothly. You can hear the passage if you need help."
            label="Hear the instruction"
          />
          <blockquote className="primer-connected-text">
            {lesson.passage}
          </blockquote>
          <AudioButton
            {...audio}
            text={lesson.passage}
            label="Hear the passage"
            onListen={() => change({ readingHelp: true, reading: "support" })}
          />
        </>
      )}
      {step === "understand" && (
        <>
          <p>{lesson.question}</p>
          <AudioButton
            {...audio}
            text={`${lesson.question} Say your answer. Point to the part that helped you.`}
            label="Hear the question"
          />
          <p>Say your answer. Point to the part that helped you.</p>
          <blockquote>{lesson.passage}</blockquote>
        </>
      )}
      {step === "reading-review" && (
        <fieldset className="review-options">
          <legend>Choose what matches your reading.</legend>
          <AudioButton
            {...audio}
            text="Choose what matches your reading. I worked out the words myself. I used the spoken passage. Or, I need another try."
            label="Hear the choices"
          />
          {(
            [
              ["independent", "I worked out the words myself"],
              ["support", "I used the spoken passage"],
              ["again", "I need another try"],
            ] as const
          ).map(([v, l]) => (
            <label key={v}>
              <input
                type="radio"
                name="reading-rating"
                checked={draft.reading === v}
                disabled={v === "independent" && draft.readingHelp}
                onChange={() => change({ reading: v })}
              />
              {l}
            </label>
          ))}
        </fieldset>
      )}
      {step === "write" && (
        <>
          <p>{lesson.compose}</p>
          <AudioButton
            {...audio}
            text={lesson.compose}
            label="Hear the writing prompt"
          />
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
            text={draft.writing || "Write your idea first, then listen to it."}
            label="Hear my writing"
          />
          <details className="slide-reference">
            <summary>Reading and words you can use</summary>
            <blockquote>{lesson.passage}</blockquote>
            <div className="composition-words">
              {[...new Set(lesson.passage.match(/[A-Za-z]+/g)), ".", "?"].map(
                (w) => (
                  <button
                    key={w}
                    onClick={() =>
                      change({
                        writing:
                          draft.writing +
                          (draft.writing &&
                          !draft.writing.endsWith(" ") &&
                          !/[.?]/.test(w)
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
            </div>
          </details>
        </>
      )}
      {step === "writing-review" && (
        <>
          <blockquote>{draft.writing}</blockquote>
          <AudioButton
            {...audio}
            text="Read or listen to your sentence. Does it tell a whole idea? Check its beginning, spaces, and ending. You can go back to change it."
            label="Hear the review"
          />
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
        </>
      )}
      {step === "reflect" && (
        <>
          <AudioButton
            {...audio}
            text="You can write something you noticed or changed. This is optional. Press Continue to save this lesson and plan your next practice."
            label="Hear the instruction"
          />
          <label>
            Something I noticed or changed (optional)
            <textarea
              rows={3}
              value={draft.reflection}
              onChange={(e) => change({ reflection: e.target.value })}
            />
          </label>
          <p>Continue to save this lesson and plan your next practice.</p>
        </>
      )}
      {step === "done" && (
        <>
          <p>
            {primerReady(id, draft)
              ? "You applied this spelling pattern and reviewed your reading and sentence. It will return after a pause."
              : "A new practice round is planned for tomorrow. Your attempts show what to revisit; you can also explore the next lesson."}
          </p>
          <p>Next review: {draft.due}</p>
          <blockquote>{draft.writing}</blockquote>
        </>
      )}
      {step === "challenge" && (
        <>
          <p>{lesson.extension}</p>
          <AudioButton
            {...audio}
            text={lesson.extension}
            label="Hear the challenge"
          />
        </>
      )}
    </LessonPlayer>
  );
}
