import { useEffect, useState } from "react";
import { books } from "./books";
import { onlineGet, gutenbergId, type OnlineBook } from "./online-books";
import { Button, Heading, Source, Empty } from "./ui";
import { Arrow } from "./art";
import BookReader from "./BookReader";
import type { State, Book } from "./types";
export const onlineReadingBook = (
  book: OnlineBook,
): Pick<Book, "id" | "title" | "author" | "source" | "genre"> => ({
  id: `pg-${book.id}`,
  title: book.title,
  author: book.author,
  source: book.source,
  genre: book.subjects.some((s) => /poetry|poems/i.test(s))
    ? "Poetry"
    : book.subjects.some((s) => /drama/i.test(s))
      ? "Plays"
      : "Novels",
});
type Props = { state: State; update: (fn: (s: State) => State) => void };
export function OnlineLibrary({ state }: Props) {
  const initial = new URLSearchParams(location.hash.split("?")[1]);
  const [query, setQuery] = useState(initial.get("search") ?? ""),
    [results, setResults] = useState<{
      count: number | null;
      page: number;
      more: boolean;
      results: OnlineBook[];
    } | null>(null),
    [term, setTerm] = useState(""),
    [loading, setLoading] = useState(false),
    [error, setError] = useState("");
  const search = async (page = 1, text = query.trim()) => {
    if (!text) return;
    history.replaceState(
      null,
      "",
      `#dashboard/catalog?${new URLSearchParams({ search: text, page: String(page) })}`,
    );
    setLoading(true);
    setError("");
    try {
      const result = await onlineGet<NonNullable<typeof results>>(
        `catalog?search=${encodeURIComponent(text)}&page=${page}`,
      );
      setResults(result);
      setTerm(text);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    if (query.trim())
      search(Math.max(1, Math.min(1000, Number(initial.get("page")) || 1)));
  }, []);
  const primer = (state.activeTrack ?? state.profile?.course) === "Primer";
  return (
    <div className="online-catalog">
      <a className="back-link" href="#dashboard/library">
        <Arrow back />
        Your library
      </a>
      <Heading title="Find another book">
        Search Project Gutenberg by title, author, book number, or book-page
        link.
      </Heading>
      <form
        className="catalog-search-form"
        onSubmit={(e) => {
          e.preventDefault();
          search();
        }}
      >
        <label>
          <span className="sr-only">Search Gutenberg</span>
          <input
            aria-label="Search Gutenberg"
            placeholder="A title, an author, or a Gutenberg link"
            maxLength={160}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <Button type="submit" disabled={loading || !query.trim()}>
          {loading ? "Searching…" : "Find a book"}
          <Arrow />
        </Button>
      </form>
      <p className="catalog-context">
        {primer
          ? "Choose a new book together with your reading partner. "
          : "The wider collection includes books for many ages. "}
        These selections do not all have a prepared project or an age review.
        Your course library keeps the reviewed selections together.
      </p>
      {error && (
        <p role="alert" className="gentle-note">
          {error}
        </p>
      )}
      {results && !loading && (
        <>
          <p role="status">
            {results.results.length} titles on page {results.page} for “{term}”
          </p>
          <div className="online-book-list">
            {results.results.map((book) => {
              const curated = books.find(
                  (b) => gutenbergId(b.source) === String(book.id),
                ),
                eligible =
                  !curated ||
                  !state.profile ||
                  curated.minGrade <= Math.max(1, state.profile.grade);
              return (
                <article key={book.id}>
                  <div>
                    <span className="online-book-number">
                      Gutenberg {book.id}
                    </span>
                    <h2>{book.title}</h2>
                    <p>{book.author}</p>
                    <span>
                      {curated
                        ? "Prepared reading guide"
                        : "Independent reading"}
                    </span>
                  </div>
                  {eligible &&
                  (book.discoveryOnly ||
                    (book.copyright === false && book.readable)) ? (
                    <a
                      className="button secondary"
                      href={
                        curated
                          ? `#dashboard/library/${curated.id}?read=1`
                          : `#dashboard/reading/${book.id}?catalog=${encodeURIComponent(new URLSearchParams({ search: term, page: String(results.page) }).toString())}`
                      }
                    >
                      Open book
                      <Arrow />
                    </a>
                  ) : (
                    <p>
                      {!eligible
                        ? "This selection is outside your current age range."
                        : "This edition is not available in this reader."}
                      {eligible && (
                        <Source href={book.source}>
                          Available editions on Gutenberg
                        </Source>
                      )}
                    </p>
                  )}
                </article>
              );
            })}
          </div>
          <div className="catalog-pagination">
            {results.page > 1 && (
              <Button secondary onClick={() => search(results.page - 1, term)}>
                <Arrow back />
                Previous results
              </Button>
            )}
            {results.more && (
              <Button secondary onClick={() => search(results.page + 1, term)}>
                More results
                <Arrow />
              </Button>
            )}
          </div>
          {!results.results.length && (
            <p>Try a shorter title or the author’s last name.</p>
          )}
        </>
      )}
      <p className="quiet-inline catalog-credit">
        Book records from{" "}
        <Source href="https://www.gutenberg.org/ebooks/offline_catalogs.html">
          Project Gutenberg’s catalog
        </Source>
        .
      </p>
    </div>
  );
}
export function OnlineReading({ id, state, update }: Props & { id: string }) {
  const catalog = new URLSearchParams(location.hash.split("?")[1]).get(
    "catalog",
  );
  const back = catalog
    ? `#dashboard/catalog?${new URLSearchParams(catalog)}`
    : "#dashboard/catalog";
  const known = books.find((b) => gutenbergId(b.source) === id),
    blocked =
      !!known &&
      !!state.profile &&
      known.minGrade > Math.max(1, state.profile.grade);
  const [book, setBook] = useState<OnlineBook | null>(
      state.externalBooks?.[id] ?? null,
    ),
    [error, setError] = useState("");
  useEffect(() => {
    if (blocked) return;
    const controller = new AbortController();
    onlineGet<OnlineBook>(`books/${id}`, controller.signal)
      .then((b) => {
        setBook(b);
        if (!known)
          update((s) => ({
            ...s,
            externalBooks: { ...s.externalBooks, [id]: b },
          }));
      })
      .catch((e) => {
        if (e.name !== "AbortError") setError(e.message);
      });
    return () => controller.abort();
  }, [id, blocked]);
  if (blocked)
    return (
      <Empty
        title="Choose from your library"
        action={
          <a className="button" href="#dashboard/library">
            Open library
          </a>
        }
      >
        This selection is outside your current age range.
      </Empty>
    );
  if (error)
    return (
      <Empty
        title="The book couldn’t be opened"
        action={
          <a className="button" href={back}>
            Find another book
          </a>
        }
      >
        {error}
        {/^[1-9]\d{0,6}$/.test(id) && (
          <Source href={`https://www.gutenberg.org/ebooks/${id}`}>
            Open this edition on Gutenberg
          </Source>
        )}
      </Empty>
    );
  if (!book) return <p role="status">Looking up the book…</p>;
  if (known)
    return (
      <Empty
        title={known.title}
        action={
          <a className="button" href={`#dashboard/library/${known.id}?read=1`}>
            Continue reading
          </a>
        }
      >
        This book has a place in your course library, with a prepared reading
        guide.
      </Empty>
    );
  const readingBook = onlineReadingBook(book),
    saved = state.savedBooks?.includes(readingBook.id) ?? false;
  return (
    <div className="online-book-page">
      <a className="back-link" href={back}>
        <Arrow back />
        Find a book
      </a>
      <div className="online-book-heading">
        <div>
          <p className="eyebrow">Independent reading</p>
          <h1>{book.title}</h1>
          <p>{book.author}</p>
        </div>
        <button
          className="save-book-button"
          aria-pressed={saved}
          onClick={() =>
            update((s) => ({
              ...s,
              savedBooks: s.savedBooks?.includes(readingBook.id)
                ? s.savedBooks.filter((id) => id !== readingBook.id)
                : [...(s.savedBooks ?? []), readingBook.id],
            }))
          }
        >
          {saved ? "On your desk" : "Keep on my desk"}
        </button>
      </div>
      <BookReader book={readingBook} state={state} update={update} />
    </div>
  );
}
