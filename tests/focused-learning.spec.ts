import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { blankSession, blankPrimer } from "../src/course-engine";
import { emptyState } from "../src/logic";
import { advanceTo, continueSlide } from "./slide-helpers";
const learner = {
  ...emptyState(),
  profile: {
    name: "Mina",
    grade: 10,
    interests: ["Gothic fiction"],
    course: "Cultivator",
  },
  diagnosed: true,
};
async function setup(page: Page) {
  await page.addInitScript((state) => {
    if (!localStorage.getItem("literacy-garden-v1"))
      localStorage.setItem("literacy-garden-v1", JSON.stringify(state));
  }, learner);
}
test("one dynamic workshop slide guides writing, preserves back/reload, and never advances while typing", async ({
  page,
}) => {
  await setup(page);
  await page.goto("/#dashboard/workshop/c-atmosphere~0");
  await expect(page.locator(".lesson-slide")).toHaveCount(1);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Read and investigate",
  );
  await expect(page.getByRole("textbox")).toHaveCount(0);
  await expect(page.locator(".workshop-tabs")).toHaveCount(0);
  await continueSlide(page);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "The Mysteries of Udolpho",
  );
  await continueSlide(page);
  const response = page.getByLabel("Your reading notes or first attempt");
  await expect(response).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Continue", exact: true }),
  ).toBeDisabled();
  await response.fill("The partial view limits what the observer can know.");
  await response.press("Enter");
  await response.pressSequentially("The scene leaves room for doubt.");
  await expect(response).toBeFocused();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Try your interpretation",
  );
  await page.getByRole("button", { name: "Back", exact: true }).click();
  await continueSlide(page);
  await expect(response).toHaveValue(/room for doubt/);
  await continueSlide(page);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Consider a worked approach",
  );
  await continueSlide(page);
  await page
    .getByLabel("Developed draft or revision")
    .fill(
      "The uncertainty is a limit of perception, rather than proof of danger.",
    );
  await page.reload();
  await expect(page.getByLabel("Developed draft or revision")).toHaveValue(
    /limit of perception/,
  );
  await expect(
    page.locator(".workspace-reading .annotated-text"),
  ).toBeVisible();
  await expect(
    page.getByText("Reading & annotations", { exact: true }),
  ).toBeVisible();
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(page.locator(".lesson-slide")).toHaveCount(1);
  await continueSlide(page);
  await expect(page.getByRole("textbox")).toHaveCount(1);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Explain your revision",
  );
});
test("word slides separate inference, connections, meaning, usage, and scheduled self-review", async ({
  page,
}) => {
  await setup(page);
  await page.goto("/#dashboard/vocabulary");
  await page.locator(".word-collection-details > summary").click();
  await page.getByRole("button", { name: "Explore more words" }).click();
  await expect(page.locator(".word-card")).toHaveCount(24);
  await page.getByRole("button", { name: /Show more words/ }).click();
  await expect(page.locator(".word-card")).toHaveCount(48);
  await page
    .getByLabel("Explore a subject")
    .selectOption("Literary description");
  await page.getByLabel("Find a word", { exact: true }).fill("crepuscular");
  await page.getByRole("button", { name: /crepuscular/ }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "crepuscular",
  );
  await continueSlide(page);
  await page
    .getByLabel("What do you think it means?")
    .fill("Related to twilight.");
  await continueSlide(page);
  await page
    .getByLabel("Related words or synonyms you already know")
    .fill("dim, dusky");
  await continueSlide(page);
  await page
    .getByLabel("Do you recognize a root or word part?")
    .fill("I do not know the root yet.");
  await continueSlide(page);
  await expect(
    page.getByRole("link", { name: "Word reference" }),
  ).toBeVisible();
  await continueSlide(page);
  await page
    .getByLabel("Use the word in a sentence of your own")
    .fill("Crepuscular shadows softened the forest.");
  await page.reload();
  await expect(
    page.getByLabel("Use the word in a sentence of your own"),
  ).toHaveValue(/softened/);
  await continueSlide(page);
  await page
    .getByRole("radio", { name: "I needed a little help", exact: true })
    .check();
  await continueSlide(page);
  const saved = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("literacy-garden-v1")!),
  );
  expect(saved.words.crepuscular.inference).toBe("Related to twilight.");
  expect(saved.words.crepuscular.due).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  expect(saved.wordDrafts.crepuscular).toBeUndefined();
});
test("lesson slides reflow, keep a single primary action, and respect reduced motion through 320px", async ({
  page,
}) => {
  await setup(page);
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [1440, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    for (const path of [
      "lesson/p-01",
      "vocabulary/underdetermination",
      "workshop/c-atmosphere~0",
    ]) {
      await page.goto("/#dashboard/" + path);
      await page.evaluate(() => document.fonts.ready);
      await expect(page.locator(".lesson-slide")).toHaveCount(1);
      await expect(
        page.getByRole("button", { name: "Continue", exact: true }),
      ).toHaveCount(1);
      expect(
        await page
          .locator(".slide-content")
          .evaluate((e) => getComputedStyle(e).animationName),
      ).toBe("none");
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
      const a = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa"])
        .analyze();
      expect(
        a.violations.map((v) => ({
          id: v.id,
          targets: v.nodes.map((n) => n.target),
        })),
      ).toEqual([]);
    }
  }
});
test("vocabulary history and individual drafts remain available beside the session trainer", async ({
  page,
}) => {
  await setup(page);
  await page.goto("/#dashboard/vocabulary");
  await page.locator(".vocabulary-placement-details > summary").click();
  await page
    .getByRole("button", { name: "Start vocabulary diagnostic", exact: true })
    .click();
  await expect(page).toHaveURL(/vocabulary\/placement$/);
  await page.getByRole("button", { name: "Save & leave", exact: true }).click();
  await page.goBack();
  await expect(
    page.getByRole("button", { name: "Save & leave", exact: true }),
  ).toBeVisible();
  await page.goForward();
  await page.goto("/#dashboard/vocabulary/lambent");
  await continueSlide(page);
  await page.getByLabel("What do you think it means?").fill("A gentle light.");
  await page
    .getByRole("link", { name: "Back to dashboard", exact: true })
    .click();
  await page
    .getByRole("button", {
      name: "Vocabulary Practice and review",
      exact: true,
    })
    .click();
  await expect(
    page.getByRole("button", {
      name: "Begin session",
      exact: true,
    }),
  ).toBeVisible();
  await page.goto("/#dashboard/vocabulary/lambent");
  await expect(page.getByLabel("What do you think it means?")).toHaveValue(
    "A gentle light.",
  );
});

test("earlier drafts resume at their existing work and optional challenges return to the saved slide", async ({
  page,
}) => {
  await page.addInitScript(
    (state) => {
      if (!localStorage.getItem("literacy-garden-v1"))
        localStorage.setItem("literacy-garden-v1", JSON.stringify(state));
    },
    {
      ...learner,
      courseWork: {
        "c-atmosphere:0": {
          ...blankSession(),
          step: 1,
          response: "An earlier interpretation.",
          revision: "A saved, more precise revision.",
        },
        "v-rare:0": {
          ...blankSession(),
          wordIds: ["lambent", "lambent", "lambent"],
        },
      },
      primerWork: {
        "p-01": { ...blankPrimer(), step: 2, item: 1, spelling: "a" },
      },
      wordDrafts: {
        lambent: {
          inference: "A soft light.",
          associations: "glowing",
          parts: "I am unsure.",
          revealed: true,
          sentence: "Lambent light filled the room.",
        },
      },
    },
  );
  await page.goto("/#dashboard/workshop/c-atmosphere~0");
  await expect(page.getByLabel("Developed draft or revision")).toHaveValue(
    "A saved, more precise revision.",
  );
  await page.getByText("Lesson tools", { exact: true }).click();
  await page
    .getByRole("button", { name: "Challenge path", exact: true })
    .click();
  await page.reload();
  await continueSlide(page);
  await expect(page.getByLabel("Developed draft or revision")).toHaveValue(
    "A saved, more precise revision.",
  );
  await page.goto("/#dashboard/lesson/p-01");
  await expect(page.getByLabel("Your spelling", { exact: true })).toHaveValue(
    "a",
  );
  await page.getByText("Lesson tools", { exact: true }).click();
  await page
    .getByRole("button", { name: "Try a challenge", exact: true })
    .click();
  await page.getByRole("button", { name: "Back", exact: true }).click();
  await expect(page.getByLabel("Your spelling", { exact: true })).toHaveValue(
    "a",
  );
  await page.goto("/#dashboard/vocabulary/lambent");
  await expect(
    page.getByLabel("Use the word in a sentence of your own"),
  ).toHaveValue("Lambent light filled the room.");
  await page.goto("/#dashboard/workshop/v-rare~0");
  await continueSlide(page);
  for (let i = 0; i < 3; i++) {
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("lambent");
    await continueSlide(page);
  }
  await expect(
    page.getByLabel("Your reading notes or first attempt"),
  ).toBeVisible();
});
