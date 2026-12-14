import AnnotatedPassage from "./AnnotatedPassage";
import WritingField, { SavedWriting } from "./WritingField";
import { courseUnits } from "./course-units";
import {
  blankSession,
  needsSupport,
  sessionKey,
  sessionReady,
} from "./course-engine";
import { books, words } from "./content";
import { vocabularyStartingWords } from "./vocabulary-placement";
import { projectSessions, nextPhase } from "./project-plans";
import { AudioButton, AudioSettings } from "./AudioGuide";
import { addDays, award, dateKey } from "./logic";
import { Button, Heading, Source } from "./ui";
import { evidence } from "./curriculum";
import LessonPlayer from "./LessonPlayer";
import type { State, View } from "./types";
import type { SessionDraft, PracticeRating } from "./course-types";

export default function CourseWorkshop({
  id,
  state,
  update,
  go,
  start,
}: {
  id: string;
  state: State;
  update: (fn: (s: State) => State) => void;
  go: (v: View, id?: string) => void;
  start: () => void;
}) {
  const [unitId, part] = id.split("~"),
    unit = courseUnits.find((u) => u.id === unitId);
  if (!unit) return <Heading title="Choose a unit from your courses" />;
  const index = Math.max(
    0,
    Math.min(
      unit.sessions.length - 1,
      part !== undefined && Number.isFinite(Number(part))
        ? Number(part)
        : (state.courseCursor?.[unit.id] ?? 0),
    ),
  );
  const session = unit.sessions[index],
    key = sessionKey(unit.id, index),
    draft = state.courseWork?.[key] ?? blankSession();
  const change = (patch: Partial<SessionDraft>) =>
    update((s) => ({
      ...s,
      courseCursor: { ...s.courseCursor, [unit.id]: index },
      courseWork: {
        ...s.courseWork,
        [key]: { ...(s.courseWork?.[key] ?? blankSession()), ...patch },
      },
    }));
  const audio = { rate: state.audioRate, voice: state.audioVoice };
  const selected = state.projects.find((p) => p.id === draft.projectId);
  const projectSession = selected
    ? projectSessions(selected)[nextPhase(selected)]
    : undefined;
  const sourceBooks = unit.books
    .map((id) => books.find((b) => b.id === id))
    .filter((b) => !!b);
  const currentWords =
    draft.wordIds
      ?.map((id) => words.find((w) => w.id === id))
      .filter((w) => !!w) ??
    vocabularyStartingWords(state, words)
      .sort((a, b) =>
        (state.words[a.id]?.due ?? "9999").localeCompare(
          state.words[b.id]?.due ?? "9999",
        ),
      )
      .slice(0, 3);
  const support = draft.supportAssigned ?? needsSupport(state, unit, draft);
  const ready = sessionReady(draft, session.review);
  const canFinish =
    !!draft.response.trim() &&
    !!draft.revision.trim() &&
    !!draft.transfer.trim() &&
    !!draft.reflection.trim() &&
    session.review.every((c) => !!draft.ratings[c]);
  const sourceSteps =
    unit.track === "Vocabulary"
      ? currentWords.map((_, i) => `word:${i}`)
      : sourceBooks.map((b) => `source:${b.id}`);
  const steps = [
    ...(support ? ["support", "support-compare"] : []),
    "instruction",
    ...sourceSteps,
    "respond",
    "compare",
    ...(unit.track === "Vocabulary"
      ? currentWords.map((_, i) => `meaning:${i}`)
      : []),
    "revise",
    "reflect",
    "transfer",
    ...session.review.map((_, i) => `review:${i}`),
    "done",
  ];
  // Earlier three-tab drafts map to their unfinished work without replacing it.
  const initial = draft.completed
    ? "done"
    : draft.step === 2
      ? "transfer"
      : draft.step === 1
        ? draft.revision.trim()
          ? "revise"
          : "compare"
        : draft.response.trim()
          ? "respond"
          : support
            ? "support"
            : "instruction";
  const savedStep = draft.flowStep ?? initial;
  const step = [
    ...steps,
    "challenge",
    "return",
    "return-rating",
    "support",
    "support-compare",
  ].includes(savedStep)
    ? savedStep
    : "instruction";
  const position = Math.max(0, steps.indexOf(step));
  const returnStep = steps.includes(draft.returnStep ?? "")
    ? draft.returnStep!
    : draft.completed
      ? "done"
      : "instruction";
  const move = (flowStep: string, patch: Partial<SessionDraft> = {}) =>
    change({
      flowStep,
      supportAssigned: support,
      ...(unit.track === "Vocabulary" && !draft.wordIds
        ? { wordIds: currentWords.map((w) => w.id) }
        : {}),
      ...patch,
    });
  const reference = (
    <details className="slide-reference">
      <summary>Refer to the reading</summary>
      {sourceBooks.map((b) => (
        <article key={b.id}>
          <h3>{b.title}</h3>
          <blockquote>{b.excerpt}</blockquote>
          <Source href={b.source}>{b.author} · Project Gutenberg</Source>
        </article>
      ))}
      {unit.track === "Vocabulary" &&
        currentWords.map((w, i) => (
          <article key={`${w.id}:${i}`}>
            <h3>{w.word}</h3>
            <p>{w.context}</p>
            {draft.modelSeen && <p>{w.meaning}</p>}
          </article>
        ))}
    </details>
  );
  const prior = (
    <details className="slide-reference">
      <summary>Your earlier writing</summary>
      <SavedWriting
        storageKey={`course:${key}:${draft.revision ? "revision" : "response"}`}
        text={draft.revision || draft.response}
      />
    </details>
  );
  const word = currentWords[Number(step.split(":")[1])];
  const book = sourceBooks.find((b) => b.id === step.split(":")[1]);
  const criterion = session.review[Number(step.split(":")[1])];
  const withReading =
    sourceBooks.length > 0 &&
    ["respond", "revise", "transfer", "support", "return"].includes(step);
  const selectedBook =
    sourceBooks.find((b) => b.id === draft.bookId) ?? sourceBooks[0];
  const passage = (b: (typeof sourceBooks)[number]) => (
    <AnnotatedPassage
      key={b.id}
      sourceKey={`excerpt:${b.id}`}
      text={b.excerpt}
      title={b.title}
      source={b.source}
      returnTo={`#dashboard/workshop/${unit.id}~${index}`}
      target={{ course: { key, bookId: b.id } }}
    />
  );
  const readingWorkspace =
    withReading && selectedBook ? (
      <>
        {sourceBooks.length > 1 ? (
          <label>
            Source text
            <select
              value={selectedBook.id}
              onChange={(e) => change({ bookId: e.target.value })}
            >
              {sourceBooks.map((b) => (
                <option value={b.id} key={b.id}>
                  {b.title}
                </option>
              ))}
            </select>
          </label>
        ) : (
          <h2>{selectedBook.title}</h2>
        )}
        <p className="source-location">{selectedBook.location}</p>
        {passage(selectedBook)}
        <Source href={selectedBook.source}>
          {selectedBook.author} · Project Gutenberg
        </Source>
      </>
    ) : undefined;

  const titles: Record<string, string> = {
    instruction: session.title,
    respond: "Try your interpretation",
    compare: "Consider a worked approach",
    revise: "Develop your draft",
    reflect: "Explain your revision",
    transfer: "Use fresh evidence",
    done: "Your lesson is saved",
    support: "Work on one part first",
    "support-compare": "Review your focused practice",
    challenge: "Try a challenge",
    return: "Try the skill again",
    "return-rating": "Review your return",
  };
  const title = step.startsWith("source:")
    ? (book?.title ?? "Read the selection")
    : step.startsWith("word:")
      ? (word?.word ?? "Read the context")
      : step.startsWith("meaning:")
        ? `Consider ${word?.word ?? "the meaning"}`
        : step.startsWith("review:")
          ? "Review one part of your work"
          : titles[step];
  const disabled =
    step === "respond"
      ? !draft.response.trim()
      : step === "compare" || step.startsWith("meaning:")
        ? !draft.response.trim()
        : step === "revise"
          ? !draft.revision.trim()
          : step === "reflect"
            ? !draft.reflection.trim()
            : step === "transfer"
              ? !draft.transfer.trim()
              : step.startsWith("review:")
                ? !draft.ratings[criterion] ||
                  (position === steps.length - 2 && !canFinish)
                : step === "support"
                  ? !draft.supportResponse.trim()
                  : step === "support-compare"
                    ? !draft.supportReviewed
                    : step === "return"
                      ? !draft.reviewResponse.trim()
                      : step === "return-rating"
                        ? !draft.reviewRating
                        : false;
  const next = () => {
    if (disabled) return;
    if (step === "done") {
      if (index === unit.sessions.length - 1) go("courses", unit.track);
      else go("workshop", `${unit.id}~${index + 1}`);
      return;
    }
    if (step === "challenge") return move(returnStep);
    if (step === "return") return move("return-rating");
    if (step === "return-rating")
      return move("done", {
        due: addDays(dateKey(), draft.reviewRating === "independent" ? 7 : 1),
      });
    if (step === "support-compare" && draft.completed) return move("done");
    if (position === steps.length - 2) {
      update((s) => ({
        ...s,
        activeTrack: unit.track,
        courseWork: {
          ...s.courseWork,
          [key]: {
            ...(s.courseWork?.[key] ?? draft),
            completed: new Date().toISOString(),
            due: addDays(dateKey(), ready ? 3 : 1),
            flowStep: !ready && !draft.supportReviewed ? "support" : "done",
            supportAssigned: support || !ready,
          },
        },
        xpEvents: award(s.xpEvents, `course-${key}`, 30),
      }));
      return;
    }
    move(steps[position + 1], step === "respond" ? { modelSeen: true } : {});
  };
  if (!state.diagnosed)
    return (
      <>
        <Heading title={unit.title}>{unit.goal}</Heading>
        <Button onClick={start}>Start check-in to save your work</Button>
      </>
    );
  if (
    unit.track === "Cultivator" &&
    state.profile &&
    state.profile.grade < unit.minGrade
  )
    return (
      <>
        <Heading title="A unit for a later reading collection">
          Your courses offer other ways to practice these reading and writing
          skills.
        </Heading>
        <Button onClick={() => go("courses", "Reader")}>
          Open Reader units
        </Button>
      </>
    );
  const tools = (
    <>
      <a href={`#dashboard/courses/${unit.track}`}>{unit.track} units</a>
      <p>
        {unit.title} · {unit.goal}
      </p>
      <AudioSettings state={state} update={update} />
      <details>
        <summary>Unit outline</summary>
        <nav className="unit-sidebar" aria-label="Unit lessons">
          {unit.sessions.map((s, i) => (
            <p key={s.title}>
              <a
                href={`#dashboard/workshop/${unit.id}~${i}`}
                aria-current={i === index ? "step" : undefined}
              >
                {i + 1}. {s.title}
              </a>
            </p>
          ))}
        </nav>
      </details>
      <details>
        <summary>Connect a book project</summary>
        <label>
          Project for this lesson
          <select
            value={draft.projectId ?? ""}
            onChange={(e) => change({ projectId: e.target.value })}
          >
            <option value="">Choose an ongoing project</option>
            {state.projects.map((p) => (
              <option key={p.id} value={p.id}>
                {books.find((b) => b.id === p.bookId)?.title ?? p.bookId}
              </option>
            ))}
          </select>
        </label>
        {selected && (
          <a href={`#dashboard/project/${selected.id}`}>Open this project</a>
        )}
        <p>
          <a href="#dashboard/library">Choose a book project</a>
        </p>
      </details>
      {unit.track === "Vocabulary" && (
        <details>
          <summary>Choose this lesson’s words</summary>
          {currentWords.map((w, i) => (
            <label key={i}>
              Word {i + 1}
              <select
                value={w.id}
                onChange={(e) => {
                  const ids = currentWords.map((w) => w.id);
                  ids[i] = e.target.value;
                  change({ wordIds: ids, flowStep: "instruction" });
                }}
              >
                {words.map((w) => (
                  <option key={w.id} value={w.id}>
                    {w.word}
                  </option>
                ))}
              </select>
            </label>
          ))}
          <a href="#dashboard/vocabulary">Word collections and placement</a>
        </details>
      )}
      <button className="plain-link" onClick={() => move("instruction")}>
        Return to the first step
      </button>
      <button
        className="plain-link"
        onClick={() =>
          move("challenge", {
            returnStep: step === "challenge" ? returnStep : step,
          })
        }
      >
        Challenge path
      </button>
      {(support || (!ready && draft.completed)) && (
        <button className="plain-link" onClick={() => move("support")}>
          Open recommended practice
        </button>
      )}
      {draft.completed && (
        <button className="plain-link" onClick={() => move("return")}>
          Practice after a pause
        </button>
      )}
      <details>
        <summary>Earlier work in this unit</summary>
        {unit.sessions.slice(0, index).map((s, i) => (
          <div key={s.title}>
            <h3>{s.title}</h3>
            <p>
              {state.courseWork?.[sessionKey(unit.id, i)]?.revision ||
                state.courseWork?.[sessionKey(unit.id, i)]?.response ||
                "No saved work yet."}
            </p>
          </div>
        ))}
      </details>
      <details>
        <summary>Instructional sources and progression</summary>
        <p>
          These original units use modeling, practice, revision, and transfer.
          Self-review guides practice; it is not an automatic writing score.
        </p>
        {unit.sources.map((k) => {
          const s = evidence[k as keyof typeof evidence];
          return (
            <p key={k}>
              <Source href={s.url}>{s.title}</Source> {s.detail}
            </p>
          );
        })}
      </details>
    </>
  );
  const auxiliary =
    ["challenge", "return", "return-rating"].includes(step) ||
    (draft.completed && ["support", "support-compare"].includes(step));
  return (
    <LessonPlayer
      context={`${unit.track} / ${unit.title} · Lesson ${index + 1} of ${unit.sessions.length}`}
      title={title}
      stepKey={`${key}:${step}`}
      position={
        auxiliary
          ? step.endsWith("rating") || step.endsWith("compare")
            ? 2
            : 1
          : position + 1
      }
      total={auxiliary ? (step === "challenge" ? 1 : 2) : steps.length}
      tools={tools}
      reference={readingWorkspace}
      onBack={
        step === "challenge"
          ? () => move(returnStep)
          : step === "return-rating"
            ? () => move("return")
            : auxiliary
              ? () => move(draft.completed ? "done" : "instruction")
              : position > 0
                ? () => move(steps[position - 1])
                : undefined
      }
      onContinue={next}
      disabled={disabled}
      hint={
        step.startsWith("review:") || step === "return-rating"
          ? "Choose the description that matches your work."
          : "Add your response before continuing."
      }
      nextLabel={
        step === "done"
          ? index < unit.sessions.length - 1
            ? "Next lesson"
            : "Return to course"
          : "Continue"
      }
    >
      {step === "instruction" && (
        <>
          <p>{session.teaching}</p>
          <AudioButton
            {...audio}
            text={`${session.title}. ${session.teaching}`}
            label="Listen to the instruction"
          />
        </>
      )}
      {step.startsWith("source:") && book && (
        <>
          <p className="source-location">{book.location}</p>
          {passage(book)}
          <AudioButton
            {...audio}
            text={book.excerpt}
            label="Hear the selection"
          />
          <p>
            <a href={`#dashboard/library/${book.id}?read=1`}>
              Read the assigned chapters
            </a>
          </p>
          <Source href={book.source}>{book.author} · Project Gutenberg</Source>
        </>
      )}
      {step.startsWith("word:") && word && (
        <>
          <blockquote>{word.context}</blockquote>
          <AudioButton
            {...audio}
            text={word.context}
            label="Hear the context"
          />
          <p>Consider the clues before checking the meaning.</p>
        </>
      )}
      {step === "respond" && (
        <>
          <p>{session.task}</p>
          <AudioButton {...audio} text={session.task} label="Hear the task" />
          <WritingField
            storageKey={`course:${key}:response`}
            label="Your reading notes or first attempt"
            value={draft.response}
            onChange={(value) =>
              change({
                response: value,
                ...(!draft.wordIds && unit.track === "Vocabulary"
                  ? { wordIds: currentWords.map((w) => w.id) }
                  : {}),
              })
            }
          />

          {!withReading && reference}
        </>
      )}
      {step === "compare" && (
        <>
          <p className="muted">A worked approach · original commentary</p>
          <p>
            {draft.response.trim()
              ? session.model
              : "Use Back to make a first attempt before comparing."}
          </p>
          <p>
            Your interpretation can differ when its evidence and reasoning hold.
          </p>
          {prior}
        </>
      )}
      {step.startsWith("meaning:") && word && (
        <>
          <p>{word.meaning}</p>
          <p>{word.parts}</p>
          <blockquote>{word.example}</blockquote>
          <Source href={word.source}>Word reference</Source>
          {prior}
        </>
      )}
      {step === "revise" && (
        <>
          <p>{session.task}</p>
          <WritingField
            storageKey={`course:${key}:revision`}
            label="Developed draft or revision"
            value={draft.revision}
            rows={9}
            onChange={(value) => change({ revision: value })}
          />

          <details className="slide-reference">
            <summary>Your first attempt and worked approach</summary>
            <SavedWriting
              storageKey={`course:${key}:response`}
              text={draft.response}
            />
            <p>{draft.response.trim() ? session.model : ""}</p>
          </details>
          {!withReading && reference}
        </>
      )}
      {step === "reflect" && (
        <>
          <WritingField
            storageKey={`course:${key}:reflection`}
            label="What did you change, and why does it improve the work?"
            value={draft.reflection}
            rows={6}
            onChange={(value) => change({ reflection: value })}
          />

          {prior}
        </>
      )}
      {step === "transfer" && (
        <>
          <p>{session.transfer}</p>
          {projectSession && (
            <details>
              <summary>Apply this to your book project</summary>
              <p>{projectSession.reading}</p>
              <p>{projectSession.prompt}</p>
            </details>
          )}
          <WritingField
            storageKey={`course:${key}:transfer`}
            label="Independent transfer"
            value={draft.transfer}
            rows={8}
            onChange={(value) => change({ transfer: value })}
          />

          {!withReading && reference}
        </>
      )}
      {step.startsWith("review:") && (
        <>
          <fieldset className="review-options">
            <legend>{criterion}</legend>
            {[
              ["independent", "I can show this independently"],
              ["support", "I did this with support"],
              ["again", "I need more practice"],
            ].map(([value, label]) => (
              <label key={value}>
                <input
                  type="radio"
                  name="criterion"
                  value={value}
                  checked={draft.ratings[criterion] === value}
                  onChange={() =>
                    change({
                      ratings: {
                        ...draft.ratings,
                        [criterion]: value as PracticeRating,
                      },
                    })
                  }
                />
                {label}
              </label>
            ))}
          </fieldset>
          {prior}
          <details className="slide-reference">
            <summary>Your transfer response</summary>
            <SavedWriting
              storageKey={`course:${key}:transfer`}
              text={draft.transfer}
            />
          </details>
        </>
      )}
      {step === "support" && (
        <>
          <p>{unit.support.teaching}</p>
          <p>{unit.support.task}</p>
          {session.review
            .filter(
              (c) => draft.ratings[c] && draft.ratings[c] !== "independent",
            )
            .map((c) => (
              <p key={c}>
                <strong>Your selected focus:</strong> {c}
              </p>
            ))}
          <AudioButton
            {...audio}
            text={`${unit.support.teaching} ${unit.support.task}`}
            label="Hear the focused practice"
          />
          <WritingField
            storageKey={`course:${key}:supportResponse`}
            label="Your focused practice"
            value={draft.supportResponse}
            rows={5}
            onChange={(value) => change({ supportResponse: value })}
          />

          {!withReading && reference}
        </>
      )}
      {step === "support-compare" && (
        <>
          <p>{unit.support.model}</p>
          <blockquote>{draft.supportResponse}</blockquote>
          <label>
            <input
              type="checkbox"
              checked={!!draft.supportReviewed}
              onChange={(e) => change({ supportReviewed: e.target.checked })}
            />
            I compared my work and identified a next step.
          </label>
        </>
      )}
      {step === "challenge" && (
        <>
          <p>{unit.challenge}</p>
          <AudioButton
            {...audio}
            text={unit.challenge}
            label="Hear the challenge"
          />
        </>
      )}
      {step === "return" && (
        <>
          <p>{session.transfer}</p>
          <WritingField
            storageKey={`course:${key}:reviewResponse`}
            label="Return task"
            value={draft.reviewResponse}
            rows={7}
            onChange={(value) => change({ reviewResponse: value })}
          />

          {!withReading && reference}
        </>
      )}
      {step === "return-rating" && (
        <fieldset className="review-options">
          <legend>Review after returning</legend>
          {[
            ["independent", "Applied independently"],
            ["support", "Used support"],
            ["again", "Need another round"],
          ].map(([v, l]) => (
            <label key={v}>
              <input
                type="radio"
                name="return-rating"
                checked={draft.reviewRating === v}
                onChange={() => change({ reviewRating: v as PracticeRating })}
              />
              {l}
            </label>
          ))}
        </fieldset>
      )}
      {step === "done" && (
        <>
          <p>Your draft, revision, and self-review are in your notebook.</p>
          <p>
            {ready
              ? "Return after a pause to apply the skill again."
              : "Your self-review identified a skill to keep practicing. Your challenge path and the next lesson remain available."}
          </p>
          <p>Next review: {draft.due}</p>
          <a href="#dashboard/notebook">Read your saved work</a>
        </>
      )}
    </LessonPlayer>
  );
}
