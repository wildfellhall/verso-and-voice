import AnnotatedPassage from "./AnnotatedPassage";
import WritingField, { SavedWriting } from "./WritingField";
import LessonPlayer from "./LessonPlayer";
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
  const finalSession =
    project.plan?.mode === "unit" ? sessions.at(-2) : undefined;
  const direction =
    finalSession?.activities[
      Number(project.activities?.[sessions.length - 2] ?? 0)
    ];
  const response = project.responses[phase] ?? "";
  const reflection = project.reflections[phase] ?? "";
  const change = (patch: Partial<Project>) =>
    update((s) => ({
      ...s,
      projects: s.projects.map((p) => (p.id === id ? { ...p, ...patch } : p)),
    }));
  const navigate = (n: number) => {
    setPhase(n);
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
    else setPhase(next);
  };
  const steps = ["read", "choose", "write", "compare", "reflect"];
  const savedStep =
    project.activitySteps?.[String(phase)] ??
    (response.trim() ? "write" : "read");
  const step = steps.includes(savedStep) ? savedStep : "read";
  const position = steps.indexOf(step);
  const move = (activityStep: string) =>
    change({
      activitySteps: {
        ...project.activitySteps,
        [String(phase)]: activityStep,
      },
    });
  const disabled =
    step === "write"
      ? !response.trim()
      : step === "reflect"
        ? !response.trim() || !reflection.trim()
        : false;
  const next = () => {
    if (disabled) return;
    if (step === "reflect") finish();
    else move(steps[position + 1]);
  };
  const reading = (
    <>
      <h2>{session.reading}</h2>
      {(session.excerpt || !project.plan) && (
        <AnnotatedPassage
          key={`${id}:${phase}`}
          sourceKey={`project:${id}:${phase}`}
          text={session.excerpt ?? book.excerpt}
          title={`${book.title} · ${session.title}`}
          source={book.source}
          returnTo={`#dashboard/project/${id}`}
          target={{ project: { id, phase } }}
          textClassName="literary-passage"
        />
      )}
      <p>
        <a
          className="plain-link"
          href={`#dashboard/library/${book.id}?read=1&project=${project.id}`}
        >
          Read assigned text
          <Arrow />
        </a>
      </p>
      <Source href={session.source || book.source}>
        Open the text on Project Gutenberg
      </Source>
      {!session.excerpt && project.plan && (
        <p>
          Read the named chapters or selections before responding. You can
          adjust the dates in the project timeline.
        </p>
      )}
    </>
  );
  const titles: Record<string, string> = {
    read: "Read the selection",
    choose: "Choose your activity",
    write: "Your response",
    compare: "Consider your next revision",
    reflect: "Reflect on your work",
  };
  return (
    <LessonPlayer
      context={`${book.title} / Session ${phase + 1} of ${sessions.length} · ${session.title}`}
      title={titles[step]}
      stepKey={`${id}:${phase}:${step}`}
      position={position + 1}
      total={steps.length}
      toolsLabel="Project outline & timeline"
      reference={
        step === "write" && (session.excerpt || !project.plan)
          ? reading
          : undefined
      }
      onBack={position > 0 ? () => move(steps[position - 1]) : undefined}
      onContinue={next}
      disabled={disabled}
      hint="Add your response before continuing."
      tools={
        <>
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
        </>
      }
    >
      {step === "read" && (
        <>
          <p className="muted">
            Session {phase + 1} of {sessions.length} · Planned for{" "}
            {dateLabel(projectDate(project, phase))}
          </p>
          {reading}
          {direction && session.projectPreparation && (
            <details className="slide-reference">
              <summary>Building toward {direction.title}</summary>
              <p>{direction.prompt}</p>
              {direction.audience && (
                <p>
                  For{" "}
                  {direction.audience.charAt(0).toLowerCase() +
                    direction.audience.slice(1)}
                  .
                </p>
              )}
            </details>
          )}
          <details className="slide-reference">
            <summary>Reading context</summary>
            <p>{book.note}</p>
          </details>
        </>
      )}
      {step === "choose" && (
        <>
          <label>
            Your activity
            <select
              value={choice}
              onChange={(e) =>
                change({
                  activities: sessions.map((_, i) =>
                    i === phase
                      ? e.target.value
                      : (project.activities?.[i] ?? "0"),
                  ),
                })
              }
            >
              {session.activities.map((a, i) => (
                <option key={i} value={i}>
                  {a.title}
                </option>
              ))}
            </select>
          </label>
          <p className="curated-prompt">{activity.prompt}</p>
        </>
      )}
      {step === "write" && (
        <>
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
          <WritingField
            storageKey={`project:${id}:${phase}:response`}
            label="Your work"
            value={response}
            onChange={(value) =>
              change({ responses: { ...project.responses, [phase]: value } })
            }
          />

          {!(session.excerpt || !project.plan) && (
            <details className="slide-reference">
              <summary>Refer to the reading</summary>
              {reading}
            </details>
          )}
        </>
      )}
      {step === "compare" && (
        <>
          <p>{session.comparison}</p>
          <details className="slide-reference">
            <summary>Your response</summary>
            <SavedWriting
              storageKey={`project:${id}:${phase}:response`}
              text={response}
            />
          </details>
        </>
      )}
      {step === "reflect" && (
        <>
          <WritingField
            storageKey={`project:${id}:${phase}:reflection`}
            label="What would you keep, change, or think about further?"
            value={reflection}
            onChange={(value) =>
              change({
                reflections: { ...project.reflections, [phase]: value },
              })
            }
          />

          <details className="slide-reference">
            <summary>Your response</summary>
            <SavedWriting
              storageKey={`project:${id}:${phase}:response`}
              text={response}
            />
          </details>
          <p className="muted">
            Continue saves this session and opens the next activity.
          </p>
        </>
      )}
    </LessonPlayer>
  );
}
