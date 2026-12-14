import { metadataFromRdf, searchFromOpds } from "./catalog.mjs";
import { readingSections, matchingSections } from "../src/reader.ts";

const MIRRORS = [
  "https://gutenberg.pglaf.org/cache/epub",
  "https://mirror.cs.odu.edu/gutenberg-epub",
];
export class BookServiceError extends Error {
  constructor(message, status = 502) {
    super(message);
    this.status = status;
  }
}
export function validId(value) {
  return /^[1-9]\d{0,6}$/.test(String(value));
}
// Memory only: no book text, catalog response, or search query is written to disk.
export function createBookService(
  fetcher = fetch,
  { ttl = 20 * 60 * 1000, maxBooks = 4 } = {},
) {
  const books = new Map(),
    metadata = new Map(),
    pending = new Map();
  async function get(url, limit = 12 * 1024 * 1024) {
    let r;
    try {
      r = await fetcher(url, {
        signal: AbortSignal.timeout(18000),
        redirect: "error",
        headers: { "User-Agent": "ChapterAndPencil-LocalReader/0.1" },
      });
    } catch {
      throw new BookServiceError(
        "The online library is unavailable. Try again shortly.",
      );
    }
    if (!r.ok)
      throw new BookServiceError(
        r.status === 404
          ? "That edition is unavailable."
          : "The online library could not answer this request.",
        r.status === 404 ? 404 : 502,
      );
    if (Number(r.headers.get("content-length")) > limit) {
      await r.body?.cancel();
      throw new BookServiceError(
        "This edition is too large for the online reader.",
        413,
      );
    }
    if (!r.body) return "";
    const reader = r.body.getReader();
    let size = 0;
    const chunks = [];
    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        size += value.length;
        if (size > limit)
          throw new BookServiceError(
            "This edition is too large for the online reader.",
            413,
          );
        chunks.push(value);
      }
    } catch (e) {
      await reader.cancel();
      throw e;
    }
    return Buffer.concat(chunks).toString("utf8");
  }
  async function meta(id) {
    if (!validId(id))
      throw new BookServiceError("Use a valid Gutenberg book number.", 400);
    const cached = metadata.get(String(id));
    if (cached && cached.until > Date.now()) return cached.value;
    let value;
    for (const mirror of MIRRORS) {
      try {
        value = metadataFromRdf(
          await get(`${mirror}/${id}/pg${id}.rdf`, 1024 * 1024),
          id,
        );
        break;
      } catch (error) {
        if (mirror === MIRRORS.at(-1)) throw error;
      }
    }
    metadata.set(String(id), { value, until: Date.now() + ttl });
    if (metadata.size > 100) metadata.delete(metadata.keys().next().value);
    return value;
  }
  async function text(id) {
    if (!validId(id))
      throw new BookServiceError("Use a valid Gutenberg book number.", 400);
    const key = String(id),
      cached = books.get(key);
    if (cached && cached.until > Date.now()) {
      books.delete(key);
      books.set(key, cached);
      return cached;
    }
    books.delete(key);
    if (pending.has(key)) return pending.get(key);
    const request = (async () => {
      const book = await meta(id);
      if (book.copyright !== false)
        throw new BookServiceError(
          "This edition is not listed as public domain in the US. Open its Gutenberg page for available options.",
          422,
        );
      if (!book.readable)
        throw new BookServiceError(
          "This edition has no plain-text version for this reader. Open its Gutenberg page for available formats.",
          422,
        );
      let raw, source, last;
      for (const mirror of MIRRORS) {
        try {
          source = `${mirror}/${id}/pg${id}.txt`;
          raw = await get(source);
          if (!/\*\*\*\s*START OF/i.test(raw) || !/\*\*\*\s*END OF/i.test(raw))
            throw new BookServiceError(
              "This text could not be verified as a complete Gutenberg edition.",
            );
          break;
        } catch (e) {
          last = e;
          raw = undefined;
          if (e.status === 413) throw e;
        }
      }
      if (!raw) throw last;
      const start = raw.search(/\*\*\*\s*START OF/i),
        end = raw.search(/\*\*\*\s*END OF/i);
      const entry = {
        book,
        source,
        prose: readingSections(raw),
        verse: readingSections(raw, true),
        notice: raw.slice(0, start).trim() + "\n\n" + raw.slice(end).trim(),
        until: Date.now() + ttl,
      };
      books.set(key, entry);
      while (books.size > maxBooks) books.delete(books.keys().next().value);
      return entry;
    })();
    pending.set(key, request);
    try {
      return await request;
    } finally {
      pending.delete(key);
    }
  }
  return {
    meta,
    async search(search, page = 1) {
      if (
        typeof search !== "string" ||
        !search.trim() ||
        search.length > 160 ||
        !Number.isInteger(page) ||
        page < 1 ||
        page > 1000
      )
        throw new BookServiceError(
          "Enter a title, author, or Gutenberg number.",
          400,
        );
      const q = search.trim(),
        link = q.match(
          /^https:\/\/(?:www\.)?gutenberg\.org\/ebooks\/([1-9]\d{0,6})\/?$/,
        );
      if (validId(q) || link) {
        const book = await meta(link ? link[1] : q);
        return { count: 1, page: 1, more: false, results: [book] };
      }
      if (q.includes("://"))
        throw new BookServiceError(
          "Use a Gutenberg book page, title, author, or number.",
          400,
        );
      const params = new URLSearchParams({
        query: q,
        start_index: String((page - 1) * 25 + 1),
      });
      return searchFromOpds(
        await get(
          `https://www.gutenberg.org/ebooks/search.opds/?${params}`,
          2 * 1024 * 1024,
        ),
        page,
      );
    },
    async section(id, index = 0, verse = false) {
      if (!Number.isInteger(index) || index < 0)
        throw new BookServiceError("Choose a valid reading section.", 400);
      const entry = await text(id),
        sections = verse ? entry.verse : entry.prose,
        actual = Math.min(index, sections.length - 1);
      return {
        book: entry.book,
        index: actual,
        count: sections.length,
        text: sections[actual],
        source: entry.source,
      };
    },
    async find(id, query, verse = false) {
      if (!query.trim() || query.length > 160)
        throw new BookServiceError("Enter a short phrase to find.", 400);
      const entry = await text(id);
      return {
        matches: matchingSections(verse ? entry.verse : entry.prose, query),
      };
    },
    async notice(id) {
      const entry = await text(id);
      return { notice: entry.notice, source: entry.source };
    },
    clear() {
      books.clear();
      metadata.clear();
    },
  };
}
export function gutenbergMiddleware(service = createBookService()) {
  return async (req, res, next) => {
    const url = new URL(req.url, "http://localhost");
    if (!url.pathname.startsWith("/api/gutenberg/")) return next();
    res.setHeader("Cache-Control", "no-store");
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.setHeader("X-Content-Type-Options", "nosniff");
    try {
      if (req.method !== "GET")
        throw new BookServiceError("Use GET for this resource.", 405);
      let value;
      if (url.pathname === "/api/gutenberg/catalog")
        value = await service.search(
          url.searchParams.get("search") ?? "",
          Number(url.searchParams.get("page") ?? 1),
        );
      else {
        const match = url.pathname.match(
          /^\/api\/gutenberg\/books\/([1-9]\d{0,6})(?:\/(section|find|notice))?$/,
        );
        if (!match) throw new BookServiceError("Book resource not found.", 404);
        const [, id, action] = match,
          verse = url.searchParams.get("verse") === "1";
        value =
          action === "section"
            ? await service.section(
                id,
                Number(url.searchParams.get("index") ?? 0),
                verse,
              )
            : action === "find"
              ? await service.find(id, url.searchParams.get("q") ?? "", verse)
              : action === "notice"
                ? await service.notice(id)
                : await service.meta(id);
      }
      res.end(JSON.stringify(value));
    } catch (e) {
      res.statusCode = e instanceof BookServiceError ? e.status : 502;
      res.end(
        JSON.stringify({
          error:
            e instanceof BookServiceError
              ? e.message
              : "The online library is unavailable. Please try again.",
        }),
      );
    }
  };
}
export function gutenbergPlugin() {
  return {
    name: "gutenberg-on-demand",
    configureServer(server) {
      server.middlewares.use(gutenbergMiddleware());
    },
    configurePreviewServer(server) {
      server.middlewares.use(gutenbergMiddleware());
    },
  };
}
