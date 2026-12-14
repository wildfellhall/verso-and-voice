import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { emptyState } from "../src/logic";
import { words } from "../src/content";

async function seed(page: Page) {
  await page.addInitScript(
    (s) => {
      if (!localStorage.getItem("literacy-garden-v1"))
        localStorage.setItem("literacy-garden-v1", JSON.stringify(s));
    },
    {
      ...emptyState(),
      diagnosed: true,
      profile: {
        name: "Mina",
        grade: 10,
        course: "Cultivator",
        interests: ["Gothic fiction"],
      },
    },
  );
}
async function readSession(page: Page) {
  return page.evaluate(
    () =>
      JSON.parse(localStorage.getItem("literacy-garden-v1")!).vocabularySession,
  );
}
async function accessible(page: Page) {
  expect(
    (await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze())
      .violations,
  ).toEqual([]);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
}
test("timed vocabulary mixes words and question types, schedules returns, and saves every answer", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await seed(page);
  await page.goto("/#dashboard/vocabulary");
  await page
    .getByRole("button", { name: "Plan a vocabulary session", exact: true })
    .click();
  await expect(page.getByRole("radio")).toHaveCount(3);
  await page.getByRole("radio", { name: "5 minutes", exact: true }).check();
  await page.getByRole("button", { name: "Begin session" }).click();
  await expect(page.getByRole("timer")).toHaveText(/4:5\d|5:00/);
  const seen = new Set<string>();
  const modes = new Set<string>();
  for (let n = 0; n < 30; n++) {
    const session = await readSession(page);
    if (session.status === "finished") break;
    const item = session.queue[session.cursor];
    seen.add(item.wordId);
    modes.add(item.kind);
    if (item.kind === "recognize") {
      await page
        .getByRole("radio", {
          name: words.find((w) => w.id === item.wordId)!.meaning,
          exact: true,
        })
        .check();
    } else {
      await page
        .locator(".session-response textarea")
        .fill(`My explanation for ${item.wordId}, response ${n}.`);
      await expect(page.locator(".session-response textarea")).toBeFocused();
    }
    if (n === 0)
      await page
        .getByRole("button", { name: "Show a clue", exact: true })
        .click();
    await page
      .getByRole("button", { name: "Check answer", exact: true })
      .click();
    if (item.kind !== "recognize")
      await page
        .getByRole("radio", { name: "Independently", exact: true })
        .check();
    await page
      .getByRole("button", { name: /^(Next question|Save & finish session)$/ })
      .click();
  }
  await expect(
    page.getByRole("heading", { name: "Session saved", exact: true }),
  ).toBeVisible();
  expect(seen.size).toBe(3);
  expect(modes.has("recognize")).toBe(true);
  expect(modes.has("use")).toBe(true);
  expect(modes.has("recall")).toBe(true);
  const finished = await readSession(page);
  expect(finished.attempts[0].rating).toBe("again");
  expect(finished.attempts.some((a: any) => a.retry)).toBe(true);
  expect(
    await page.evaluate(() =>
      Object.values(
        JSON.parse(localStorage.getItem("literacy-garden-v1")!).xpEvents,
      ).reduce((a: any, b: any) => a + b, 0),
    ),
  ).toBe(30);
  await accessible(page);
  await page.getByRole("button", { name: "Plan another session" }).click();
  await page.getByRole("radio", { name: "15 minutes", exact: true }).check();
  await page.getByRole("button", { name: "Begin session" }).click();
  await expect(page.getByRole("timer")).toHaveText(/14:5\d|15:00/);
  await page.goto("/#dashboard/notebook");
  await page
    .getByText(`${finished.attempts.length} reviewed answers`, { exact: true })
    .click();
  await expect(
    page
      .getByText(`My explanation for ${finished.wordIds[0]}, response 0.`, {
        exact: true,
      })
      .first(),
  ).toBeVisible();
  expect(errors).toEqual([]);
});
test("timer pauses on request, navigation and refresh; expiration preserves the current response", async ({
  page,
}) => {
  await page.clock.install();
  await seed(page);
  await page.goto("/#dashboard/vocabulary/session");
  await page.getByRole("radio", { name: "5 minutes", exact: true }).check();
  await page.getByRole("button", { name: "Begin session" }).click();
  await page
    .locator(".session-response textarea")
    .fill("A response that must survive pauses.");
  await page.clock.runFor(2000);
  await expect(page.getByRole("timer")).toHaveText("4:58");
  await page.getByRole("button", { name: "Pause", exact: true }).click();
  await page.clock.runFor(120000);
  await expect(page.getByRole("timer")).toHaveText("4:58");
  await page.reload();
  await expect(
    page.getByRole("heading", { name: "Session paused" }),
  ).toBeVisible();
  await page
    .getByRole("button", { name: "Resume session", exact: true })
    .click();
  await expect(page.locator(".session-response textarea")).toHaveValue(
    "A response that must survive pauses.",
  );
  await page.evaluate(() => {
    Object.defineProperty(document, "hidden", {
      configurable: true,
      get: () => true,
    });
    document.dispatchEvent(new Event("visibilitychange"));
  });
  await expect(
    page.getByRole("heading", { name: "Session paused" }),
  ).toBeVisible();
  const hiddenRemaining = (await readSession(page)).remainingMs;
  await page.clock.runFor(60000);
  expect((await readSession(page)).remainingMs).toBe(hiddenRemaining);
  await page.evaluate(() => {
    Reflect.deleteProperty(document, "hidden");
    document.dispatchEvent(new Event("visibilitychange"));
  });
  await page
    .getByRole("button", { name: "Resume session", exact: true })
    .click();
  await page
    .getByRole("link", { name: "Back to dashboard", exact: true })
    .click();
  await expect(
    page.getByRole("heading", { name: "Your desk", exact: true }),
  ).toBeVisible();
  await expect
    .poll(async () => (await readSession(page)).status)
    .toBe("paused");
  const remainingWhenLeaving = (await readSession(page)).remainingMs;
  await page.clock.runFor(60000);
  await page
    .getByRole("button", {
      name: "Vocabulary Practice and review",
      exact: true,
    })
    .click();
  expect((await readSession(page)).remainingMs).toBe(remainingWhenLeaving);
  await page
    .getByRole("button", { name: "Resume session", exact: true })
    .click();
  await page.clock.fastForward(299000);
  await expect(page.getByRole("timer")).toHaveText("0:00");
  await expect(page.locator(".session-response textarea")).toHaveValue(
    "A response that must survive pauses.",
  );
  expect((await readSession(page)).attempts.length).toBe(0);
  await page
    .getByRole("button", { name: "Add 5 minutes", exact: true })
    .click();
  await expect(page.getByRole("timer")).toHaveText("5:00");
  await page.getByRole("button", { name: "End session", exact: true }).click();
  await expect(page.getByText(/Your unfinished answer is saved/)).toBeVisible();
  await page
    .getByRole("button", { name: "Return to this session", exact: true })
    .click();
  await expect(page.locator(".session-response textarea")).toHaveValue(
    "A response that must survive pauses.",
  );
  await page.clock.fastForward(301000);
  await page.getByRole("button", { name: "Check answer", exact: true }).click();
  await page
    .getByRole("radio", { name: "With some help", exact: true })
    .check();
  await page
    .getByRole("button", { name: "Save & finish session", exact: true })
    .click();
  await expect(
    page.getByRole("heading", { name: "Session saved" }),
  ).toBeVisible();
  expect((await readSession(page)).attempts.length).toBe(1);
});
test("session setup, writing, recognition and feedback remain spacious and accessible on small phones", async ({
  page,
}) => {
  await seed(page);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.goto("/#dashboard/vocabulary/session");
  await accessible(page);
  await page.getByRole("button", { name: "Begin session" }).click();
  await accessible(page);
  await page
    .locator(".session-response textarea")
    .fill("An explanation I can compare.");
  await page.getByRole("button", { name: "Check answer", exact: true }).click();
  await accessible(page);
  await page.getByRole("button", { name: "Pause", exact: true }).click();
  await accessible(page);
});
