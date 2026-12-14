import { mockReading } from "./gutenberg-fixture";
import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { emptyState } from "../src/logic";
import { stages } from "../src/curriculum";
test.beforeEach(async ({ page }) => mockReading(page));
const learner = {
  ...emptyState(),
  diagnosed: true,
  profile: {
    name: "Robin",
    grade: 4,
    course: "Reader",
    interests: ["Birds", "Poetry & wordplay"],
  },
};
async function seed(page: Page) {
  await page.addInitScript((state) => {
    if (!localStorage.getItem("literacy-garden-v1"))
      localStorage.setItem("literacy-garden-v1", JSON.stringify(state));
  }, learner);
}
async function accessible(page: Page) {
  expect(
    (
      await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze()
    ).violations,
  ).toEqual([]);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
}

test("landing leads to the dashboard hub; new and returning learners can reach their work", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Verso & Voice",
  );
  await expect(page.locator(".book-card")).toHaveCount(0);
  const navigation = page.getByRole("navigation", {
    name: "Main navigation",
    exact: true,
  });
  await expect(navigation.getByRole("link")).toHaveText(["Home", "Dashboard"]);
  await page.getByRole("button", { name: "Open your dashboard" }).click();
  await expect(
    page.getByRole("button", { name: "Start check-in", exact: true }),
  ).toBeVisible();
  const tools = page.getByRole("navigation", { name: "Dashboard tools" });
  await expect(tools.getByRole("link")).toHaveCount(3);
  await tools.getByRole("link", { name: "Diagnostics", exact: true }).click();
  await expect(page).toHaveURL(/#dashboard\/onboarding$/);
  await page
    .getByRole("link", { name: "Back to dashboard", exact: true })
    .click();
  await tools.getByRole("link", { name: "Library", exact: true }).click();
  await expect(page).toHaveURL(/#dashboard\/library$/);
  await page
    .getByRole("link", { name: "Back to dashboard", exact: true })
    .click();
  await tools.getByRole("link", { name: "Courses", exact: true }).click();
  await expect(page).toHaveURL(/#dashboard\/courses$/);
  await page.goBack();
  await expect(page.getByRole("heading", { name: "Your desk" })).toBeVisible();
  expect(
    await page.evaluate(
      () => JSON.parse(localStorage.getItem("literacy-garden-v1")!).profile,
    ),
  ).toBeNull();
  await accessible(page);
  await page.evaluate(
    (state) =>
      localStorage.setItem("literacy-garden-v1", JSON.stringify(state)),
    learner,
  );
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Your desk" })).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Dashboard", exact: true }),
  ).toHaveAttribute("aria-current", "page");
  await page.setViewportSize({ width: 390, height: 844 });
  await accessible(page);
  await page.screenshot({
    path: "artifacts/learning-dashboard-mobile.png",
    fullPage: true,
    animations: "disabled",
  });
});

test("specific interests, recommendations, saved books, full text and notes persist", async ({
  page,
}) => {
  await seed(page);
  await page.goto("/#settings");
  await expect(
    page.getByRole("button", { name: "Birds", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  await page
    .getByRole("button", { name: "Forest animals", exact: true })
    .click();
  await page.reload();
  await expect(
    page.getByRole("button", { name: "Forest animals", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(
    page.locator(".interest-categories button.interest"),
  ).toHaveCount(54);
  await page.goto("/#library");
  await page.getByRole("button", { name: "For you", exact: true }).click();
  await page.getByText("Filter by interest or skill", { exact: true }).click();
  await page
    .getByLabel("Specific interest", { exact: true })
    .selectOption("Birds");
  await page
    .getByLabel("Reading focus", { exact: true })
    .selectOption("Inference");
  await page
    .getByRole("link", { name: /The Burgess Bird Book for Children/ })
    .click();
  await page.getByRole("button", { name: "Save book", exact: true }).click();
  await page.getByRole("tab", { name: "Read the book", exact: true }).click();
  await expect(page.getByLabel("Reading section")).toBeVisible();
  await page
    .getByRole("button", { name: "Reading settings", exact: true })
    .click();
  await page.getByLabel("Text size").selectOption("24");
  await page.getByLabel("More line spacing").check();
  await page.getByRole("button", { name: "Find", exact: true }).click();
  await page.getByLabel("Find in this book").fill("Peter");
  await page.getByRole("button", { name: "Find matches", exact: true }).click();
  await expect(page.locator(".full-reading-text mark").first()).toBeVisible();
  await page.getByRole("button", { name: "Clear search" }).click();
  await page.getByLabel("Reading section").selectOption("2");
  await page.getByRole("button", { name: "Notes", exact: true }).click();
  await page
    .getByLabel("My notes on this book")
    .fill(
      "Peter notices the orchard birds. Compare what Jenny says with what Peter observes.",
    );
  await page.reload();
  await expect(page.getByLabel("Reading section")).toHaveValue("2");
  await page
    .getByRole("button", { name: "Reading settings", exact: true })
    .click();
  await page.getByRole("button", { name: "Notes", exact: true }).click();
  await expect(page.getByLabel("Text size")).toHaveValue("24");
  await expect(page.getByLabel("More line spacing")).toBeChecked();
  await expect(page.getByLabel("My notes on this book")).toContainText(
    "Peter notices",
  );
  await accessible(page);
  await page.screenshot({
    path: "artifacts/full-reader-desktop.png",
    fullPage: true,
    animations: "disabled",
  });
  await page.setViewportSize({ width: 390, height: 844 });
  await accessible(page);
  await page.screenshot({
    path: "artifacts/full-reader-mobile.png",
    fullPage: true,
    animations: "disabled",
  });
  await page.getByRole("link", { name: "Back to the books" }).click();
  await expect(
    page.getByLabel("Specific interest", { exact: true }),
  ).toHaveValue("Birds");
  await page.goto("/#library?shelf=saved");
  await expect(page.locator(".book-card")).toHaveCount(1);
  await page.goto("/#notebook");
  await expect(
    page.getByText(
      "Peter notices the orchard birds. Compare what Jenny says with what Peter observes.",
      { exact: true },
    ),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "No saved work yet" }),
  ).toHaveCount(0);
  await page.getByRole("link", { name: "Return to my reading" }).click();
  await expect(page.getByLabel("Reading section")).toHaveValue("2");
});

test("curriculum rubric distinguishes supported practice from readiness and retains evidence without duplicate XP", async ({
  page,
}) => {
  await seed(page);
  await page.goto("/#courses/Reader");
  await accessible(page);
  await page.screenshot({
    path: "artifacts/curriculum-desktop.png",
    fullPage: true,
    animations: "disabled",
  });
  await page
    .getByText("Stage checkpoints and earlier saved work", { exact: true })
    .click();
  await page.getByRole("button", { name: "Continue this path" }).click();
  await expect(page).toHaveURL(/#dashboard\/stage\/reader-retell$/);
  await accessible(page);
  await page.getByRole("button", { name: "Try it yourself" }).click();
  await page
    .getByLabel("Practice notes")
    .fill("The crow needs a way to reach the water.");
  await page.getByRole("button", { name: "Open the checkpoint" }).click();
  await expect(
    page.getByRole("button", { name: "Next task", exact: true }),
  ).toBeDisabled();
  await page
    .getByLabel("First checkpoint response")
    .fill("The crow puts pebbles into the pitcher so the water rises.");
  await page.getByRole("button", { name: "Next task", exact: true }).click();
  await page
    .getByLabel("Transfer response")
    .fill("Removing the pebbles would mean the water stays out of reach.");
  await page.getByRole("button", { name: "Review against the rubric" }).click();
  await page.getByLabel("How did you do the tasks?").selectOption("supported");
  const stage = stages.find((s) => s.id === "reader-retell")!;
  for (const c of stage.criteria)
    await page
      .getByLabel(`Review: ${c.label}`, { exact: true })
      .selectOption("independent");
  await page
    .getByLabel(
      "What evidence supports your review, and what will you improve?",
    )
    .fill(
      "I explained why the action changes the ending. I will make the sequence clearer.",
    );
  await page.getByText("Optional adult check", { exact: true }).click();
  await page
    .getByLabel("Adult observation")
    .fill("Discussed the link between the action and result.");
  await page.getByRole("button", { name: "Save my review" }).click();
  await expect(
    page.getByRole("heading", { name: "Keep practicing this skill" }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Continue to the next stage" }),
  ).toHaveCount(0);
  await page
    .getByLabel("How did you do the tasks?")
    .selectOption("independent");
  await page.getByRole("button", { name: "Save my review" }).click();
  await expect(
    page.getByRole("heading", { name: "Ready in your self-review" }),
  ).toBeVisible();
  await accessible(page);
  await page.setViewportSize({ width: 390, height: 844 });
  await accessible(page);
  await page.screenshot({
    path: "artifacts/skill-review-mobile.png",
    fullPage: true,
    animations: "disabled",
    style: ".toast{visibility:hidden}",
  });
  await page.reload();
  await page.getByRole("button", { name: /Checkpoint/ }).click();
  await page
    .getByRole("button", { name: "2 · Apply it again", exact: true })
    .click();
  await expect(page.getByLabel("Transfer response")).toContainText(
    "Removing the pebbles",
  );
  await page.getByRole("button", { name: "3 · Review", exact: true }).click();
  await page
    .getByRole("button", { name: "Continue to the next stage" })
    .click();
  await expect(page).toHaveURL(/#dashboard\/stage\/reader-inference$/);
  const saved = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("literacy-garden-v1")!),
  );
  expect(saved.xpEvents["stage-reader-retell-review"]).toBe(30);
  expect(saved.curriculumReviews["reader-retell"].adultNote).toContain(
    "Discussed",
  );
  await page.goto("/#dashboard");
  await page.locator(".desk-progress > summary").click();
  await expect(
    page.getByText("1 of 4 stages reviewed and ready", { exact: true }),
  ).toBeVisible();
  await page.goto("/#notebook");
  await page.getByText("Open your writing and review", { exact: true }).click();
  await expect(
    page.getByText(
      "The crow puts pebbles into the pitcher so the water rises.",
      { exact: true },
    ),
  ).toBeVisible();
});

test("a reviewed Primer path leads to Reader and updates the dashboard focus", async ({
  page,
}) => {
  const primer = stages.filter((s) => s.track === "Primer");
  const state = {
    ...learner,
    profile: { ...learner.profile, course: "Primer" },
    curriculumDrafts: Object.fromEntries(
      primer.map((s) => [
        s.id,
        {
          practice: "",
          response: "My work",
          transfer: "My transfer",
          reflection: "My review",
          mode: "independent",
          ratings: {},
          adultNote: "",
        },
      ]),
    ),
    curriculumReviews: Object.fromEntries(
      primer.map((s) => [
        s.id,
        {
          ready: true,
          date: "2026-12-13",
          response: "My independent work",
          transfer: "My second application",
          reflection: "My evidence",
          mode: "independent",
          ratings: Object.fromEntries(
            s.criteria.map((c) => [c.id, "independent"]),
          ),
          practice: "",
          adultNote: "",
        },
      ]),
    ),
  };
  await page.addInitScript(
    (state) =>
      localStorage.setItem("literacy-garden-v1", JSON.stringify(state)),
    state,
  );
  await page.goto("/#stage/primer-connected");
  await page.getByRole("button", { name: /Checkpoint/ }).click();
  await page.getByRole("button", { name: "3 · Review", exact: true }).click();
  await page.getByRole("button", { name: "Explore Reader next" }).click();
  await expect(page).toHaveURL(/#dashboard\/courses\/Reader$/);
  await page
    .getByText("Stage checkpoints and earlier saved work", { exact: true })
    .click();
  await page.getByRole("button", { name: "Continue this path" }).click();
  await expect(page).toHaveURL(/#dashboard\/stage\/reader-retell$/);
  await page
    .getByRole("link", { name: "Back to dashboard", exact: true })
    .click();
  await expect(page.locator(".desk-course")).toContainText("Reader");
});
