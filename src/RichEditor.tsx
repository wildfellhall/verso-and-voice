import { useEffect, useRef } from "react";
import {
  useEditor,
  EditorContent,
  useEditorState,
  type JSONContent,
} from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { TableKit } from "@tiptap/extension-table";
import { plainDocument } from "./StudyTools";
export default function RichEditor({
  value,
  doc,
  labelId,
  toolsOpen,
  onChange,
}: {
  value: string;
  doc: JSONContent;
  labelId: string;
  toolsOpen: boolean;
  onChange: (text: string, doc: JSONContent) => void;
}) {
  const latest = useRef(onChange);
  latest.current = onChange;
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: false,
        code: false,
        codeBlock: false,
        horizontalRule: false,
        link: false,
        strike: false,
      }),
      TableKit,
    ],
    content: doc,
    editorProps: {
      attributes: {
        role: "textbox",
        "aria-multiline": "true",
        "aria-labelledby": labelId,
        class: "formatted-writing",
      },
    },
    onUpdate: ({ editor }) =>
      latest.current(
        editor.getText({ blockSeparator: "\n" }),
        editor.getJSON(),
      ),
  });
  const active = useEditorState({
    editor,
    selector: ({ editor: e }) => ({
      bold: e?.isActive("bold"),
      italic: e?.isActive("italic"),
      underline: e?.isActive("underline"),
      bullet: e?.isActive("bulletList"),
      ordered: e?.isActive("orderedList"),
      quote: e?.isActive("blockquote"),
      table: e?.isActive("table"),
    }),
  });
  useEffect(() => {
    if (
      editor?.isInitialized &&
      !editor.isDestroyed &&
      editor.getText({ blockSeparator: "\n" }) !== value
    )
      editor.commands.setContent(plainDocument(value), { emitUpdate: false });
  }, [editor, value]);
  if (!editor) return null;
  const actions = [
    ["Bold", active?.bold, () => editor.chain().focus().toggleBold().run()],
    [
      "Italic",
      active?.italic,
      () => editor.chain().focus().toggleItalic().run(),
    ],
    [
      "Underline",
      active?.underline,
      () => editor.chain().focus().toggleUnderline().run(),
    ],
    [
      "Bullets",
      active?.bullet,
      () => editor.chain().focus().toggleBulletList().run(),
    ],
    [
      "Numbered list",
      active?.ordered,
      () => editor.chain().focus().toggleOrderedList().run(),
    ],
    [
      "Quotation",
      active?.quote,
      () => editor.chain().focus().toggleBlockquote().run(),
    ],
  ] as const;
  return (
    <div className="rich-editor">
      {toolsOpen && (
        <div
          className="formatting-toolbar"
          role="group"
          aria-label="Text formatting"
        >
          {actions.map(([name, pressed, run]) => (
            <button
              key={name}
              type="button"
              aria-pressed={!!pressed}
              onMouseDown={(e) => e.preventDefault()}
              onClick={run}
            >
              {name}
            </button>
          ))}
          <button
            type="button"
            disabled={active?.table}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() =>
              editor
                .chain()
                .focus()
                .insertContent({
                  type: "table",
                  content: Array.from({ length: 3 }, (_, row) => ({
                    type: "tableRow",
                    content: Array.from({ length: 3 }, (_, column) => ({
                      type: row === 0 ? "tableHeader" : "tableCell",
                      content: [
                        {
                          type: "paragraph",
                          ...(row === 0
                            ? {
                                content: [
                                  {
                                    type: "text",
                                    text: `Column ${column + 1}`,
                                  },
                                ],
                              }
                            : {}),
                        },
                      ],
                    })),
                  })),
                })
                .run()
            }
          >
            Table
          </button>
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => editor.chain().focus().undo().run()}
          >
            Undo
          </button>
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => editor.chain().focus().redo().run()}
          >
            Redo
          </button>
        </div>
      )}
      {toolsOpen && active?.table && (
        <div
          className="formatting-toolbar table-toolbar"
          role="group"
          aria-label="Table editing"
        >
          {(
            [
              ["Add row", () => editor.chain().focus().addRowAfter().run()],
              [
                "Add column",
                () => editor.chain().focus().addColumnAfter().run(),
              ],
              ["Remove row", () => editor.chain().focus().deleteRow().run()],
              [
                "Remove column",
                () => editor.chain().focus().deleteColumn().run(),
              ],
              [
                "Remove table",
                () => editor.chain().focus().deleteTable().run(),
              ],
            ] as const
          ).map(([label, run]) => (
            <button
              key={label}
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={run}
            >
              {label}
            </button>
          ))}
        </div>
      )}
      <EditorContent editor={editor} />
    </div>
  );
}
