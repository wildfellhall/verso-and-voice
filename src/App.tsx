import VocabularyTrainer, { VocabularySessionNotes } from "./VocabularyTrainer";
import { blankSession } from "./course-engine";
import { StudyToolsProvider } from "./StudyTools";
import { DecoTopBorder } from "./Deco";
import { SavedWriting } from "./WritingField";
import LessonPlayer from "./LessonPlayer";
import { InlineWordmark } from "./Wordmark";
import { AudioButton } from "./AudioGuide";
import CourseOverview from "./CourseOverview";
import CourseWorkshop from "./CourseWorkshop";
import { PrimerCourse, PrimerLessonView } from "./PrimerCourse";
import { primerLessons } from "./primer-data";
import { courseUnits } from "./course-units";
import VocabularyCheck from "./VocabularyCheck";
import { vocabularyStartingWords } from "./vocabulary-placement";
import { vocabularyBands } from "./vocabulary-data";
import { useEffect, useRef, useState } from "react";
import { Button, Progress, Heading, Source, Empty } from "./ui";
import { Arrow, CourseGlyph, Mark, TinyIcon } from "./art";
import Landing from "./Landing";
import { reading as landingReading } from "./landing-study";
import Library from "./Library";
import {
  OnlineLibrary,
  OnlineReading,
  onlineReadingBook,
} from "./OnlineLibrary";
import Navigation from "./Navigation";
import { parseRoute, routeHref, type Route } from "./routes";
import Dashboard from "./Dashboard";
import { reconcileDailyPlan } from "./daily-plan";
import InterestPicker from "./InterestPicker";
import { Curriculum, StageWorkspace } from "./Learning";
import { stages } from "./curriculum";
import { Projects, ProjectWorkspace } from "./Projects";
import {
  projectSessions,
  projectDate,
  completedCount,
  projectComplete,
  nextPhase,
} from "./project-plans";
import { books, courses, formats, interests, lessons, words } from "./content";
import { questions } from "./questions";
import {
  addDays,
  award,
  strandBand,
  diagnosticSkills,
  DIAGNOSTIC_LENGTH,
  EXTENSION_LENGTH,
  dateKey,
  emptyState,
  loadState,
  nextQuestion,
  reviewInterval,
  suggestedCourse,
  totalXp,
} from "./logic";
import type { LessonDraft, State, View, Word } from "./types";

const readRoute = (): Route => {
  const route = parseRoute(location.hash, loadState().diagnosed);
  const canonical = routeHref(route.view, route.id, route.query);
  if (location.hash && location.hash !== canonical)
    history.replaceState(null, "", canonical);
  return route;
};
const dateLabel = (s: string) =>
  new Date(s + "T12:00:00").toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
const cleanDraft: LessonDraft = {
  response: "",
  reflection: "",
  checks: [],
  mode: "independent",
};
const gradeLabel = (n: number) => (n === 0 ? "Kindergarten" : `Grade ${n}`);

function ResponseMode({
  value,
  onChange,
}: {
  value: string;
  onChange: (s: string) => void;
}) {
  return (
    <label className="response-mode">
      How did you respond?
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="independent">I wrote it myself</option>
        <option value="dictated">I spoke; a grown-up wrote my words</option>
        <option value="supported">I wrote with some help</option>
      </select>
    </label>
  );
}

export default function App() {
  const [state, setState] = useState<State>(loadState),
    [route, setRoute] = useState<Route>(readRoute),
    [notice, setNotice] = useState(""),
    [storageError, setStorageError] = useState(false);
  const mainRef = useRef<HTMLElement>(null);
  const update = (fn: (s: State) => State) =>
    setState((s) => reconcileDailyPlan(fn(s)));
  const go = (view: View, id?: string) => {
    location.hash = routeHref(view, id);
  };
  const start = () =>
    go(
      !state.profile
        ? "onboarding"
        : !state.diagnosed
          ? "diagnostic"
          : "dashboard",
    );
  useEffect(() => {
    const handle = () => {
      if (location.hash === "#main") return;
      setRoute(readRoute());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener("hashchange", handle);
    return () => window.removeEventListener("hashchange", handle);
  }, []);
  useEffect(() => {
    try {
      localStorage.setItem("literacy-garden-v1", JSON.stringify(state));
      setStorageError(false);
    } catch {
      setStorageError(true);
    }
  }, [state]);
  useEffect(() => {
    // Step-based lessons own their title and focus, including on a direct visit.
    if (!mainRef.current?.querySelector(".lesson-player")) {
      const heading = mainRef.current?.querySelector<HTMLHeadingElement>("h1");
      document.title = `${route.view === "home" ? "Reading & writing" : heading?.textContent?.trim() || "Dashboard"} · Verso & Voice`;
      (heading?.hasAttribute("tabindex") ? heading : mainRef.current)?.focus({
        preventScroll: true,
      });
    }
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  }, [route]);
  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(""), 4500);
    return () => clearTimeout(timer);
  }, [notice]);
  const protectedView = [
    "diagnostic",
    "results",
    "lesson",
    "workshop",
    "vocabulary",
    "projects",
    "project",
    "notebook",
    "settings",
  ].includes(route.view);
  useEffect(() => {
    if (state.diagnosticRetaking && route.view === "results") go("diagnostic");
    else if (protectedView && !state.profile) go("onboarding");
    else if (
      state.profile &&
      !state.diagnosed &&
      [
        "results",
        "lesson",
        "workshop",
        "vocabulary",
        "projects",
        "project",
        "notebook",
      ].includes(route.view)
    )
      go("diagnostic");
  }, [route.view, state.profile, state.diagnosed, state.diagnosticRetaking]);
  const isHome = route.view === "home";
  const focused =
    ["lesson", "workshop", "stage", "project", "diagnostic"].includes(
      route.view,
    ) ||
    (route.view === "vocabulary" && !!route.id);
  const xp = totalXp(state.xpEvents),
    completed = Object.values(state.lessons).filter((d) => d.completed).length;
  const lessonStart = (id: string) => {
    if (!state.diagnosed) start();
    else go("lesson", id);
  };
  const notify = (s: string) => setNotice(s);
  const render = () => {
    switch (route.view) {
      case "home":
        return (
          <Landing
            start={() => go("dashboard")}
            returning={!!state.profile}
            draft={state.udolphoStudy}
            onDraftChange={(udolphoStudy) =>
              update((s) => ({ ...s, udolphoStudy }))
            }
          />
        );
      case "onboarding":
        return <Onboarding state={state} update={update} go={go} />;
      case "diagnostic":
        return (
          state.profile && <Diagnostic state={state} update={update} go={go} />
        );
      case "results":
        return (
          state.profile && <Results state={state} update={update} go={go} />
        );
      case "dashboard":
        return (
          <Dashboard state={state} go={go} start={start} update={update} />
        );
      case "courses":
        return (
          <CourseOverview
            state={state}
            update={update}
            go={go}
            start={start}
            id={route.id}
          />
        );
      case "stage":
        return (
          <StageWorkspace
            key={route.id}
            state={state}
            update={update}
            go={go}
            start={start}
            id={route.id ?? "primer-foundations"}
            notify={notify}
          />
        );
      case "primer":
        return (
          <PrimerCourse state={state} update={update} go={go} start={start} />
        );
      case "workshop":
        return (
          <CourseWorkshop
            key={route.id}
            id={route.id ?? ""}
            state={state}
            update={update}
            go={go}
            start={start}
          />
        );
      case "lesson":
        if (route.id?.startsWith("p-"))
          return (
            <PrimerLessonView
              key={route.id}
              id={route.id}
              state={state}
              update={update}
              go={go}
              start={start}
            />
          );
        return (
          <LessonView
            key={route.id}
            id={route.id ?? lessons[0].id}
            state={state}
            update={update}
            go={go}
            notify={notify}
          />
        );
      case "vocabulary":
        return (
          <Vocabulary
            state={state}
            update={update}
            notify={notify}
            id={route.id}
            go={go}
          />
        );
      case "catalog":
        return <OnlineLibrary state={state} update={update} />;
      case "reading":
        return (
          <OnlineReading
            key={route.id}
            id={route.id ?? ""}
            state={state}
            update={update}
          />
        );
      case "library":
        return (
          <Library
            key={route.id ?? `browse-${route.query ?? ""}`}
            state={state}
            update={update}
            go={go}
            filter={route.id}
            start={start}
          />
        );
      case "projects":
        return (
          <Projects
            key={route.id}
            state={state}
            go={go}
            initialStatus={route.id}
          />
        );
      case "project":
        return (
          <ProjectWorkspace
            key={route.id}
            id={route.id ?? ""}
            state={state}
            update={update}
            go={go}
            notify={notify}
          />
        );
      case "notebook":
        return <Notebook state={state} go={go} update={update} />;
      case "settings":
        return (
          <Settings state={state} update={update} go={go} notify={notify} />
        );
    }
  };
  return (
    <StudyToolsProvider state={state} update={update}>
      <div
        className={`${isHome ? "landing-shell" : "app-shell"} ${focused ? "focus-shell" : ""} student-${(state.activeTrack ?? state.profile?.course ?? "Reader").toLowerCase()} view-${route.view} ${state.largeText ? "large-text" : ""}`}
      >
        <a
          className="skip-link"
          href="#main"
          onClick={(e) => {
            e.preventDefault();
            mainRef.current?.focus();
          }}
        >
          Skip to content
        </a>
        {focused ? (
          <header className="focus-header">
            <a href="#dashboard" className="focus-exit">
              <Arrow back /> Back to dashboard
            </a>
            <a
              href="#home"
              className="focus-brand"
              aria-label="Verso & Voice home"
            >
              <InlineWordmark />
            </a>
            <span className="focus-save">Saved on this device</span>
          </header>
        ) : (
          <Navigation view={route.view} />
        )}
        {storageError && (
          <div role="alert" className="storage-warning">
            This browser could not save your work. Keep this tab open and export
            your notebook from Preferences.
          </div>
        )}
        <main
          id="main"
          ref={mainRef}
          tabIndex={-1}
          className={isHome ? "" : "main-content"}
        >
          {!isHome && !focused && route.view !== "dashboard" && (
            <a className="workspace-return" href="#dashboard">
              <Arrow back /> Back to dashboard
            </a>
          )}
          <div className="site-top-rule">
            <DecoTopBorder />
          </div>
          {render()}
        </main>
        {!focused && (
          <footer className="footer">
            <a href="#home">Verso &amp; Voice</a>
            {!isHome && state.profile && (
              <span className="save-indicator">Saved on this device</span>
            )}
          </footer>
        )}
        {notice && (
          <div className="toast" role="status">
            <TinyIcon name="check" />
            {notice}
          </div>
        )}
      </div>
    </StudyToolsProvider>
  );
}

function Onboarding({
  state,
  update,
  go,
}: {
  state: State;
  update: (fn: (s: State) => State) => void;
  go: (v: View) => void;
}) {
  const [name, setName] = useState(state.profile?.name ?? ""),
    [grade, setGrade] = useState(state.profile?.grade ?? 0),
    [chosen, setChosen] = useState<string[]>(state.profile?.interests ?? []);
  return (
    <div className="narrow">
      <Heading title="Your profile">
        Choose your grade and interests before the reading check-in.
      </Heading>
      <form
        className="panel onboarding-form"
        onSubmit={(e) => {
          e.preventDefault();
          update((s) => ({
            ...s,
            profile: {
              name: name.trim() || "Reader",
              grade,
              interests: chosen,
            },
          }));
          go("diagnostic");
        }}
      >
        <label>
          What should we call you?
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="A first name or nickname"
            maxLength={30}
          />
        </label>
        <label>
          Which grade are you in?
          <select
            value={grade}
            onChange={(e) => setGrade(Number(e.target.value))}
          >
            {Array.from({ length: 13 }, (_, n) => (
              <option key={n} value={n}>
                {gradeLabel(n)}
              </option>
            ))}
          </select>
        </label>
        <fieldset>
          <legend>What interests you?</legend>
          <InterestPicker chosen={chosen} onChange={setChosen} />
        </fieldset>
        <div className="gentle-note">
          <TinyIcon name="leaf" />
          <p>
            Next: 30 adaptive questions and a writing sample, with an optional
            six-question challenge. Pause and return whenever you need. It’s
            okay not to know. A grown-up can help with directions.
          </p>
        </div>
        <Button type="submit">
          Find my starting place
          <Arrow />
        </Button>
        <p className="muted small">
          Your work stays in this browser on this device.
        </p>
      </form>
    </div>
  );
}

function Diagnostic({
  state,
  update,
  go,
}: {
  state: State;
  update: (fn: (s: State) => State) => void;
  go: (v: View) => void;
}) {
  const [selected, setSelected] = useState<number | null>(null);
  const question = nextQuestion(
      state.profile!.grade,
      state.answers,
      questions,
      state.diagnosticExtension,
    ),
    limit =
      DIAGNOSTIC_LENGTH + (state.diagnosticExtension ? EXTENSION_LENGTH : 0),
    writing = state.answers.length >= limit;
  const questionHeading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    questionHeading.current?.focus({ preventScroll: true });
  }, [question?.id]);
  const finish = () => {
    update((s) => ({
      ...s,
      diagnosed: true,
      diagnosticRetaking: false,
      profile: {
        ...s.profile!,
        course: suggestedCourse(s.profile!.grade, s.answers),
      },
      xpEvents: award(s.xpEvents, "diagnostic", 20),
    }));
    go("results");
  };
  return (
    <div className="narrow diagnostic">
      <div className="between">
        <p className="eyebrow">Your starting place</p>
        <button className="plain-link" onClick={() => go("dashboard")}>
          Save & leave
        </button>
      </div>
      <Progress
        value={state.answers.length + (state.diagnosed ? 1 : 0)}
        max={limit + 1}
        label="Diagnostic progress"
      />
      {writing ? (
        <>
          {!state.diagnosticExtension && (
            <aside className="diagnostic-challenge">
              <div>
                <h2>Try a further challenge?</h2>
                <p>
                  Six more questions probe beyond your current responses. You
                  can also continue straight to writing.
                </p>
              </div>
              <Button
                secondary
                onClick={() =>
                  update((s) => ({ ...s, diagnosticExtension: true }))
                }
              >
                Try six harder questions
              </Button>
            </aside>
          )}
          <Heading title="Writing sample">
            There is no single right story. Your response will be saved for you
            to revisit.
          </Heading>
          <div className="panel">
            <p className="writing-prompt">
              {strandBand(state.profile!.grade, state.answers, "Meaning") <= 1
                ? "Imagine a cat has found a new place to sit. Tell what happens. Write a sentence, or say it for a grown-up to write."
                : strandBand(state.profile!.grade, state.answers, "Meaning") >=
                    4
                  ? "The mayor called the new reading room a gift to everyone. Its doors stood open all day, but only those who could leave work before sunset ever crossed its threshold. Interpret the tension between the mayor’s claim and the final detail. Support your reading, consider another explanation, and explain what further evidence would help you decide."
                  : "A character discovers a locked garden. Should they try to enter? Give your view and a reason. Consider a different view, too."}
            </p>
            <label>
              Your response
              <textarea
                rows={6}
                value={state.sample}
                onChange={(e) =>
                  update((s) => ({ ...s, sample: e.target.value }))
                }
                placeholder="Begin with your own idea…"
              />
            </label>
            <ResponseMode
              value={state.sampleMode}
              onChange={(sampleMode) => update((s) => ({ ...s, sampleMode }))}
            />
            <p className="muted small">
              This original writing task is saved, not automatically scored.
              Your suggested path comes from the question responses and can be
              adjusted.
            </p>
            <Button disabled={!state.sample.trim()} onClick={finish}>
              See my starting place
              <Arrow />
            </Button>
          </div>
        </>
      ) : question ? (
        <>
          <div className="diagnostic-meta">
            <span>
              Question {state.answers.length + 1} of {limit}
            </span>
            <span>{question.skill}</span>
          </div>
          <div className="panel question-panel" key={question.id}>
            {question.passage && <blockquote>{question.passage}</blockquote>}
            <h1 ref={questionHeading} tabIndex={-1}>
              {question.prompt}
            </h1>
            <div
              className="answer-options"
              role="radiogroup"
              aria-label="Choose an answer"
              onKeyDown={(e) => {
                if (
                  ![
                    "ArrowUp",
                    "ArrowDown",
                    "ArrowLeft",
                    "ArrowRight",
                    "Home",
                    "End",
                  ].includes(e.key)
                )
                  return;
                e.preventDefault();
                const items = Array.from(
                  e.currentTarget.querySelectorAll<HTMLButtonElement>(
                    'button[role="radio"]',
                  ),
                );
                const index = items.indexOf(
                  document.activeElement as HTMLButtonElement,
                );
                const next =
                  e.key === "Home"
                    ? 0
                    : e.key === "End"
                      ? items.length - 1
                      : (index +
                          (["ArrowUp", "ArrowLeft"].includes(e.key) ? -1 : 1) +
                          items.length) %
                        items.length;
                items[next].focus();
                items[next].click();
              }}
            >
              {question.options.map((a, i) => (
                <button
                  key={i}
                  role="radio"
                  tabIndex={
                    selected === i || (selected === null && i === 0) ? 0 : -1
                  }
                  aria-checked={selected === i}
                  className={selected === i ? "selected" : ""}
                  onClick={() => setSelected(i)}
                >
                  <span>{String.fromCharCode(65 + i)}</span>
                  {a}
                  <span className="radio-dot" />
                </button>
              ))}
              <button
                role="radio"
                tabIndex={selected === -1 ? 0 : -1}
                aria-checked={selected === -1}
                className={`unsure ${selected === -1 ? "selected" : ""}`}
                onClick={() => setSelected(-1)}
              >
                I’m not sure yet
                <span className="radio-dot" />
              </button>
            </div>
            <div className="between">
              <span className="muted small">Take your time.</span>
              <Button
                disabled={selected === null}
                onClick={() => {
                  if (selected === null) return;
                  update((s) => ({
                    ...s,
                    answers: [
                      ...s.answers,
                      {
                        questionId: question.id,
                        selected,
                        correct: selected === question.answer,
                        band: question.band,
                        skill: question.skill,
                      },
                    ],
                  }));
                  setSelected(null);
                }}
              >
                Continue
                <Arrow />
              </Button>
            </div>
          </div>
          <details className="support">
            <summary>Helping a young learner?</summary>
            <p>
              Read navigation and directions aloud. Let the learner read the
              item text and choose independently. If they cannot read an item,
              select “I’m not sure yet.” The writing step allows dictation. This
              check does not assess oral reading fluency or establish a
              standardized reading level. The question passages are original
              exercises.
            </p>
          </details>
        </>
      ) : null}
    </div>
  );
}

function Results({
  state,
  update,
  go,
}: {
  state: State;
  update: (fn: (s: State) => State) => void;
  go: (v: View, id?: string) => void;
}) {
  const course = state.profile!.course ?? "Primer";
  return (
    <div className="narrow">
      <div className="result-top">
        <CourseGlyph course={course} />
        <p className="eyebrow">Suggested course</p>
        <h1>Welcome to {course}.</h1>
        <p>
          {course === "Primer"
            ? "We’ll begin with sounds, words, and small sentences of your own."
            : course === "Reader"
              ? "We’ll explore stories and turn your observations into connected ideas."
              : "We’ll explore substantial texts through interpretation and creative work."}
        </p>
      </div>
      <div className="panel">
        <h2>What we noticed</h2>
        <div className="skill-results">
          {diagnosticSkills
            .filter((skill) => state.answers.some((a) => a.skill === skill))
            .map((skill) => {
              const a = state.answers.filter((x) => x.skill === skill);
              return (
                <div key={skill}>
                  <span>{skill}</span>
                  <span>
                    {a.filter((x) => x.correct).length} of {a.length} prompts
                    answered correctly
                  </span>
                </div>
              );
            })}
        </div>
        <p className="muted small">
          Questions varied in difficulty. These counts describe this check-in,
          not mastery or a grade-equivalent score. Your writing is saved for
          reflection.
        </p>
        <details className="support">
          <summary>Review the questions and explanations</summary>
          {state.answers.map((a) => {
            const q = questions.find((q) => q.id === a.questionId);
            if (!q)
              return (
                <p key={a.questionId}>
                  An earlier question is retained in your saved record.
                </p>
              );
            return (
              <div className="review-answer" key={q.id}>
                <strong>{q.prompt}</strong>
                <p>Your answer: {q.options[a.selected] ?? "Not sure yet"}</p>
                <p>{q.explanation}</p>
              </div>
            );
          })}
        </details>
        <details className="support">
          <summary>Take the expanded check-in again</summary>
          <p>
            Your earlier responses, writing, and course work will be kept. The
            new check has 30 questions, an optional challenge, and writing.
          </p>
          <Button
            secondary
            onClick={() => {
              update((s) => ({
                ...s,
                diagnosticHistory: [
                  ...(s.diagnosticHistory ?? []),
                  {
                    answers: s.answers,
                    sample: s.sample,
                    sampleMode: s.sampleMode,
                    course: s.profile?.course,
                  },
                ],
                answers: [],
                sample: "",
                diagnosticExtension: false,
                diagnosticRetaking: true,
              }));
              go("diagnostic");
            }}
          >
            Start a new check-in
          </Button>
        </details>
        {!!state.diagnosticHistory?.length && (
          <details className="support">
            <summary>Earlier check-ins</summary>
            {state.diagnosticHistory.map((h, i) => (
              <article key={i}>
                <h3>
                  Check-in {i + 1} · {h.answers.length} questions
                </h3>
                <p>
                  {h.course} · {h.sampleMode}
                </p>
                <p className="preserve">{h.sample}</p>
              </article>
            ))}
          </details>
        )}
        <div className="button-row result-actions">
          <label className="compact-label">
            Adjust my starting course
            <select
              value={course}
              onChange={(e) =>
                update((s) => ({
                  ...s,
                  profile: {
                    ...s.profile!,
                    course: e.target.value as
                      "Primer" | "Reader" | "Cultivator",
                  },
                }))
              }
            >
              <option>Primer</option>
              <option>Reader</option>
              <option>Cultivator</option>
            </select>
          </label>
          <Button
            onClick={() =>
              state.pendingPlan
                ? go("library", state.pendingPlan.bookId)
                : go("dashboard")
            }
          >
            {state.pendingPlan
              ? "Return to my book plan"
              : "Go to my dashboard"}
            <Arrow />
          </Button>
        </div>
      </div>
    </div>
  );
}

function LetterTiles({ letters }: { letters: string[] }) {
  const [built, setBuilt] = useState<string[]>([]);
  return (
    <div className="tile-builder">
      <div className="tile-result" aria-live="polite">
        {built.length ? (
          built.join(letters.some((l) => l.length > 1) ? " " : "")
        ) : (
          <span>Select letters to build a word</span>
        )}
      </div>
      <div className="tiles">
        {letters.map((l, i) => (
          <button
            key={i}
            onClick={() => setBuilt([...built, l])}
            aria-label={`Add ${l}`}
          >
            {l}
          </button>
        ))}
        <button
          className="tile-clear"
          onClick={() => setBuilt(built.slice(0, -1))}
          disabled={!built.length}
        >
          Undo
        </button>
        <button
          className="tile-clear"
          onClick={() => setBuilt([])}
          disabled={!built.length}
        >
          Clear
        </button>
      </div>
    </div>
  );
}

function LessonView({
  id,
  state,
  update,
  go,
  notify,
}: {
  id: string;
  state: State;
  update: (fn: (s: State) => State) => void;
  go: (v: View, id?: string) => void;
  notify: (s: string) => void;
}) {
  const index = lessons.findIndex((l) => l.id === id),
    lesson = lessons[index],
    draft = state.lessons[id] ?? cleanDraft;
  const [model, setModel] = useState(!!draft.completed),
    [speechError, setSpeechError] = useState("");
  const [lessonStep, setLessonStep] = useState(
    draft.completed ? "review" : draft.response ? "write" : "read",
  );
  if (!lesson)
    return (
      <Empty
        title="Let’s find your lesson."
        action={<Button onClick={() => go("primer")}>Open Primer</Button>}
      >
        Choose a session from the unit.
      </Empty>
    );
  if (index > 0 && !state.lessons[lessons[index - 1].id]?.completed)
    return (
      <Empty
        title="Begin with the earlier sounds."
        action={<Button onClick={() => go("primer")}>Back to the unit</Button>}
      >
        The sessions build on one another. Complete the previous session first.
      </Empty>
    );
  const change = (patch: Partial<LessonDraft>) =>
    update((s) => ({
      ...s,
      lessons: {
        ...s.lessons,
        [id]: { ...(s.lessons[id] ?? cleanDraft), ...patch },
      },
    }));
  const complete = () => {
    change({ completed: new Date().toISOString() });
    update((s) => ({ ...s, xpEvents: award(s.xpEvents, "lesson-" + id, 30) }));
    notify(
      draft.completed
        ? "Your revision is saved."
        : "Session complete. 30 XP added.",
    );
    go("primer");
  };
  const listen = () => {
    if (!("speechSynthesis" in window)) {
      setSpeechError(
        "Speech is unavailable in this browser. Read the passage with a grown-up.",
      );
      return;
    }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(lesson.passage!);
    u.lang = "en-US";
    u.rate = 0.8;
    u.onerror = () =>
      setSpeechError("Speech could not play. You can read with a grown-up.");
    speechSynthesis.speak(u);
  };
  return (
    <div className="lesson-view focused-primer">
      <button className="back-link" onClick={() => go("primer")}>
        <Arrow back />
        Primer · Your first sentences
      </button>
      <div className="lesson-title">
        <Heading
          eyebrow={`Session ${index + 1} of 6 · About ${lesson.minutes} minutes`}
          title={lesson.title}
        >
          {lesson.subtitle}
        </Heading>
        <span className="lesson-folio" aria-hidden="true">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <nav className="primer-step-tabs" aria-label="Session steps">
        <button
          aria-pressed={lessonStep === "read"}
          onClick={() => setLessonStep("read")}
        >
          1 · Read & try
        </button>
        <button
          aria-pressed={lessonStep === "write"}
          onClick={() => setLessonStep("write")}
        >
          2 · Your turn
        </button>
        <button
          aria-pressed={lessonStep === "review"}
          disabled={!draft.response.trim()}
          onClick={() => {
            setModel(true);
            setLessonStep("review");
          }}
        >
          3 · Look back
        </button>
      </nav>
      <div className="learning-columns">
        <div className="reading-panel" hidden={lessonStep !== "read"}>
          <p className="eyebrow">Read & try</p>
          <p className="instruction">{lesson.instruction}</p>
          <div className="practice-lines">
            {lesson.practice.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
          {lesson.passage ? (
            <>
              <blockquote className="primer-passage">
                {lesson.passage}
              </blockquote>
              <button className="plain-link" onClick={listen}>
                <TinyIcon name="sound" />
                Listen to the passage
              </button>
              {speechError && <p role="status">{speechError}</p>}
              <Source href={lesson.source!}>
                McGuffey’s First Eclectic Reader · Lesson II
              </Source>
            </>
          ) : (
            <LetterTiles letters={lesson.letters} />
          )}
          <Button onClick={() => setLessonStep("write")}>
            Your turn
            <Arrow />
          </Button>
          <details className="support">
            <summary>For the grown-up</summary>
            <p>{lesson.adult}</p>
          </details>
        </div>
        <div className="writing-panel" hidden={lessonStep === "read"}>
          <div hidden={lessonStep === "review"}>
            <p className="eyebrow">Your turn</p>
            <h2>{lesson.prompt}</h2>
            <label className="sr-only" htmlFor="lesson-response">
              Your response
            </label>
            <textarea
              id="lesson-response"
              value={draft.response}
              onChange={(e) => change({ response: e.target.value })}
              rows={6}
              placeholder="Your words belong here…"
            />
            <ResponseMode
              value={draft.mode}
              onChange={(mode) => change({ mode })}
            />
            <button
              className="plain-link model-toggle"
              disabled={!draft.response.trim()}
              onClick={() => {
                setModel(true);
                setLessonStep("review");
              }}
            >
              I’ve tried it. Show a model.
              <Arrow />
            </button>
          </div>
          {model && lessonStep === "review" && (
            <div className="model-panel">
              <details className="my-primer-writing">
                <summary>My words</summary>
                <p className="preserve-lines">{draft.response}</p>
                <button
                  className="plain-link"
                  onClick={() => setLessonStep("write")}
                >
                  Edit my words
                  <Arrow />
                </button>
              </details>
              <p className="eyebrow">One example to compare</p>
              <p className="model-text">{lesson.model}</p>
              <p>{lesson.compare}</p>
              <label>
                What did you notice or change?
                <textarea
                  rows={3}
                  value={draft.reflection}
                  onChange={(e) => change({ reflection: e.target.value })}
                  placeholder="I noticed…"
                />
              </label>
              <div className="checklist">
                {lesson.checks.map((check) => (
                  <label key={check}>
                    <input
                      type="checkbox"
                      checked={draft.checks.includes(check)}
                      onChange={(e) =>
                        change({
                          checks: e.target.checked
                            ? [...draft.checks, check]
                            : draft.checks.filter((c) => c !== check),
                        })
                      }
                    />
                    {check}
                  </label>
                ))}
              </div>
              <Button
                disabled={
                  !draft.response.trim() ||
                  !draft.reflection.trim() ||
                  draft.checks.length < lesson.checks.length
                }
                onClick={complete}
              >
                {draft.completed ? "Save my revision" : "Finish this session"}
                <TinyIcon name="check" />
              </Button>
            </div>
          )}
        </div>
      </div>
      <details className="support stretch">
        <summary>Optional challenge</summary>
        <p>{lesson.challenge}</p>
      </details>
      <p className="muted small source-note">
        Original instructional activities informed by the IES
        foundational-reading guide. Historical reading is attributed where used.
        Self-reflections are saved without automatic grading.
      </p>
    </div>
  );
}

function Vocabulary({
  state,
  update,
  notify,
  id,
  go,
}: {
  id?: string;
  go: (view: View, id?: string) => void;
  state: State;
  update: (fn: (s: State) => State) => void;
  notify: (s: string) => void;
}) {
  const active = id;
  const [wordCollectionOpen, setWordCollectionOpen] = useState(false);
  const [placementOpen, setPlacementOpen] = useState(false);
  const setActive = (id: string | null) => {
    if (!id) setWordCollectionOpen(true);
    go("vocabulary", id ?? undefined);
  };
  const [expanded, setExpanded] = useState(false);
  const placing = id === "placement";
  const [bandFilter, setBandFilter] = useState("all");
  const [shown, setShown] = useState(24);
  const [search, setSearch] = useState("");
  const [topic, setTopic] = useState("all");
  const list = expanded
    ? words.filter(
        (w) =>
          (bandFilter === "all" || w.band === Number(bandFilter)) &&
          (topic === "all" || w.topic === topic) &&
          (!search.trim() ||
            `${w.word} ${w.meaning}`
              .toLowerCase()
              .includes(search.trim().toLowerCase())),
      )
    : vocabularyStartingWords(state, words);
  if (placing && state.vocabularyPlacement)
    return (
      <VocabularyCheck
        state={state}
        update={update}
        close={() => {
          setWordCollectionOpen(!!state.vocabularyPlacement?.complete);
          setPlacementOpen(!state.vocabularyPlacement?.complete);
          go("vocabulary");
        }}
      />
    );
  const due = list.filter((w) => state.words[w.id]?.due <= dateKey());
  const ongoingSession =
    state.vocabularySession && state.vocabularySession.status !== "finished";
  if (id === "session")
    return (
      <VocabularyTrainer
        state={state}
        update={update}
        close={() => go("vocabulary")}
      />
    );
  const word = words.find((w) => w.id === active);
  return (
    <>
      {word ? (
        <WordPractice
          key={word.id}
          word={word}
          state={state}
          update={update}
          close={() => setActive(null)}
          notify={notify}
        />
      ) : (
        <>
          <Heading title="Vocabulary">
            Practice meanings, word relationships, and usage.
          </Heading>
          <section className="vocabulary-session-intro">
            <div>
              <h2>
                {ongoingSession
                  ? "Your session is waiting"
                  : "Practice a set of words"}
              </h2>
              <p>
                {ongoingSession
                  ? "Continue with your saved answer and remaining time."
                  : "Choose 5, 10, or 15 minutes. Mix written recall, original sentences, and quick meaning checks across several words."}
              </p>
              <p className="muted">
                {due.length
                  ? `${due.length} words are ready for review.`
                  : "Words are selected from your placement and earlier practice."}
              </p>
            </div>
            <Button onClick={() => go("vocabulary", "session")}>
              {ongoingSession
                ? "Resume vocabulary session"
                : "Plan a vocabulary session"}
              <Arrow />
            </Button>
          </section>
          <details
            className="overview-disclosure vocabulary-placement-details"
            open={placementOpen}
            onToggle={(e) => setPlacementOpen(e.currentTarget.open)}
          >
            <summary>
              Vocabulary placement
              {state.vocabularyPlacement?.complete
                ? " · Review your starting point"
                : " · Find your starting words"}
            </summary>
            <section className="vocabulary-placement-intro">
              <div>
                <p className="eyebrow">Your starting point</p>
                <h2>
                  {state.vocabularyPlacement?.complete
                    ? vocabularyBands[state.vocabularyPlacement.band ?? 0]
                    : "Find your starting words"}
                </h2>
                <p>
                  {state.vocabularyPlacement?.complete
                    ? "Your placement shapes this collection. Missed words and scheduled reviews stay in view."
                    : "From familiar words to rare literary language: try adaptive context questions, then explain three words in your own way. Save and return at any time."}
                </p>
              </div>
              <Button
                onClick={() => {
                  if (!state.vocabularyPlacement)
                    update((s) => ({
                      ...s,
                      vocabularyPlacement: { answers: [], writing: {} },
                    }));
                  go("vocabulary", "placement");
                }}
              >
                {state.vocabularyPlacement?.complete
                  ? "Review vocabulary placement"
                  : state.vocabularyPlacement
                    ? "Continue vocabulary diagnostic"
                    : "Start vocabulary diagnostic"}
              </Button>
            </section>
          </details>
          <details
            className="overview-disclosure word-collection-details"
            open={wordCollectionOpen}
            onToggle={(e) => setWordCollectionOpen(e.currentTarget.open)}
          >
            <summary>Your word collection · {words.length} words</summary>
            <div className="section-heading spaced">
              <h2>Individual word studies</h2>
              <button
                className="plain-link"
                onClick={() => setExpanded(!expanded)}
              >
                {expanded ? "Show my starting set" : "Explore more words"}
              </button>
            </div>
            {expanded && (
              <div className="word-filters">
                <label>
                  Find a word
                  <input
                    type="search"
                    value={search}
                    onChange={(e) => {
                      setSearch(e.target.value);
                      setShown(24);
                    }}
                    placeholder="Word or meaning"
                  />
                </label>
                <label>
                  Explore a subject
                  <select
                    value={topic}
                    onChange={(e) => {
                      setTopic(e.target.value);
                      setShown(24);
                    }}
                  >
                    <option value="all">All subjects</option>
                    <option value="Literary description">
                      Literary description
                    </option>
                    <option value="Everyday">Everyday</option>
                    <option value="Academic">Academic</option>
                    <option value="Philosophy">Philosophy</option>
                    <option value="Rhetoric">Rhetoric</option>
                  </select>
                </label>
                <label className="word-band-filter">
                  Explore a word collection
                  <select
                    value={bandFilter}
                    onChange={(e) => {
                      setBandFilter(e.target.value);
                      setShown(24);
                    }}
                  >
                    <option value="all">All {words.length} words</option>
                    {vocabularyBands.map((label, i) => (
                      <option key={label} value={i}>
                        {label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            )}
            {expanded && (
              <p className="word-result-count" role="status">
                {list.length} words found
              </p>
            )}
            <p className="muted">
              Open a word for individual study, or practice a set in a timed
              session above.
            </p>
            <div className="word-grid">
              {list.slice(0, shown).map((w) => (
                <button
                  className="word-card"
                  key={w.id}
                  onClick={() => setActive(w.id)}
                >
                  <h3>{w.word}</h3>
                  <span>
                    {!state.words[w.id]
                      ? "New word"
                      : state.words[w.id].due <= dateKey()
                        ? "Ready to revisit"
                        : `Review ${dateLabel(state.words[w.id].due)}`}
                  </span>
                  <Arrow />
                </button>
              ))}
            </div>
            {list.length > shown && (
              <Button secondary onClick={() => setShown((n) => n + 24)}>
                Show more words ({list.length - shown} remaining)
              </Button>
            )}
            {expanded && !list.length && (
              <p>
                No words match these filters. Try a different word, subject, or
                collection.
              </p>
            )}
            <p className="muted small">
              {words.length} words across seven editorial collections. Your
              diagnostic suggests a starting set; you can explore any
              collection. Reviews follow your recall rating and do not certify
              mastery.
            </p>
          </details>
        </>
      )}
    </>
  );
}

function WordPractice({
  word,
  state,
  update,
  close,
  notify,
}: {
  word: Word;
  state: State;
  update: (fn: (s: State) => State) => void;
  close: () => void;
  notify: (s: string) => void;
}) {
  const key = "word-draft-" + word.id;
  const [draft, setDraft] = useState(() => {
    try {
      return (
        state.wordDrafts?.[word.id] ??
        JSON.parse(localStorage.getItem(key) ?? "null") ?? {
          inference: "",
          associations: "",
          parts: "",
          sentence: "",
        }
      );
    } catch {
      return { inference: "", associations: "", parts: "", sentence: "" };
    }
  });
  const young = (state.profile?.grade ?? 0) < 3;
  const change = (field: string, value: string | boolean) => {
    const next = { ...draft, [field]: value };
    setDraft(next);
    update((s) => ({
      ...s,
      wordDrafts: { ...(s.wordDrafts ?? {}), [word.id]: next },
    }));
  };
  const finish = (rating: "again" | "help" | "remember") => {
    const old = state.words[word.id],
      interval = reviewInterval(old?.interval ?? 1, rating),
      today = dateKey();
    update((s) => ({
      ...s,
      words: {
        ...s.words,
        [word.id]: {
          ...draft,
          due: addDays(today, interval),
          interval,
          count: (old?.count ?? 0) + 1,
          lastReviewed: today,
        },
      },
      wordDrafts: Object.fromEntries(
        Object.entries(s.wordDrafts ?? {}).filter(([id]) => id !== word.id),
      ),
      xpEvents: award(s.xpEvents, `word-${word.id}-${today}`, 10),
    }));
    try {
      localStorage.removeItem(key);
    } catch {}
    notify(
      `Saved. Revisit ${word.word} on ${dateLabel(addDays(today, interval))}.`,
    );
    close();
  };
  const steps = [
    "context",
    "infer",
    "connect",
    ...(!young ? ["parts"] : []),
    "compare",
    "use",
    "review",
  ];
  const savedStep =
    draft.flowStep ??
    (draft.revealed
      ? draft.sentence.trim()
        ? "use"
        : "compare"
      : draft.inference.trim()
        ? "infer"
        : "context");
  const step = steps.includes(savedStep) ? savedStep : "context";
  const index = steps.indexOf(step);
  const move = (flowStep: string) => change("flowStep", flowStep);
  const titles: Record<string, string> = {
    context: word.word,
    infer: "What can you work out?",
    connect: "Connect it to words you know",
    parts: "Look for word parts",
    compare: "Compare with the meaning",
    use: "Make the word your own",
    review: "Review your recall",
  };
  const disabled =
    step === "infer"
      ? !draft.inference.trim()
      : step === "connect"
        ? !draft.associations.trim()
        : step === "parts"
          ? !draft.parts.trim()
          : step === "use"
            ? !draft.sentence.trim()
            : step === "review"
              ? !draft.recall || !draft.sentence.trim()
              : false;
  const next = () => {
    if (disabled) return;
    if (step === "review") {
      finish(draft.recall);
      return;
    }
    const nextStep = steps[index + 1];
    const nextDraft = {
      ...draft,
      flowStep: nextStep,
      ...(nextStep === "compare" ? { revealed: true } : {}),
    };
    setDraft(nextDraft);
    update((s) => ({
      ...s,
      wordDrafts: { ...s.wordDrafts, [word.id]: nextDraft },
    }));
  };
  return (
    <LessonPlayer
      context={`Vocabulary / ${word.word}`}
      title={titles[step]}
      stepKey={`${word.id}:${step}`}
      position={index + 1}
      total={steps.length}
      onBack={index > 0 ? () => move(steps[index - 1]) : undefined}
      onContinue={next}
      disabled={disabled}
      hint={
        step === "review"
          ? "Choose how recalling the meaning felt."
          : "Add your response before continuing."
      }
      tools={
        <>
          <button className="plain-link" onClick={close}>
            My word collection
          </button>
          <button className="plain-link" onClick={() => move("context")}>
            Return to the context
          </button>
        </>
      }
    >
      {step === "context" && (
        <>
          <blockquote>{word.context}</blockquote>
          <AudioButton
            text={word.context}
            rate={state.audioRate}
            voice={state.audioVoice}
            label="Hear the context"
          />
        </>
      )}
      {step === "infer" && (
        <>
          <blockquote>{word.context}</blockquote>
          <label>
            What do you think it means?
            <textarea
              rows={5}
              value={draft.inference}
              onChange={(e) => change("inference", e.target.value)}
              placeholder="Use a clue from the sentence, or recall what you know."
            />
          </label>
        </>
      )}
      {step === "connect" && (
        <>
          <label>
            {young
              ? "What other word does it remind you of?"
              : "Related words or synonyms you already know"}
            <textarea
              rows={4}
              value={draft.associations}
              onChange={(e) => change("associations", e.target.value)}
            />
          </label>
          <details className="slide-reference">
            <summary>Context and your inference</summary>
            <p>{word.context}</p>
            <p>{draft.inference}</p>
          </details>
        </>
      )}
      {step === "parts" && (
        <>
          <p>{word.word}</p>
          <label>
            Do you recognize a root or word part?
            <textarea
              rows={4}
              value={draft.parts}
              onChange={(e) => change("parts", e.target.value)}
              placeholder="An inference is welcome. We’ll check it next."
            />
          </label>
        </>
      )}
      {step === "compare" && (
        <>
          <p>{word.meaning}</p>
          <p>{word.parts}</p>
          <blockquote className="model-text">{word.example}</blockquote>
          <Source href={word.source}>Word reference</Source>
          <details className="slide-reference">
            <summary>Your first inference</summary>
            <p>{draft.inference}</p>
            <p>{draft.associations}</p>
            <p>{draft.parts}</p>
          </details>
        </>
      )}
      {step === "use" && (
        <>
          <p>
            <strong>{word.word}</strong> — {word.meaning}
          </p>
          <label>
            Use the word in a sentence of your own
            <textarea
              rows={7}
              value={draft.sentence}
              onChange={(e) => change("sentence", e.target.value)}
            />
          </label>
          <details className="slide-reference">
            <summary>Word parts and example</summary>
            <p>{word.parts}</p>
            <p className="model-text">{word.example}</p>
            <Source href={word.source}>Word reference</Source>
          </details>
        </>
      )}
      {step === "review" && (
        <>
          <blockquote>{draft.sentence}</blockquote>
          <fieldset className="review-options">
            <legend>How did recalling the meaning feel?</legend>
            {[
              ["again", "I need more practice"],
              ["help", "I needed a little help"],
              ["remember", "I remembered it"],
            ].map(([v, l]) => (
              <label key={v}>
                <input
                  type="radio"
                  name="word-recall"
                  checked={draft.recall === v}
                  onChange={() => change("recall", v)}
                />
                {l}
              </label>
            ))}
          </fieldset>
        </>
      )}
    </LessonPlayer>
  );
}

function Notebook({
  state,
  go,
  update,
}: {
  state: State;
  update: (fn: (s: State) => State) => void;
  go: (v: View, id?: string) => void;
}) {
  const stageNotes = stages.filter((s) => {
    const draft = state.curriculumDrafts?.[s.id];
    return (
      draft &&
      [draft.practice, draft.response, draft.transfer, draft.reflection].some(
        (text) => text.trim(),
      )
    );
  });
  const bookNotes = [
    ...books,
    ...Object.values(state.externalBooks ?? {}).map(onlineReadingBook),
  ].filter((b) => state.reading?.[b.id]?.note?.trim());
  const hasWork =
    state.udolphoStudy?.interpretation.trim() ||
    state.udolphoStudy?.revision.trim() ||
    state.udolphoStudy?.evidence.length ||
    state.landingDraft?.trim() ||
    state.sample ||
    Object.values(state.primerWork ?? {}).some((d) => d.writing) ||
    Object.values(state.courseWork ?? {}).some((d) => d.response) ||
    Object.values(state.lessons).some((l) => l.response) ||
    state.projects.length ||
    Object.keys(state.words).length ||
    stageNotes.length ||
    bookNotes.length ||
    Object.values(state.annotations ?? {}).some((a) => a.items.length) ||
    Object.keys(state.annotationDrafts ?? {}).length ||
    state.vocabularySession ||
    state.vocabularySessions?.length;
  return (
    <>
      <Heading title="My notebook" />
      <div className="notebook-grid">
        {Object.entries(state.annotations ?? {})
          .filter(([key, a]) => a.items.length || state.annotationDrafts?.[key])
          .map(([key, a]) => (
            <article className="notebook-entry" key={`annotations-${key}`}>
              <span className="entry-kind">Reading annotations</span>
              <h2>{a.title}</h2>
              {state.annotationDrafts?.[key] && (
                <div className="annotation-card annotation-sticky">
                  <span className="annotation-kind">Unfinished note</span>
                  <p className="preserve-lines">
                    {state.annotationDrafts[key].note ||
                      "A note is started on this passage."}
                  </p>
                </div>
              )}
              {a.items.map((item) => (
                <div
                  className={`annotation-card annotation-${item.kind}`}
                  key={item.id}
                >
                  <span className="annotation-kind">
                    {item.kind === "margin"
                      ? "Margin note"
                      : item.kind === "sticky"
                        ? "Sticky note"
                        : item.kind === "callout"
                          ? "Callout"
                          : "Highlight"}
                  </span>
                  {item.quote && <q>{item.quote}</q>}
                  {item.note && <p className="preserve-lines">{item.note}</p>}
                </div>
              ))}
              <a
                href={a.returnTo}
                onClick={() =>
                  update((s) => {
                    const target = a.target;
                    if (target?.reading)
                      return {
                        ...s,
                        reading: {
                          ...s.reading,
                          [target.reading.bookId]: {
                            ...s.reading?.[target.reading.bookId],
                            page: target.reading.section,
                          },
                        },
                      };
                    if (target?.project)
                      return {
                        ...s,
                        projects: s.projects.map((p) =>
                          p.id === target.project!.id
                            ? {
                                ...p,
                                phase: target.project!.phase,
                                activitySteps: {
                                  ...p.activitySteps,
                                  [target.project!.phase]: "read",
                                },
                              }
                            : p,
                        ),
                      };
                    if (target?.course) {
                      const d =
                        s.courseWork?.[target.course.key] ?? blankSession();
                      return {
                        ...s,
                        courseWork: {
                          ...s.courseWork,
                          [target.course.key]: {
                            ...d,
                            bookId: target.course.bookId,
                            flowStep: `source:${target.course.bookId}`,
                          },
                        },
                      };
                    }
                    return s;
                  })
                }
              >
                Return to annotated reading
              </a>
            </article>
          ))}
        {Object.entries(state.primerWork ?? {})
          .filter(([, d]) => d.writing)
          .map(([id, d]) => (
            <article className="notebook-entry" key={id}>
              <span className="entry-kind">
                Primer · {d.completed ? "Completed" : "Draft"}
              </span>
              <h2>{primerLessons.find((l) => l.id === id)?.title}</h2>
              <p className="preserve-lines">{d.writing}</p>
              {d.reflection && <p>{d.reflection}</p>}
              <a href={`#dashboard/lesson/${id}`}>Return to lesson</a>
            </article>
          ))}
        {Object.entries(state.courseWork ?? {})
          .filter(([, d]) => d.response)
          .map(([key, d]) => {
            const [id, n] = key.split(":");
            const u = courseUnits.find((u) => u.id === id);
            return (
              <article className="notebook-entry" key={key}>
                <span className="entry-kind">
                  {u?.track} · {d.completed ? "Completed" : "Draft"}
                </span>
                <h2>{u?.title}</h2>
                <h3>{u?.sessions[Number(n)]?.title}</h3>
                <details>
                  <summary>First attempt</summary>
                  <SavedWriting
                    storageKey={`course:${key}:response`}
                    text={d.response}
                  />
                </details>
                <SavedWriting
                  storageKey={`course:${key}:revision`}
                  text={d.revision}
                />
                {d.transfer && (
                  <>
                    <h3>Independent transfer</h3>
                    <SavedWriting
                      storageKey={`course:${key}:transfer`}
                      text={d.transfer}
                    />
                  </>
                )}
                {d.reflection && (
                  <SavedWriting
                    storageKey={`course:${key}:reflection`}
                    text={d.reflection}
                  />
                )}
                <a href={`#dashboard/workshop/${id}~${n}`}>
                  Return to this work
                </a>
              </article>
            );
          })}
        {state.udolphoStudy &&
          (state.udolphoStudy.interpretation.trim() ||
            state.udolphoStudy.revision.trim() ||
            state.udolphoStudy.evidence.length > 0) && (
            <article className="notebook-entry">
              <span className="entry-kind">Close reading · Ann Radcliffe</span>
              <h2>Arriving at Udolpho</h2>
              {state.udolphoStudy.evidence.length > 0 && (
                <>
                  <h3>Your evidence</h3>
                  <ul>
                    {state.udolphoStudy.evidence.map((quote) => (
                      <li key={quote}>
                        <q>{quote}</q>
                      </li>
                    ))}
                  </ul>
                </>
              )}
              {state.udolphoStudy.interpretation && (
                <>
                  <h3>First interpretation</h3>
                  <SavedWriting
                    storageKey="landing:interpretation"
                    text={state.udolphoStudy.interpretation}
                  />
                </>
              )}
              {state.udolphoStudy.revision && (
                <>
                  <h3>Revision</h3>
                  <SavedWriting
                    storageKey="landing:revision"
                    text={state.udolphoStudy.revision}
                  />
                </>
              )}
              <Source href={landingReading.source}>
                {landingReading.title} · {landingReading.location}
              </Source>
              <a className="plain-link" href="#home">
                Revisit your close reading
                <Arrow />
              </a>
            </article>
          )}
        {state.landingDraft?.trim() && (
          <article className="notebook-entry">
            <span className="entry-kind">Reading & writing</span>
            <h2>Alice’s word swap</h2>
            <p className="preserve-lines">{state.landingDraft}</p>
            <a className="plain-link" href="#dashboard/library/alice">
              Read Alice’s Adventures in Wonderland
              <Arrow />
            </a>
          </article>
        )}
        {stageNotes.map((stage) => {
          const draft = state.curriculumDrafts![stage.id];
          const review = state.curriculumReviews?.[stage.id];
          return (
            <details className="notebook-entry" key={stage.id}>
              <summary>
                <span className="entry-kind">
                  {stage.track} · {review ? "Review saved" : "In progress"}
                </span>
                <h2>{stage.title}</h2>
                <span>Open your writing and review</span>
              </summary>
              {draft.practice && (
                <>
                  <h3>Practice</h3>
                  <SavedWriting
                    storageKey={`stage:${stage.id}:practice`}
                    text={draft.practice}
                  />
                </>
              )}
              {draft.response && (
                <>
                  <h3>First task</h3>
                  <SavedWriting
                    storageKey={`stage:${stage.id}:response`}
                    text={draft.response}
                  />
                </>
              )}
              {draft.transfer && (
                <>
                  <h3>Apply it again</h3>
                  <SavedWriting
                    storageKey={`stage:${stage.id}:transfer`}
                    text={draft.transfer}
                  />
                </>
              )}
              {draft.reflection && (
                <p className="reflection-text">
                  My reflection: {draft.reflection}
                </p>
              )}
              {review && (
                <p className="muted">
                  Saved self-review:{" "}
                  {review.ready ? "ready to continue" : "more practice needed"}.
                  Revisit the stage to see the rubric.
                </p>
              )}
              <a className="plain-link" href={`#dashboard/stage/${stage.id}`}>
                Revisit this stage
                <Arrow />
              </a>
            </details>
          );
        })}
        {bookNotes.map((book) => (
          <article className="notebook-entry" key={`reading-${book.id}`}>
            <span className="entry-kind">Reading notes</span>
            <h2>{book.title}</h2>
            <SavedWriting
              storageKey={`reading:${book.id}`}
              text={state.reading![book.id].note ?? ""}
            />
            <a
              className="plain-link"
              href={
                book.id.startsWith("pg-")
                  ? `#dashboard/reading/${book.id.slice(3)}`
                  : `#dashboard/library/${book.id}?read=1`
              }
            >
              Return to my reading
              <Arrow />
            </a>
          </article>
        ))}
        {state.sample && (
          <details className="notebook-entry">
            <summary>
              <span className="entry-kind">Starting reflection</span>
              <h2>Writing sample</h2>
              <span>Open your writing</span>
            </summary>
            <p className="preserve-lines">{state.sample}</p>
            <span className="muted small">
              {state.sampleMode === "dictated"
                ? "Dictated to a grown-up"
                : state.sampleMode === "supported"
                  ? "Written with support"
                  : "Written independently"}
            </span>
          </details>
        )}
        {lessons
          .filter((l) => state.lessons[l.id]?.response)
          .map((l) => (
            <article className="notebook-entry" key={l.id}>
              <span className="entry-kind">
                Primer · {state.lessons[l.id].completed ? "Completed" : "Draft"}
              </span>
              <h2>{l.title}</h2>
              <p className="preserve-lines">{state.lessons[l.id].response}</p>
              {state.lessons[l.id].reflection && (
                <p className="reflection-text">
                  My reflection: {state.lessons[l.id].reflection}
                </p>
              )}
              <button className="plain-link" onClick={() => go("lesson", l.id)}>
                Revisit & revise
                <Arrow />
              </button>
            </article>
          ))}
        {state.projects.map((p) => {
          const book = books.find((b) => b.id === p.bookId)!;
          return (
            <article className="notebook-entry" key={p.id}>
              <span className="entry-kind">
                {book.course} · {completedCount(p)} of{" "}
                {projectSessions(p).length} sessions
              </span>
              <h2>{book.title}</h2>
              <p>
                {p.plan?.title ?? formats.find((f) => f.id === p.format)?.name}
              </p>
              <button
                className="plain-link"
                onClick={() => go("project", p.id)}
              >
                Open my project
                <Arrow />
              </button>
            </article>
          );
        })}
        {[
          ...(state.vocabularySessions ?? []),
          ...(state.vocabularySession ? [state.vocabularySession] : []),
        ].map((session) => (
          <VocabularySessionNotes
            key={session.id}
            session={session}
            canReturn={session.id === state.vocabularySession?.id}
          />
        ))}
        {Object.entries(state.words).map(([id, w]) => (
          <article className="notebook-entry" key={id}>
            <span className="entry-kind">Vocabulary</span>
            <h2>{id}</h2>
            <p className="preserve-lines">{w.sentence}</p>
            <p className="reflection-text">My first meaning: {w.inference}</p>
          </article>
        ))}
      </div>
      {!hasWork && (
        <Empty
          title="No saved work yet"
          action={
            <Button onClick={() => go("dashboard")}>Start learning</Button>
          }
        >
          Your responses and reflections will collect here.
        </Empty>
      )}
    </>
  );
}

function Settings({
  state,
  update,
  go,
  notify,
}: {
  state: State;
  update: (fn: (s: State) => State) => void;
  go: (v: View) => void;
  notify: (s: string) => void;
}) {
  const [reset, setReset] = useState(false);
  const exportWork = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], {
        type: "application/json",
      }),
      url = URL.createObjectURL(blob),
      a = document.createElement("a");
    a.href = url;
    a.download = `verso-and-voice-notebook-${dateKey()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    notify("Your notebook export is ready.");
  };
  return (
    <div className="narrow">
      <Heading title="Preferences" />
      <div className="panel">
        <label>
          Your name
          <input
            maxLength={30}
            value={state.profile?.name ?? ""}
            onChange={(e) =>
              update((s) => ({
                ...s,
                profile: { ...s.profile!, name: e.target.value },
              }))
            }
          />
        </label>
        <label>
          Your starting course
          <select
            value={state.profile?.course ?? "Primer"}
            onChange={(e) =>
              update((s) => ({
                ...s,
                profile: {
                  ...s.profile!,
                  course: e.target.value as "Primer" | "Reader" | "Cultivator",
                },
                activeTrack: e.target.value as
                  "Primer" | "Reader" | "Cultivator",
              }))
            }
          >
            <option>Primer</option>
            <option>Reader</option>
            <option>Cultivator</option>
          </select>
        </label>
        <fieldset>
          <legend>Your interests</legend>
          <InterestPicker
            chosen={state.profile?.interests ?? []}
            onChange={(chosen) =>
              update((s) => ({
                ...s,
                profile: { ...s.profile!, interests: chosen },
              }))
            }
          />
        </fieldset>
        <label className="toggle-label">
          <input
            type="checkbox"
            checked={state.largeText}
            onChange={(e) =>
              update((s) => ({ ...s, largeText: e.target.checked }))
            }
          />
          Use larger reading text
        </label>
        <div className="settings-section">
          <h2>Saved work</h2>
          <p>
            This local version saves work in this browser. Clearing browser data
            removes it. Export a copy to keep your responses and progress.
          </p>
          <div className="button-row">
            <Button secondary onClick={exportWork}>
              Export my notebook
            </Button>
            <button className="plain-link" onClick={() => go("results")}>
              View my starting check-in
            </button>
          </div>
        </div>
        <details className="support">
          <summary>About this version</summary>
          <p>
            Verso & Voice includes audio-supported Primer lessons, reading and
            writing workshops, book projects, and vocabulary practice. This is
            an enrichment preview, with original diagnostics that have not been
            validated. It is not a complete K–12 curriculum and does not provide
            official Lexile measures or automated writing assessment. XP records
            participation, not mastery.
          </p>
          <Source href="https://ies.ed.gov/ncee/WWC/PracticeGuide/21">
            Foundational reading research
          </Source>
        </details>
        <div className="settings-section">
          <button
            className="plain-link danger"
            onClick={() => setReset(!reset)}
          >
            Start over on this device
          </button>
          {reset && (
            <div className="reset-confirm">
              <p>
                This removes this learner’s saved work and progress from this
                browser. Export your notebook first if you want to keep it.
              </p>
              <div className="button-row">
                <Button secondary onClick={() => setReset(false)}>
                  Keep my work
                </Button>
                <Button
                  onClick={() => {
                    Object.keys(localStorage)
                      .filter((k) => k.startsWith("word-draft-"))
                      .forEach((k) => localStorage.removeItem(k));
                    update(() => emptyState());
                    go("home");
                  }}
                >
                  Remove my local work
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
