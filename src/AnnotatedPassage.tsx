import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import {
  anchorRange,
  passageSegments,
  phraseRanges,
  type Annotation,
  type AnnotationKind,
  type AnnotationTarget,
} from "./annotation-tools";
import { useStudyTools } from "./StudyTools";
const kindNames: Record<AnnotationKind, string> = {
  highlight: "Highlight",
  margin: "Margin note",
  sticky: "Sticky note",
  callout: "Callout",
};
type Selection = { start: number; end: number; quote: string };
export default function AnnotatedPassage({
  sourceKey,
  text,
  title,
  source,
  returnTo,
  target,
  search,
  textClassName = "",
  textStyle,
}: {
  sourceKey: string;
  text: string;
  title: string;
  source: string;
  returnTo: string;
  target?: AnnotationTarget;
  search?: string;
  textClassName?: string;
  textStyle?: CSSProperties;
}) {
  const { state, update } = useStudyTools();
  const items = state.annotations?.[sourceKey]?.items ?? [];
  const root = useRef<HTMLQuoteElement>(null);
  const [selected, setSelected] = useState<Selection | null>(null);
  const [phrase, setPhrase] = useState("");
  const [draft, setLocalDraft] = useState<Annotation | null>(
    state.annotationDrafts?.[sourceKey] ?? null,
  );
  const setDraft = (value: Annotation | null) => {
    setLocalDraft(value);
    update((s) => ({
      ...s,
      annotations: {
        ...s.annotations,
        [sourceKey]: {
          title,
          source,
          returnTo,
          target,
          items: s.annotations?.[sourceKey]?.items ?? [],
        },
      },
      annotationDrafts: value
        ? { ...s.annotationDrafts, [sourceKey]: value }
        : Object.fromEntries(
            Object.entries(s.annotationDrafts ?? {}).filter(
              ([key]) => key !== sourceKey,
            ),
          ),
    }));
  };
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [removed, setRemoved] = useState<Annotation | null>(null);
  const noteInput = useRef<HTMLTextAreaElement>(null);
  const helpId = useId();
  useEffect(() => {
    setSelected(null);
    setLocalDraft(state.annotationDrafts?.[sourceKey] ?? null);
    setPhrase("");
    setOpen(false);
    setMessage("");
    setRemoved(null);
  }, [sourceKey, text]);
  useEffect(() => {
    const capture = () => {
      const selection = window.getSelection();
      if (!root.current || !selection?.rangeCount || selection.isCollapsed)
        return;
      const range = selection.getRangeAt(0);
      if (
        !root.current.contains(range.startContainer) ||
        !root.current.contains(range.endContainer)
      )
        return;
      const before = range.cloneRange();
      before.selectNodeContents(root.current);
      before.setEnd(range.startContainer, range.startOffset);
      const start = before.toString().length,
        quote = range.toString();
      if (quote.length > 1600) {
        setSelected(null);
        setMessage("Choose a shorter phrase to annotate.");
        return;
      }
      if (quote.trim() && text.slice(start, start + quote.length) === quote) {
        setSelected({ start, end: start + quote.length, quote });
        setMessage("");
      }
    };
    document.addEventListener("selectionchange", capture);
    return () => document.removeEventListener("selectionchange", capture);
  }, [sourceKey, text]);
  useEffect(() => {
    if (draft) noteInput.current?.focus();
  }, [draft?.id]);
  const change = (fn: (items: Annotation[]) => Annotation[]) =>
    update((s) => ({
      ...s,
      annotations: {
        ...s.annotations,
        [sourceKey]: {
          title,
          source,
          returnTo,
          target,
          items: fn(s.annotations?.[sourceKey]?.items ?? []),
        },
      },
    }));
  const create = (kind: AnnotationKind): Annotation => ({
    id: crypto.randomUUID(),
    kind,
    ...(selected ?? { start: 0, end: 0, quote: "" }),
    prefix: selected
      ? text.slice(Math.max(0, selected.start - 32), selected.start)
      : "",
    suffix: selected ? text.slice(selected.end, selected.end + 32) : "",
    note: "",
  });
  const save = (item: Annotation) => {
    change((all) => [...all.filter((a) => a.id !== item.id), item]);
    setDraft(null);
    setSelected(null);
    window.getSelection()?.removeAllRanges();
    setOpen(true);
    setMessage(`${kindNames[item.kind]} saved.`);
  };
  const addHighlight = () => {
    if (!selected) return;
    if (
      items.some(
        (a) =>
          a.kind === "highlight" &&
          a.start === selected.start &&
          a.end === selected.end &&
          a.quote === selected.quote,
      )
    ) {
      setMessage("This phrase is already highlighted.");
      return;
    }
    save(create("highlight"));
  };
  const ranges = phrase.length <= 1600 ? phraseRanges(text, phrase) : [];
  return (
    <section
      className="annotated-passage"
      aria-label={`Annotations for ${title}`}
    >
      <div
        className="annotation-toolbar"
        role="group"
        aria-label="Passage tools"
      >
        <button
          type="button"
          disabled={!selected || !!draft}
          onMouseDown={(e) => e.preventDefault()}
          onClick={addHighlight}
        >
          Highlight
        </button>
        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          disabled={!!draft}
          onClick={() => setDraft(create(selected ? "margin" : "sticky"))}
        >
          Add note
        </button>
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          Passage notes{items.length ? ` (${items.length})` : ""}
        </button>
      </div>
      <p className="annotation-help" id={helpId}>
        Select a phrase to highlight or annotate it.
      </p>
      {draft && (
        <div className={`annotation-draft annotation-${draft.kind}`}>
          <label>
            Note type
            <select
              value={draft.kind}
              onChange={(e) =>
                setDraft({ ...draft, kind: e.target.value as AnnotationKind })
              }
            >
              <option value="margin" disabled={!draft.quote}>
                Margin note
              </option>
              <option value="sticky">Sticky note</option>
              <option value="callout" disabled={!draft.quote}>
                Callout
              </option>
              {draft.kind === "highlight" && (
                <option value="highlight">Highlight</option>
              )}
            </select>
          </label>
          {draft.quote && <q>{draft.quote}</q>}
          <label>
            Your note
            <textarea
              ref={noteInput}
              aria-label="Your note"
              rows={3}
              value={draft.note}
              onChange={(e) => setDraft({ ...draft, note: e.target.value })}
            />
          </label>
          <div className="annotation-actions">
            <button
              type="button"
              disabled={!draft.note.trim() && draft.kind !== "highlight"}
              onClick={() => save(draft)}
            >
              Save note
            </button>
            <button type="button" onClick={() => setDraft(null)}>
              Cancel
            </button>
          </div>
        </div>
      )}
      {open && (
        <div
          className="annotation-notes"
          role="region"
          aria-label="Saved passage notes"
          tabIndex={0}
        >
          {!items.length && (
            <p>
              No notes yet. Add a sticky note for an overall idea, or select a
              phrase for a margin note or callout.
            </p>
          )}
          {items.map((item) => (
            <article
              key={item.id}
              className={`annotation-card annotation-${item.kind}`}
            >
              <span className="annotation-kind">{kindNames[item.kind]}</span>
              {item.quote && <q>{item.quote}</q>}
              {item.note && <p className="preserve-lines">{item.note}</p>}
              {item.quote && !anchorRange(text, item) && (
                <p className="annotation-help">
                  The passage has changed; this saved quotation is not marked in
                  the current text.
                </p>
              )}
              <div className="annotation-actions">
                <button
                  type="button"
                  disabled={!!draft}
                  onClick={() => setDraft(item)}
                >
                  Edit {item.kind === "highlight" ? "highlight" : "note"}
                </button>
                <button
                  type="button"
                  disabled={!!draft}
                  onClick={() => {
                    change((all) => all.filter((a) => a.id !== item.id));
                    setRemoved(item);
                    setMessage("Annotation removed.");
                  }}
                >
                  Remove
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
      <blockquote
        ref={root}
        className={`annotated-text ${textClassName}`}
        style={textStyle}
        tabIndex={0}
        aria-label={`Passage from ${title}`}
        aria-describedby={helpId}
      >
        {passageSegments(text, items, search).map((part) =>
          part.items.length || part.found ? (
            <mark
              key={part.start}
              className={`${part.found ? "search-match" : ""} ${part.items.some((a) => a.kind !== "highlight") ? "has-margin-note" : ""}`}
              onClick={() => {
                if (draft || !window.getSelection()?.isCollapsed) return;
                if (part.items.length) {
                  setOpen(true);
                  setDraft(part.items[0]);
                }
              }}
            >
              {part.text}
            </mark>
          ) : (
            <span key={part.start}>{part.text}</span>
          ),
        )}
      </blockquote>
      <details className="phrase-picker">
        <summary>Choose a phrase without selecting text</summary>
        <label>
          Exact phrase from this passage
          <input
            value={phrase}
            onChange={(e) => setPhrase(e.target.value)}
            maxLength={1600}
          />
        </label>
        {phrase &&
          (!ranges.length ? (
            <p>No exact match in this passage.</p>
          ) : (
            <div className="phrase-matches">
              {ranges.slice(0, 20).map((range, i) => (
                <button
                  type="button"
                  key={range.start}
                  onClick={() => {
                    setSelected(range);
                    setMessage(
                      "Phrase selected. Choose Highlight or Add note.",
                    );
                  }}
                >
                  Use occurrence {i + 1}: …
                  {text.slice(Math.max(0, range.start - 24), range.end + 24)}…
                </button>
              ))}
            </div>
          ))}
      </details>
      {selected && (
        <p className="annotation-selection">
          Selected: <q>{selected.quote}</q>
          <button type="button" onClick={() => setSelected(null)}>
            Clear selection
          </button>
        </p>
      )}
      {message && (
        <p role="status" className="annotation-status">
          {message}
          {removed && (
            <button
              type="button"
              onClick={() => {
                change((all) => [...all, removed]);
                setRemoved(null);
                setMessage("Annotation restored.");
              }}
            >
              Undo removal
            </button>
          )}
        </p>
      )}
    </section>
  );
}
