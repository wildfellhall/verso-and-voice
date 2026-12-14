import { advanceTo, continueSlide } from "./slide-helpers";
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
const seed = {
  version: 1,
  profile: {
    name: "Mina",
    grade: 5,
    interests: ["Animals & nature"],
    course: "Primer",
  },
  answers: [],
  sample: "",
  sampleMode: "independent",
  diagnosed: true,
  lessons: {},
  words: {},
  projects: [],
  xpEvents: {},
  largeText: false,
};
async function setup(page: any, state = seed) {
  await page.addInitScript((state: any) => {
    if (!localStorage.getItem("literacy-garden-v1"))
      localStorage.setItem("literacy-garden-v1", JSON.stringify(state));
    const speech = {
      getVoices: () => [],
      cancel: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      speak: (u: any) => {
        (window as any).__spoken = u.text;
        u.onstart?.();
        setTimeout(() => u.onend?.(), 5);
      },
    };
    Object.defineProperty(window, "speechSynthesis", {
      value: speech,
      configurable: true,
    });
  }, state);
}
test("Primer slides preserve audio support, first spelling attempts, writing, and targeted return", async ({
  page,
}) => {
  await setup(page);
  await page.goto("/#dashboard/lesson/p-01");
  await page
    .getByRole("button", { name: "Hear the instruction", exact: true })
    .click();
  expect(await page.evaluate(() => (window as any).__spoken)).toContain(
    "Close your lips",
  );
  await advanceTo(page, page.getByLabel("Your spelling", { exact: true }));
  for (const [i, word] of ["mat", "am", "at", "Sam"].entries()) {
    await page
      .getByRole("button", { name: "Hear the word", exact: true })
      .click();
    await expect
      .poll(() => page.evaluate(() => (window as any).__spoken))
      .toBe(word);
    await page
      .getByLabel("Your spelling", { exact: true })
      .fill(i === 2 ? "ta" : word);
    await continueSlide(page);
    if (i === 2) {
      await expect(
        page.getByRole("status").filter({ hasText: "Check the beginning" }),
      ).toBeVisible();
      await page
        .getByRole("button", {
          name: "Show the word for practice",
          exact: true,
        })
        .click();
      await page
        .getByRole("button", { name: "Hide the model", exact: true })
        .click();
      await page.getByLabel("Your spelling", { exact: true }).fill(word);
      await expect(
        page.getByLabel("Your spelling", { exact: true }),
      ).toBeFocused();
      await continueSlide(page);
    }
    await continueSlide(page);
  }
  await advanceTo(
    page,
    page.getByRole("radio", { name: "I worked out the words myself" }),
  );
  await page
    .getByRole("radio", { name: "I worked out the words myself" })
    .check();
  await continueSlide(page);
  await page.getByLabel("Your sentence or story").fill("Sam sat.");
  await continueSlide(page);
  await page.getByRole("checkbox").nth(0).check();
  await page.getByRole("checkbox").nth(1).check();
  await continueSlide(page);
  await continueSlide(page);
  await expect(
    page.getByText("A new practice round is planned for tomorrow.", {
      exact: false,
    }),
  ).toBeVisible();
  const s = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("literacy-garden-v1")!),
  );
  expect(s.primerWork["p-01"].attempts).toHaveLength(5);
  expect(s.primerWork["p-01"].attempts[3].supported).toBe(true);
  expect(s.xpEvents["primer-p-01"]).toBe(30);
  await page.getByText("Lesson tools", { exact: true }).click();
  await page
    .getByRole("button", { name: "Practice this pattern again" })
    .click();
  expect(
    await page.evaluate(
      () =>
        JSON.parse(localStorage.getItem("literacy-garden-v1")!).primerWork[
          "p-01"
        ].roundStart,
    ),
  ).toBe(5);
  await page.goto("/#dashboard/notebook");
  await expect(page.getByText("Sam sat.", { exact: true })).toBeVisible();
});
test("workshop slides keep separate drafts, assign focused practice, and resume the next lesson", async ({
  page,
}) => {
  await setup(page, {
    ...seed,
    profile: { ...seed.profile, course: "Reader" },
  });
  await page.goto("/#dashboard/workshop/r-cause~0");
  await advanceTo(page, page.getByLabel("Your reading notes or first attempt"));
  await page
    .getByLabel("Your reading notes or first attempt")
    .fill("The crow changes the height of the water.");
  await continueSlide(page);
  await continueSlide(page);
  await page
    .getByLabel("Developed draft or revision")
    .fill("The pebbles raise the water so the crow can reach it.");
  await continueSlide(page);
  await page
    .getByLabel("What did you change, and why does it improve the work?")
    .fill("I named the action and its effect.");
  await continueSlide(page);
  await page
    .getByLabel("Independent transfer", { exact: true })
    .fill("The hare’s choice makes the outcome possible.");
  await continueSlide(page);
  for (let i = 0; i < 3; i++) {
    await page
      .getByRole("radio", { name: "I need more practice", exact: true })
      .check();
    await continueSlide(page);
  }
  await expect(
    page.getByRole("heading", { name: "Work on one part first" }),
  ).toBeVisible();
  await page
    .getByLabel("Your focused practice", { exact: true })
    .fill("I can explain the crow's action with an exact detail.");
  await continueSlide(page);
  await page
    .getByRole("checkbox", {
      name: "I compared my work and identified a next step.",
    })
    .check();
  await continueSlide(page);
  await page.getByRole("button", { name: "Next lesson", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Test an interpretation", exact: true }),
  ).toBeVisible();
  await advanceTo(page, page.getByLabel("Your reading notes or first attempt"));
  await page
    .getByLabel("Your reading notes or first attempt")
    .fill("A second saved attempt.");
  await page.goto("/#dashboard");
  await page.getByRole("button", { name: "Continue learning" }).click();
  await expect(page).toHaveURL(/r-cause~1/);
  await expect(
    page.getByLabel("Your reading notes or first attempt"),
  ).toHaveValue("A second saved attempt.");
});
test("new workspaces reflow and meet automated accessibility checks", async ({
  page,
}) => {
  await setup(page, { ...seed, profile: { ...seed.profile, grade: 11 } });
  for (const width of [1440, 390, 320]) {
    await page.setViewportSize({ width, height: 1000 });
    for (const path of [
      "courses/Primer",
      "lesson/p-01",
      "courses/Reader",
      "workshop/c-atmosphere~0",
      "workshop/v-rare~0",
    ]) {
      await page.goto("/#dashboard/" + path);
      await expect(page.locator("h1").first()).toBeVisible();
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        `${path} at ${width}`,
      ).toBe(true);
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa"])
        .analyze();
      expect(
        results.violations.map((v) => ({
          id: v.id,
          targets: v.nodes.map((n) => n.target),
        })),
        `${path} at ${width}`,
      ).toEqual([]);
    }
  }
});
