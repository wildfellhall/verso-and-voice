import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { emptyState } from "../src/logic";
import { questions } from "../src/questions";
import { words } from "../src/content";
import type { State } from "../src/types";
async function seed(page: Page, state: State) {
  await page.addInitScript((s) => {
    if (!localStorage.getItem("literacy-garden-v1"))
      localStorage.setItem("literacy-garden-v1", JSON.stringify(s));
  }, state);
}
async function stored(page: Page) {
  return page.evaluate(() =>
    JSON.parse(localStorage.getItem("literacy-garden-v1")!),
  );
}
async function answerReading(page: Page) {
  const prompt = await page.locator(".question-panel h1").innerText();
  const q = questions.find((q) => q.prompt === prompt)!;
  expect(q).toBeTruthy();
  await page.getByRole("radio").nth(q.answer).click();
  await page.getByRole("button", { name: "Continue", exact: true }).click();
}
test("expanded reading check resumes legacy responses, offers harder extension, and preserves the earlier check on retake", async ({
  page,
}) => {
  const state = emptyState();
  state.profile = { name: "Alex", grade: 11, interests: [] };
  state.answers = questions
    .filter((q) => !q.id.startsWith("extended-"))
    .slice(0, 12)
    .map((q) => ({
      questionId: q.id,
      selected: q.answer,
      correct: true,
      band: q.band,
      skill: q.skill,
    }));
  await seed(page, state);
  await page.goto("/#dashboard/diagnostic");
  await expect(
    page.getByText("Question 13 of 30", { exact: true }),
  ).toBeVisible();
  await answerReading(page);
  await page.reload();
  await expect(
    page.getByText("Question 14 of 30", { exact: true }),
  ).toBeVisible();
  for (let i = 13; i < 30; i++) await answerReading(page);
  await expect(
    page.getByRole("heading", { name: "Writing sample" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Try six harder questions" }).click();
  for (let i = 30; i < 36; i++) {
    await expect(
      page.getByText(`Question ${i + 1} of 36`, { exact: true }),
    ).toBeVisible();
    await answerReading(page);
  }
  await page
    .getByLabel("Your response", { exact: true })
    .fill(
      "The apparent gift excludes workers in practice. The hours may reflect staffing constraints, so records of staffing would help test intent.",
    );
  await page.getByRole("button", { name: "See my starting place" }).click();
  await expect(page.locator(".skill-results > div")).toHaveCount(6);
  await page
    .getByText("Take the expanded check-in again", { exact: true })
    .click();
  await page.getByRole("button", { name: "Start a new check-in" }).click();
  await expect(
    page.getByText("Question 1 of 30", { exact: true }),
  ).toBeVisible();
  const saved = await stored(page);
  expect(saved.diagnosticHistory[0].answers).toHaveLength(36);
  expect(saved.diagnosticHistory[0].sample).toContain("excludes workers");
  expect(saved.diagnosed).toBe(true);
  await page.getByRole("button", { name: "Save & leave" }).click();
  await page.getByRole("link", { name: "Diagnostics", exact: true }).click();
  await expect(
    page.getByText("Question 1 of 30", { exact: true }),
  ).toBeVisible();
});
test("vocabulary placement reaches rare words, saves both response types, and changes starting practice without resetting reviews", async ({
  page,
}) => {
  const state = emptyState();
  state.profile = {
    name: "Alex",
    grade: 11,
    interests: [],
    course: "Cultivator",
  };
  state.diagnosed = true;
  state.words.sprout = {
    inference: "Grow",
    associations: "seed",
    parts: "sprout",
    sentence: "A seed sprouts.",
    due: "2030-01-03",
    interval: 9,
    count: 2,
    lastReviewed: "2026-12-13",
  };
  await seed(page, state);
  await page.goto("/#dashboard/vocabulary");
  await page.locator(".vocabulary-placement-details > summary").click();
  await page
    .getByRole("button", { name: "Start vocabulary diagnostic" })
    .click();
  for (let i = 0; i < 24; i++) {
    const heading = page.locator(".vocabulary-check h1");
    const title = await heading.innerText();
    if (!title.startsWith("What does")) break;
    const word = words.find((w) => title.includes(`“${w.word}”`))!;
    expect(word).toBeTruthy();
    await page.getByRole("radio", { name: word.meaning, exact: true }).check();
    await page.getByRole("button", { name: "Continue", exact: true }).click();
    if (i === 2) {
      await page.reload();
      await expect(
        page.getByText("Word 4 · up to 24", { exact: true }),
      ).toBeVisible();
    }
  }
  const afterRecognition = await stored(page);
  expect(
    afterRecognition.vocabularyPlacement.answers.some(
      (a: { band: number }) => a.band === 6,
    ),
  ).toBe(true);
  for (let i = 0; i < 3; i++) {
    await expect(
      page.getByRole("heading", { name: /^Explain “/ }),
    ).toBeVisible();
    await page
      .getByLabel("Your explanation and example")
      .fill(`My independent explanation and different example ${i}.`);
    if (i === 0) {
      await page.reload();
      await expect(page.getByLabel("Your explanation and example")).toHaveValue(
        "My independent explanation and different example 0.",
      );
    }
    await page.getByRole("button", { name: "Compare my explanation" }).click();
    if (i === 0) {
      await page
        .getByLabel("Adult observation (optional)")
        .fill(
          "Discussed the difference between a literal and figurative sense.",
        );
      await page.setViewportSize({ width: 320, height: 900 });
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
      await page.screenshot({
        path: "artifacts/vocabulary-self-review-320.png",
        fullPage: true,
      });
    }
    await page
      .getByRole("button", { name: "My meaning and example fit" })
      .click();
  }
  await page.getByRole("button", { name: "See my starting words" }).click();
  await expect(
    page.getByRole("heading", { name: "Your starting words", exact: true }),
  ).toBeVisible();
  const result = await stored(page);
  expect(result.vocabularyPlacement.band).toBe(6);
  expect(Object.keys(result.vocabularyPlacement.writing)).toHaveLength(3);
  expect(result.words.sprout).toEqual(state.words.sprout);
  expect(result.profile.course).toBe("Cultivator");
  await page.screenshot({
    path: "artifacts/vocabulary-result-320.png",
    fullPage: true,
  });
  expect(
    (
      await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze()
    ).violations,
  ).toEqual([]);
  await page.getByRole("button", { name: "Use my starting words" }).click();
  await expect(
    page.getByRole("heading", { name: "anfractuous", exact: true }),
  ).toBeVisible();
  await page.getByRole("button", { name: /anfractuous/ }).click();
  await expect(
    page.getByRole("heading", { name: "anfractuous", exact: true }),
  ).toBeVisible();
  await page.goto("/#dashboard/vocabulary");
  await page.reload();
  await page.locator(".vocabulary-placement-details > summary").click();
  await page
    .getByRole("button", { name: "Review vocabulary placement" })
    .click();
  await page.getByText("Try another placement check", { exact: true }).click();
  await page
    .getByRole("button", { name: "Start another vocabulary check" })
    .click();
  const retake = await stored(page);
  expect(retake.vocabularyHistory).toHaveLength(1);
  expect(retake.vocabularyHistory[0].band).toBe(6);
  expect(retake.words.sprout).toEqual(state.words.sprout);
});
test("a young learner can pause unknown vocabulary and get a foundation set after self-review", async ({
  page,
}) => {
  const state = emptyState();
  state.profile = { name: "Robin", grade: 0, interests: [], course: "Primer" };
  state.diagnosed = true;
  await seed(page, state);
  await page.goto("/#dashboard/vocabulary");
  await page.locator(".vocabulary-placement-details > summary").click();
  await page
    .getByRole("button", { name: "Start vocabulary diagnostic" })
    .click();
  for (let i = 0; i < 6; i++) {
    await page.getByRole("radio", { name: "I’m not sure yet" }).check();
    await page.getByRole("button", { name: "Continue", exact: true }).click();
    if (i === 2) {
      await page.getByRole("button", { name: "Save & leave" }).click();
      await page
        .getByRole("button", { name: "Continue vocabulary diagnostic" })
        .click();
    }
  }
  for (let i = 0; i < 3; i++) {
    await page
      .getByRole("button", { name: "I do not know this word yet", exact: true })
      .click();
    await page
      .getByRole("button", { name: "I want to practice this word" })
      .click();
  }
  await page.getByRole("button", { name: "See my starting words" }).click();
  expect((await stored(page)).vocabularyPlacement.band).toBe(0);
  await page.getByRole("button", { name: "Use my starting words" }).click();
  await expect(
    page.getByRole("heading", { name: "sprout", exact: true }),
  ).toBeVisible();
});
