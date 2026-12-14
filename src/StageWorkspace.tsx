import { useState } from "react";
import { books } from "./books";
import { Button, Heading, Source, Empty } from "./ui";
import { Arrow } from "./art";
import { award } from "./logic";
import {
  stages,
  evidence,
  trackStages,
  blankStage,
  nextStage,
  prerequisitesReady,
  saveStageReview,
} from "./curriculum";
import { friendlyStageTitle } from "./student-experience";
import type { State, View } from "./types";
import type { StageDraft } from "./learning-types";
type Props = {
  id: string;
  state: State;
  update: (fn: (s: State) => State) => void;
  go: (view: View, id?: string) => void;
  start: () => void;
  notify: (message: string) => void;
};
export default function StageWorkspace({
  id,
  state,
  update,
  go,
  start,
  notify,
}: Props) {
  const stage = stages.find((s) => s.id === id),
    [step, setStep] = useState(0),
    [teaching, setTeaching] = useState(0);
  if (!stage)
    return (
      <Empty
        title="Stage not found"
        action={
          <Button onClick={() => go("courses")}>Your learning path</Button>
        }
      >
        Choose a stage from your learning path.
      </Empty>
    );
  const young = stage.track === "Primer",
    review = state.curriculumReviews?.[id],
    draft = state.curriculumDrafts?.[id] ?? review ?? blankStage(),
    prior = prerequisitesReady(state, stage),
    later = trackStages(stage.track)[
      trackStages(stage.track).findIndex((s) => s.id === id) + 1
    ],
    followingTrack =
      stage.track === "Primer"
        ? "Reader"
        : stage.track === "Reader"
          ? "Cultivator"
          : undefined;
  const change = (patch: Partial<StageDraft>) =>
    update((s) => ({
      ...s,
      curriculumDrafts: {
        ...s.curriculumDrafts,
        [id]: {
          ...(s.curriculumDrafts?.[id] ??
            s.curriculumReviews?.[id] ??
            blankStage()),
          ...patch,
        },
      },
    }));
  const move = (next: number) => {
    setStep(next);
    document.getElementById("stage-focus")?.scrollIntoView({ block: "start" });
  };
  const canSave =
    !!draft.response.trim() &&
    !!draft.transfer.trim() &&
    !!draft.reflection.trim() &&
    stage.criteria.every((c) => !!draft.ratings[c.id]);
  const recommended = books.filter(
    (b) =>
      stage.books.includes(b.id) &&
      (!state.profile || b.minGrade <= Math.max(1, state.profile.grade)),
  );
  const sourceText = (bookId?: string) => {
    const b = books.find((b) => b.id === bookId);
    return b ? (
      <section className="stage-source">
        <p className="eyebrow">Your reading</p>
        <h2>{b.title}</h2>
        <p className="source-location">{b.location}</p>
        <blockquote className={b.genre === "Poetry" ? "verse-excerpt" : ""}>
          {b.excerpt}
        </blockquote>
        <Source href={b.source}>{b.author} · Project Gutenberg</Source>
      </section>
    ) : null;
  };
  const sourcePanel =
    (step === 1 || step === 2 || step === 3) && stage.readingBook ? (
      <aside className="stage-reading-column">
        {sourceText(stage.readingBook)}
        {sourceText(stage.secondBook)}
      </aside>
    ) : null;
  const model = (
    <section className="worked-example">
      <p className="eyebrow">One original example</p>
      <h2>{stage.model.task}</h2>
      <blockquote>{stage.model.response}</blockquote>
      <p>{stage.model.notice}</p>
    </section>
  );
  return (
    <div className={`focused-stage ${young ? "early-stage" : ""}`}>
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <a href="#dashboard">My desk</a>
        <span aria-hidden="true">/</span>
        <a href={`#dashboard/courses/${stage.track}`}>{stage.track}</a>
      </nav>
      <Heading title={friendlyStageTitle(stage.id, stage.title)}>
        {stage.goal}
      </Heading>
      <div className="stage-tabs" aria-label="Lesson sections">
        {["Learn", "Practice", "Checkpoint"].map((label, i) => (
          <button
            key={label}
            aria-pressed={i === 2 ? step >= 2 : step === i}
            onClick={() => move(i)}
          >
            <span>{i + 1}</span>
            {label}
          </button>
        ))}
      </div>
      <div
        id="stage-focus"
        className={`stage-focus ${sourcePanel ? "has-reading" : ""}`}
      >
        {sourcePanel}
        <div className="stage-task-column">
          {step === 0 && (
            <>
              {young ? (
                <section className="stage-teaching">
                  <div className="teaching-count">
                    <span>
                      {teaching < stage.teach.length
                        ? `Step ${teaching + 1} of ${stage.teach.length}`
                        : "An example"}
                    </span>
                    <span>With a reading partner</span>
                  </div>
                  {teaching < stage.teach.length ? (
                    <>
                      <h2>Let’s try it together</h2>
                      <p className="one-direction">{stage.teach[teaching]}</p>
                      <div className="lesson-step-actions">
                        {teaching > 0 && (
                          <Button
                            secondary
                            onClick={() => setTeaching(teaching - 1)}
                          >
                            Previous step
                          </Button>
                        )}
                        <Button onClick={() => setTeaching(teaching + 1)}>
                          {teaching === stage.teach.length - 1
                            ? "See an example"
                            : "Next step"}
                          <Arrow />
                        </Button>
                      </div>
                    </>
                  ) : (
                    <>
                      {model}
                      <Button onClick={() => move(1)}>
                        Try it yourself
                        <Arrow />
                      </Button>
                    </>
                  )}
                </section>
              ) : (
                <>
                  <section className="stage-teaching">
                    <h2>Learn the approach</h2>
                    <ol>
                      {stage.teach.map((p, i) => (
                        <li key={i}>{p}</li>
                      ))}
                    </ol>
                  </section>
                  {model}
                  <Button onClick={() => move(1)}>
                    Try it yourself
                    <Arrow />
                  </Button>
                </>
              )}
            </>
          )}
          {step === 1 && (
            <section className="stage-practice">
              <p className="eyebrow">Your turn</p>
              <h2>Try the approach</h2>
              <p className="stage-task">{stage.practice}</p>
              {stage.introductoryUnit && (
                <a className="button secondary" href="#dashboard/primer">
                  Open the six introductory sessions
                  <Arrow />
                </a>
              )}
              {stage.track === "Vocabulary" && (
                <Button
                  secondary
                  onClick={() => (state.diagnosed ? go("vocabulary") : start())}
                >
                  Open word practice
                </Button>
              )}
              {state.diagnosed ? (
                <label>
                  Practice notes
                  <textarea
                    rows={8}
                    value={draft.practice}
                    onChange={(e) => change({ practice: e.target.value })}
                    placeholder="Put your thinking here…"
                  />
                </label>
              ) : (
                <Button onClick={start}>
                  Start check-in to save your work
                </Button>
              )}
              <details className="support">
                <summary>A little help</summary>
                <p>{stage.support}</p>
              </details>
              <details className="support">
                <summary>Try a little more</summary>
                <p>{stage.stretch}</p>
              </details>
              <Button onClick={() => move(2)}>
                Open the checkpoint
                <Arrow />
              </Button>
            </section>
          )}
          {step >= 2 && (
            <>
              <nav className="checkpoint-steps" aria-label="Checkpoint steps">
                <button
                  aria-current={step === 2 ? "step" : undefined}
                  onClick={() => move(2)}
                >
                  1 · First task
                </button>
                <button
                  aria-current={step === 3 ? "step" : undefined}
                  disabled={!draft.response.trim() && state.diagnosed}
                  onClick={() => move(3)}
                >
                  2 · Apply it again
                </button>
                <button
                  aria-current={step === 4 ? "step" : undefined}
                  disabled={
                    (!draft.response.trim() || !draft.transfer.trim()) &&
                    state.diagnosed
                  }
                  onClick={() => move(4)}
                >
                  3 · Review
                </button>
              </nav>
              {step === 2 && (
                <section className="checkpoint-task">
                  <h2>First task</h2>
                  <p className="checkpoint-direction">
                    Try it on your own. You can record any help when you review.
                  </p>
                  <p className="stage-task">{stage.checkpoint}</p>
                  {state.diagnosed ? (
                    <>
                      <label>
                        <span className="sr-only">
                          First checkpoint response
                        </span>
                        <textarea
                          aria-label="First checkpoint response"
                          rows={9}
                          value={draft.response}
                          onChange={(e) => change({ response: e.target.value })}
                        />
                      </label>
                      <Button
                        disabled={!draft.response.trim()}
                        onClick={() => move(3)}
                      >
                        Next task
                        <Arrow />
                      </Button>
                    </>
                  ) : (
                    <Button onClick={start}>
                      Start check-in to save your responses
                      <Arrow />
                    </Button>
                  )}
                </section>
              )}
              {step === 3 && (
                <section className="checkpoint-task">
                  <h2>Apply it again</h2>
                  <p className="stage-task">{stage.transfer}</p>
                  {state.diagnosed ? (
                    <>
                      <label>
                        <span className="sr-only">Transfer response</span>
                        <textarea
                          aria-label="Transfer response"
                          rows={9}
                          value={draft.transfer}
                          onChange={(e) => change({ transfer: e.target.value })}
                        />
                      </label>
                      <div className="lesson-step-actions">
                        <Button secondary onClick={() => move(2)}>
                          Back to the first task
                        </Button>
                        <Button
                          disabled={
                            !draft.response.trim() || !draft.transfer.trim()
                          }
                          onClick={() => move(4)}
                        >
                          Review against the rubric
                          <Arrow />
                        </Button>
                      </div>
                    </>
                  ) : (
                    <Button onClick={start}>
                      Start check-in to save your responses
                      <Arrow />
                    </Button>
                  )}
                </section>
              )}
              {step === 4 && (
                <section className="rubric-panel">
                  <h2>Look back at your work</h2>
                  <p>
                    Use your evidence to choose. Different interpretations can
                    meet these criteria.
                  </p>
                  <details className="review-writing">
                    <summary>Read my two responses</summary>
                    <h3>First task</h3>
                    <p className="preserve-lines">{draft.response}</p>
                    <h3>Apply it again</h3>
                    <p className="preserve-lines">{draft.transfer}</p>
                  </details>
                  {state.diagnosed ? (
                    <>
                      <label className="review-mode">
                        How did you do the tasks?
                        <select
                          value={draft.mode}
                          onChange={(e) =>
                            change({
                              mode: e.target.value as StageDraft["mode"],
                            })
                          }
                        >
                          <option value="independent">Independent work</option>
                          <option value="paper">Paper work, transcribed</option>
                          <option value="supported">
                            Help with reading or answers
                          </option>
                        </select>
                        <span>
                          A partner may read directions or record work you wrote
                          on paper. Help with the reading or answers counts as
                          supported work.
                        </span>
                      </label>
                      {stage.criteria.map((c) => (
                        <label className="criterion" key={c.id}>
                          <strong>{c.label}</strong>
                          <span>{c.help}</span>
                          <select
                            aria-label={`Review: ${c.label}`}
                            value={draft.ratings[c.id] ?? ""}
                            onChange={(e) =>
                              change({
                                ratings: {
                                  ...draft.ratings,
                                  [c.id]: e.target.value,
                                },
                              })
                            }
                          >
                            <option value="">Choose a review</option>
                            <option value="working">Needs practice</option>
                            <option value="supported">With help</option>
                            <option value="independent">Independently</option>
                          </select>
                        </label>
                      ))}
                      <label>
                        What evidence supports your review, and what will you
                        improve?
                        <textarea
                          rows={4}
                          value={draft.reflection}
                          onChange={(e) =>
                            change({ reflection: e.target.value })
                          }
                        />
                      </label>
                      <details className="support">
                        <summary>Optional adult check</summary>
                        <p>
                          An adult can discuss your evidence and leave an
                          observation.
                        </p>
                        <label>
                          Adult observation
                          <textarea
                            rows={3}
                            value={draft.adultNote}
                            onChange={(e) =>
                              change({ adultNote: e.target.value })
                            }
                          />
                        </label>
                      </details>
                      <Button
                        disabled={!canSave}
                        onClick={() => {
                          const record = saveStageReview(
                            stage,
                            draft,
                            new Date().toISOString(),
                          );
                          update((s) => ({
                            ...s,
                            activeTrack:
                              stage.track === "Vocabulary"
                                ? s.activeTrack
                                : stage.track,
                            curriculumReviews: {
                              ...s.curriculumReviews,
                              [id]: record,
                            },
                            xpEvents: award(
                              s.xpEvents,
                              `stage-${id}-review`,
                              30,
                            ),
                          }));
                          notify(
                            record.ready
                              ? "Your review is saved. You’re ready to try the next step."
                              : "Your review is saved. Keep practicing with your next step.",
                          );
                        }}
                      >
                        Save my review
                        <Arrow />
                      </Button>
                    </>
                  ) : (
                    <Button onClick={start}>
                      Start check-in to save your review
                    </Button>
                  )}
                </section>
              )}
              {review && step === 4 && (
                <section className="review-result" role="status">
                  <h3>
                    {review.ready
                      ? "Ready in your self-review"
                      : "Keep practicing this skill"}
                  </h3>
                  <p>
                    {review.ready
                      ? prior
                        ? "You can try the next step and come back whenever you need."
                        : "Your review is saved. Review the earlier stages before moving along the path."
                      : "Try the practice again with your next step in mind. Your writing stays saved."}
                  </p>
                  {review.ready && prior ? (
                    <Button
                      onClick={() =>
                        go(
                          later ? "stage" : "courses",
                          later?.id ?? followingTrack ?? stage.track,
                        )
                      }
                    >
                      {later
                        ? "Continue to the next stage"
                        : followingTrack
                          ? `Explore ${followingTrack} next`
                          : "Return to my curriculum"}
                      <Arrow />
                    </Button>
                  ) : (
                    <Button
                      secondary
                      onClick={() =>
                        prior
                          ? move(1)
                          : go("stage", nextStage(state, stage.track)!.id)
                      }
                    >
                      {prior
                        ? "Return to practice"
                        : "Review the earlier stage"}
                    </Button>
                  )}
                  <p className="quiet-inline">
                    Your review records readiness; XP records participation.
                  </p>
                </section>
              )}
            </>
          )}
        </div>
      </div>
      {recommended.length > 0 && (
        <details className="stage-extra-reading">
          <summary>
            {young ? "Stories to read together" : "Books for more practice"}
          </summary>
          <p>
            {young
              ? "A partner can read these aloud while you find familiar sounds and words. These are shared stories, not decodable practice for this stage."
              : "Choose a book-specific project for a longer application."}
          </p>
          <div>
            {recommended.map((b) => (
              <a key={b.id} href={`#dashboard/library/${b.id}`}>
                <strong>{b.title}</strong>
                <span>{b.author}</span>
                <Arrow />
              </a>
            ))}
          </div>
        </details>
      )}
      {step === 0 && (
        <details className="curriculum-evidence">
          <summary>Instructional sources</summary>
          <p>
            These original activities are informed by research. Their
            self-review criteria are not a validated assessment.
          </p>
          {stage.sources.map((key) => {
            const source = evidence[key as keyof typeof evidence];
            return (
              <div key={key}>
                <Source href={source.url}>{source.title}</Source>
                <p>{source.detail}</p>
              </div>
            );
          })}
        </details>
      )}
    </div>
  );
}
