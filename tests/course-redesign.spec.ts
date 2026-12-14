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
test("Primer audio, spelling errors, transfer, writing and a targeted next-day return", async ({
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
  for (let i = 0; i < 3; i++)
    await page.getByRole("button", { name: "Next sound", exact: true }).click();
  await page.getByRole("button", { name: "Build words", exact: true }).click();
  await page
    .getByRole("button", { name: "Listen and spell", exact: true })
    .click();
  for (const [i, word] of ["mat", "am", "at", "Sam"].entries()) {
    await page
      .getByRole("button", { name: "Hear the word", exact: true })
      .click();
    await expect
      .poll(() => page.evaluate(() => (window as any).__spoken))
      .toBe(word);
    await page
      .getByRole("textbox", { name: "Your spelling", exact: true })
      .fill(i === 2 ? "ta" : word);
    await page
      .getByRole("button", { name: "Check my spelling", exact: true })
      .click();
    if (i === 2) {
      await expect(
        page.getByRole("status").filter({ hasText: "Check the beginning" }),
      ).toBeVisible();
      await page
        .getByRole("button", { name: "Show the word for practice" })
        .click();
      await page.getByRole("button", { name: "Hide the model" }).click();
      await page
        .getByRole("textbox", { name: "Your spelling", exact: true })
        .fill(word);
      await page
        .getByRole("button", { name: "Check my spelling", exact: true })
        .click();
    }
    await page.getByRole("button", { name: "Continue", exact: true }).click();
  }
  await page
    .getByRole("radio", { name: "I worked out the words myself" })
    .check();
  await page.getByRole("button", { name: "Make your own sentence" }).click();
  await page
    .getByRole("textbox", { name: "Your sentence or story" })
    .fill("Sam sat.");
  await page.getByRole("button", { name: "Look back", exact: true }).click();
  await page.getByRole("checkbox").nth(0).check();
  await page.getByRole("checkbox").nth(1).check();
  await page.getByRole("button", { name: "Save this lesson" }).click();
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
test("workshop preserves first draft and revision, inserts focused practice and resumes a specific lesson", async ({
  page,
}) => {
  await setup(page, {
    ...seed,
    profile: { ...seed.profile, course: "Reader" },
  });
  await page.goto("/#dashboard/workshop/r-cause~0");
  await page
    .getByRole("textbox", { name: "Your reading notes or first attempt" })
    .fill("The crow changes the height of the water.");
  await page.getByRole("button", { name: "Develop this work" }).click();
  await page
    .getByRole("textbox", { name: "Developed draft or revision" })
    .fill("The pebbles raise the water so the crow can reach it.");
  await page
    .getByRole("textbox", {
      name: "What did you change, and why does it improve the work?",
    })
    .fill("I named the action and its effect.");
  await page.getByRole("button", { name: "Apply the method again" }).click();
  await page
    .getByRole("textbox", { name: "Independent transfer", exact: true })
    .fill("The hare’s choice makes the outcome possible.");
  for (const select of await page.locator(".unit-criterion select").all())
    await select.selectOption("again");
  await page.getByRole("button", { name: "Save lesson and review" }).click();
  await expect(
    page.getByRole("heading", { name: "Work on one part first" }),
  ).toBeVisible();
  await page.getByRole("button", { name: /Open recommended practice/ }).click();
  await expect(
    page.getByLabel("Your focused practice", { exact: true }),
  ).toBeFocused();
  await page
    .getByRole("link", { name: "Continue the unit", exact: true })
    .click();
  await expect(
    page.getByRole("heading", { name: "Test an interpretation", exact: true }),
  ).toBeVisible();
  await page
    .getByRole("textbox", { name: "Your reading notes or first attempt" })
    .fill("A second saved attempt.");
  await page.goto("/#dashboard");
  await page.getByRole("button", { name: "Continue learning" }).click();
  await expect(page).toHaveURL(/r-cause~1/);
  await expect(
    page.getByRole("textbox", { name: "Your reading notes or first attempt" }),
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
