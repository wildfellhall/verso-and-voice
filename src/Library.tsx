import AnnotatedPassage from "./AnnotatedPassage";
import { useState } from "react";
import { books, genres } from "./books";
import { Arrow } from "./art";
import BookCover from "./BookCover";
import BookReader from "./BookReader";
import { Button, Heading, Source, Empty } from "./ui";
import { dateKey } from "./logic";
import {
  plansFor,
  planWithDirection,
  suggestedDates,
  validDate,
  validSchedule,
} from "./project-plans";
import {
  specificInterests,
  topicsFor,
  matchedInterests,
  recommendationScore,
  readingSkills,
  skillsFor,
} from "./interests";
import { stages } from "./curriculum";
import type { Book, BookPlan, Project, State, View } from "./types";
type Props = {
  state: State;
  update: (fn: (s: State) => State) => void;
  go: (view: View, id?: string) => void;
  filter?: string;
  start: () => void;
};
export default function Library(props: Props) {
  const { state, filter } = props,
    params = new URLSearchParams(location.hash.split("?")[1]);
  const [search, setSearch] = useState(params.get("q") ?? ""),
    [genre, setGenre] = useState(params.get("genre") ?? "All genres"),
    [course, setCourse] = useState(
      params.get("course") ??
        (["Reader", "Cultivator"].includes(filter ?? "")
          ? filter!
          : "All courses"),
    );
  const [topic, setTopic] = useState(params.get("topic") ?? ""),
    [skill, setSkill] = useState(params.get("skill") ?? ""),
    [shelf, setShelf] = useState(params.get("shelf") ?? "all"),
    [sort, setSort] = useState(params.get("sort") ?? "recommended"),
    [visible, setVisible] = useState(Number(params.get("show")) || 24);
  const filters = {
    q: search,
    genre,
    course,
    topic,
    skill,
    shelf,
    sort,
    show: String(visible),
  };
  const query = (values = filters) => {
    const p = new URLSearchParams();
    const defaults: Record<string, string> = {
      genre: "All genres",
      course: "All courses",
      shelf: "all",
      sort: "recommended",
    };
    for (const [key, value] of Object.entries(values)) {
      if (
        value &&
        value !== defaults[key] &&
        !(key === "show" && Number(value) <= 24)
      )
        p.set(key, value);
    }
    return p.size ? "?" + p : "";
  };
  const change = (key: keyof typeof filters, value: string) => {
    const values = {
      ...filters,
      [key]: value,
      show: key === "show" ? value : "24",
    };
    setSearch(values.q);
    setGenre(values.genre);
    setCourse(values.course);
    setTopic(values.topic);
    setSkill(values.skill);
    setShelf(values.shelf);
    setSort(values.sort);
    setVisible(Number(values.show));
    history.replaceState(null, "", "#dashboard/library" + query(values));
  };
  const browseTopic = (value: string) => {
    setSearch("");
    setGenre("All genres");
    setCourse("All courses");
    setSkill("");
    setShelf("all");
    setSort("recommended");
    setVisible(24);
    setTopic(topic === value ? "" : value);
    history.replaceState(
      null,
      "",
      topic === value
        ? "#dashboard/library"
        : `#dashboard/library?topic=${encodeURIComponent(value)}`,
    );
  };
  const reset = () => {
    setSearch("");
    setGenre("All genres");
    setCourse("All courses");
    setTopic("");
    setSkill("");
    setShelf("all");
    setSort("recommended");
    setVisible(24);
    history.replaceState(null, "", "#dashboard/library");
  };
  const eligible = books.filter(
    (b) => !state.profile || b.minGrade <= Math.max(1, state.profile.grade),
  );
  const selected = eligible.find((b) => b.id === filter);
  if (selected)
    return (
      <BookDetail
        key={selected.id}
        {...props}
        book={selected}
        back={"#dashboard/library" + query()}
      />
    );
  const list = eligible
    .filter(
      (b) =>
        (genre === "All genres" || b.genre === genre) &&
        (course === "All courses" || b.course === course) &&
        (!topic || topicsFor(b).includes(topic)) &&
        (!skill || skillsFor(b).includes(skill)) &&
        (shelf !== "saved" || state.savedBooks?.includes(b.id)) &&
        (shelf !== "recommended" ||
          !state.profile ||
          recommendationScore(b, state.profile) > 0) &&
        `${b.title} ${b.author} ${b.description} ${topicsFor(b).join(" ")} ${b.interests.join(" ")}`
          .toLowerCase()
          .includes(search.trim().toLowerCase()),
    )
    .sort((a, b) =>
      sort === "title"
        ? a.title.localeCompare(b.title)
        : sort === "author"
          ? a.author.localeCompare(b.author)
          : recommendationScore(b, state.profile) -
              recommendationScore(a, state.profile) || a.minGrade - b.minGrade,
    );
  const independent =
    shelf === "saved" &&
    genre === "All genres" &&
    course === "All courses" &&
    !topic &&
    !skill
      ? Object.values(state.externalBooks ?? {})
          .filter(
            (b) =>
              state.savedBooks?.includes(`pg-${b.id}`) &&
              `${b.title} ${b.author}`
                .toLowerCase()
                .includes(search.trim().toLowerCase()),
          )
          .sort((a, b) =>
            sort === "author"
              ? a.author.localeCompare(b.author)
              : a.title.localeCompare(b.title),
          )
      : [];
  const selectionCount = list.length + independent.length;
  return (
    <>
      <div className="library-heading">
        <Heading title="Library">
          Find a book for your interests, your next skill, or a project of your
          own.
        </Heading>
        <a className="catalog-entry plain-link" href="#dashboard/catalog">
          Find another Gutenberg book
          <Arrow />
        </a>
      </div>
      {filter && !["Reader", "Cultivator"].includes(filter) && (
        <p className="gentle-note" role="status">
          That selection is outside your current age range or is unavailable.
          Explore the books below.
        </p>
      )}
      <div className="library-shelves" aria-label="Library shelves">
        {[
          ["all", "All books"],
          ["recommended", "For you"],
          ["saved", "Saved books"],
        ].map(([value, label]) => (
          <button
            key={value}
            aria-pressed={shelf === value}
            onClick={() => change("shelf", value)}
          >
            {label}
            {value === "saved" ? ` (${state.savedBooks?.length ?? 0})` : ""}
          </button>
        ))}
      </div>
      {shelf === "recommended" && (
        <p className="recommendation-note">
          {state.profile ? (
            <>
              Suggestions use your chosen topics and course.{" "}
              <a href="#dashboard/settings">Refine your interests</a>.
            </>
          ) : (
            <>
              Choose interests in the{" "}
              <a href="#dashboard/onboarding">starting survey</a> for personal
              recommendations. You can browse every book here first.
            </>
          )}
        </p>
      )}
      <div className="catalog-controls">
        <label>
          Search the library
          <input
            type="search"
            aria-label="Search books"
            placeholder="Title, author, or topic"
            value={search}
            onChange={(e) => change("q", e.target.value)}
          />
        </label>
        <label>
          Genre
          <select
            aria-label="Choose a genre"
            value={genre}
            onChange={(e) => change("genre", e.target.value)}
          >
            <option>All genres</option>
            {genres.map((g) => (
              <option key={g}>{g}</option>
            ))}
          </select>
        </label>
        <label>
          Course
          <select
            value={course}
            onChange={(e) => change("course", e.target.value)}
          >
            <option>All courses</option>
            <option>Reader</option>
            <option>Cultivator</option>
          </select>
        </label>
      </div>
      <details className="library-refine" open={!!topic || !!skill}>
        <summary>
          Filter by interest or skill
          {topic || skill ? " · Filters applied" : ""}
        </summary>
        {shelf !== "saved" && (
          <div
            className="library-discovery"
            aria-label="Explore literary themes"
          >
            {[
              ["Philosophy", "Philosophy & ethics"],
              ["Politics & power", "Power & authority"],
              ["Satire & irony", "Satire & irony"],
              ["Gothic & suspense", "Gothic & suspense"],
            ]
              .filter(([, value]) =>
                eligible.some((book) => topicsFor(book).includes(value)),
              )
              .map(([label, value]) => (
                <button
                  key={value}
                  aria-pressed={topic === value}
                  onClick={() => browseTopic(value)}
                >
                  {label}
                </button>
              ))}
          </div>
        )}
        <div>
          <label>
            Specific interest
            <select
              aria-label="Specific interest"
              value={topic}
              onChange={(e) => change("topic", e.target.value)}
            >
              <option value="">All interests</option>
              {specificInterests.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
          <label>
            Reading focus
            <select
              aria-label="Reading focus"
              value={skill}
              onChange={(e) => change("skill", e.target.value)}
            >
              <option value="">All skills</option>
              {readingSkills.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          <label>
            Sort books
            <select
              aria-label="Sort books"
              value={sort}
              onChange={(e) => change("sort", e.target.value)}
            >
              <option value="recommended">Recommended</option>
              <option value="title">Title</option>
              <option value="author">Author</option>
            </select>
          </label>
        </div>
      </details>
      <div className="catalog-summary">
        <p role="status">
          {selectionCount} {selectionCount === 1 ? "selection" : "selections"}
          {shelf === "saved"
            ? " saved"
            : state.profile
              ? " for your age range"
              : " to explore"}
        </p>
        {(search ||
          topic ||
          skill ||
          genre !== "All genres" ||
          course !== "All courses") && (
          <button className="plain-link" onClick={reset}>
            Clear filters
          </button>
        )}
      </div>
      {list.length ? (
        <>
          <h2 className="sr-only">Book selections</h2>
          <div className="book-grid">
            {list.slice(0, visible).map((b) => (
              <a
                className="book-card"
                href={`#dashboard/library/${b.id}${query()}`}
                key={b.id}
              >
                <BookCover book={b} />
                <div className="book-card-caption">
                  <div>
                    <strong>{b.title}</strong>
                    <span>
                      {b.genre} · {b.course}
                    </span>
                    {shelf === "recommended" &&
                      matchedInterests(b, state.profile).length > 0 && (
                        <span className="book-match">
                          For your interest in{" "}
                          {matchedInterests(b, state.profile)
                            .slice(0, 2)
                            .join(" & ")}
                        </span>
                      )}
                  </div>
                  <Arrow />
                </div>
              </a>
            ))}
          </div>
          <div className="catalog-more">
            {visible < list.length && (
              <Button
                secondary
                onClick={() => change("show", String(visible + 24))}
              >
                Show {Math.min(24, list.length - visible)} more books
              </Button>
            )}
            <span>
              {Math.min(visible, list.length)} of {list.length} shown
            </span>
          </div>
        </>
      ) : !independent.length ? (
        <Empty
          title={
            shelf === "saved" && !state.savedBooks?.length
              ? "No saved books yet"
              : "No matching books"
          }
          action={
            <Button secondary onClick={reset}>
              Show my books
            </Button>
          }
        >
          {shelf === "saved"
            ? "Open a book and choose Save book to keep it on this shelf."
            : "Try another title, author, topic, or reading focus."}
        </Empty>
      ) : null}
      {independent.length > 0 && (
        <section className="other-reading">
          <h2>Independent reading</h2>
          {independent.map((b) => (
            <a key={b.id} href={`#dashboard/reading/${b.id}`}>
              <strong>{b.title}</strong>
              <span>{b.author}</span>
              <Arrow />
            </a>
          ))}
        </section>
      )}
      <p className="quiet-note">
        Texts from Project Gutenberg, with full-text reading, notes, and
        book-specific projects. Age suggestions are editorial guides, not
        measured reading levels.
      </p>
    </>
  );
}
function BookDetail({
  book,
  back,
  state,
  update,
  go,
  start,
}: Props & { book: Book; back: string }) {
  const saved =
    state.pendingPlan?.bookId === book.id ? state.pendingPlan : undefined;
  const plans = plansFor(book);
  const [tab, setTab] = useState(
    saved ||
      new URLSearchParams(location.hash.split("?")[1]).get("plan") === "1"
      ? "plan"
      : new URLSearchParams(location.hash.split("?")[1]).get("read") === "1"
        ? "reader"
        : "preview",
  );
  const selectTab = (next: string) => {
    setTab(next);
    const query = new URLSearchParams(location.hash.split("?")[1]);
    if (next === "plan") query.set("plan", "1");
    else query.delete("plan");
    if (next === "reader") query.set("read", "1");
    else query.delete("read");
    history.replaceState(
      null,
      "",
      `${location.hash.split("?")[0]}${query.size ? `?${query}` : ""}`,
    );
  };
  const [mode, setMode] = useState<"unit" | "passage">(saved?.mode ?? "unit");
  const plan = plans.find((p) => p.mode === mode)!;
  const [startDate, setStartDate] = useState(saved?.startDate ?? dateKey());
  const [dates, setDates] = useState(
    saved?.dates ?? suggestedDates(plan, dateKey()),
  );
  const defaults = (p: BookPlan) =>
    p.sessions.map((s) =>
      s.projectPreparation
        ? "2"
        : state.profile?.interests.some((i) =>
              [
                "Art & making",
                "Art & drawing",
                "Storytelling",
                "Theater & dialogue",
              ].includes(i),
            )
          ? String(
              Math.max(
                0,
                s.activities.findIndex((a) =>
                  ["Create and explain", "Creative response"].includes(a.title),
                ),
              ),
            )
          : "0",
    );
  const [activities, setActivities] = useState(
    saved?.activities ?? defaults(plan),
  );
  const finalIndex = plan.sessions.length - 2;
  const finalChoice = Number(activities[finalIndex] ?? 0);
  const directedPlan = planWithDirection(plan, finalChoice, book.minGrade <= 2);
  const finalSession = plan.sessions[finalIndex];
  const [error, setError] = useState("");
  const switchMode = (next: "unit" | "passage") => {
    if (next === mode) return;
    const p = plans.find((x) => x.mode === next)!;
    setMode(next);
    setDates(suggestedDates(p, validDate(startDate) ? startDate : dateKey()));
    setActivities(defaults(p));
    setError("");
  };
  const save = () => {
    if (!validSchedule(dates, plan.sessions.length)) {
      setError(
        "Choose a valid date for every session, in reading order. Sessions may share a date.",
      );
      return;
    }
    if (!state.diagnosed) {
      update((s) => ({
        ...s,
        pendingPlan: { bookId: book.id, mode, startDate, dates, activities },
      }));
      start();
      return;
    }
    const project: Project = {
      id: crypto.randomUUID(),
      bookId: book.id,
      format: "curated",
      plan: directedPlan,
      sessionDates: dates,
      activities,
      start: dates[0],
      pace: 1,
      phase: 0,
      responses: {},
      reflections: {},
      completed: [],
    };
    update((s) => ({
      ...s,
      pendingPlan: undefined,
      projects: [...s.projects, project],
    }));
    go("project", project.id);
  };
  return (
    <>
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <a href={back}>Library</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{book.title}</span>
      </nav>
      {state.projects.some(
        (p) =>
          p.id ===
            new URLSearchParams(location.hash.split("?")[1]).get("project") &&
          p.bookId === book.id,
      ) && (
        <a
          className="return-to-project plain-link"
          href={`#dashboard/project/${new URLSearchParams(location.hash.split("?")[1]).get("project")}`}
        >
          Return to my project
          <Arrow />
        </a>
      )}
      <div
        className={`book-detail-top curated-book-top ${tab === "reader" ? "reading-mode" : tab === "plan" ? "planning-mode" : ""}`}
      >
        <BookCover book={book} />
        <div>
          <p className="eyebrow">
            {book.genre} · {book.course}
          </p>
          <h1>{book.title}</h1>
          <p className="book-author">
            {book.author} · {book.year}
          </p>
          <p>{book.description}</p>
          <Source href={book.source}>Read on Project Gutenberg</Source>
          <button
            className="save-book-button"
            aria-pressed={state.savedBooks?.includes(book.id) ?? false}
            onClick={() =>
              update((s) => ({
                ...s,
                savedBooks: s.savedBooks?.includes(book.id)
                  ? s.savedBooks.filter((id) => id !== book.id)
                  : [...(s.savedBooks ?? []), book.id],
              }))
            }
          >
            {state.savedBooks?.includes(book.id) ? "Book saved" : "Save book"}
          </button>
          <details className="support">
            <summary>Reading context</summary>
            <p>{book.note}</p>
            <p>
              Read with an adult when helpful. Whole-book themes can be more
              demanding than the preview.
            </p>
          </details>
        </div>
      </div>
      <div
        className="detail-tabs"
        role="tablist"
        aria-label="Explore this book"
        onKeyDown={(e) => {
          if (["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) {
            e.preventDefault();
            const tabs = ["preview", "plan", "reader"];
            const next =
              e.key === "Home"
                ? "preview"
                : e.key === "End"
                  ? "reader"
                  : tabs[
                      (tabs.indexOf(tab) + (e.key === "ArrowRight" ? 1 : 2)) % 3
                    ];
            selectTab(next);
            document.getElementById(`${next}-tab`)?.focus();
          }
        }}
      >
        <button
          id="preview-tab"
          role="tab"
          aria-selected={tab === "preview"}
          tabIndex={tab === "preview" ? 0 : -1}
          aria-controls="book-preview-panel"
          onClick={() => selectTab("preview")}
        >
          Read a sample
        </button>
        <button
          id="plan-tab"
          role="tab"
          aria-selected={tab === "plan"}
          tabIndex={tab === "plan" ? 0 : -1}
          aria-controls="book-plan-panel"
          onClick={() => selectTab("plan")}
        >
          Plan a project
        </button>
        <button
          id="reader-tab"
          role="tab"
          aria-selected={tab === "reader"}
          tabIndex={tab === "reader" ? 0 : -1}
          aria-controls="book-reader-panel"
          onClick={() => selectTab("reader")}
        >
          Read the book
        </button>
      </div>
      <section
        id="book-reader-panel"
        role="tabpanel"
        aria-labelledby="reader-tab"
        hidden={tab !== "reader"}
      >
        {tab === "reader" && (
          <BookReader book={book} state={state} update={update} />
        )}
      </section>
      <section
        id="book-preview-panel"
        role="tabpanel"
        aria-labelledby="preview-tab"
        hidden={tab !== "preview"}
      >
        <div className="book-preview">
          <div className="preview-reading">
            <h2>Read a little</h2>
            <p className="passage-location">{book.location}</p>
            <AnnotatedPassage
              sourceKey={`excerpt:${book.id}`}
              text={book.excerpt}
              title={book.title}
              source={book.source}
              returnTo={`#dashboard/library/${book.id}`}
            />

            <Source href={book.source}>Source: Project Gutenberg</Source>
          </div>
          <aside className="preview-question">
            <h3>What do you notice?</h3>
            <p>{book.question}</p>
            <Button secondary onClick={() => setTab("plan")}>
              Explore this book’s projects
              <Arrow />
            </Button>
          </aside>
        </div>
      </section>
      <section
        id="book-plan-panel"
        role="tabpanel"
        aria-labelledby="plan-tab"
        hidden={tab !== "plan"}
      >
        <div className="plan-heading">
          <h2>{plans[0].title}</h2>
          <p>
            Choose what you want to make. We’ll guide you through the reading,
            drafting, and revision, one session at a time.
          </p>
        </div>
        <div className="plan-modes" aria-label="Project scope">
          {plans.map((p) => (
            <button
              key={p.mode}
              aria-pressed={p.mode === mode}
              onClick={() => switchMode(p.mode)}
            >
              <strong>
                {p.mode === "unit" ? "Reading unit" : "Passage project"}
              </strong>
              <span>
                {p.scope}
                {p.mode === "unit" ? ` · ${p.sessions.length} sessions` : ""}
              </span>
            </button>
          ))}
        </div>
        <fieldset className="project-directions">
          <legend>
            {mode === "unit"
              ? "What will you make?"
              : "Choose your passage response"}
          </legend>
          <div className="project-direction-options">
            {finalSession.activities.map((activity, i) => (
              <label key={i} className={finalChoice === i ? "chosen" : ""}>
                <input
                  type="radio"
                  name="project-direction"
                  value={i}
                  checked={finalChoice === i}
                  onChange={() =>
                    setActivities((a) =>
                      a.map((value, n) =>
                        n === finalIndex ? String(i) : value,
                      ),
                    )
                  }
                />
                <span>
                  <strong>{activity.title}</strong>
                  {activity.audience && (
                    <span>
                      For{" "}
                      {activity.audience.charAt(0).toLowerCase() +
                        activity.audience.slice(1)}
                    </span>
                  )}
                </span>
              </label>
            ))}
          </div>
          <p className="project-direction-brief">
            {finalSession.activities[finalChoice]?.prompt}
          </p>
        </fieldset>
        <div className="project-first-step">
          <span>Begin here</span>
          <h3>{plan.sessions[0].title}</h3>
          <p>{plan.sessions[0].reading}</p>
        </div>
        <div className="plan-start">
          <label>
            Start reading on
            <input
              type="date"
              value={startDate}
              onChange={(e) => {
                setStartDate(e.target.value);
                if (validDate(e.target.value))
                  setDates(suggestedDates(plan, e.target.value));
              }}
            />
          </label>
          <p>
            Suggested dates reflect this plan’s reading load. Change any session
            date below; changing the start date restores the suggested spacing.
          </p>
        </div>
        <details className="overview-disclosure project-plan-details">
          <summary>
            Adjust the reading plan & dates · {plan.sessions.length} sessions
          </summary>
          <ol className="curated-timeline">
            {directedPlan.sessions.map((session, i) => (
              <li key={`${mode}-${i}`}>
                <div className="timeline-number" aria-hidden="true">
                  {i + 1}
                </div>
                <div className="timeline-content">
                  <h3>{session.title}</h3>
                  <p className="reading-assignment">{session.reading}</p>
                  <details className="session-choice" open={i === 0}>
                    <summary>
                      Choose an activity · {session.activities.length} options
                    </summary>
                    <label>
                      <span className="sr-only">
                        Activity for {session.title}
                      </span>
                      <select
                        value={activities[i] ?? "0"}
                        onChange={(e) =>
                          setActivities((a) =>
                            a.map((v, n) => (n === i ? e.target.value : v)),
                          )
                        }
                      >
                        {session.activities.map((a, n) => (
                          <option key={n} value={n}>
                            {a.title}
                          </option>
                        ))}
                      </select>
                    </label>
                    <p>
                      {session.activities[Number(activities[i] ?? 0)]?.prompt}
                    </p>
                  </details>
                </div>
                <label className="timeline-date">
                  <span>Complete by</span>
                  <input
                    type="date"
                    aria-label={`Date for ${session.title}`}
                    value={dates[i] ?? ""}
                    onChange={(e) =>
                      setDates((d) =>
                        d.map((v, n) => (n === i ? e.target.value : v)),
                      )
                    }
                  />
                </label>
              </li>
            ))}
          </ol>
        </details>
        {error && (
          <p role="alert" className="form-error">
            {error}
          </p>
        )}
        <div className="plan-submit">
          <Button onClick={save}>
            {state.diagnosed
              ? "Save project & begin"
              : "Save plan & start check-in"}
            <Arrow />
          </Button>
          {!state.diagnosed && (
            <p>
              Your choices will be kept while you complete the starting
              check-in.
            </p>
          )}
        </div>
      </section>
      {stages.some((stage) => stage.books.includes(book.id)) && (
        <details className="book-curriculum-connections">
          <summary>Skills to practice with this book</summary>
          <div>
            {stages
              .filter((stage) => stage.books.includes(book.id))
              .map((stage) => (
                <a key={stage.id} href={`#dashboard/stage/${stage.id}`}>
                  <strong>{stage.title}</strong>
                  <span>{stage.goal}</span>
                </a>
              ))}
          </div>
        </details>
      )}
      <a className="back-link" href={back}>
        <Arrow back />
        Back to the books
      </a>
    </>
  );
}
