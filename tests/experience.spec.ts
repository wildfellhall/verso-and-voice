import { advanceTo, continueSlide } from "./slide-helpers";
import { mockReading } from "./gutenberg-fixture";
import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { lessons } from "../src/content";
test.beforeEach(async ({ page }) => mockReading(page));
async function navigate(page: Page, name: string) {
  const exit = page.getByRole("link", {
    name: "Back to dashboard",
    exact: true,
  });
  if (await exit.isVisible()) await exit.click();
  else
    await page
      .getByRole("navigation", { name: "Main navigation", exact: true })
      .getByRole("link", { name: "Dashboard", exact: true })
      .click();
  if (name === "My desk") return;
  const navigation = ["Library", "Courses", "Diagnostics"].includes(name)
    ? "Dashboard tools"
    : "Your work";
  await page
    .getByRole("navigation", { name: navigation, exact: true })
    .getByRole("link", { name, exact: true })
    .click();
}

test("onboarding, diagnostic, reflection, saved revisions, XP, and vocabulary review", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  await page
    .getByRole("button", { name: "Open your dashboard", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Start check-in", exact: true })
    .click();
  await page.getByLabel("What should we call you?").fill("Robin");
  await page.getByRole("button", { name: "Birds", exact: true }).click();
  await page
    .getByRole("button", { name: "Find my starting place", exact: true })
    .click();
  for (let i = 0; i < 30; i++) {
    await expect(
      page.getByText(`Question ${i + 1} of 30`, { exact: true }),
    ).toBeVisible();
    await page.getByRole("radio", { name: "I’m not sure yet" }).click();
    await page.getByRole("button", { name: "Continue", exact: true }).click();
  }
  await page
    .getByLabel("Your response", { exact: true })
    .fill("A cat sat. The cat ran to Sam.");
  await page.getByLabel("How did you respond?").selectOption("dictated");
  await page.getByRole("button", { name: "See my starting place" }).click();
  await expect(
    page.getByRole("heading", { name: "Welcome to Primer." }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Go to my dashboard" }).click();
  await expect(page.getByText("20 XP", { exact: true })).toBeVisible();
  await page.screenshot({
    path: "artifacts/dashboard-desktop.png",
    fullPage: true,
    animations: "disabled",
    style: ".toast { visibility: hidden }",
  });
  await page
    .getByRole("button", { name: "Continue learning", exact: true })
    .click();
  await expect(page).toHaveURL(/#dashboard\/lesson\/p-01$/);
  // Earlier saved lessons remain available without being the default program.
  await page.goto("/#dashboard/lesson/sounds");
  await page.getByRole("button", { name: "Your turn", exact: true }).click();
  await expect(
    page.getByRole("button", { name: "I’ve tried it. Show a model." }),
  ).toBeDisabled();
  await page
    .getByLabel("Your response", { exact: true })
    .fill("m a t. I hear m first.");
  await page.reload();
  await expect(page.getByLabel("Your response", { exact: true })).toHaveValue(
    "m a t. I hear m first.",
  );
  await page
    .getByRole("button", { name: "I’ve tried it. Show a model." })
    .click();
  await page
    .getByLabel("What did you notice or change?")
    .fill("I heard the middle sound when I said it slowly.");
  await page.getByLabel("I tried saying each sound.").check();
  await page.getByLabel("I matched sounds to letters.").check();
  await page.screenshot({
    path: "artifacts/primer-desktop.png",
    fullPage: true,
    animations: "disabled",
    style: ".toast { visibility: hidden }",
  });
  await page.getByRole("button", { name: "Finish this session" }).click();
  await page.getByText("Earlier introductory work", { exact: true }).click();
  await expect(
    page.getByText("1 of 6 complete", { exact: true }),
  ).toBeVisible();
  await page.getByRole("button", { name: /Meet the sounds.*Revisit/ }).click();
  await page.getByRole("button", { name: "Save my revision" }).click();
  await navigate(page, "My desk");
  await expect(page.getByText("50 XP", { exact: true })).toBeVisible();
  await page
    .getByRole("button", { name: /Vocabulary Practice and review/ })
    .click();
  await page.goto("/#dashboard/vocabulary");
  await page.locator(".word-collection-details > summary").click();
  await page.getByRole("button", { name: /sprout New word/ }).click();
  await advanceTo(page, page.getByLabel("What do you think it means?"));
  await page
    .getByLabel("What do you think it means?")
    .fill("A seed begins to grow.");
  await advanceTo(
    page,
    page.getByLabel("What other word does it remind you of?"),
  );
  await page.getByLabel("What other word does it remind you of?").fill("grow");
  await continueSlide(page);
  await advanceTo(
    page,
    page.getByLabel("Use the word in a sentence of your own"),
  );
  await page
    .getByLabel("Use the word in a sentence of your own")
    .fill("My bean will sprout.");
  await continueSlide(page);
  await page
    .getByRole("radio", { name: "I remembered it", exact: true })
    .check();
  await continueSlide(page);
  await expect(
    page.getByRole("button", { name: /sprout Review/ }),
  ).toBeVisible();
  await page.reload();
  await page.locator(".word-collection-details > summary").click();
  await expect(
    page.getByRole("button", { name: /sprout Review/ }),
  ).toBeVisible();
  await navigate(page, "Notebook");
  await expect(
    page.getByText("My bean will sprout.", { exact: true }),
  ).toBeVisible();
  expect(errors).toEqual([]);
});

test("earlier six-session drafts retain their sequence and completion awards", async ({
  page,
}) => {
  await page.goto("/");
  await page.evaluate(() =>
    localStorage.setItem(
      "literacy-garden-v1",
      JSON.stringify({
        version: 1,
        profile: {
          name: "Robin",
          grade: 0,
          interests: ["Animals & nature"],
          course: "Primer",
        },
        answers: [],
        sample: "A story.",
        sampleMode: "dictated",
        diagnosed: true,
        lessons: {},
        words: {},
        projects: [],
        xpEvents: { diagnostic: 20 },
        largeText: false,
      }),
    ),
  );
  await page.goto("/#primer");
  await page.reload();
  const responses = [
    "m a t. I matched the first sound to m.",
    "Map became tap when I changed m to t.",
    "cat; map. I listened to each sound.",
    "A rat ran.",
    "The cat is on the mat. The last sentence tells me.",
    "Sam sat. A cat ran to Sam.",
  ];
  for (let i = 0; i < 6; i++) {
    if (i < 5) {
      await page.goto(`/#dashboard/lesson/${lessons[i + 1].id}`);
      await expect(
        page.getByRole("heading", { name: "Begin with the earlier sounds." }),
      ).toBeVisible();
    }
    await page.goto(`/#dashboard/lesson/${lessons[i].id}`);
    await page.getByRole("button", { name: "Your turn", exact: true }).click();
    await page.getByLabel("Your response", { exact: true }).fill(responses[i]);
    await page.getByLabel("How did you respond?").selectOption("dictated");
    await page
      .getByRole("button", { name: "I’ve tried it. Show a model." })
      .click();
    await page
      .getByLabel("What did you notice or change?")
      .fill("I read it back and explained how I made my choice.");
    for (const check of lessons[i].checks) await page.getByLabel(check).check();
    if (i === 4) {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.screenshot({
        path: "artifacts/primer-mobile.png",
        fullPage: true,
        animations: "disabled",
        style: ".toast { visibility: hidden }",
      });
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
    }
    await page.getByRole("button", { name: "Finish this session" }).click();
  }
  await page.getByText("Earlier introductory work", { exact: true }).click();
  await expect(
    page.getByText("6 of 6 complete", { exact: true }),
  ).toBeVisible();
  await navigate(page, "My desk");
  await expect(page.getByText("200 XP", { exact: true })).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "First sounds: m, a, s, t" }),
  ).toBeVisible();
  await page.screenshot({
    path: "artifacts/dashboard-mobile.png",
    fullPage: true,
    animations: "disabled",
    style: ".toast { visibility: hidden }",
  });
});

test("learner views pass automated accessibility checks", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() =>
    localStorage.setItem(
      "literacy-garden-v1",
      JSON.stringify({
        version: 1,
        profile: { name: "Robin", grade: 0, interests: [], course: "Primer" },
        answers: [],
        sample: "A story.",
        sampleMode: "dictated",
        diagnosed: true,
        lessons: {},
        words: {},
        projects: [],
        xpEvents: { diagnostic: 20 },
        largeText: false,
      }),
    ),
  );
  await page.reload();
  for (const view of [
    "dashboard",
    "courses",
    "primer",
    "lesson/sounds",
    "vocabulary",
    "library",
    "notebook",
    "settings",
  ]) {
    await page.goto("/#" + view);
    await expect(page.locator("main h1").first()).toBeVisible();
    const result = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect
      .soft(
        result.violations.map((v) => ({
          id: v.id,
          nodes: v.nodes.map((n) => ({
            target: n.target,
            summary: n.failureSummary,
          })),
        })),
        view,
      )
      .toEqual([]);
  }
});

test("a curated book unit honors choices, custom dates, progress and saved work", async ({
  page,
}) => {
  await page.goto("/");
  await page.evaluate(() =>
    localStorage.setItem(
      "literacy-garden-v1",
      JSON.stringify({
        version: 1,
        profile: {
          name: "Alex",
          grade: 9,
          interests: ["Art & making"],
          course: "Cultivator",
        },
        answers: [],
        sample: "An idea.",
        sampleMode: "independent",
        diagnosed: true,
        lessons: {},
        words: {},
        projects: [],
        xpEvents: {},
        largeText: false,
      }),
    ),
  );
  await page.reload();
  await navigate(page, "Library");
  await page.getByLabel("Search books").fill("Secret Garden");
  await page.getByRole("link", { name: /The Secret Garden/ }).click();
  await page.getByRole("tab", { name: "Plan a project" }).click();
  await expect(
    page.getByRole("heading", { name: "An enclosed place changes" }),
  ).toBeVisible();
  await page.getByLabel("Start reading on").fill("2026-12-20");
  await page.locator(".project-plan-details > summary").click();
  await expect(
    page.getByLabel("Date for Arriving at Misselthwaite", { exact: true }),
  ).toHaveValue("2026-12-23");
  await page
    .getByLabel("Date for Arriving at Misselthwaite", { exact: true })
    .fill("2026-12-25");
  await page
    .getByRole("combobox", {
      name: "Activity for Arriving at Misselthwaite",
      exact: true,
    })
    .selectOption("1");
  await page.getByRole("button", { name: "Save project & begin" }).click();
  await expect(
    page.getByRole("heading", { name: "Chapters I–VI", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("Session 1 of 7 · Planned for Dec 25", { exact: true }),
  ).toBeVisible();

  await page
    .getByRole("link", { name: "Read assigned text", exact: true })
    .click();
  await expect(
    page.getByRole("tab", { name: "Read the book", exact: true }),
  ).toHaveAttribute("aria-selected", "true");
  await expect(page.getByLabel("Reading section")).toBeVisible();
  await page
    .getByRole("link", { name: "Return to my project", exact: true })
    .click();
  await expect(
    page.getByRole("heading", { name: "Chapters I–VI", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("Session 1 of 7 · Planned for Dec 25", { exact: true }),
  ).toBeVisible();

  await advanceTo(page, page.locator(".curated-prompt"));
  await expect(page.locator(".curated-prompt")).toContainText(
    "first-impression note",
  );
  await advanceTo(
    page,
    page.getByRole("textbox", { name: "Your work", exact: true }),
  );
  await page
    .getByRole("textbox", { name: "Your work", exact: true })
    .fill(
      "The narrator judges Mary before we can understand her isolation. Her early relationships shape the first impression.",
    );
  await page.reload();
  await expect(
    page.getByRole("textbox", { name: "Your work", exact: true }),
  ).toHaveValue(/narrator judges Mary/);
  await page.getByText("Project outline & timeline", { exact: true }).click();
  await page
    .getByText("View timeline and change dates", { exact: true })
    .click();
  await page.getByRole("button", { name: "Edit dates", exact: true }).click();
  await page
    .getByLabel("New date for The return", { exact: true })
    .fill("2027-01-09");
  await page
    .getByRole("button", { name: "Save new dates", exact: true })
    .click();
  await page.reload();
  for (let i = 0; i < 7; i++) {
    await advanceTo(
      page,
      page.getByRole("textbox", { name: "Your work", exact: true }),
    );
    await page
      .getByRole("textbox", { name: "Your work", exact: true })
      .fill(
        `Session ${i + 1}: I connect the garden’s enclosure with changing relationships, while distinguishing the novel’s beliefs from medical claims.`,
      );
    await continueSlide(page);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Consider your next revision",
    );
    await continueSlide(page);
    await page
      .getByRole("textbox", {
        name: "What would you keep, change, or think about further?",
        exact: true,
      })
      .fill(
        "I would use a more precise detail and consider an alternative explanation.",
      );
    await continueSlide(page);
    if (i === 3) {
      await navigate(page, "My desk");
      await expect(
        page.getByRole("button", { name: "Continue my project", exact: true }),
      ).toBeVisible();
      await page
        .getByRole("button", { name: "Continue my project", exact: true })
        .click();
    }
  }
  await expect(
    page.getByRole("heading", { name: "My projects", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("7 of 7 sessions complete", { exact: true }),
  ).toBeVisible();
  await page
    .getByRole("link", { name: "Open saved work", exact: true })
    .click();
  await page.getByText("Project outline & timeline", { exact: true }).click();
  await page.getByLabel("Go to session").selectOption("0");
  await expect(
    page.getByRole("textbox", {
      name: "What would you keep, change, or think about further?",
      exact: true,
    }),
  ).toHaveValue(/precise detail/);
  await continueSlide(page);
  await navigate(page, "My desk");
  await expect(page.getByText("280 XP", { exact: true })).toBeVisible();
  await navigate(page, "Notebook");
  await expect(
    page.getByText("Cultivator · 7 of 7 sessions", { exact: true }),
  ).toBeVisible();
});

test("landing and learning screens remain accessible and fit a small viewport", async ({
  page,
}) => {
  await page.goto("/");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.screenshot({
    path: "artifacts/landing-desktop.png",
    fullPage: true,
    animations: "disabled",
    style: ".toast { visibility: hidden }",
  });
  const desktop = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(desktop.violations).toEqual([]);
  await page
    .getByLabel("Or type a phrase from the passage")
    .fill("solemn duskiness");
  await page.getByRole("button", { name: "Keep phrase", exact: true }).click();
  await expect(page.locator(".study-passage mark")).toHaveText(
    "solemn duskiness",
  );
  await page.setViewportSize({ width: 390, height: 844 });
  await page.screenshot({
    path: "artifacts/landing-mobile.png",
    fullPage: true,
    animations: "disabled",
    style: ".toast { visibility: hidden }",
  });
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  await page
    .getByRole("button", { name: "Open your dashboard", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Start check-in", exact: true })
    .click();
  const onboarding = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(onboarding.violations).toEqual([]);
  await page.getByLabel("What should we call you?").fill("Robin");
  await page.getByRole("button", { name: "Find my starting place" }).click();
  const diagnostic = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(diagnostic.violations).toEqual([]);
  await page.getByRole("radio").first().focus();
  await page.keyboard.press("ArrowDown");
  await expect(page.getByRole("radio").nth(1)).toHaveAttribute(
    "aria-checked",
    "true",
  );
  await page.screenshot({
    path: "artifacts/diagnostic-mobile.png",
    fullPage: true,
    animations: "disabled",
    style: ".toast { visibility: hidden }",
  });
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
});

test("Gutenberg library supports genre browsing and previews before onboarding", async ({
  page,
}) => {
  await page.goto("/");
  await navigate(page, "Library");
  await page.getByRole("link", { name: /A Child’s Garden of Verses/ }).click();
  await expect(page).toHaveURL(/#dashboard\/library\/verses$/);
  await expect(
    page.getByRole("heading", { name: "Read a little" }),
  ).toBeVisible();
  await expect(page.locator(".book-preview blockquote")).toContainText(
    "How do you like to go up in a swing",
  );
  await expect(
    page.getByRole("link", { name: "Source: Project Gutenberg" }),
  ).toHaveAttribute("href", "https://www.gutenberg.org/ebooks/136");
  expect(
    (
      await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze()
    ).violations,
  ).toEqual([]);
  await page.getByRole("link", { name: "Back to the books" }).click();
  await expect(page.locator(".catalog-summary")).toContainText(
    "150 selections",
  );
  await expect(page.locator(".book-card")).toHaveCount(24);
  await page.getByLabel("Choose a genre").selectOption("Plays");
  await expect(page.locator(".book-card")).toHaveCount(11);
  await page.getByLabel("Search books").fill("Wilde");
  await expect(page.locator(".book-card")).toHaveCount(1);
  await page
    .getByRole("link", { name: /The Importance of Being Earnest/ })
    .click();
  await expect(page.locator(".book-preview blockquote")).toContainText(
    "The truth is rarely pure and never simple",
  );
  await page.getByRole("link", { name: "Back to the books" }).click();
  await expect(page.getByLabel("Search books")).toHaveValue("Wilde");
  await expect(page.getByLabel("Choose a genre")).toHaveValue("Plays");
  await expect(page.locator(".book-card")).toHaveCount(1);
  await page.goto("/#library");
  await page.getByLabel("Choose a genre").selectOption("Poetry");
  await page.getByLabel("Search books").fill("no matching title");
  await expect(
    page.getByRole("heading", { name: "No matching books" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Show my books" }).click();
  await expect(page.locator(".catalog-summary")).toContainText(
    "150 selections",
  );
  await expect(page.locator(".book-card")).toHaveCount(24);
  await page.setViewportSize({ width: 390, height: 844 });
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth > innerWidth,
    ),
  ).toBe(false);
  await page.goto("/#library/douglass");
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth > innerWidth,
    ),
  ).toBe(false);
  await expect(page.locator(".book-preview blockquote")).toContainText(
    "converted into teachers",
  );
  await page.screenshot({
    path: "artifacts/library-detail-mobile.png",
    fullPage: true,
    animations: "disabled",
  });
});

test("library direct links preserve a young learner’s age filter", async ({
  page,
}) => {
  await page.goto("/");
  await page.evaluate(() =>
    localStorage.setItem(
      "literacy-garden-v1",
      JSON.stringify({
        version: 1,
        profile: {
          name: "Robin",
          grade: 1,
          interests: ["Imaginary worlds"],
          course: "Reader",
        },
        answers: [],
        sample: "A story",
        sampleMode: "independent",
        diagnosed: true,
        lessons: {},
        words: {},
        projects: [],
        xpEvents: {},
        largeText: false,
      }),
    ),
  );
  await page.reload();
  await expect(page.getByRole("heading", { name: "Your desk" })).toBeVisible();
  await page.goto("/#library/earnest");
  await expect(page.locator(".book-preview")).toHaveCount(0);
  await expect(page.locator(".book-card")).toHaveCount(10);
  await page.getByRole("link", { name: /The Aesop for Children/ }).click();
  await page.getByRole("tab", { name: "Plan a project" }).click();
  await page.getByRole("button", { name: /Passage project/ }).click();
  await page.getByRole("button", { name: "Save project & begin" }).click();
  await expect(page.locator(".literary-passage")).toContainText(
    "a thirsty Crow",
  );
  await page.reload();
  await expect(page.locator(".literary-passage")).toContainText(
    "a thirsty Crow",
  );
});

test("a guest keeps a passage plan through check-in and uses mobile project navigation", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/#library/garden");
  const navigation = page.getByRole("navigation", {
    name: "Main navigation",
    exact: true,
  });
  await expect(navigation.getByRole("link")).toHaveText(["Home", "Dashboard"]);
  await expect(
    navigation.getByRole("link", { name: "Dashboard" }),
  ).toBeVisible();
  expect(
    await page.evaluate(
      () =>
        document.querySelector("header")!.getBoundingClientRect().bottom <=
        document.querySelector("main")!.getBoundingClientRect().top,
    ),
  ).toBe(true);
  await page.getByRole("tab", { name: "Read a sample" }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("tab", { name: "Plan a project" })).toBeFocused();
  await page
    .getByRole("button", { name: /Passage project Selected passage/ })
    .click();
  await page.getByLabel("Start reading on").fill("2026-12-20");
  await page.locator(".project-plan-details > summary").click();
  await page
    .getByLabel("Date for Read and notice", { exact: true })
    .fill("2026-12-21");
  await page
    .getByRole("combobox", {
      name: "Activity for Read and notice",
      exact: true,
    })
    .selectOption("1");
  expect(
    (
      await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze()
    ).violations,
  ).toEqual([]);
  await page
    .getByRole("button", { name: "Save plan & start check-in" })
    .click();
  await page.getByLabel("What should we call you?").fill("Alex");
  await page
    .getByRole("combobox", { name: "Which grade are you in?" })
    .selectOption("9");
  await page.getByRole("button", { name: "Find my starting place" }).click();
  for (let i = 0; i < 30; i++) {
    await page.getByRole("radio", { name: "I’m not sure yet" }).click();
    await page.getByRole("button", { name: "Continue", exact: true }).click();
  }
  await page
    .getByLabel("Your response", { exact: true })
    .fill("The garden makes Mary curious because it is hidden.");
  await page.getByRole("button", { name: "See my starting place" }).click();
  await page.getByRole("button", { name: "Return to my book plan" }).click();
  await page.locator(".project-plan-details > summary").click();
  await expect(page.getByLabel("Start reading on")).toHaveValue("2026-12-20");
  await expect(
    page.getByRole("button", { name: /Passage project Selected passage/ }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(
    page.getByLabel("Date for Read and notice", { exact: true }),
  ).toHaveValue("2026-12-21");
  await expect(
    page.getByRole("combobox", {
      name: "Activity for Read and notice",
      exact: true,
    }),
  ).toHaveValue("1");
  await page.getByRole("button", { name: "Save project & begin" }).click();
  await expect(page.locator(".literary-passage")).toContainText("roses");
  await advanceTo(
    page,
    page.getByRole("textbox", { name: "Your work", exact: true }),
  );
  await page
    .getByRole("textbox", { name: "Your work", exact: true })
    .fill("The enclosing walls make the garden feel like a secret.");
  expect(
    (
      await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze()
    ).violations,
  ).toEqual([]);
  await page.screenshot({
    path: "artifacts/curated-workspace-mobile.png",
    fullPage: true,
    animations: "disabled",
  });
  await navigate(page, "Projects");
  await expect(
    page.getByRole("button", { name: "Menu", exact: true }),
  ).toHaveCount(0);
  await expect(
    page.getByRole("link", { name: "Continue project", exact: true }),
  ).toBeVisible();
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
    path: "artifacts/curated-projects-mobile.png",
    fullPage: true,
    animations: "disabled",
  });
  await page
    .getByRole("navigation", { name: "Main navigation" })
    .getByRole("link", { name: "Dashboard", exact: true })
    .click();
  await expect(page.getByRole("heading", { name: "Your desk" })).toBeVisible();
});

test("existing passage projects retain their writing and selected creative format", async ({
  page,
}) => {
  await page.addInitScript(() => {
    if (localStorage.getItem("literacy-garden-v1")) return;
    localStorage.setItem(
      "literacy-garden-v1",
      JSON.stringify({
        version: 1,
        profile: {
          name: "Alex",
          grade: 9,
          interests: [],
          course: "Cultivator",
        },
        answers: [],
        sample: "",
        sampleMode: "independent",
        diagnosed: true,
        lessons: {},
        words: {},
        xpEvents: {},
        largeText: false,
        projects: [
          {
            id: "old-project",
            bookId: "garden",
            format: "art",
            start: "2026-12-20",
            pace: 2,
            phase: 2,
            completed: ["0", "1"],
            responses: {
              0: "My earlier observation about the walls.",
              2: "My illustrated garden with notes.",
            },
            reflections: { 0: "I would explain the wall detail." },
            activities: ["0", "0", "0", "0"],
          },
        ],
      }),
    );
  });
  await page.goto("/#project/old-project");
  await expect(
    page.getByRole("textbox", { name: "Your work", exact: true }),
  ).toHaveValue("My illustrated garden with notes.");
  await expect(
    page.getByText("An illustrated reading.", { exact: true }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Back", exact: true }).click();
  await page.getByRole("button", { name: "Back", exact: true }).click();
  await expect(
    page.getByText("Session 3 of 4 · Planned for Dec 24", { exact: true }),
  ).toBeVisible();
  await page.getByText("Project outline & timeline", { exact: true }).click();
  await page.getByRole("combobox", { name: "Go to session" }).selectOption("0");
  await expect(
    page.getByRole("textbox", { name: "Your work", exact: true }),
  ).toHaveValue("My earlier observation about the walls.");
  await page.reload();
  await expect(
    page.getByRole("textbox", { name: "Your work", exact: true }),
  ).toHaveValue("My earlier observation about the walls.");
});
