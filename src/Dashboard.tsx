import { primerNext, nextCourse } from "./course-engine";
import { books, lessons, words } from "./content";
import { Arrow, CourseGlyph } from "./art";
import { Button, Progress } from "./ui";
import { dateKey, totalXp } from "./logic";
import { nextStage, tracks, trackStages, reviewedCount } from "./curriculum";
import {
  projectComplete,
  projectDate,
  projectSessions,
  nextPhase,
  dateLabel,
} from "./project-plans";
import { friendlyStageTitle } from "./student-experience";
import type { State, View } from "./types";
export default function Dashboard({
  state,
  go,
  start,
  lessonStart,
}: {
  state: State;
  go: (view: View, id?: string) => void;
  start: () => void;
  lessonStart: (id: string) => void;
}) {
  const preview = !state.diagnosed,
    learner = state;
  const track = learner.activeTrack ?? learner.profile?.course ?? "Primer",
    stage = nextStage(learner, track),
    list = trackStages(track),
    count = reviewedCount(learner, track),
    firstLesson = lessons.find((l) => !learner.lessons[l.id]?.completed),
    intro = track === "Primer" && stage?.id === "primer-foundations",
    young = !preview && track === "Primer";
  const active = learner.projects
    .filter((p) => !projectComplete(p))
    .sort((a, b) => projectDate(a).localeCompare(projectDate(b)));
  const due = words.filter(
      (w) => learner.words[w.id] && learner.words[w.id].due <= dateKey(),
    ).length,
    xp = totalXp(learner.xpEvents);
  const unfinishedSession =
    state.vocabularySession && state.vocabularySession.status !== "finished";
  const foundation = primerNext(state),
    courseNext = nextCourse(state, track);
  const openLearning = () =>
    preview
      ? start()
      : track === "Primer"
        ? go("lesson", foundation.lesson.id)
        : courseNext
          ? go("workshop", `${courseNext.unit.id}~${courseNext.index}`)
          : go("courses", track);
  const shelf = books
    .filter(
      (b) =>
        (learner.savedBooks?.includes(b.id) || !!learner.reading?.[b.id]) &&
        (!learner.profile || b.minGrade <= Math.max(1, learner.profile.grade)),
    )
    .slice(0, 2);
  const outside = Object.values(learner.externalBooks ?? {})
    .filter((b) => learner.savedBooks?.includes(`pg-${b.id}`))
    .slice(0, 2);
  return (
    <div
      className={`student-desk ${young ? "primer-desk" : "independent-desk"}`}
    >
      <header className="desk-heading">
        <div>
          <p className="desk-greeting">
            {preview
              ? "A space of your own"
              : `Welcome back, ${learner.profile?.name}.`}
          </p>
          <h1>Your desk</h1>
        </div>
        <div className="desk-xp">
          <div className="desk-xp-total">
            <span>{xp} XP</span>
            <span>Participation</span>
          </div>
          <Progress value={xp % 100} label="Participation XP" />
        </div>
      </header>
      {learner.pendingPlan && (
        <div className="pending-plan">
          <p>
            Your plan for{" "}
            <strong>
              {books.find((b) => b.id === learner.pendingPlan?.bookId)?.title}
            </strong>{" "}
            is ready.
          </p>
          <Button onClick={() => go("library", learner.pendingPlan!.bookId)}>
            Return to my plan
            <Arrow />
          </Button>
        </div>
      )}
      <div className="desk-layout">
        <section className="desk-next">
          <div className="desk-next-top">
            <span className="desk-course">
              {preview ? "Getting started" : track}
            </span>
            <span>
              {preview
                ? state.profile
                  ? "Check-in in progress"
                  : "A place to begin"
                : track === "Primer"
                  ? `Lesson ${Number(foundation.lesson.id.slice(2))} of 40`
                  : courseNext
                    ? `Lesson ${courseNext.index + 1} · ${courseNext.unit.title}`
                    : stage
                      ? `Stage ${list.findIndex((s) => s.id === stage.id) + 1} of ${list.length}`
                      : "Path reviewed"}
            </span>
          </div>
          <div className="desk-activity">
            <div className="desk-activity-copy">
              <p className="eyebrow">Your next activity</p>
              <h2>
                {preview
                  ? state.profile
                    ? "Pick up where you left off"
                    : "Begin with a check-in"
                  : track === "Primer"
                    ? foundation.lesson.title
                    : courseNext
                      ? courseNext.unit.sessions[courseNext.index].title
                      : "Choose what comes next"}
              </h2>
              <p>
                {preview
                  ? "Choose your grade and interests, then try a reading and writing check-in at your own pace. Your learning path starts here."
                  : track === "Primer"
                    ? `${foundation.reason}. ${foundation.lesson.focus}.`
                    : courseNext
                      ? `${courseNext.reason}. ${courseNext.unit.goal}`
                      : "Return to a course or develop another book project."}
              </p>
              <Button onClick={openLearning}>
                {preview
                  ? state.profile
                    ? "Continue check-in"
                    : "Start check-in"
                  : stage
                    ? "Continue learning"
                    : "Explore the curriculum"}
                <Arrow />
              </Button>
            </div>
            {!preview && (
              <div className="desk-course-art" aria-hidden="true">
                <CourseGlyph course={track} />
              </div>
            )}
          </div>
          <div className="desk-session-steps" aria-label="Activity steps">
            <span>
              <b>1</b>
              {preview
                ? "Your interests"
                : young
                  ? "Listen & build"
                  : "Investigate"}
            </span>
            <span>
              <b>2</b>
              {preview ? "Check-in" : "Your turn"}
            </span>
            <span>
              <b>3</b>
              {preview ? "Your path" : "Look back"}
            </span>
          </div>
        </section>
        <aside className="desk-side">
          <section className="desk-projects">
            <div className="desk-section-title">
              <h2>{active.length ? "Your projects" : "Word practice"}</h2>
              {active.length > 0 && (
                <a href="#dashboard/projects">
                  View all
                  <Arrow />
                </a>
              )}
            </div>
            {active.slice(0, 2).map((p, i) => {
              const book = books.find((b) => b.id === p.bookId);
              return (
                <button
                  key={p.id}
                  className="desk-project"
                  onClick={() => go("project", p.id)}
                  aria-label={
                    i === 0 ? "Continue my project" : `Continue ${book?.title}`
                  }
                >
                  <span
                    className={`desk-book-spine ${book?.color ?? "sage"}`}
                    aria-hidden="true"
                  >
                    {book?.title.charAt(0)}
                  </span>
                  <span>
                    <strong>{book?.title}</strong>
                    <span>{projectSessions(p)[nextPhase(p)].title}</span>
                    <small>{dateLabel(projectDate(p))}</small>
                  </span>
                  <Arrow />
                </button>
              );
            })}
            <button
              className="desk-word"
              aria-label="Vocabulary Practice and review"
              onClick={() =>
                preview
                  ? start()
                  : go("vocabulary", unfinishedSession ? "session" : undefined)
              }
            >
              <span className="desk-word-letter" aria-hidden="true">
                Aa
              </span>
              <span>
                <strong>{young ? "Word time" : "Vocabulary"}</strong>
                <span>
                  {unfinishedSession
                    ? "Continue your vocabulary session"
                    : due
                      ? `${due} words ready to revisit`
                      : young
                        ? "Practice a few words."
                        : "Choose a 5, 10, or 15-minute session."}
                </span>
              </span>
              <Arrow />
            </button>
          </section>
        </aside>
      </div>
      {(shelf.length > 0 || outside.length > 0) && (
        <section className="desk-reading">
          <div className="desk-section-title">
            <h2>{young ? "Read together" : "Your reading"}</h2>
            <a href="#dashboard/library?shelf=saved">
              Saved books
              <Arrow />
            </a>
          </div>
          <div className="desk-reading-list">
            {shelf.map((b) => (
              <a href={`#dashboard/library/${b.id}?read=1`} key={b.id}>
                <span
                  className={`desk-book-spine ${b.color}`}
                  aria-hidden="true"
                >
                  {b.title.charAt(0)}
                </span>
                <span>
                  <strong>{b.title}</strong>
                  <span>
                    {learner.reading?.[b.id]?.page !== undefined
                      ? `Continue at section ${learner.reading[b.id].page! + 1}`
                      : b.author}
                  </span>
                </span>
                <Arrow />
              </a>
            ))}
            {outside.map((b) => (
              <a href={`#dashboard/reading/${b.id}`} key={b.id}>
                <span className="desk-book-spine lilac" aria-hidden="true">
                  {b.title.charAt(0)}
                </span>
                <span>
                  <strong>{b.title}</strong>
                  <span>Independent reading</span>
                </span>
                <Arrow />
              </a>
            ))}
          </div>
        </section>
      )}
      <div className="desk-navigation">
        <nav className="desk-tools" aria-label="Dashboard tools">
          <a
            href={
              state.diagnosticRetaking
                ? "#dashboard/diagnostic"
                : state.diagnosed
                  ? "#dashboard/results"
                  : state.profile
                    ? "#dashboard/diagnostic"
                    : "#dashboard/onboarding"
            }
            aria-label="Diagnostics"
          >
            <span>
              <strong>Diagnostics</strong>
              <span>
                {state.diagnosticRetaking
                  ? "Continue your new check-in"
                  : state.diagnosed
                    ? "Review your starting check-in"
                    : state.profile
                      ? "Continue your starting check-in"
                      : "Find your starting place"}
              </span>
            </span>
            <Arrow />
          </a>
          <a href="#dashboard/courses" aria-label="Courses">
            <span>
              <strong>Courses</strong>
              <span>Explore your learning path</span>
            </span>
            <Arrow />
          </a>
          <a href="#dashboard/library" aria-label="Library">
            <span>
              <strong>Library</strong>
              <span>Choose your next book</span>
            </span>
            <Arrow />
          </a>
        </nav>
        <nav className="desk-work-links" aria-label="Your work">
          <a href="#dashboard/projects">
            Projects <Arrow />
          </a>
          <a href="#dashboard/notebook">
            Notebook <Arrow />
          </a>
          <a href="#dashboard/settings">
            Preferences <Arrow />
          </a>
        </nav>
      </div>
      {!preview && (
        <details className="desk-progress">
          <summary>
            <span>Your progress</span>
            <span>
              {count} of {list.length} stages reviewed
            </span>
          </summary>
          <div>
            <p>
              {count} of {list.length} stages reviewed and ready
            </p>
            <Progress
              value={count}
              max={list.length}
              label="Curriculum advancement"
            />
            <p>
              XP marks participation. Your own work and rubric review guide your
              next step.
            </p>
            <a className="plain-link" href={`#dashboard/courses/${track}`}>
              View your learning path
              <Arrow />
            </a>
            <div className="desk-path-links">
              {tracks.map((t) => (
                <a key={t} href={`#dashboard/courses/${t}`}>
                  {t}
                  <Arrow />
                </a>
              ))}
            </div>
          </div>
        </details>
      )}
    </div>
  );
}
