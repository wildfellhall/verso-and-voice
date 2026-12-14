import { readFileSync } from "node:fs";
import type { Page } from "@playwright/test";
import { books } from "../src/books";
import { readingSections, matchingSections } from "../src/reader";
export async function mockReading(page: Page) {
  await page.route("**/api/gutenberg/books/**", async (route) => {
    const url = new URL(route.request().url()),
      [, id, action] = url.pathname.match(/books\/(\d+)(?:\/(\w+))?/) ?? [];
    const book = books.find((b) => b.source.includes(`/epub/${id}/`));
    if (!book) return route.continue();
    const raw = readFileSync(`research/gutenberg/${id}.txt`, "utf8"),
      sections = readingSections(raw, url.searchParams.get("verse") === "1");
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
