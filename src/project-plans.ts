import studies from "./book-studies.json" with { type: "json" };
import balancedStudies from "./balanced-studies.json" with { type: "json" };
import projectOptions from "./project-options.json" with { type: "json" };
import { phases, phaseActivities } from "./content.ts";
import { addDays } from "./logic.ts";
import type {
  Book,
  BookPlan,
  PlanActivity,
  PlanSession,
  Project,
} from "./types";

type Study = Omit<typeof studies.peter, "stages"> & {
  stages: (Omit<(typeof studies.peter.stages)[number], "projectPreparation"> & {
    projectPreparation?: string;
  })[];
  finalActivities?: PlanActivity[];
};
const allStudies: Record<string, Study> = { ...studies, ...balancedStudies };
const studyFor = (id: string): Study => allStudies[id];
export function plansFor(book: Book): BookPlan[] {
  const study = studyFor(book.id);
  const beginningReader = book.minGrade <= 2;
  if (!study) throw new Error(`Missing curated plan for ${book.id}`);
  const finalActivities =
    study.finalActivities ??
    (projectOptions as Record<string, PlanActivity[]>)[book.id];
  const shortStep = (
    title: string,
    prompt: string,
    alternative: string,
    day: number,
  ): PlanSession => ({
    title,
    reading: book.location,
    excerpt: book.excerpt,
    source: book.source,
    prompt,
    day,
    activities: [
      { title: "Written response", prompt },
      { title: "Creative response", prompt: alternative },
    ],
    comparison: study.passageCompare,
  });
  const passage: BookPlan = {
    mode: "passage",
    title: `${study.title}: a passage study`,
    scope: "Selected passage · 4 sessions",
    sessions: [
      shortStep("Read and notice", book.question, study.passageCreate, 0),
      shortStep(
        "Consider another reading",
        study.passageCompare,
        `Show two possible readings of this passage in a dialogue or annotated sketch. ${study.passageCompare}`,
        1,
      ),
      shortStep(
        "Make your response",
        study.passageCreate,
        `Write a short commentary answering: ${book.question} Explain one competing interpretation.`,
        3,
      ),
      shortStep(
        "Revise and explain",
        `Return to your response to this passage. ${study.passageCompare} Revise one claim, line, or visual choice so the connection to the words is clearer. Explain the change.`,
        `Place an earlier and revised part of your response side by side. Use the question “${book.question}” to explain what your revision helps a reader notice.`,
        4,
      ),
    ],
  };
  const sessions: PlanSession[] = study.stages.map((stage) => ({
    projectPreparation: stage.projectPreparation,
    title: stage.title,
    reading: stage.reading,
    source: book.source,
    prompt: stage.prompt,
    day: stage.day,
    activities: [
      { title: "Explain and discuss", prompt: stage.prompt },
      { title: "Create and explain", prompt: stage.creative },
    ],
    comparison: beginningReader
      ? `Look at ${stage.reading} again, with a reading partner if helpful. Point to one detail that supports your idea. What might someone else notice? Tell or write one thing you would add.`
      : `Revisit ${stage.reading}. Identify the exact details supporting your response, then consider a reader who reaches a different conclusion. Which part of “${stage.prompt}” needs more explanation? Distinguish what the text states from what you infer.`,
  }));
  sessions.push(
    {
      title: "Create your final piece",
      reading: `Revisit your notes: ${study.scope}`,
      source: book.source,
      prompt: finalActivities?.[0].prompt ?? study.create,
      day: study.createDay,
      activities: finalActivities ?? [
        { title: study.title, prompt: study.create },
        {
          title: beginningReader
            ? "Explain in your own words"
            : "Write a literary argument",
          prompt: beginningReader
            ? `Tell or write what you think about “${study.title}.” Choose two details from your reading and explain how they support your idea. You may dictate your words to a reading partner. ${study.revise}`
            : `Write a literary argument about “${study.title}.” Connect at least two assigned readings, develop a specific claim, and address a plausible alternative. ${study.revise}`,
        },
      ],
      comparison: study.revise,
    },
    {
      title: "Revise and reflect",
      reading: "Reread the passages you use as evidence",
      source: book.source,
      prompt: study.revise,
      day: study.reviseDay,
      activities: [
        {
          title: "Revise the complete piece",
          prompt: `${study.revise} Save the revised work and explain your most consequential change.`,
        },
        {
          title: "Compare two versions",
          prompt: `${study.revise} Put one original section beside its revision, then save the complete revised work.`,
        },
      ],
      comparison: `Name a change in your understanding of “${study.title}.” Explain how the text prompted it and what question you would carry into another reading.`,
    },
  );
  return [
    { mode: "unit", title: study.title, scope: study.scope, sessions },
    passage,
  ];
}
export function projectSessions(project: Project): PlanSession[] {
  return (
    project.plan?.sessions ??
    phases.map((phase, i) => ({
      title: phase.title,
      reading: "Original saved passage plan",
      source: "",
      prompt: phase.prompt,
      activities: phaseActivities[i].map((a) => ({
        title: a.name,
        prompt: a.prompt,
      })),
      comparison: phase.model,
      day: i * project.pace,
    }))
  );
}
export const completedCount = (p: Project) =>
  projectSessions(p).filter((_, i) => p.completed.includes(String(i))).length;
export const projectComplete = (p: Project) =>
  completedCount(p) === projectSessions(p).length;
export const nextPhase = (p: Project) => {
  const index = projectSessions(p).findIndex(
    (_, i) => !p.completed.includes(String(i)),
  );
  return index < 0 ? projectSessions(p).length - 1 : index;
};
export const projectDate = (p: Project, i = nextPhase(p)) =>
  p.sessionDates?.[i] ?? addDays(p.start, i * p.pace);
export const suggestedDates = (plan: BookPlan, start: string) =>
  plan.sessions.map((s) => addDays(start, s.day));
export function validDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T12:00:00`);
  return (
    !Number.isNaN(date.getTime()) &&
    `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}` ===
      value
  );
}
export const validSchedule = (dates: string[], count: number) =>
  dates.length === count &&
  dates.every((d, i) => validDate(d) && (i === 0 || d >= dates[i - 1]));
export const dateLabel = (value: string) =>
  validDate(value)
    ? new Date(`${value}T12:00:00`).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      })
    : "Choose a date";

/** Take a fresh snapshot; never rewrite plans already saved by a learner. */
export function planWithDirection(
  plan: BookPlan,
  direction: number,
  beginningReader = false,
): BookPlan {
  if (plan.mode !== "unit") return plan;
  const final = plan.sessions.at(-2)!;
  const chosen = final.activities[direction] ?? final.activities[0];
  return {
    ...plan,
    sessions: plan.sessions.map((session) =>
      !session.projectPreparation
        ? session
        : {
            ...session,
            activities: [
              ...session.activities.slice(0, 2),
              {
                title: `Build: ${chosen.title}`,
                prompt: `${session.projectPreparation} Save this as material for ${chosen.title.toLowerCase()}. ${beginningReader ? "Point to one story detail and tell how it helps your idea. You can write a short caption or describe your drawing." : "Use a precise scene reference, explain your interpretation, and keep an alternative reading in view."}`,
                audience: chosen.audience,
              },
            ],
          },
    ),
  };
}
