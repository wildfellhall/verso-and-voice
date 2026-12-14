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
import { Arrow } from "./art";
import { evidence } from "./curriculum";
import type { State, View } from "./types";
import type { SessionDraft } from "./course-types";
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
  const tab = draft.step ?? 0;
  const change = (patch: Partial<SessionDraft>) =>
    update((s) => ({
      ...s,
      courseCursor: { ...s.courseCursor, [unit.id]: index },
      courseWork: {
        ...s.courseWork,
        [key]: { ...(s.courseWork?.[key] ?? blankSession()), ...patch },
      },
    }));
  const support = needsSupport(state, unit, draft),
    audio = { rate: state.audioRate, voice: state.audioVoice };
  const selected = state.projects.find((p) => p.id === draft.projectId),
    projectSession = selected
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
      .sort((a, b) => {
        const ad = state.words[a.id]?.due ?? "9999",
          bd = state.words[b.id]?.due ?? "9999";
        return ad.localeCompare(bd);
      })
      .slice(0, 3);
  const pinWords = () => {
    if (unit.track === "Vocabulary" && !draft.wordIds)
      change({ wordIds: currentWords.map((w) => w.id) });
  };
  const finished = !!draft.completed,
    ready = sessionReady(draft, session.review);
  const canFinish =
    !!draft.response.trim() &&
    !!draft.revision.trim() &&
    !!draft.transfer.trim() &&
    !!draft.reflection.trim() &&
    session.review.every((c) => !!draft.ratings[c]);
  const openPractice = () => {
    const practice =
      document.querySelector<HTMLDetailsElement>(".targeted-support");
    if (!practice) return;
    practice.open = true;
    practice.scrollIntoView({ block: "start" });
    practice.querySelector("textarea")?.focus({ preventScroll: true });
  };
  const move = (tab: number) => {
    pinWords();
    window.speechSynthesis?.cancel();
    change({ step: tab });
    window.scrollTo({ top: 0, behavior: "instant" });
  };
  if (!state.diagnosed)
    return (
      <div>
        <Heading title={unit.title}>{unit.goal}</Heading>
        <Button onClick={start}>Start check-in to save your work</Button>
      </div>
    );
  if (
    unit.track === "Cultivator" &&
    state.profile &&
    state.profile.grade < unit.minGrade
  )
    return (
      <div>
        <Heading title="A unit for a later reading collection">
          This unit uses the older-learner collection. Your current courses
          offer other ways to practice the same kinds of reading and writing.
        </Heading>
        <Button onClick={() => go("courses", "Reader")}>
          Open Reader units
        </Button>
      </div>
    );
  return (
    <div className="course-workshop course-studio">
      <div className="activity-heading">
        <p className="activity-context">
          {unit.track} / {unit.title} · Lesson {index + 1} of{" "}
          {unit.sessions.length}
        </p>
        <h1>{session.title}</h1>
      </div>
      <details className="lesson-tools">
        <summary>Lesson tools & unit outline</summary>
        <div className="lesson-tools-content">
          <a className="back-link" href={`#dashboard/courses/${unit.track}`}>
            <Arrow back />
            {unit.track} units
          </a>
          <p>{unit.goal}</p>
          <AudioSettings state={state} update={update} />
          <aside className="unit-sidebar">
            <p className="eyebrow">Unit sequence</p>
            <nav aria-label="Unit lessons">
              {unit.sessions.map((s, i) => (
                <a
                  key={s.title}
                  href={`#dashboard/workshop/${unit.id}~${i}`}
                  aria-current={i === index ? "step" : undefined}
                >
                  <span>{i + 1}</span>
                  <span>
                    {s.title}
                    <small>
                      {state.courseWork?.[sessionKey(unit.id, i)]?.completed
                        ? "Completed · revisit"
                        : i === index
                          ? "Working here"
                          : "Available"}
                    </small>
                  </span>
                </a>
              ))}
            </nav>
            <details className="project-connection">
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
              {selected && projectSession ? (
                <div>
                  <strong>{projectSession.reading}</strong>
                  <p>{projectSession.prompt}</p>
                  <p>
                    {projectSession.activities.find(
                      (a) =>
                        a.title === selected.activities?.[nextPhase(selected)],
                    )?.prompt ?? projectSession.activities[0]?.prompt}
                  </p>
                  <a
                    className="plain-link"
                    href={`#dashboard/project/${selected.id}`}
                  >
                    Open this project
                    <Arrow />
                  </a>
                </div>
              ) : (
                <p>
                  Choose a project to keep its current reading and book-specific
                  question alongside your unit work.
                </p>
              )}
              <a className="plain-link" href="#dashboard/library">
                Choose a book project
                <Arrow />
              </a>
            </details>
          </aside>
        </div>
      </details>
      <div className="workshop-layout">
        <div className="workshop-main">
          {(support || (finished && !ready)) && (
            <button
              className="recommended-practice-link plain-link"
              onClick={openPractice}
            >
              Open recommended practice · {unit.skill}
              <Arrow />
            </button>
          )}
          <nav className="workshop-tabs" aria-label="Lesson workspace">
            <button
              aria-current={tab === 0 ? "step" : undefined}
              onClick={() => move(0)}
            >
              Read & investigate
            </button>
            <button
              aria-current={tab === 1 ? "step" : undefined}
              onClick={() => move(1)}
            >
              Develop & revise
            </button>
            <button
              aria-current={tab === 2 ? "step" : undefined}
              onClick={() => move(2)}
            >
              Transfer & review
            </button>
          </nav>
          <div className="activity-spread" data-step={tab}>
            <aside className="activity-source" aria-label="Lesson source">
              <details className="instruction-note" open={tab === 0}>
                <summary>Instruction</summary>
                <p>{session.teaching}</p>
                <AudioButton
                  {...audio}
                  text={`${session.title}. ${session.teaching}`}
                  label="Listen to the instruction"
                />
              </details>
              {unit.track === "Vocabulary" ? (
                <div className="unit-word-set">
                  <p>
                    These words come from your placement and scheduled reviews.
                    Save an inference before checking their meanings.
                  </p>
                  <details className="word-selection">
                    <summary>Choose this lesson’s words</summary>
                    {[0, 1, 2].map((i) => (
                      <label key={i}>
                        Word {i + 1}
                        <select
                          value={currentWords[i]?.id ?? ""}
                          onChange={(e) => {
                            const ids = currentWords.map((w) => w.id);
                            ids[i] = e.target.value;
                            change({ wordIds: ids });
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
                  </details>
                  <a className="plain-link" href="#dashboard/vocabulary">
                    Placement, collections & spaced word practice
                    <Arrow />
                  </a>
                  {currentWords.map((w) => (
                    <article key={w.id}>
                      <h3>{w.word}</h3>
                      <p>{w.context}</p>
                      <AudioButton
                        {...audio}
                        text={`${w.word}. ${w.context}`}
                        label={`Hear ${w.word} in context`}
                      />
                      <details>
                        <summary onClick={pinWords}>
                          Check meaning and word parts
                        </summary>
                        <p>{w.meaning}</p>
                        <p>{w.parts}</p>
                        <p>{w.example}</p>
                        <Source href={w.source}>Dictionary source</Source>
                      </details>
                    </article>
                  ))}
                </div>
              ) : (
                sourceBooks.map((b) => (
                  <article className="unit-reading" key={b.id}>
                    <h3>{b.title}</h3>
                    <p className="source-location">
                      {b.location} · Opening reference for this unit
                    </p>
                    <blockquote>{b.excerpt}</blockquote>
                    <AudioButton
                      {...audio}
                      text={b.excerpt}
                      label={`Listen to ${b.title} excerpt`}
                    />
                    <div className="button-row">
                      <a
                        className="plain-link"
                        href={`#dashboard/reading/${b.id}`}
                      >
                        Read the assigned chapters
                        <Arrow />
                      </a>
                      <Source href={b.source}>
                        {b.author} · Project Gutenberg
                      </Source>
                    </div>
                  </article>
                ))
              )}
            </aside>
            <div className="activity-response">
              {tab === 0 && (
                <section className="lesson-sheet">
                  <p className="lesson-task">{session.task}</p>
                  <AudioButton
                    {...audio}
                    text={session.task}
                    label="Hear the task"
                  />
                  <label>
                    Your reading notes or first attempt
                    <textarea
                      rows={8}
                      value={draft.response}
                      onChange={(e) => {
                        pinWords();
                        change({
                          response: e.target.value,
                          ...(!draft.wordIds && unit.track === "Vocabulary"
                            ? { wordIds: currentWords.map((w) => w.id) }
                            : {}),
                        });
                      }}
                    />
                  </label>
                  <Button
                    disabled={!draft.response.trim()}
                    onClick={() => {
                      change({ modelSeen: true });
                      move(1);
                    }}
                  >
                    Develop this work
                    <Arrow />
                  </Button>
                </section>
              )}
              {tab === 1 && (
                <section className="lesson-sheet">
                  <h3>Keep the first attempt; develop the next version</h3>
                  <details>
                    <summary>Your first attempt</summary>
                    <p className="preserve-lines">
                      {draft.response ||
                        "Return to Read & investigate to make a first attempt."}
                    </p>
                  </details>
                  {draft.response.trim() && (
                    <div className="comparison-note">
                      <p className="eyebrow">
                        A worked approach · original commentary
                      </p>
                      <p>{session.model}</p>
                      <p>
                        This demonstrates a method. Your interpretation can
                        differ when its evidence and reasoning hold.
                      </p>
                    </div>
                  )}
                  <label>
                    Developed draft or revision
                    <textarea
                      rows={11}
                      value={draft.revision}
                      onChange={(e) => change({ revision: e.target.value })}
                    />
                  </label>
                  <label>
                    What did you change, and why does it improve the work?
                    <textarea
                      rows={4}
                      value={draft.reflection}
                      onChange={(e) => change({ reflection: e.target.value })}
                    />
                  </label>
                  <Button
                    disabled={
                      !draft.response.trim() ||
                      !draft.revision.trim() ||
                      !draft.reflection.trim()
                    }
                    onClick={() => move(2)}
                  >
                    Apply the method again
                    <Arrow />
                  </Button>
                </section>
              )}
              {tab === 2 && (
                <section className="lesson-sheet">
                  <h3>Use fresh evidence</h3>
                  <p>{session.transfer}</p>
                  {projectSession && (
                    <div className="project-application">
                      <h4>In your book project</h4>
                      <p>
                        <strong>{projectSession.reading}</strong>
                      </p>
                      <p>{projectSession.prompt}</p>
                      <p>
                        Apply this unit’s method to that book-specific question.
                        Save the connection here; your project draft stays
                        separate.
                      </p>
                    </div>
                  )}
                  <label>
                    Independent transfer
                    <textarea
                      rows={8}
                      value={draft.transfer}
                      onChange={(e) => change({ transfer: e.target.value })}
                    />
                  </label>
                  <h3>Review with evidence</h3>
                  <p>
                    Choose the description that matches what you actually did. A
                    different interpretation can meet the same criteria.
                  </p>
                  {session.review.map((c) => (
                    <label className="unit-criterion" key={c}>
                      <span>{c}</span>
                      <select
                        aria-label={c}
                        value={draft.ratings[c] ?? ""}
                        onChange={(e) =>
                          change({
                            ratings: {
                              ...draft.ratings,
                              [c]: e.target.value as
                                "independent" | "support" | "again",
                            },
                          })
                        }
                      >
                        <option value="">Choose a review</option>
                        <option value="independent">
                          I can show this independently
                        </option>
                        <option value="support">I did this with support</option>
                        <option value="again">I need more practice</option>
                      </select>
                    </label>
                  ))}
                  <Button
                    disabled={!canFinish}
                    onClick={() => {
                      const updated = {
                        ...draft,
                        completed: new Date().toISOString(),
                        due: addDays(dateKey(), ready ? 3 : 1),
                      };
                      update((s) => ({
                        ...s,
                        activeTrack: unit.track,
                        courseWork: { ...s.courseWork, [key]: updated },
                        xpEvents: award(s.xpEvents, `course-${key}`, 30),
                      }));
                    }}
                  >
                    Save lesson and review
                    <Arrow />
                  </Button>
                  {finished && (
                    <div className="button-row">
                      <a
                        className="button secondary"
                        href={
                          index < unit.sessions.length - 1
                            ? `#dashboard/workshop/${unit.id}~${index + 1}`
                            : `#dashboard/courses/${unit.track}`
                        }
                      >
                        {index < unit.sessions.length - 1
                          ? "Continue the unit"
                          : "Return to course"}
                        <Arrow />
                      </a>
                    </div>
                  )}
                </section>
              )}
            </div>
          </div>
          {finished && (
            <details className="review-return">
              <summary>Saved lesson & return practice</summary>
              <h3>
                {ready
                  ? "Lesson and self-review saved"
                  : "Targeted practice is recommended"}
              </h3>
              <p>
                {ready
                  ? "Return after a pause to apply the skill again."
                  : "Your rubric identifies a skill to revisit. Use the focused practice below before revising; the next lesson and challenge remain available."}{" "}
                Next review: {draft.due}.
              </p>
              <label>
                Return task: {session.transfer}
                <textarea
                  value={draft.reviewResponse}
                  onChange={(e) => change({ reviewResponse: e.target.value })}
                  rows={4}
                />
              </label>
              <label>
                Review after returning
                <select
                  value={draft.reviewRating ?? ""}
                  onChange={(e) =>
                    change({
                      reviewRating: e.target
                        .value as SessionDraft["reviewRating"],
                    })
                  }
                >
                  <option value="">Choose</option>
                  <option value="independent">Applied independently</option>
                  <option value="support">Used support</option>
                  <option value="again">Need another round</option>
                </select>
              </label>
              <Button
                disabled={!draft.reviewResponse.trim() || !draft.reviewRating}
                onClick={() =>
                  change({
                    due: addDays(
                      dateKey(),
                      draft.reviewRating === "independent" ? 7 : 1,
                    ),
                  })
                }
              >
                Save this return
              </Button>
            </details>
          )}
          {(support || (finished && !ready)) && (
            <details className="targeted-support" open={!draft.supportReviewed}>
              <summary>Targeted practice for {unit.skill}</summary>
              <p className="eyebrow">Selected practice · {unit.skill}</p>
              <h3>Work on one part first</h3>
              <p>{unit.support.teaching}</p>
              <p>{unit.support.task}</p>
              {session.review
                .filter(
                  (c) => draft.ratings[c] && draft.ratings[c] !== "independent",
                )
                .map((c) => (
                  <p key={c}>
                    <strong>Your selected focus:</strong> {c} Revisit a specific
                    sentence in your draft, improve this part, and explain the
                    difference in your focused practice.
                  </p>
                ))}
              <AudioButton
                {...audio}
                text={`${unit.support.teaching} ${unit.support.task}`}
                label="Hear the focused practice"
              />
              <label>
                Your focused practice
                <textarea
                  rows={3}
                  value={draft.supportResponse}
                  onChange={(e) => change({ supportResponse: e.target.value })}
                />
              </label>
              <details>
                <summary>Compare after trying</summary>
                <p>{unit.support.model}</p>
              </details>
              <label>
                <input
                  type="checkbox"
                  checked={!!draft.supportReviewed}
                  disabled={!draft.supportResponse.trim()}
                  onChange={(e) =>
                    change({ supportReviewed: e.target.checked })
                  }
                />
                I compared my work and identified a next step.
              </label>
            </details>
          )}
          <details className="course-challenge">
            <summary>Challenge path</summary>
            <p>{unit.challenge}</p>
            <p>
              The challenge remains available while you revisit another skill.
            </p>
          </details>
          <details className="earlier-work">
            <summary>Earlier work in this unit</summary>
            {unit.sessions.slice(0, index).map((s, i) => {
              const d = state.courseWork?.[sessionKey(unit.id, i)];
              return (
                <div key={s.title}>
                  <h3>{s.title}</h3>
                  <p className="preserve-lines">
                    {d?.revision || d?.response || "No saved work yet."}
                  </p>
                </div>
              );
            })}
          </details>
        </div>
      </div>
      <details className="curriculum-evidence">
        <summary>Instructional sources and progression</summary>
        <p>
          Original units use modeling, extended practice, revision, and
          transfer. Rubric self-reviews guide the next practice; the app does
          not score essay quality or claim validated mastery. Recognition
          results suggest a starting focus, not a limit.
        </p>
        {unit.sources.map((k) => {
          const source = evidence[k as keyof typeof evidence];
          return (
            <p key={k}>
              <Source href={source.url}>{source.title}</Source> {source.detail}
            </p>
          );
        })}
      </details>
    </div>
  );
}
