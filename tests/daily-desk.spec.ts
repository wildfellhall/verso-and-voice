import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { emptyState } from "../src/logic";
import { blankSession } from "../src/course-engine";
import { courseUnits } from "../src/course-units";
import { books } from "../src/books";
import { plansFor } from "../src/project-plans";
import { continueSlide } from "./slide-helpers";
import type { State } from "../src/types";
const base = (): State => ({
  ...emptyState(),
  diagnosed: true,
  profile: {
    name: "Rowan",
    grade: 10,
    course: "Cultivator",
    interests: ["Gothic & suspense"],
  },
});
async function seed(page: Page, state = base()) {
  await page.addInitScript((s) => {
    if (!localStorage.getItem("literacy-garden-v1"))
      localStorage.setItem("literacy-garden-v1", JSON.stringify(s));
  }, state);
}
const stored = (page: Page) =>
  page.evaluate(() => JSON.parse(localStorage.getItem("literacy-garden-v1")!));
async function desk(page: Page) {
  await page
    .getByRole("link", { name: "Back to dashboard", exact: true })
    .click();
  await expect(page.locator(".daily-activities > li")).toHaveCount(3);
}

test("three activities rotate after actual course, book and vocabulary work, with durable progress", async ({
  page,
}) => {
  const state = base();
  state.profile!.course = "Reader";
  const session = courseUnits.find((u) => u.id === "r-cause")!.sessions[0];
  state.courseWork = {
    "r-cause:0": {
      ...blankSession(),
      response: "The pebbles change the water level.",
      revision: "The crow raises the water by adding stones.",
      reflection: "I named the action and result.",
      transfer: "The hare chooses to stop; this makes the outcome possible.",
      ratings: Object.fromEntries(
        session.review.slice(0, -1).map((c) => [c, "independent"]),
      ),
      flowStep: `review:${session.review.length - 1}`,
    },
  };
  const plan = plansFor(books.find((b) => b.id === "alice")!)[1];
  state.projects = [
    {
      id: "alice-project",
      bookId: "alice",
      plan,
      format: "curated",
      start: "2026-12-14",
      pace: 1,
      phase: 0,
      completed: [],
      responses: {
        0: "The narrator gives us Alice’s questions, which invite us to reason alongside her.",
      },
      reflections: {
        0: "My inference needs a more exact phrase from the passage.",
      },
      activitySteps: { 0: "reflect" },
    },
  ];
  await seed(page, state);
  await page.goto("/#dashboard");
  const before = await page.locator(".daily-activity h3").allTextContents();
  await page
    .getByRole("button", { name: "Continue learning", exact: true })
    .click();
  await page
    .getByRole("radio", { name: "I can show this independently", exact: true })
    .check();
  await continueSlide(page);
  await desk(page);
  await expect(page.locator(".daily-count")).toHaveText("1 completed today");
  const afterCourse = await page
    .locator(".daily-activity h3")
    .allTextContents();
  expect(afterCourse[0]).not.toBe(before[0]);
  expect(afterCourse.slice(1)).toEqual(before.slice(1));
  await page
    .getByRole("button", { name: "Continue my project", exact: true })
    .click();
  await expect(
    page.getByLabel("What would you keep, change, or think about further?", {
      exact: true,
    }),
  ).toHaveValue(/exact phrase/);
  await continueSlide(page);
  await desk(page);
  await expect(page.locator(".daily-count")).toHaveText("2 completed today");
  await expect(page.locator(".daily-project h3")).toHaveText(
    "Consider another reading",
  );
  await page
    .getByRole("button", {
      name: "Vocabulary Practice and review",
      exact: true,
    })
    .click();
  await page
    .getByRole("button", { name: "Begin session", exact: true })
    .click();
  await page
    .locator(".session-response textarea")
    .fill("My independent inference, based on how the word is used.");
  await page.getByRole("button", { name: "Check answer", exact: true }).click();
  await page.getByRole("radio", { name: "Independently", exact: true }).check();
  await page
    .getByRole("button", { name: "Next question", exact: true })
    .click();
  await page.getByRole("button", { name: "End session", exact: true }).click();
  await desk(page);
  await expect(page.locator(".daily-count")).toHaveText("3 completed today");
  await expect(page.getByText("80 XP", { exact: true })).toBeVisible();
  await page.reload();
  await expect(page.locator(".daily-count")).toHaveText("3 completed today");
  await page
    .getByRole("button", {
      name: "Vocabulary Practice and review",
      exact: true,
    })
    .click();
  await expect(
    page.getByRole("button", { name: "Begin session", exact: true }),
  ).toBeVisible();
  expect((await stored(page)).projects[0].responses[0]).toContain("Alice");
});

test("a chosen audience and project direction shape the saved book sequence while scheduling stays optional", async ({
  page,
}) => {
  await seed(page);
  await page.goto("/#dashboard/library/udolpho?plan=1");
  await expect(page.locator(".project-plan-details")).not.toHaveAttribute(
    "open",
  );
  await expect(page.getByRole("radio")).toHaveCount(3);
  await page
    .getByRole("radio", { name: /A sound designer’s Gothic score/ })
    .check();
  await expect(page.locator(".project-direction-brief")).toContainText(
    "two versions of one cue",
  );
  await page.reload(); // Unsaved choices are not presented as saved projects.
  await page
    .getByRole("radio", { name: /A sound designer’s Gothic score/ })
    .check();
  await page
    .getByRole("button", { name: "Save project & begin", exact: true })
    .click();
  const saved = (await stored(page)).projects[0];
  expect(saved.activities.at(-2)).toBe("1");
  expect(saved.activities[0]).toBe("2");
  expect(saved.plan.sessions[0].activities[2].title).toContain("Gothic score");
  await continueSlide(page);
  await expect(page.locator(".curated-prompt")).toContainText(
    "landscape detail",
  );
  await expect(page.locator(".curated-prompt")).toContainText("gothic score");
  await continueSlide(page);
  await page
    .getByRole("textbox", { name: "Your work", exact: true })
    .fill(
      "The landscape creates distance between Emily’s perception and what can be established.",
    );
  await page.reload();
  await expect(
    page.getByRole("textbox", { name: "Your work", exact: true }),
  ).toHaveValue(/distance between/);
  await desk(page);
  await page
    .getByRole("button", { name: "Continue my project", exact: true })
    .click();
  await expect(
    page.getByRole("textbox", { name: "Your work", exact: true }),
  ).toHaveValue(/distance between/);
});

test("the desk and simplified overviews retain contrast, keyboard access, and narrow-screen reflow", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await seed(page);
  for (const width of [1440, 390, 320]) {
    await page.setViewportSize({ width, height: 1000 });
    for (const route of [
      "dashboard",
      "dashboard/courses/Cultivator",
      "dashboard/vocabulary",
      "dashboard/library/udolpho?plan=1",
    ]) {
      await page.goto("/#" + route);
      await expect(page.locator("main h1").first()).toBeVisible();
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        `${route} at ${width}`,
      ).toBe(true);
      const audit = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze();
      expect(
        audit.violations.map((v) => ({
          id: v.id,
          targets: v.nodes.map((n) => n.target),
        })),
        `${route} at ${width}`,
      ).toEqual([]);
      if (route === "dashboard") {
        await expect(page.locator(".daily-activities > li")).toHaveCount(3);
        await page
          .getByRole("button", { name: "Continue learning", exact: true })
          .focus();
        await expect(
          page.getByRole("button", { name: "Continue learning", exact: true }),
        ).toBeFocused();
        await page.screenshot({
          path: `artifacts/daily-desk-${width}.png`,
          fullPage: true,
        });
      }
      if (route.includes("udolpho"))
        await page.screenshot({
          path: `artifacts/daily-project-${width}.png`,
          fullPage: true,
        });
    }
  }
  expect(errors).toEqual([]);
});
