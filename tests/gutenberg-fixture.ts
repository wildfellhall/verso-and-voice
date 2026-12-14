import type { Page } from "@playwright/test";
import { books } from "../src/books";
import { matchingSections } from "../src/reader";
export async function mockReading(page: Page) {
  await page.route("**/api/gutenberg/books/**", async (route) => {
    const url = new URL(route.request().url()),
      [, id, action] = url.pathname.match(/books\/(\d+)(?:\/(\w+))?/) ?? [];
    const book = books.find(
      (b) =>
        Number(b.source.match(/(?:epub|ebooks)\/(\d+)/)?.[1]) === Number(id),
    );
    if (!book) return route.continue();
    // Deterministic UI fixtures; source accuracy is checked independently.
    // Three distinct sections exercise navigation, search and saved places.
    const sections = [
      `${book.title}\n\n${book.excerpt}`,
      `Fixture section 2\n\n${book.excerpt}`,
      `Fixture section 3\n\n${book.excerpt}`,
    ];
    const metadata = {
      id: Number(id),
      title: book.title,
      author: book.author,
      subjects: [book.genre],
      languages: ["en"],
      copyright: false,
      readable: true,
      source: `https://www.gutenberg.org/ebooks/${id}`,
    };
    const index = Math.min(
      Number(url.searchParams.get("index") ?? 0),
      sections.length - 1,
    );
    const result =
      action === "section"
        ? {
            book: metadata,
            index,
            count: sections.length,
            text: sections[index],
            source: "https://gutenberg.pglaf.org/",
          }
        : action === "find"
          ? {
              matches: matchingSections(
                sections,
                url.searchParams.get("q") ?? "",
              ),
            }
          : action === "notice"
            ? {
                notice: "Original Gutenberg notice in fixture",
                source: metadata.source,
              }
            : metadata;
    await route.fulfill({
      json: result,
      headers: { "Cache-Control": "no-store" },
    });
  });
}
