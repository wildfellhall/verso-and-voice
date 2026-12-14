import { advanceTo, continueSlide } from "./slide-helpers";
import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { emptyState } from "../src/logic";
import { mockReading } from "./gutenberg-fixture";
async function seed(page: Page) {
  const state = emptyState();
  state.profile = {
    name: "Rowan",
    grade: 9,
    course: "Cultivator",
    interests: ["Poetry & wordplay"],
  };
  state.diagnosed = true;
  await page.addInitScript((s) => {
    if (!localStorage.getItem("literacy-garden-v1"))
      localStorage.setItem("literacy-garden-v1", JSON.stringify(s));
  }, state);
}
async function accessible(page: Page) {
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  expect(
    (
      await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze()
    ).violations,
  ).toEqual([]);
}
test("a new book saves its third curated choice, schedule, and response through reload", async ({
  page,
}) => {
  await seed(page);
  await mockReading(page);
  await page.goto("/#dashboard/library");
  await page.getByLabel("Search books").fill("Winnie-the-Pooh");
  await page.getByRole("link", { name: /Winnie-the-Pooh/ }).click();
  await expect(page.locator(".book-preview blockquote")).toContainText(
    "about last Friday",
  );
  await page.getByRole("tab", { name: "Plan a project" }).click();
  await expect(
    page.getByRole("heading", { name: "The evidence for a Woozle" }),
  ).toBeVisible();
  await page.locator(".project-plan-details > summary").click();
  const final = page.locator(".curated-timeline li").filter({
    has: page.getByRole("heading", {
      name: "Create your final piece",
      exact: true,
    }),
  });
  await final.locator("summary").click();
  await page
    .getByRole("combobox", {
      name: "Activity for Create your final piece",
      exact: true,
    })
    .selectOption("2");
  await expect(final).toContainText(
    "Compare the Woozle tracks with the discovered pole",
  );
  await page
    .getByLabel("Date for Create your final piece", { exact: true })
    .fill("2027-02-01");
  await page
    .getByLabel("Date for Revise and reflect", { exact: true })
    .fill("2027-02-03");
  await page.screenshot({
    path: "artifacts/balanced-pooh-plan-desktop.png",
    fullPage: true,
  });
  await accessible(page);
  await page.getByRole("button", { name: "Save project & begin" }).click();
  await page.getByText("Project outline & timeline", { exact: true }).click();
  await page
    .getByRole("combobox", { name: "Go to session", exact: true })
    .selectOption("3");
  await advanceTo(page, page.locator(".curated-prompt"));
  await expect(page.locator(".curated-prompt")).toContainText(
    "Compare the Woozle tracks with the discovered pole",
  );
  await advanceTo(page, page.getByLabel("Your work", { exact: true }));
  await page
    .getByLabel("Your work", { exact: true })
    .fill(
      "Pooh treats a name as an explanation, but the tracks and the pole demand different kinds of evidence.",
    );
  await page.reload();
  await expect(
    page.getByRole("textbox", { name: "Your work", exact: true }),
  ).toHaveValue(/tracks and the pole/);
  const saved = await page.evaluate(
    () => JSON.parse(localStorage.getItem("literacy-garden-v1")!).projects[0],
  );
  expect(saved.activities[3]).toBe("2");
  expect(saved.sessionDates[3]).toBe("2027-02-01");
  expect(saved.plan.sessions[3].activities).toHaveLength(3);
  await page.setViewportSize({ width: 320, height: 900 });
  await accessible(page);
  await page.screenshot({
    path: "artifacts/balanced-pooh-project-320.png",
    fullPage: true,
  });
});
test("rare words remain legible on phones and original word work survives saving", async ({
  page,
}) => {
  await seed(page);
  await page.goto("/#dashboard/vocabulary");
  await page.locator(".word-collection-details > summary").click();
  await page.getByRole("button", { name: "Explore more words" }).click();
  await expect(page.getByLabel("Explore a word collection")).toContainText(
    "All 272 words",
  );
  await page.getByLabel("Explore a word collection").selectOption("6");
  await expect(page.getByRole("status")).toContainText("56 words found");
  await page
    .getByLabel("Find a word", { exact: true })
    .fill("floccinaucinihilipilification");
  await expect(page.locator(".word-card")).toHaveCount(1);
  await page.setViewportSize({ width: 320, height: 900 });
  await accessible(page);
  await page
    .getByRole("button", { name: /floccinaucinihilipilification/ })
    .click();
  await advanceTo(page, page.getByLabel("What do you think it means?"));
  await page
    .getByLabel("What do you think it means?")
    .fill("Dismissing something as worthless.");
  await advanceTo(
    page,
    page.getByLabel("Related words or synonyms you already know"),
  );
  await page
    .getByLabel("Related words or synonyms you already know")
    .fill("dismissal, devaluation");
  await advanceTo(
    page,
    page.getByLabel("Do you recognize a root or word part?"),
  );
  await page
    .getByLabel("Do you recognize a root or word part?")
    .fill("I am unsure about the parts.");
  await continueSlide(page);
  await expect(
    page.getByRole("link", { name: "Word reference" }),
  ).toHaveAttribute("href", /dictionary.cambridge.org/);
  await advanceTo(
    page,
    page.getByLabel("Use the word in a sentence of your own"),
  );
  await page
    .getByLabel("Use the word in a sentence of your own")
    .fill(
      "The critic’s floccinaucinihilipilification ignored the notebook’s careful observations.",
    );
  await accessible(page);
  await page.getByText("Word parts and example", { exact: true }).click();
  expect(
    await page
      .locator(".model-text")
      .evaluate((el) => el.scrollWidth <= el.clientWidth),
  ).toBe(true);
  await page.screenshot({
    path: "artifacts/balanced-long-word-320.png",
    fullPage: true,
  });
  await continueSlide(page);
  await page
    .getByRole("radio", { name: "I needed a little help", exact: true })
    .check();
  await continueSlide(page);
  await page.reload();
  const saved = await page.evaluate(
    () =>
      JSON.parse(localStorage.getItem("literacy-garden-v1")!).words
        .floccinaucinihilipilification,
  );
  expect(saved.inference).toContain("worthless");
  expect(saved.sentence).toContain("notebook");
  expect(saved.due).toMatch(/^\d{4}-\d{2}-\d{2}$/);
});
