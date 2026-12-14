import { test, expect, type Page, type Locator } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { emptyState } from "../src/logic";
import { blankSession, blankPrimer } from "../src/course-engine";
import { mockReading } from "./gutenberg-fixture";

async function seed(page: Page) {
  await page.addInitScript(
    (state) => {
      if (!localStorage.getItem("literacy-garden-v1"))
        localStorage.setItem("literacy-garden-v1", JSON.stringify(state));
    },
    {
      ...emptyState(),
      diagnosed: true,
      activeTrack: "Cultivator",
      profile: {
        name: "Rowan",
        grade: 11,
        course: "Cultivator",
        interests: ["Gothic & suspense"],
      },
      courseWork: {
        "c-atmosphere:0": {
          ...blankSession(),
          flowStep: "respond",
          response: "An interpretation to preserve.",
        },
      },
      primerWork: { "p-01": { ...blankPrimer(), flowStep: "write" } },
    },
  );
}
const fontSize = (locator: Locator) =>
  locator.evaluate((e) => parseFloat(getComputedStyle(e).fontSize));
async function noOverflow(page: Page) {
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual((await page.evaluate(() => innerWidth)) + 1);
}

test("reading preference reaches sources, plain and formatted writing, vocabulary, and online reading", async ({
  page,
}) => {
  await seed(page);
  await mockReading(page);
  await page.goto("/#dashboard/workshop/c-atmosphere~0");
  const source = page.locator(".workspace-source-content .annotated-text");
  const response = page.getByRole("textbox", {
    name: "Your reading notes or first attempt",
    exact: true,
  });
  const original = [await fontSize(source), await fontSize(response)];
  await page.goto("/#dashboard/settings");
  await page.getByLabel("Use larger reading text").check();
  await page.reload();
  await expect(page.getByLabel("Use larger reading text")).toBeChecked();
  await page.goto("/#dashboard/workshop/c-atmosphere~0");
  expect(await fontSize(source)).toBeGreaterThan(original[0]);
  expect(await fontSize(response)).toBeGreaterThan(original[1]);
  await expect(response).toHaveValue("An interpretation to preserve.");
  await page
    .getByRole("button", { name: "Writing tools", exact: true })
    .click();
  await expect(response).toHaveAttribute("contenteditable", "true");
  expect(await fontSize(response)).toBe(24);
  expect(await fontSize(response.locator("p"))).toBe(24);
  await page.setViewportSize({ width: 320, height: 800 });
  await noOverflow(page);
  await page.goto("/#dashboard/lesson/p-01");
  expect(
    await fontSize(
      page.getByRole("textbox", { name: "Your sentence or story" }),
    ),
  ).toBe(24);
  await page.goto("/#dashboard/vocabulary/session");
  await page
    .getByRole("button", { name: "Begin session", exact: true })
    .click();
  expect(await fontSize(page.locator(".session-response textarea"))).toBe(24);
  expect(
    await fontSize(page.locator(".session-question blockquote").first()),
  ).toBe(24);
  await noOverflow(page);
  await page.goto("/#dashboard/library/udolpho?read=1");
  await expect(page.locator(".full-reading-text")).toBeVisible();
  expect(await fontSize(page.locator(".full-reading-text"))).toBe(24);
  await page.getByRole("button", { name: "Reading settings" }).click();
  await page
    .getByRole("combobox", { name: "Text size", exact: true })
    .selectOption("28");
  await page.reload();
  expect(await fontSize(page.locator(".full-reading-text"))).toBe(28);
});

test("an explicit course preference updates the daily plan without losing earlier work", async ({
  page,
}) => {
  await seed(page);
  await page.goto("/#dashboard");
  await expect(page.locator(".daily-activity").first()).toContainText(
    "Cultivator",
  );
  await page.goto("/#dashboard/settings");
  await page.getByLabel("Your starting course").selectOption("Primer");
  await page
    .getByRole("link", { name: "Back to dashboard", exact: true })
    .click();
  await expect(page.locator(".daily-activity").first()).toContainText("Primer");
  const saved = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("literacy-garden-v1")!),
  );
  expect(saved.courseWork["c-atmosphere:0"].response).toBe(
    "An interpretation to preserve.",
  );
  expect(saved.dailyPlan.completed).toEqual([]);
});

test("direct lesson entry announces the current step and keeps keyboard work unobstructed", async ({
  page,
}) => {
  await seed(page);
  await page.goto("/#dashboard/workshop/c-atmosphere~0");
  await expect(page.getByRole("heading", { level: 1 })).toBeFocused();
  await expect(page).toHaveTitle(
    "Try your interpretation · Step 3 of 11 · Verso & Voice",
  );
  await page.reload();
  await expect(page.getByRole("heading", { level: 1 })).toBeFocused();
  await page
    .getByRole("button", { name: "Writing tools", exact: true })
    .click();
  const response = page.getByRole("textbox", {
    name: "Your reading notes or first attempt",
    exact: true,
  });
  await response.fill("A saved revision.");
  await expect(response).toBeFocused();
  const source = page.getByRole("region", {
    name: "Reading passage and annotation tools",
  });
  await source.focus();
  await source.press("End");
  await expect
    .poll(() => source.evaluate((e) => e.scrollTop))
    .toBeGreaterThan(0);
  for (const size of [
    { width: 1440, height: 400 },
    { width: 320, height: 640 },
  ]) {
    await page.setViewportSize(size);
    await response.focus();
    await response.press("End");
    const controls = await page.locator(".slide-controls").boundingBox();
    const content = await page.locator(".slide-content").boundingBox();
    expect(controls!.y).toBeGreaterThanOrEqual(
      content!.y + content!.height - 1,
    );
    await noOverflow(page);
  }
  await page.getByRole("button", { name: "Continue", exact: true }).click();
  await expect(page.getByRole("heading", { level: 1 })).toBeFocused();
  await expect(page).toHaveTitle(/Step 4 of 11/);
});

for (const mode of ["text spacing", "200% text"]) {
  test(`key pages reflow with ${mode} and expanded learning tools`, async ({
    page,
  }) => {
    test.setTimeout(60000);
    await seed(page);
    await page.setViewportSize({ width: 320, height: 800 });
    for (const route of [
      "home",
      "dashboard",
      "dashboard/onboarding",
      "dashboard/settings",
      "dashboard/courses/Reader",
      "dashboard/library",
      "dashboard/library/udolpho?plan=1",
      "dashboard/workshop/c-atmosphere~0",
      "dashboard/vocabulary/session",
      "dashboard/diagnostic",
    ]) {
      await page.goto(`/#${route}`);
      // A real reload prevents multiplying inline font overrides on shared navigation.
      await page.reload();
      await page.locator("main h1").first().waitFor();
      await page.evaluate(() => document.fonts.ready);
      if (route.includes("workshop")) {
        await page.getByText("Lesson tools", { exact: true }).click();
        await page.getByText("Audio settings", { exact: true }).click();
        await page
          .getByRole("button", { name: "Writing tools", exact: true })
          .click();
        await page
          .getByRole("button", { name: "Add note", exact: true })
          .click();
      }
      if (mode === "text spacing") {
        await page.addStyleTag({
          content:
            "* { line-height: 1.5 !important; letter-spacing: .12em !important; word-spacing: .16em !important; } p { margin-bottom: 2em !important; }",
        });
      } else {
        await page.evaluate(() => {
          const elements = Array.from(
            document.querySelectorAll<HTMLElement>("body *"),
          ).filter((e) => e instanceof HTMLElement && !e.closest("svg"));
          const sizes = elements.map((e) =>
            parseFloat(getComputedStyle(e).fontSize),
          );
          elements.forEach((e, i) =>
            e.style.setProperty("font-size", `${sizes[i] * 2}px`, "important"),
          );
        });
      }
      expect
        .soft(
          await page.evaluate(() => document.documentElement.scrollWidth),
          route,
        )
        .toBeLessThanOrEqual(321);
      // Check the actual text boxes, not just the document's scroll width.
      const escaped = await page
        .locator(
          "main h1, main h2, .book-cover h3, .interest, .nav-bookplate, .session-durations label",
        )
        .evaluateAll((elements) =>
          elements
            .filter((e) => !e.closest("details:not([open]) > :not(summary)"))
            .filter((e) => {
              const r = e.getBoundingClientRect();
              return (
                r.width && r.height && (r.left < -1 || r.right > innerWidth + 1)
              );
            })
            .map((e) => e.textContent),
        );
      expect.soft(escaped, route).toEqual([]);
    }
  });
}

test("library headings and expanded study controls pass automated accessibility checks", async ({
  page,
}) => {
  await seed(page);
  for (const route of [
    "dashboard/library",
    "dashboard/workshop/c-atmosphere~0",
    "dashboard/vocabulary/session",
  ]) {
    await page.goto(`/#${route}`);
    if (route.includes("workshop")) {
      await page.getByText("Lesson tools", { exact: true }).click();
      await page.getByText("Audio settings", { exact: true }).click();
      await page
        .getByRole("button", { name: "Writing tools", exact: true })
        .click();
      await page.getByRole("button", { name: "Add note", exact: true }).click();
    }
    for (const width of [1440, 320]) {
      await page.setViewportSize({ width, height: 800 });
      const report = await new AxeBuilder({ page })
        .withTags([
          "wcag2a",
          "wcag2aa",
          "wcag21aa",
          "wcag22aa",
          "best-practice",
        ])
        .analyze();
      expect(report.violations, `${route} at ${width}`).toEqual([]);
      await noOverflow(page);
    }
  }
});
