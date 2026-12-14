import { lazy, Suspense, useId, useState, type ReactNode } from "react";
import { plainDocument, useStudyTools } from "./StudyTools";
import type { JSONContent } from "@tiptap/react";
const RichEditor = lazy(() => import("./RichEditor"));
export default function WritingField({
  storageKey,
  label,
  value,
  onChange,
  rows = 7,
  placeholder,
}: {
  storageKey: string;
  label: string;
  value: string;
  onChange: (text: string) => void;
  rows?: number;
  placeholder?: string;
}) {
  const { state, update } = useStudyTools();
  const id = useId();
  const saved = state.writingFormats?.[storageKey];
  const [formatted, setFormatted] = useState(!!saved);
  const [toolsOpen, setToolsOpen] = useState(false);
  const save = (text: string, doc: JSONContent) => {
    onChange(text);
    update((s) => ({
      ...s,
      writingFormats: { ...s.writingFormats, [storageKey]: { text, doc } },
    }));
  };
  return (
    <div className="writing-field">
      <div className="writing-field-heading">
        <label id={`${id}-label`} htmlFor={formatted ? undefined : id}>
          {label}
        </label>
        <button
          type="button"
          className="writing-tools-toggle"
          aria-expanded={toolsOpen}
          onClick={() => {
            setToolsOpen(!toolsOpen);
            if (!formatted) {
              setFormatted(true);
              save(value, plainDocument(value));
            }
          }}
        >
          Writing tools
        </button>
      </div>
      {formatted ? (
        <Suspense fallback={<p role="status">Opening writing tools…</p>}>
          <RichEditor
            key={storageKey}
            value={value}
            doc={saved?.text === value ? saved.doc : plainDocument(value)}
            labelId={`${id}-label`}
            toolsOpen={toolsOpen}
            onChange={save}
          />
        </Suspense>
      ) : (
        <textarea
          id={id}
          rows={rows}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
        />
      )}
    </div>
  );
}
// Render only the supported document schema. Student text never becomes raw HTML.
function renderNode(node: JSONContent, key: number): ReactNode {
  const children = node.content?.map(renderNode);
  if (node.type === "text") {
    let result: ReactNode = node.text ?? "";
    for (const mark of node.marks ?? []) {
      if (mark.type === "bold") result = <strong>{result}</strong>;
      if (mark.type === "italic") result = <em>{result}</em>;
      if (mark.type === "underline") result = <u>{result}</u>;
    }
    return <span key={key}>{result}</span>;
  }
  if (node.type === "hardBreak") return <br key={key} />;
  if (node.type === "bulletList") return <ul key={key}>{children}</ul>;
  if (node.type === "orderedList") return <ol key={key}>{children}</ol>;
  if (node.type === "listItem") return <li key={key}>{children}</li>;
  if (node.type === "table")
    return (
      <table key={key}>
        <tbody>{children}</tbody>
      </table>
    );
  if (node.type === "tableRow") return <tr key={key}>{children}</tr>;
  if (node.type === "tableHeader")
    return (
      <th key={key} scope="col">
        {children}
      </th>
    );
  if (node.type === "tableCell") return <td key={key}>{children}</td>;
  if (node.type === "blockquote")
    return <blockquote key={key}>{children}</blockquote>;
  return <p key={key}>{children}</p>;
}
export function SavedWriting({
  storageKey,
  text,
}: {
  storageKey: string;
  text: string;
}) {
  const { state } = useStudyTools();
  const saved = state.writingFormats?.[storageKey];
  return saved?.text === text ? (
    <div className="saved-writing">{saved.doc.content?.map(renderNode)}</div>
  ) : (
    <p className="preserve-lines">{text}</p>
  );
}
