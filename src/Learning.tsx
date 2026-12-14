import { friendlyStageTitle } from "./student-experience";
import { Button, Heading, Progress, Source } from "./ui";
import { Arrow } from "./art";
import {
  tracks,
  evidence,
  trackStages,
  trackDescription,
  nextStage,
  stageReady,
  reviewedCount,
  prerequisitesReady,
} from "./curriculum";
import type { State, View } from "./types";
type Shared = {
  state: State;
  go: (view: View, id?: string) => void;
  start: () => void;
  update: (fn: (s: State) => State) => void;
};
export function Curriculum({
  state,
  go,
  start,
  update,
  id,
}: Shared & { id?: string }) {
  const track =
    tracks.find((t) => t === id) ??
    state.activeTrack ??
    state.profile?.course ??
    "Primer";
  const list = trackStages(track),
    next = nextStage(state, track);
  return (
    <>
      <Heading title="Your learning path">
        Instruction, practice, and a record of what you can do.
      </Heading>
      <div className="track-tabs" aria-label="Curriculum tracks">
        {tracks.map((t) => (
          <a
            key={t}
            href={`#dashboard/courses/${t}`}
            aria-current={track === t ? "page" : undefined}
          >
            {t}
          </a>
        ))}
      </div>
      <div className="curriculum-intro">
        <div>
          <p className="eyebrow">
            {track} · {list.length} stages
          </p>
          <h2>{trackDescription[track]}</h2>
          <p>
            Learn from a worked example, try it yourself, then apply the skill
            in two checkpoint tasks. Review your evidence before continuing.
          </p>
        </div>
        <div className="curriculum-progress">
          <span>
            {reviewedCount(state, track)} of {list.length} stages reviewed and
            ready
          </span>
          <Progress
            value={reviewedCount(state, track)}
            max={list.length}
            label={`${track} reviewed stages`}
          />
          <Button
            onClick={() => {
              if (!state.diagnosed) return start();
              if (track !== "Vocabulary")
                update((s) => ({ ...s, activeTrack: track }));
              go("stage", (next ?? list.at(-1))!.id);
            }}
          >
            {state.diagnosed ? "Continue this path" : "Start check-in"}
            <Arrow />
          </Button>
        </div>
      </div>
      {track === "Vocabulary" && (
        <Button
          secondary
          onClick={() => (state.diagnosed ? go("vocabulary") : start())}
        >
          Vocabulary placement & practice
          <Arrow />
        </Button>
      )}
      <ol className="stage-list">
        {list.map((s, i) => {
          const ready = stageReady(state, s.id),
            prior = prerequisitesReady(state, s);
          return (
            <li key={s.id}>
              <span className="stage-number" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <p className="stage-status">
                  {ready && prior
                    ? "Reviewed · ready"
                    : s.id === next?.id
                      ? "Your next stage"
                      : ready
                        ? "Reviewed · earlier stages remain"
                        : "Practice available"}
                </p>
                <h3>
                  <a href={`#dashboard/stage/${s.id}`}>
                    {friendlyStageTitle(s.id, s.title)}
                  </a>
                </h3>
                <p>{s.goal}</p>
              </div>
              <a className="plain-link" href={`#dashboard/stage/${s.id}`}>
                {ready ? "Revisit" : "Explore"}
                <Arrow />
              </a>
            </li>
          );
        })}
      </ol>
      <details className="curriculum-evidence">
        <summary>How progression works and what informs it</summary>
        <p>
          Each stage includes instruction, an example, practice, two application
          tasks, and a rubric. Your own review—not XP or an automated
          score—determines readiness to try the next stage. An adult may add a
          note. Supported work stays valuable practice; record it honestly and
          revisit the skill.
        </p>
        <p>
          This is a starter sequence of original lessons informed by research.
          It is not a standardized assessment or a complete K–12 curriculum. The
          exact order and review criteria need piloting.
        </p>
        {[...new Set(list.flatMap((s) => s.sources))].map((key) => {
          const source = evidence[key as keyof typeof evidence];
          return (
            <div key={key}>
              <Source href={source.url}>{source.title}</Source>
              <p>{source.detail}</p>
            </div>
          );
        })}
      </details>
    </>
  );
}
export { default as StageWorkspace } from "./StageWorkspace";
