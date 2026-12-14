import { unitsFor, nextCourse, sessionKey } from "./course-engine";
import { tracks, trackDescription } from "./curriculum";
import { PrimerCourse } from "./PrimerCourse";
import { Curriculum as Checkpoints } from "./Learning";
import { Heading, Button, Progress } from "./ui";
import { Arrow } from "./art";
import type { State, View } from "./types";
export default function CourseOverview({
  state,
  update,
  go,
  start,
  id,
}: {
  state: State;
  update: (fn: (s: State) => State) => void;
  go: (v: View, id?: string) => void;
  start: () => void;
  id?: string;
}) {
  const track =
    tracks.find((t) => t === id) ??
    state.activeTrack ??
    state.profile?.course ??
    "Primer";
  const all = unitsFor(track),
    list = all.filter(
      (u) =>
        u.minGrade <=
        Math.max(state.profile?.grade ?? 0, track === "Reader" ? 3 : 0),
    );
  const next = nextCourse(state, track),
    total = all.reduce((n, u) => n + u.sessions.length, 0),
    completed = all.reduce(
      (n, u) =>
        n +
        u.sessions.filter(
          (_, i) => state.courseWork?.[sessionKey(u.id, i)]?.completed,
        ).length,
      0,
    );
  return (
    <div className="course-overview">
      <nav className="track-tabs" aria-label="Curriculum tracks">
        {tracks.map((t) => (
          <a
            key={t}
            href={`#dashboard/courses/${t}`}
            aria-current={track === t ? "page" : undefined}
          >
            {t}
          </a>
        ))}
      </nav>
      {track === "Primer" ? (
        <PrimerCourse state={state} update={update} go={go} start={start} />
      ) : (
        <>
          <Heading
            eyebrow={`${track} · ${all.length} units · ${total} lessons`}
            title={`${track}, in practice`}
          >
            {trackDescription[track]}
          </Heading>
          {track === "Vocabulary" && (
            <section className="vocabulary-session-intro">
              <div>
                <h2>Vocabulary practice sessions</h2>
                <p>
                  Practice several words with written recall, original usage,
                  and quick review questions.
                </p>
              </div>
              <Button
                onClick={() =>
                  state.diagnosed ? go("vocabulary", "session") : start()
                }
              >
                Open vocabulary trainer
                <Arrow />
              </Button>
            </section>
          )}
          <section className="course-next">
            <div>
              <p className="eyebrow">
                {next?.reason ?? "Keep developing your work"}
              </p>
              <h2>{next?.unit.title ?? "Choose a unit to revisit"}</h2>
              <p>
                {next?.unit.sessions[next.index].title ??
                  "Use a new text to test what transfers."}
              </p>
            </div>
            <Button
              onClick={() => {
                if (!state.diagnosed) return start();
                update((s) => ({ ...s, activeTrack: track }));
                if (next) go("workshop", `${next.unit.id}~${next.index}`);
              }}
            >
              {state.diagnosed ? "Continue this course" : "Start check-in"}
              <Arrow />
            </Button>
          </section>
          <div className="course-summary">
            <span>
              {completed} of {total} lessons completed
            </span>
            <Progress
              value={completed}
              max={total}
              label={`${track} lesson participation`}
            />
            <p>
              Units develop a complete piece across several lessons. Connect an
              ongoing book project inside any lesson to apply the work to its
              current reading.
            </p>
          </div>
          {track === "Vocabulary" && (
            <a className="button secondary" href="#dashboard/vocabulary">
              Vocabulary placement & word collection
              <Arrow />
            </a>
          )}
          <details className="overview-disclosure">
            <summary>Browse course units · {list.length} units</summary>
            <ol className="course-unit-catalog">
              {list.map((u, i) => (
                <li key={u.id}>
                  <span className="course-ordinal">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="eyebrow">
                      {u.skill} · {u.sessions.length} lessons
                    </p>
                    <h2>
                      <a href={`#dashboard/workshop/${u.id}~0`}>{u.title}</a>
                    </h2>
                    <p>{u.goal}</p>
                    <details>
                      <summary>See the unit sequence</summary>
                      <ol>
                        {u.sessions.map((s, i) => (
                          <li key={s.title}>
                            <a href={`#dashboard/workshop/${u.id}~${i}`}>
                              {s.title}
                            </a>
                          </li>
                        ))}
                      </ol>
                    </details>
                  </div>
                  <a
                    className="plain-link"
                    href={`#dashboard/workshop/${u.id}~0`}
                  >
                    Open unit
                    <Arrow />
                  </a>
                </li>
              ))}
            </ol>
          </details>
          {list.length < all.length && (
            <p className="quiet-inline">
              Additional units use the older-learner collection. Content
              suitability is considered separately from skill.
            </p>
          )}
        </>
      )}
      <details className="legacy-checkpoints">
        <summary>Stage checkpoints and earlier saved work</summary>
        <Checkpoints
          state={state}
          update={update}
          go={go}
          start={start}
          id={track}
        />
      </details>
    </div>
  );
}
