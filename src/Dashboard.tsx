import { useEffect } from "react";
import { books } from "./content";
import { Arrow } from "./art";
import { Button, Progress } from "./ui";
import { totalXp } from "./logic";
import { tracks, trackStages, reviewedCount } from "./curriculum";
import { reconcileDailyPlan, openDeskActivity } from "./daily-plan";
import type { State, View } from "./types";
export default function Dashboard({
  state,
  go,
  start,
  update,
}: {
  state: State;
  go: (view: View, id?: string) => void;
  start: () => void;
  update: (fn: (s: State) => State) => void;
}) {
  const preview = !state.diagnosed;
  const track = state.activeTrack ?? state.profile?.course ?? "Primer";
  const list = trackStages(track),
    count = reviewedCount(state, track);
  const xp = totalXp(state.xpEvents);
  const plan = reconcileDailyPlan(state).dailyPlan;
  useEffect(() => {
    update((s) => reconcileDailyPlan(s));
  }, [state.diagnosed]);
  return (
    <div
      className={`student-desk ${track === "Primer" ? "primer-desk" : "independent-desk"}`}
    >
      <header className="desk-heading">
        <div>
          <p className="desk-greeting">
            {preview
              ? "A space of your own"
              : `Welcome back, ${state.profile?.name}.`}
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
      {state.pendingPlan && (
        <div className="pending-plan">
          <p>
            Your plan for{" "}
            <strong>
              {books.find((b) => b.id === state.pendingPlan?.bookId)?.title}
            </strong>{" "}
            is ready.
          </p>
          <Button onClick={() => go("library", state.pendingPlan!.bookId)}>
            Return to my plan
            <Arrow />
          </Button>
        </div>
      )}
      {preview ? (
        <section className="desk-welcome">
          <span className="desk-course">Getting started</span>
          <h2>
            {state.profile
              ? "Pick up where you left off"
              : "Begin with a check-in"}
          </h2>
          <p>
            Choose your grade and interests. Your check-in will help us prepare
            three activities for your desk.
          </p>
          <Button onClick={start}>
            {state.profile ? "Continue check-in" : "Start check-in"}
            <Arrow />
          </Button>
        </section>
      ) : (
        <section className="daily-plan" aria-labelledby="daily-heading">
          <div className="daily-plan-heading">
            <div>
              <h2 id="daily-heading">Today</h2>
              <p>
                Choose an activity. A new one takes its place when you finish.
              </p>
            </div>
            <span className="daily-count" role="status">
              {plan?.completed.length ?? 0} completed today
            </span>
          </div>
          <ol className="daily-activities">
            {plan?.activities.map((activity, index) => (
              <li
                key={activity.slot}
                className={`daily-activity daily-${activity.slot}`}
              >
                <span className="daily-ordinal" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="daily-activity-copy">
                  <p
                    className={
                      activity.slot === "learning"
                        ? "desk-course"
                        : "daily-context"
                    }
                  >
                    {activity.context}
                  </p>
                  <h3>{activity.title}</h3>
                  <p>{activity.instruction}</p>
                </div>
                <Button
                  secondary={index > 0}
                  aria-label={
                    activity.slot === "learning"
                      ? "Continue learning"
                      : activity.kind === "project"
                        ? "Continue my project"
                        : activity.slot === "vocabulary"
                          ? "Vocabulary Practice and review"
                          : "Choose a project"
                  }
                  onClick={() => {
                    const target = openDeskActivity(state, activity);
                    update((s) => openDeskActivity(s, activity).state);
                    go(target.view, target.id);
                  }}
                >
                  {activity.kind === "choose-project"
                    ? "Choose a project"
                    : activity.slot === "vocabulary"
                      ? "Practice and review"
                      : "Continue"}
                  <Arrow />
                </Button>
              </li>
            ))}
          </ol>
          {!!plan?.completed.length && (
            <details className="daily-finished">
              <summary>What you finished today</summary>
              <ul>
                {plan.completed.map((item, i) => (
                  <li key={i}>
                    <strong>{item.title}</strong>
                    <span>{item.context}</span>
                  </li>
                ))}
              </ul>
            </details>
          )}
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
