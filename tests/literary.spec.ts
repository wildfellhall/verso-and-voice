import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { emptyState } from "../src/logic";
async function seed(page: Page, grade = 11) {
  await page.addInitScript(
    (state) => {
      if (!localStorage.getItem("literacy-garden-v1"))
        localStorage.setItem("literacy-garden-v1", JSON.stringify(state));
    },
    {
      ...emptyState(),
      diagnosed: true,
      profile: {
        name: "Robin",
        grade,
        course: grade < 5 ? "Reader" : "Cultivator",
        interests: [],
      },
    },
  );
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
test("Udolpho demonstration supports original evidence, interpretation, revision, and notebook continuity", async ({
  page,
}) => {
  await page.addInitScript(
    (state) => {
      if (!localStorage.getItem("literacy-garden-v1"))
        localStorage.setItem("literacy-garden-v1", JSON.stringify(state));
    },
    { ...emptyState(), landingDraft: "My earlier Alice response." },
  );
  await page.goto("/#home");
  await expect(page.locator(".literary-landing > section")).toHaveCount(2);
  await expect(
    page.getByRole("heading", { name: "Verso & Voice", exact: true }),
  ).toBeVisible();
  const headlineColors = await page
    .locator(".brand-title")
    .evaluate((el) => [
      getComputedStyle(el).color,
      getComputedStyle(el.querySelector("span")!).color,
    ]);
  expect(headlineColors[0]).toBe(headlineColors[1]);
  await page
    .getByLabel("Or type a phrase from the passage")
    .fill("sovereign of the scene");
  await page.getByRole("button", { name: "Keep phrase", exact: true }).click();
  await expect(page.locator(".study-passage mark")).toHaveText(
    "sovereign of the scene",
  );
  // Select an original phrase in the actual passage, without predefined answer choices.
  await page.locator(".study-passage blockquote").evaluate((el) => {
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      const offset = node.textContent!.indexOf("almost expected");
      if (offset < 0) continue;
      const range = document.createRange();
      range.setStart(node, offset);
      range.setEnd(node, offset + 15);
      const selection = window.getSelection()!;
      selection.removeAllRanges();
      selection.addRange(range);
      break;
    }
  });
  await expect(
    page.getByRole("button", { name: "Keep selected words" }),
  ).toBeEnabled();
  await page.getByRole("button", { name: "Keep selected words" }).click();
  await expect(
    page.getByRole("list", { name: "Your evidence" }).locator("li"),
  ).toHaveCount(2);
  await page
    .getByLabel("Or type a phrase from the passage")
    .fill("a dragon on the tower");
  await page.getByRole("button", { name: "Keep phrase", exact: true }).click();
  await expect(page.getByRole("status")).toContainText("from this passage");
  await expect(
    page.getByRole("list", { name: "Your evidence" }).locator("li"),
  ).toHaveCount(2);
  await page
    .getByRole("button", { name: "Develop an interpretation", exact: true })
    .click();
  await expect(
    page.getByRole("region", { name: "Your interpretation", exact: true }),
  ).toBeFocused();
  await page
    .getByLabel(
      "How does Radcliffe make the castle threatening before Emily knows what is inside?",
    )
    .fill(
      "The castle seems powerful, but the bandits are still an expectation.",
    );
  await page.reload();
  await expect(
    page.getByLabel(
      "How does Radcliffe make the castle threatening before Emily knows what is inside?",
    ),
  ).toHaveValue(
    "The castle seems powerful, but the bandits are still an expectation.",
  );
  await accessible(page);
  await page.setViewportSize({ width: 320, height: 780 });
  await page
    .getByRole("button", { name: "Test your interpretation", exact: true })
    .click();
  await expect(page.locator(".study-passage")).not.toHaveAttribute("open", "");
  await expect(
    page.getByRole("heading", { name: "Fear fills the gaps" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "A landscape of power" }),
  ).toBeVisible();
  await page
    .getByLabel("Revise or defend your interpretation")
    .fill(
      "The personification makes danger plausible without proving it is present.",
    );
  await page.emulateMedia({ reducedMotion: "reduce" });
  expect(
    await page
      .locator(".brand-title")
      .evaluate((el) => getComputedStyle(el).animationName),
  ).toBe("none");
  await accessible(page);
  await page
    .getByRole("button", { name: "Open your dashboard", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Start check-in", exact: true })
    .click();
  await expect(
    page.getByRole("heading", { name: "Your profile" }),
  ).toBeVisible();
  const saved = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("literacy-garden-v1")!),
  );
  expect(saved.udolphoStudy.evidence).toHaveLength(2);
  await page.evaluate(
    (state) =>
      localStorage.setItem(
        "literacy-garden-v1",
        JSON.stringify({
          ...state,
          diagnosed: true,
          profile: {
            name: "Robin",
            grade: 11,
            course: "Cultivator",
            interests: [],
          },
        }),
      ),
    saved,
  );
  // Start a new document after seeding completed onboarding; a hash-only
  // navigation would still use the currently mounted guest profile.
  await page.goto("about:blank");
  await page.goto("/#notebook");
  await expect(
    page.getByRole("heading", { name: "Arriving at Udolpho" }),
  ).toBeVisible();
  await expect(
    page.getByText(
      "The personification makes danger plausible without proving it is present.",
      { exact: true },
    ),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Alice’s word swap" }),
  ).toBeVisible();
  await expect(
    page.getByText("My earlier Alice response.", { exact: true }),
  ).toBeVisible();
  await accessible(page);
});
test("specific ideas interests persist and theme discovery reveals satire, philosophy, and Udolpho with curated timelines", async ({
  page,
}) => {
  await seed(page);
  await page.goto("/#settings");
  await page.getByText("Politics & society", { exact: true }).click();
  await page
    .getByRole("button", { name: "Power & authority", exact: true })
    .click();
  await page.getByText("Satire & criticism", { exact: true }).click();
  await page
    .getByRole("button", { name: "Satire & irony", exact: true })
    .click();
  await page.reload();
  await expect(
    page.getByRole("button", { name: "Power & authority", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(
    page.locator(".interest-categories button.interest"),
  ).toHaveCount(54);
  await page.goto("/#library");
  await page.locator(".library-refine > summary").click();
  await page
    .getByRole("button", { name: "Satire & irony", exact: true })
    .click();
  await expect(
    page.locator(".book-card").filter({ hasText: "Gulliver’s Travels" }),
  ).toHaveCount(1);
  await expect(
    page.locator(".book-card").filter({ hasText: "Candide" }),
  ).toHaveCount(1);
  await page
    .getByRole("button", { name: "Politics & power", exact: true })
    .click();
  for (const title of ["Leviathan", "The Social Contract", "The Prince"])
    await expect(
      page.getByRole("heading", { name: title, exact: true }),
    ).toHaveCount(1);
  await page
    .getByRole("button", { name: "Gothic & suspense", exact: true })
    .click();
  await page.getByRole("link", { name: /The Mysteries of Udolpho/ }).click();
  await expect(page.locator(".book-preview blockquote")).toContainText(
    "pleasant banks of the Garonne",
  );
  await page.getByRole("tab", { name: "Plan a project", exact: true }).click();
  await expect(page.locator("main")).toContainText(
    "Whole novel, all four volumes",
  );
  await expect(page.locator("main")).toContainText(
    "Volume IV, Chapters XI–XIX",
  );
  await accessible(page);
  await page.setViewportSize({ width: 390, height: 844 });
  await accessible(page);
  await page.getByRole("link", { name: "Back to the books" }).click();
  await expect(
    page.getByRole("button", { name: "Gothic & suspense", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
});
test("mature philosophical and satirical additions stay outside a young learner’s prepared collection", async ({
  page,
}) => {
  await seed(page, 3);
  await page.goto("/#library?genre=Satire");
  await expect(page.locator(".book-card")).toHaveCount(0);
  await page.goto("/#library/udolpho");
  await expect(page.locator(".book-preview")).toHaveCount(0);
  await expect(
    page
      .getByRole("status")
      .filter({ hasText: "outside your current age range" }),
  ).toBeVisible();
  await page.goto("/#reading/19942");
  await expect(
    page.getByRole("heading", { name: "Choose from your library" }),
  ).toBeVisible();
});
