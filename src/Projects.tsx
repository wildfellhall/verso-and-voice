import { useState } from "react";
import { books } from "./books";
import { formats } from "./content";
import { Arrow } from "./art";
import { Button, Heading, Empty, Progress, Source } from "./ui";
import { award } from "./logic";
import {
  completedCount,
  projectComplete,
  nextPhase,
  projectDate,
  projectSessions,
  validSchedule,
  dateLabel,
} from "./project-plans";
import type { Project, State, View } from "./types";
type Shared = { state: State; go: (v: View, id?: string) => void };
export function Projects({
  state,
  go,
  initialStatus,
}: Shared & { initialStatus?: string }) {
  const [status, setStatus] = useState(
    initialStatus === "completed" ? "Completed" : "Active",
  );
  const list = state.projects
    .filter((p) =>
      status === "Completed" ? projectComplete(p) : !projectComplete(p),
    )
    .sort((a, b) => projectDate(a).localeCompare(projectDate(b)));
  return (
    <>
      <Heading title="My projects">
        Your reading plans, next sessions, and saved work.
      </Heading>
      <div className="projects-toolbar">
        <div className="tabs" aria-label="Project status">
          {["Active", "Completed"].map((s) => (
            <button
              key={s}
              aria-pressed={status === s}
              className={status === s ? "selected" : ""}
              onClick={() => setStatus(s)}
            >
              {s} (
              {
                state.projects.filter((p) =>
                  s === "Completed" ? projectComplete(p) : !projectComplete(p),
                ).length
              }
              )
            </button>
          ))}
        </div>
        <a className="button secondary" href="#dashboard/library">
          Choose another book
          <Arrow />
        </a>
      </div>
      {state.pendingPlan && (
        <div className="pending-plan">
          <p>
            Your plan for{" "}
            <strong>
              {books.find((b) => b.id === state.pendingPlan?.bookId)?.title}
            </strong>{" "}
            is ready to finish.
          </p>
          <Button onClick={() => go("library", state.pendingPlan!.bookId)}>
            Return to my plan
            <Arrow />
          </Button>
        </div>
      )}
      {list.length ? (
        <div className="project-list">
          {list.map((p) => {
            const book = books.find((b) => b.id === p.bookId);
            const sessions = projectSessions(p);
            return (
              <article className="project-summary" key={p.id}>
                <div>
                  <p className="eyebrow">
                    {p.plan?.mode === "unit"
                      ? "Reading unit"
                      : "Passage project"}
                  </p>
                  <h2>
                    <a href={`#dashboard/project/${p.id}`}>
                      {book?.title ?? "Saved project"}
                    </a>
                  </h2>
                  <p>{p.plan?.title ?? "Original passage plan"}</p>
                  <Progress
                    value={completedCount(p)}
                    max={sessions.length}
                    label={`${book?.title} project progress`}
                  />
                  <span className="project-progress-copy">
                    {completedCount(p)} of {sessions.length} sessions complete
                  </span>
                </div>
                <div className="project-next">
                  {!projectComplete(p) ? (
                    <>
                      <p>Next: {sessions[nextPhase(p)].title}</p>
                      <p>Planned for {dateLabel(projectDate(p))}</p>
                    </>
                  ) : (
                    <p>Completed · Revisit and revise any session.</p>
                  )}
                  <a className="button" href={`#dashboard/project/${p.id}`}>
                    {projectComplete(p)
                      ? "Open saved work"
                      : "Continue project"}
                    <Arrow />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <Empty
          title={
            status === "Active"
              ? "Choose your first book project"
              : "No completed projects yet"
          }
          action={
            <Button
              onClick={() =>
                status === "Active" ? go("library") : setStatus("Active")
              }
            >
              {status === "Active"
                ? "Browse the library"
                : "View active projects"}
            </Button>
          }
        >
          {status === "Active"
            ? "Each book has a curated reading unit and a shorter passage project. Preview a plan before choosing your activities and dates."
            : "Your finished projects will stay here so you can reread and revise them."}
        </Empty>
      )}
    </>
  );
}
export function ProjectWorkspace({
  id,
  state,
  update,
  go,
  notify,
}: {
  id: string;
  update: (fn: (s: State) => State) => void;
  notify: (s: string) => void;
} & Shared) {
  const project = state.projects.find((p) => p.id === id);
  const book = books.find((b) => b.id === project?.bookId);
  const sessions = project ? projectSessions(project) : [];
  const [phase, setPhase] = useState(
    Math.min(project?.phase ?? 0, Math.max(0, sessions.length - 1)),
  );
  const [review, setReview] = useState(false);
  const [editing, setEditing] = useState(false);
  const [dates, setDates] = useState(
    project ? sessions.map((_, i) => projectDate(project, i)) : [],
  );
  const [error, setError] = useState("");
  if (!project || !book)
    return (
      <Empty
        title="Project not found"
        action={<Button onClick={() => go("projects")}>My projects</Button>}
      >
        Return to your saved projects or choose another book.
      </Empty>
    );
  const session = sessions[phase];
  const choice = Number(project.activities?.[phase] ?? 0);
  const activity = session.activities[choice] ?? session.activities[0];
  const response = project.responses[phase] ?? "";
  const reflection = project.reflections[phase] ?? "";
  const change = (patch: Partial<Project>) =>
    update((s) => ({
      ...s,
      projects: s.projects.map((p) => (p.id === id ? { ...p, ...patch } : p)),
    }));
  const navigate = (n: number) => {
    setPhase(n);
    setReview(false);
    change({ phase: n });
  };
  const finish = () => {
    const completed = project.completed.includes(String(phase))
      ? project.completed
      : [...project.completed, String(phase)];
    const updated = { ...project, completed };
    const next = nextPhase(updated);
    update((s) => ({
      ...s,
      projects: s.projects.map((p) =>
        p.id === id ? { ...p, completed, phase: next } : p,
      ),
      xpEvents: award(s.xpEvents, `project-${id}-${phase}`, 40),
    }));
    notify(
      project.completed.includes(String(phase))
        ? "Your revision is saved."
        : "Session complete. 40 XP added.",
    );
    if (projectComplete(updated)) go("projects", "completed");
    else {
      setPhase(next);
      setReview(false);
      document
        .querySelector(".activity-heading")
        ?.scrollIntoView({ block: "start" });
    }
  };
  return (
    <>
      <div className="activity-heading">
        <p className="activity-context">
          {book.title} / Session {phase + 1} of {sessions.length}
        </p>
        <h1>{session.title}</h1>
      </div>
      <details className="lesson-tools">
        <summary>Project outline & timeline</summary>
        <div className="lesson-tools-content">
          <a href="#dashboard/projects" className="back-link">
            <Arrow back />
            My projects
          </a>
          <p>
            {project.plan?.title ?? "Original saved passage project"} ·{" "}
            {completedCount(project)} / {sessions.length} complete
          </p>
          {!project.plan && (
            <p className="gentle-note">
              This saved project keeps its original prompts and writing.{" "}
              <a href={`#dashboard/library/${book.id}`}>
                Explore the new curated plan
              </a>{" "}
              to start a separate project.
            </p>
          )}
          <div className="session-navigation">
            <label>
              Go to session
              <select
                value={phase}
                onChange={(e) => navigate(Number(e.target.value))}
              >
                {sessions.map((s, i) => (
                  <option key={i} value={i}>
                    {i + 1}. {s.title}
                    {project.completed.includes(String(i)) ? " — complete" : ""}
                  </option>
                ))}
              </select>
            </label>
            <div>
              <Button
                secondary
                disabled={phase === 0}
                onClick={() => navigate(phase - 1)}
              >
                <Arrow back />
                Previous
              </Button>
              <Button
                secondary
                disabled={phase === sessions.length - 1}
                onClick={() => navigate(phase + 1)}
              >
                Next
                <Arrow />
              </Button>
            </div>
          </div>
          <details className="project-schedule">
            <summary>View timeline and change dates</summary>
            <ol>
              {sessions.map((s, i) => (
                <li key={i}>
                  <button
                    className={phase === i ? "current-session" : ""}
                    onClick={() => navigate(i)}
                  >
                    <span>
                      {i + 1}. {s.title}
                    </span>
                    <span>
                      {project.completed.includes(String(i))
                        ? "Complete · "
                        : ""}
                      {dateLabel(projectDate(project, i))}
                    </span>
                  </button>
                  {editing && (
                    <label>
                      New date for {s.title}
                      <input
                        type="date"
                        value={dates[i]}
                        onChange={(e) =>
                          setDates((d) =>
                            d.map((v, n) => (n === i ? e.target.value : v)),
                          )
                        }
                      />
                    </label>
                  )}
                </li>
              ))}
            </ol>
            {error && (
              <p role="alert" className="form-error">
                {error}
              </p>
            )}
            <Button
              secondary
              onClick={() => {
                if (!editing) {
                  setEditing(true);
                  setDates(sessions.map((_, i) => projectDate(project, i)));
                  return;
                }
                if (!validSchedule(dates, sessions.length)) {
                  setError(
                    "Use valid dates in reading order. Sessions may share a date.",
                  );
                  return;
                }
                change({ sessionDates: dates });
                setEditing(false);
                setError("");
                notify("Project dates updated.");
              }}
            >
              {editing ? "Save new dates" : "Edit dates"}
            </Button>
            {editing && (
              <button
                className="plain-link"
                onClick={() => {
                  setEditing(false);
                  setError("");
                }}
              >
                Cancel
              </button>
            )}
          </details>
        </div>
      </details>
      <div className="learning-columns project-columns curated-workspace">
        <section className="reading-panel">
          <p className="eyebrow">Assigned reading</p>
          <h2>{session.reading}</h2>
          {(session.excerpt || !project.plan) && (
            <blockquote className="literary-passage">
              {session.excerpt ?? book.excerpt}
            </blockquote>
          )}
          <a
            className="button secondary"
            href={`#dashboard/library/${book.id}?read=1&project=${project.id}`}
          >
            Read assigned text
            <Arrow />
          </a>
          <Source href={session.source || book.source}>
            Open the text on Project Gutenberg
          </Source>
          {!session.excerpt && project.plan && (
            <p className="reading-help">
              Read the named chapters or selections before responding. You may
              spread the reading over several days and adjust the timeline.
            </p>
          )}
          <details className="support">
            <summary>Reading context</summary>
            <p>{book.note}</p>
          </details>
        </section>
        <section className="writing-panel">
          <p className="eyebrow">
            Session {phase + 1} of {sessions.length} · Planned for{" "}
            {dateLabel(projectDate(project, phase))}
          </p>

          <label>
            Your activity
            <select
              value={choice}
              onChange={(e) => {
                change({
                  activities: sessions.map((_, i) =>
                    i === phase
                      ? e.target.value
                      : (project.activities?.[i] ?? "0"),
                  ),
                });
                setReview(false);
              }}
            >
              {session.activities.map((a, i) => (
                <option key={i} value={i}>
                  {a.title}
                </option>
              ))}
            </select>
          </label>
          <p className="curated-prompt">{activity.prompt}</p>
          {!project.plan &&
            phase === 2 &&
            formats
              .filter((f) => f.id === project.format)
              .map((f) => (
                <p key={f.id}>
                  <strong>{f.name}.</strong> {f.description}
                </p>
              ))}
          <label>
            Your work
            <textarea
              rows={10}
              value={response}
              onChange={(e) =>
                change({
                  responses: { ...project.responses, [phase]: e.target.value },
                })
              }
              placeholder="Write your response, or describe and explain work made on paper."
            />
          </label>
          <Button
            secondary
            disabled={!response.trim()}
            onClick={() => setReview(!review)}
          >
            {review ? "Hide reflection guide" : "Review your response"}
          </Button>
          {review && (
            <div className="model-panel">
              <h3>Reflect before completing</h3>
              <p>{session.comparison}</p>
              <label>
                What would you keep, change, or think about further?
                <textarea
                  rows={4}
                  value={reflection}
                  onChange={(e) =>
                    change({
                      reflections: {
                        ...project.reflections,
                        [phase]: e.target.value,
                      },
                    })
                  }
                />
              </label>
            </div>
          )}
          <div className="session-finish">
            <Button
              disabled={!response.trim() || !reflection.trim()}
              onClick={finish}
            >
              {project.completed.includes(String(phase))
                ? "Save revision"
                : completedCount(project) === sessions.length - 1
                  ? "Finish my project"
                  : "Complete session"}
              <Arrow />
            </Button>
            <p>Your response and reflection save as you write.</p>
          </div>
        </section>
      </div>
    </>
  );
}
