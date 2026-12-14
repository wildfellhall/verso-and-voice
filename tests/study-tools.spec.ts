import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { emptyState } from "../src/logic";
import { mockReading } from "./gutenberg-fixture";
import { continueSlide } from "./slide-helpers";
async function seed(page: Page) {
  await page.addInitScript(
    (s) => {
      if (!localStorage.getItem("literacy-garden-v1"))
        localStorage.setItem("literacy-garden-v1", JSON.stringify(s));
    },
    {
      ...emptyState(),
      profile: {
        name: "Mina",
        grade: 10,
        course: "Cultivator",
        interests: ["Gothic fiction"],
      },
      diagnosed: true,
    },
  );
}
async function choosePhrase(page: Page, phrase: string) {
  const passage = page.locator(".annotated-passage").first();
  const picker = passage.locator(".phrase-picker");
  if (!(await picker.evaluate((e) => (e as HTMLDetailsElement).open)))
    await picker.locator("summary").click();
  await passage.getByLabel("Exact phrase from this passage").fill(phrase);
  await passage.getByRole("button", { name: /Use occurrence 1:/ }).click();
}
async function writeNote(page: Page, kind: string, text: string) {
  const passage = page.locator(".annotated-passage").first();
  await passage.getByRole("button", { name: "Add note", exact: true }).click();
  await passage.getByLabel("Note type").selectOption(kind);
  await passage.getByLabel("Your note", { exact: true }).fill(text);
  await passage.getByRole("button", { name: "Save note", exact: true }).click();
}
test("close-reading workspace keeps the passage with the draft and saves editable annotations", async ({
  page,
}) => {
  await seed(page);
  await page.goto("/#dashboard/workshop/c-atmosphere~0");
  await continueSlide(page);
  await continueSlide(page);
  const response = page.getByLabel("Your reading notes or first attempt");
  await response.fill("The description makes uncertainty visible.");
  const source = await page.locator(".workspace-reading").boundingBox(),
    write = await page.locator(".workspace-response").boundingBox();
  expect(source!.x + source!.width).toBeLessThan(write!.x);
  // Real DOM selection, then keyboard/touch-friendly exact-phrase selection.
  await page.locator(".annotated-text").evaluate((el) => {
    const node = el.firstChild!.firstChild!;
    const range = document.createRange();
    range.setStart(node, 7);
    range.setEnd(node, 21);
    const s = getSelection()!;
    s.removeAllRanges();
    s.addRange(range);
    document.dispatchEvent(new Event("selectionchange"));
  });
  await page.getByRole("button", { name: "Highlight", exact: true }).click();
  await expect(page.locator(".annotated-text mark")).toHaveCount(1);
  await choosePhrase(page, "veiled in clouds");
  await writeNote(
    page,
    "margin",
    "Sight is limited, so certainty is questionable.",
  );
  await writeNote(page, "sticky", "Compare the observer with the landscape.");
  await choosePhrase(page, "awful forms");
  await writeNote(
    page,
    "callout",
    "Does this adjective describe the mountain or a feeling?",
  );
  await expect(page.locator(".annotation-card")).toHaveCount(4);
  const sticky = page.locator(".annotation-card.annotation-sticky");
  await sticky.getByRole("button", { name: "Edit note" }).click();
  await page
    .getByLabel("Your note", { exact: true })
    .fill("An updated comparison.");
  await page.reload();
  await expect(page.getByLabel("Your note", { exact: true })).toHaveValue(
    "An updated comparison.",
  );
  await page.getByRole("button", { name: "Save note" }).click();
  await sticky.getByRole("button", { name: "Remove", exact: true }).click();
  await page.getByRole("button", { name: "Undo removal" }).click();
  await page.reload();
  await expect(response).toHaveValue(/uncertainty/);
  await page.getByRole("button", { name: /Passage notes/ }).click();
  await expect(page.locator(".annotation-card")).toHaveCount(4);
  await page.setViewportSize({ width: 390, height: 844 });
  const mobileSource = await page.locator(".workspace-reading").boundingBox(),
    mobileWrite = await page.locator(".workspace-response").boundingBox();
  expect(mobileSource!.y + mobileSource!.height).toBeLessThan(mobileWrite!.y);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  expect(
    (await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze())
      .violations,
  ).toEqual([]);
  await page.goto("/#dashboard/notebook");
  await expect(
    page.getByText("An updated comparison.", { exact: true }),
  ).toBeVisible();
  await page
    .getByRole("link", { name: "Return to annotated reading", exact: true })
    .click();
  await expect(page.locator(".annotated-text mark")).toHaveCount(3);
  await continueSlide(page);
  await expect(response).toHaveValue(/uncertainty/);
});
test("formatted writing persists, supports undo, and retains plain text for course progress", async ({
  page,
}) => {
  await seed(page);
  await page.goto("/#dashboard/workshop/c-atmosphere~0");
  await continueSlide(page);
  await continueSlide(page);
  const label = "Your reading notes or first attempt";
  await page.getByLabel(label).fill("A careful interpretation.");
  await page
    .getByRole("button", { name: "Writing tools", exact: true })
    .click();
  const editor = page.getByRole("textbox", { name: label, exact: true });
  await expect(editor).toHaveAttribute("contenteditable", "true");
  await editor.focus();
  await editor.press("ControlOrMeta+a");
  await page.getByRole("button", { name: "Bold", exact: true }).click();
  await expect(editor.locator("strong")).toHaveText(
    "A careful interpretation.",
  );
  await page.getByRole("button", { name: "Undo", exact: true }).click();
  await expect(editor.locator("strong")).toHaveCount(0);
  await page.getByRole("button", { name: "Redo", exact: true }).click();
  await expect(editor.locator("strong")).toHaveCount(1);
  await page.reload();
  await expect(editor.locator("strong")).toHaveText(
    "A careful interpretation.",
  );
  await editor.evaluate((el) => {
    const range = document.createRange();
    range.selectNodeContents(el);
    range.collapse(false);
    const selection = window.getSelection()!;
    selection.removeAllRanges();
    selection.addRange(range);
    (el as HTMLElement).focus();
  });
  await editor.press("Enter");
  await editor.pressSequentially("Evidence matters.");
  await expect(editor).toBeFocused();
  await page
    .getByRole("button", { name: "Writing tools", exact: true })
    .click();
  await page.getByRole("button", { name: "Bullets", exact: true }).click();
  await expect(editor.locator("ul")).toBeVisible();
  await editor.evaluate((el) => {
    const range = document.createRange();
    range.selectNodeContents(el);
    range.collapse(false);
    const selection = window.getSelection()!;
    selection.removeAllRanges();
    selection.addRange(range);
    (el as HTMLElement).focus();
  });
  await editor.press("Enter");
  await editor.press("Enter");
  await page.getByRole("button", { name: "Table", exact: true }).click();
  await expect(editor.locator("table")).toBeVisible();
  await editor.locator("td").first().click();
  await page.keyboard.type("Clouds obscure the summits.");
  await page.getByRole("button", { name: "Add row", exact: true }).click();
  await expect(editor.locator("tr")).toHaveCount(4);
  await editor.locator("td").last().click();
  await page.getByRole("button", { name: "Remove row", exact: true }).click();
  await expect(editor.locator("tr")).toHaveCount(3);
  await page.reload();
  await expect(editor.locator("table")).toContainText(
    "Clouds obscure the summits.",
  );
  await page.setViewportSize({ width: 320, height: 800 });
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  expect(
    (await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze())
      .violations,
  ).toEqual([]);
  await continueSlide(page);
  await page.getByText("Your earlier writing", { exact: true }).click();
  await expect(page.locator(".saved-writing strong").first()).toContainText(
    "A careful interpretation.",
  );
  await expect(page.locator(".saved-writing table")).toContainText(
    "Clouds obscure the summits.",
  );
  const state = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("literacy-garden-v1")!),
  );
  expect(state.courseWork["c-atmosphere:0"].response).toContain(
    "Evidence matters.",
  );
  expect(
    state.writingFormats["course:c-atmosphere:0:response"].doc,
  ).toBeTruthy();
});
test("online reading annotations stay with their section and notes appear in the notebook without storing the book", async ({
  page,
}) => {
  await seed(page);
  await mockReading(page);
  await page.goto("/#dashboard/library/udolpho?read=1");
  await expect(page.locator(".full-reading-text")).toBeVisible();
  const original = await page.locator(".full-reading-text").innerText();
  await choosePhrase(page, "Pyrenees");
  await writeNote(page, "margin", "Look at how this place is described.");
  await page.getByRole("button", { name: "Next section", exact: true }).click();
  await expect(page.locator(".full-reading-text mark")).toHaveCount(0);
  await page
    .getByRole("button", { name: "Previous section", exact: true })
    .click();
  await expect(page.locator(".full-reading-text mark")).toHaveCount(1);
  await page.reload();
  await expect(page.locator(".full-reading-text mark")).toHaveCount(1);
  await page.getByRole("button", { name: "Notes", exact: true }).click();
  await page
    .getByLabel("My notes on this book")
    .fill("A broader question about the narrator.");
  const stored = await page.evaluate(() =>
    localStorage.getItem("literacy-garden-v1")!,
  );
  expect(stored).not.toContain(original);
  expect(stored).toContain("Look at how this place");
  await page.getByRole("button", { name: "Next section", exact: true }).click();
  await page.goto("/#dashboard/notebook");
  await expect(
    page.getByText("Look at how this place is described.", { exact: true }),
  ).toBeVisible();
  await page
    .getByRole("link", { name: "Return to annotated reading", exact: true })
    .click();
  await expect(page.getByLabel("Reading section")).toHaveValue("0");
  await expect(page.locator(".full-reading-text mark")).toHaveCount(1);
});
