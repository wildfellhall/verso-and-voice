import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { emptyState } from "../src/logic";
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
async function spread(page: Page, stacked: boolean) {
  const source = await page.locator(".activity-source").boundingBox();
  const response = await page.locator(".activity-response").boundingBox();
  expect(source).not.toBeNull();
  expect(response).not.toBeNull();
  if (stacked)
    expect(response!.y).toBeGreaterThanOrEqual(source!.y + source!.height);
  else {
    expect(response!.x).toBeGreaterThan(source!.x + source!.width);
    expect(Math.abs(response!.y - source!.y)).toBeLessThan(2);
  }
}
test("active workshop keeps its source beside a saved revision and hides course navigation", async ({
  page,
}) => {
  await setup(page);
  await page.goto("/#dashboard/workshop/c-atmosphere~0");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Read and investigate",
  );
  await expect(
    page.getByRole("navigation", { name: "Unit lessons" }),
  ).toBeHidden();
  await expect(page.locator("footer")).toHaveCount(0);
  await spread(page, false);
  await page
    .getByLabel("Your reading notes or first attempt")
    .fill(
      "The landscape is partly hidden; uncertainty belongs to the observer.",
    );
  await page.getByRole("button", { name: "Develop this work" }).click();
  await expect(
    page.getByRole("heading", {
      name: "The Mysteries of Udolpho",
      exact: true,
    }),
  ).toBeVisible();
  await page
    .getByLabel("Developed draft or revision")
    .fill("The partial view limits what the observer can confidently infer.");
  await page.reload();
  await expect(page.getByLabel("Developed draft or revision")).toHaveValue(
    /partial view/,
  );
  await expect(
    page.getByRole("button", { name: "Develop & revise" }),
  ).toHaveAttribute("aria-current", "step");
  await page.setViewportSize({ width: 390, height: 844 });
  await spread(page, true);
  await page.getByText("Lesson tools & unit outline", { exact: true }).click();
  await expect(
    page.getByRole("navigation", { name: "Unit lessons" }),
  ).toBeVisible();
  await page
    .getByRole("link", { name: "Back to dashboard", exact: true })
    .click();
  await expect(page).toHaveURL(/#dashboard$/);
});
test("new words are discoverable by subject and retain inference, use, and scheduled review", async ({
  page,
}) => {
  await setup(page);
  await page.goto("/#dashboard/vocabulary");
  await page.getByRole("button", { name: "Explore more words" }).click();
  await expect(page.locator(".word-card")).toHaveCount(24);
  await page.getByRole("button", { name: /Show more words/ }).click();
  await expect(page.locator(".word-card")).toHaveCount(48);
  await page
    .getByLabel("Explore a subject")
    .selectOption("Literary description");
  await page.getByLabel("Find a word", { exact: true }).fill("crepuscular");
  await expect(page.locator(".word-card")).toHaveCount(1);
  await page.getByRole("button", { name: /crepuscular/ }).click();
  await expect(page).toHaveURL(/vocabulary\/crepuscular$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "crepuscular",
  );
  await expect(
    page.getByText("Meaning and word parts", { exact: true }),
  ).toHaveCount(0);
  await page
    .getByLabel("What do you think it means?")
    .fill("Related to twilight.");
  await page
    .getByLabel("Related words or synonyms you already know")
    .fill("dim, dusky");
  await page
    .getByLabel("Do you recognize a root or word part?")
    .fill("I do not know the root yet.");
  await page.getByRole("button", { name: "Compare with the meaning" }).click();
  await page
    .getByLabel("Use the word in a sentence of your own")
    .fill("Crepuscular shadows softened the edge of the forest.");
  await page.reload();
  await expect(
    page.getByLabel("Use the word in a sentence of your own"),
  ).toHaveValue(/softened/);
  await expect(page.getByLabel("What do you think it means?")).toHaveCount(0);
  await spread(page, false);
  await page
    .getByRole("button", { name: "I needed a little help", exact: true })
    .click();
  const saved = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("literacy-garden-v1")!),
  );
  expect(saved.words.crepuscular.inference).toBe("Related to twilight.");
  expect(saved.words.crepuscular.sentence).toContain("softened");
  expect(saved.words.crepuscular.due).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  expect(saved.wordDrafts.crepuscular).toBeUndefined();
});
test("focused Primer and advanced word work stay readable through 320px", async ({
  page,
}) => {
  await setup(page);
  for (const width of [1440, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    for (const path of ["lesson/p-01", "vocabulary/underdetermination"]) {
      await page.goto("/#dashboard/" + path);
      await page.evaluate(() => document.fonts.ready);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      if (path.startsWith("lesson")) {
        await expect(
          page.getByRole("navigation", { name: "Primer lesson steps" }),
        ).toBeHidden();
        const heading = await page.locator(".activity-heading").boundingBox();
        expect(heading!.height).toBeLessThan(170);
        const task = await page
          .getByRole("region", { name: "Current lesson activity" })
          .boundingBox();
        expect(task!.y).toBeLessThan(500);
      } else await spread(page, width < 901);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
      const axe = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa"])
        .analyze();
      expect(
        axe.violations.map((v) => ({
          id: v.id,
          targets: v.nodes.map((n) => n.target),
        })),
      ).toEqual([]);
    }
  }
});

test("vocabulary diagnostic history navigation does not interrupt a saved word", async ({
  page,
}) => {
  await setup(page);
  await page.goto("/#dashboard/vocabulary");
  await page
    .getByRole("button", { name: "Start vocabulary diagnostic", exact: true })
    .click();
  await expect(page).toHaveURL(/vocabulary\/placement$/);
  await expect(page.locator(".focus-header")).toBeVisible();
  await page.getByRole("button", { name: "Save & leave", exact: true }).click();
  await expect(page).toHaveURL(/#dashboard\/vocabulary$/);
  await page.goBack();
  await expect(
    page.getByRole("button", { name: "Save & leave", exact: true }),
  ).toBeVisible();
  await page.goForward();
  await expect(
    page.getByRole("heading", { name: "Vocabulary", exact: true }),
  ).toBeVisible();
  await page.goto("/#dashboard/vocabulary/lambent");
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
  await expect(page).toHaveURL(/vocabulary\/lambent$/);
  await expect(page.getByLabel("What do you think it means?")).toHaveValue(
    "A gentle light.",
  );
});
