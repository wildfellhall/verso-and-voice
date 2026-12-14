import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { emptyState } from "../src/logic";
import { stages } from "../src/curriculum";
const metadata = {
  id: 164,
  title: "Twenty Thousand Leagues under the Sea",
  author: "Verne, Jules",
  languages: ["en"],
  subjects: ["Science fiction"],
  copyright: false,
  readable: true,
  source: "https://www.gutenberg.org/ebooks/164",
};
const sectionText = [
  "Test fixture: first reading section.",
  "Test fixture: second reading section.",
];
async function seed(page: Page, course = "Reader") {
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
        grade: course === "Primer" ? 0 : 8,
        course,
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
async function mockOnline(page: Page) {
  await page.route("**/api/gutenberg/**", async (route) => {
    const url = new URL(route.request().url());
    let json: unknown;
    if (url.pathname.endsWith("/catalog")) {
      const page = Number(url.searchParams.get("page") ?? 1);
      json = {
        count: null,
        page,
        more: page === 1,
        results: [
          {
            ...metadata,
            readable: false,
            copyright: null,
            discoveryOnly: true,
          },
        ],
      };
    } else if (url.pathname.endsWith("/section")) {
      const index = Number(url.searchParams.get("index") ?? 0);
      json = {
        book: metadata,
        index,
        count: 2,
        text: sectionText[index],
        source: "https://gutenberg.pglaf.org/cache/epub/164/pg164.txt",
      };
    } else if (url.pathname.endsWith("/notice"))
      json = { notice: "Fixture original notice", source: metadata.source };
    else json = metadata;
    await route.fulfill({ json, headers: { "Cache-Control": "no-store" } });
  });
}
test("wider catalog paging, reading, saved shelf and notebook retain metadata and student work without book text", async ({
  page,
}) => {
  await seed(page);
  await mockOnline(page);
  const requests: string[] = [];
  page.on("request", (r) => requests.push(r.url()));
  await page.goto("/#library");
  await page.getByRole("link", { name: "Find another Gutenberg book" }).click();
  await page.getByLabel("Search Gutenberg").fill("Verne");
  await page.getByRole("button", { name: "Find a book", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: metadata.title }),
  ).toBeVisible();
  await page.getByRole("button", { name: "More results" }).click();
  await expect(page.getByRole("status")).toContainText("page 2");
  await page.getByLabel("Search Gutenberg").fill("changed but not submitted");
  await page.getByRole("button", { name: "Previous results" }).click();
  await expect(page.getByRole("status")).toContainText("page 1 for “Verne”");
  await accessible(page);
  await page.getByRole("link", { name: "Open book", exact: true }).click();
  await expect(page.locator(".full-reading-text")).toContainText(
    sectionText[0],
  );
  await page.getByRole("link", { name: "Find a book", exact: true }).click();
  await expect(page.getByLabel("Search Gutenberg")).toHaveValue("Verne");
  await page.getByRole("link", { name: "Open book", exact: true }).click();
  await expect(page.locator(".full-reading-text")).toContainText(
    sectionText[0],
  );
  await expect(
    page.getByRole("button", { name: /Plan a project/ }),
  ).toHaveCount(0);
  await page.getByRole("button", { name: "Keep on my desk" }).click();
  await page.getByRole("button", { name: "Next section", exact: true }).click();
  await expect(page.locator(".full-reading-text")).toContainText(
    sectionText[1],
  );
  await page.getByRole("button", { name: "Notes", exact: true }).click();
  await page
    .getByLabel("My notes on this book")
    .fill("My question about the voyage.");
  await page.reload();
  await expect(page.getByLabel("Reading section")).toHaveValue("1");
  await page.getByRole("button", { name: "Notes", exact: true }).click();
  await expect(page.getByLabel("My notes on this book")).toHaveValue(
    "My question about the voyage.",
  );
  await accessible(page);
  await page.setViewportSize({ width: 390, height: 844 });
  await accessible(page);
  await page.goto("/#library?shelf=saved");
  await expect(
    page.getByRole("heading", { name: "No saved books yet" }),
  ).toHaveCount(0);
  await expect(page.locator(".catalog-summary")).toContainText(
    "1 selection saved",
  );
  await expect(
    page
      .locator(".other-reading")
      .getByRole("link", { name: new RegExp(metadata.title) }),
  ).toBeVisible();
  await page.goto("/#notebook");
  await expect(
    page.getByText("My question about the voyage.", { exact: true }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Return to my reading" }).click();
  await expect(page.getByLabel("Reading section")).toHaveValue("1");
  const saved = await page.evaluate(() =>
    localStorage.getItem("literacy-garden-v1")!,
  );
  expect(saved).toContain("My question about the voyage.");
  expect(saved).toContain(metadata.title);
  for (const text of sectionText) expect(saved).not.toContain(text);
  expect(requests.some((url) => url.includes("/texts/"))).toBe(false);
});

test("unavailable catalog and book editions offer recovery, and known age restrictions still apply", async ({
  page,
}) => {
  await seed(page, "Primer");
  await page.route("**/api/gutenberg/**", (route) =>
    route.fulfill({
      status: 502,
      json: { error: "The online library is unavailable. Try again shortly." },
    }),
  );
  await page.goto("/#catalog");
  await expect(
    page.getByText(/Choose a new book together with your reading partner/),
  ).toBeVisible();
  await page.getByLabel("Search Gutenberg").fill("Verne");
  await page.getByRole("button", { name: "Find a book", exact: true }).click();
  await expect(page.getByRole("alert")).toContainText("unavailable");
  await page.goto("/#reading/164");
  await expect(
    page.getByRole("heading", { name: "The book couldn’t be opened" }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Open this edition on Gutenberg" }),
  ).toHaveAttribute("href", metadata.source);
  await accessible(page);
  await page.goto("/#reading/84");
  await expect(
    page.getByRole("heading", { name: "Choose from your library" }),
  ).toBeVisible();
  await expect(page.locator(".book-reader")).toHaveCount(0);
});

test("unsupported formats and unknown rights link to the source without promising an in-app edition", async ({
  page,
}) => {
  await seed(page);
  await page.route("**/api/gutenberg/catalog*", (route) =>
    route.fulfill({
      json: {
        count: 1,
        page: 1,
        more: false,
        results: [{ ...metadata, copyright: null, readable: false }],
      },
    }),
  );
  await page.goto("/#catalog");
  await page.getByLabel("Search Gutenberg").fill("164");
  await page.getByRole("button", { name: "Find a book", exact: true }).click();
  await expect(
    page.getByRole("link", { name: "Open book", exact: true }),
  ).toHaveCount(0);
  await expect(
    page.getByRole("link", { name: "Available editions on Gutenberg" }),
  ).toHaveAttribute("href", metadata.source);
  await page.route("**/api/gutenberg/books/164", (route) =>
    route.fulfill({ json: metadata }),
  );
  await page.route("**/api/gutenberg/books/164/section*", (route) =>
    route.fulfill({
      status: 422,
      json: {
        error: "This edition has no plain-text version for this reader.",
      },
    }),
  );
  await page.goto("/#reading/164");
  await expect(page.getByRole("alert")).toContainText("no plain-text version");
  await expect(
    page.getByRole("link", { name: "Open the Gutenberg edition", exact: true }),
  ).toHaveAttribute("href", metadata.source);
  await accessible(page);
});

test("Primer instruction presents one step at a time and preserves practice when moving between steps", async ({
  page,
}) => {
  await seed(page, "Primer");
  const stage = stages.find((s) => s.id === "primer-vowels")!;
  await page.goto("/#stage/primer-vowels");
  await expect(page.locator(".one-direction")).toHaveText(stage.teach[0]);
  await expect(page.locator(".worked-example")).toHaveCount(0);
  await page.getByRole("button", { name: "Next step", exact: true }).click();
  await expect(page.locator(".one-direction")).toHaveText(stage.teach[1]);
  await page
    .getByRole("button", { name: "Previous step", exact: true })
    .click();
  await expect(page.locator(".one-direction")).toHaveText(stage.teach[0]);
  for (let i = 0; i < stage.teach.length - 1; i++)
    await page.getByRole("button", { name: "Next step", exact: true }).click();
  await page.getByRole("button", { name: "See an example" }).click();
  await expect(page.locator(".worked-example")).toBeVisible();
  await page.getByRole("button", { name: "Try it yourself" }).click();
  await page.getByLabel("Practice notes").fill("A saved practice note.");
  await page.reload();
  await page.getByRole("button", { name: "2 Practice", exact: true }).click();
  await expect(page.getByLabel("Practice notes")).toHaveValue(
    "A saved practice note.",
  );
  await page.setViewportSize({ width: 390, height: 844 });
  await accessible(page);
});
