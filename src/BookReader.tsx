import AnnotatedPassage from "./AnnotatedPassage";
import WritingField from "./WritingField";
import { useEffect, useState } from "react";
import { Button, Source } from "./ui";
import { Arrow } from "./art";
import {
  onlineGet,
  gutenbergId,
  gutenbergPage,
  type OnlineSection,
} from "./online-books";
import type { Book, State } from "./types";
type ReadableBook = Pick<Book, "id" | "title" | "author" | "source" | "genre">;
export default function BookReader({
  book,
  state,
  update,
}: {
  book: ReadableBook;
  state: State;
  update: (fn: (s: State) => State) => void;
}) {
  const record = state.reading?.[book.id] ?? {},
    fontSize = record.fontSize ?? (state.largeText ? 24 : 20),
    edition = gutenbergId(book.source),
    page = record.page ?? 0;
  const [section, setSection] = useState<OnlineSection | null>(null),
    [loading, setLoading] = useState(true),
    [error, setError] = useState("");
  const [notes, setNotes] = useState(false),
    [settings, setSettings] = useState(false),
    [finding, setFinding] = useState(false),
    [query, setQuery] = useState(""),
    [search, setSearch] = useState(""),
    [matches, setMatches] = useState<number[]>([]),
    [searching, setSearching] = useState(false),
    [searchError, setSearchError] = useState("");
  const [notice, setNotice] = useState(""),
    [noticeError, setNoticeError] = useState("");
  const verse = ["Poetry", "Plays"].includes(book.genre),
    format = verse ? "&verse=1" : "";
  const patch = (value: Partial<typeof record>) =>
    update((s) => ({
      ...s,
      reading: {
        ...s.reading,
        [book.id]: { ...s.reading?.[book.id], ...value },
      },
    }));
  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError("");
    onlineGet<OnlineSection>(
      `books/${edition}/section?index=${page}${format}`,
      controller.signal,
    )
      .then((result) => {
        setSection(result);
        if (result.index !== page) patch({ page: result.index });
      })
      .catch((e) => {
        if (e.name !== "AbortError") setError(e.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [edition, page, format]);
  const move = (index: number) => {
    patch({ page: Math.max(0, Math.min(index, (section?.count ?? 1) - 1)) });
    document
      .querySelector(".reader-toolbar")
      ?.scrollIntoView({ block: "start" });
  };
  const find = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setSearching(true);
    setSearchError("");
    try {
      const result = await onlineGet<{ matches: number[] }>(
        `books/${edition}/find?q=${encodeURIComponent(query.trim())}${format}`,
      );
      setMatches(result.matches);
      setSearch(query.trim());
      if (result.matches.length) move(result.matches[0]);
    } catch (e) {
      setSearchError((e as Error).message);
    } finally {
      setSearching(false);
    }
  };
  return (
    <section
      className={`book-reader online-reader ${notes ? "with-notes" : ""}`}
      aria-label={`Read ${book.title}`}
    >
      <div className="reader-intro">
        <p>
          Your place is saved. Open your notebook whenever an idea comes to you.
        </p>
      </div>
      <div className="reader-toolbar">
        <div className="reader-place">
          <span>
            {loading
              ? "Opening your page…"
              : section
                ? `Section ${section.index + 1} of ${section.count}`
                : "Online reading"}
          </span>
        </div>
        <div className="reader-tools">
          <button aria-expanded={finding} onClick={() => setFinding(!finding)}>
            Find
          </button>
          <button
            aria-expanded={settings}
            onClick={() => setSettings(!settings)}
          >
            Reading settings
          </button>
          <button aria-pressed={notes} onClick={() => setNotes(!notes)}>
            {notes ? "Close notes" : "Notes"}
          </button>
        </div>
      </div>
      {settings && (
        <div className="reader-settings">
          <label>
            Text size
            <select
              value={fontSize}
              onChange={(e) => patch({ fontSize: Number(e.target.value) })}
            >
              <option value={18}>Compact</option>
              <option value={20}>Comfortable</option>
              <option value={24}>Large</option>
              <option value={28}>Extra large</option>
            </select>
          </label>
          <label className="reader-spacing">
            <input
              type="checkbox"
              checked={record.spacious ?? false}
              onChange={(e) => patch({ spacious: e.target.checked })}
            />
            More line spacing
          </label>
          <p>
            Section numbers help save your place; they are not printed page
            numbers.
          </p>
        </div>
      )}
      {finding && (
        <form className="reader-find" onSubmit={find}>
          <label>
            Find in this book
            <input
              value={query}
              maxLength={160}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="A phrase, name, or chapter"
            />
          </label>
          <Button type="submit" secondary disabled={searching || !query.trim()}>
            {searching ? "Searching…" : "Find matches"}
          </Button>
        </form>
      )}
      {searchError && <p role="alert">{searchError}</p>}
      {search && (
        <div className="reader-search-results" role="status">
          <span>
            {matches.length
              ? `${matches.length} sections contain “${search}”`
              : `No sections contain “${search}”`}
          </span>
          {matches.length > 1 && (
            <Button
              secondary
              onClick={() => move(matches.find((i) => i > page) ?? matches[0])}
            >
              Next match
            </Button>
          )}
          <button
            className="plain-link"
            onClick={() => {
              setSearch("");
              setQuery("");
              setMatches([]);
            }}
          >
            Clear search
          </button>
        </div>
      )}
      <div className="reader-desk">
        <div className="reader-page">
          {error ? (
            <div className="reader-error" role="alert">
              <h3>This edition is unavailable</h3>
              <p>{error}</p>
              <Source href={gutenbergPage(book.source)}>
                Open the Gutenberg edition
              </Source>
            </div>
          ) : loading ? (
            <p className="reader-loading" role="status">
              Opening this section…
            </p>
          ) : (
            section && (
              <>
                <div className="reader-pagination">
                  <Button
                    secondary
                    disabled={section.index === 0}
                    onClick={() => move(page - 1)}
                  >
                    Previous section
                  </Button>
                  <label>
                    <span className="sr-only">Reading section</span>
                    <select
                      aria-label="Reading section"
                      value={section.index}
                      onChange={(e) => move(Number(e.target.value))}
                    >
                      {Array.from({ length: section.count }, (_, i) => (
                        <option value={i} key={i}>
                          {i + 1} of {section.count}
                        </option>
                      ))}
                    </select>
                  </label>
                  <Button
                    secondary
                    disabled={section.index === section.count - 1}
                    onClick={() => move(page + 1)}
                  >
                    Next section
                    <Arrow />
                  </Button>
                </div>
                <AnnotatedPassage
                  key={`${edition}:${page}:${verse}`}
                  sourceKey={`gutenberg:${edition}:${verse ? "verse" : "prose"}:${section.index}`}
                  text={section.text}
                  title={`${book.title} · Section ${section.index + 1}`}
                  source={book.source}
                  returnTo={
                    book.id.startsWith("pg-")
                      ? `#dashboard/reading/${edition}`
                      : `#dashboard/library/${book.id}?read=1`
                  }
                  target={{
                    reading: { bookId: book.id, section: section.index },
                  }}
                  search={search}
                  textClassName="full-reading-text"
                  textStyle={{
                    fontSize,
                    lineHeight: record.spacious ? 2.15 : 1.85,
                  }}
                />
                <div className="reader-bottom">
                  <span>
                    Place saved · Section {section.index + 1} of {section.count}
                  </span>
                  {section.index < section.count - 1 && (
                    <Button onClick={() => move(page + 1)}>
                      Continue reading
                      <Arrow />
                    </Button>
                  )}
                </div>
              </>
            )
          )}
        </div>
        {notes && (
          <aside className="reader-notes">
            <h3>Your notes</h3>
            <p>A question, a detail, a connection.</p>
            <WritingField
              storageKey={`reading:${book.id}`}
              label="My notes on this book"
              value={record.note ?? ""}
              rows={12}
              onChange={(value) => patch({ note: value })}
            />

            <span className="quiet-inline">
              Saved in your notebook on this device.
            </span>
          </aside>
        )}
      </div>
      <details
        className="reader-license"
        onToggle={(e) => {
          if (e.currentTarget.open && !notice && !noticeError)
            onlineGet<{ notice: string }>(`books/${edition}/notice`)
              .then((r) => setNotice(r.notice))
              .catch((e) => setNoticeError(e.message));
        }}
      >
        <summary>About this edition</summary>
        <p>
          {book.title}, {book.author}. Text loads online when you read. Only
          your place, settings, and notes are saved by the app; full books are
          not saved in browser storage.
        </p>
        <Source href={gutenbergPage(book.source)}>
          Original Gutenberg edition and illustrations
        </Source>
        {notice ? (
          <pre>{notice}</pre>
        ) : (
          <p>{noticeError || "Loading the original Gutenberg notice…"}</p>
        )}
      </details>
    </section>
  );
}
