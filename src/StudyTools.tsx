import { createContext, useContext, type ReactNode } from "react";
import type { State } from "./types";
import type { JSONContent } from "@tiptap/react";
export interface FormattedWriting {
  text: string;
  doc: JSONContent;
}
const Tools = createContext<{
  state: State;
  update: (fn: (s: State) => State) => void;
} | null>(null);
export function StudyToolsProvider({
  state,
  update,
  children,
}: {
  state: State;
  update: (fn: (s: State) => State) => void;
  children: ReactNode;
}) {
  return <Tools.Provider value={{ state, update }}>{children}</Tools.Provider>;
}
export function useStudyTools() {
  const tools = useContext(Tools);
  if (!tools) throw new Error("Study tools require a learner workspace.");
  return tools;
}
export const plainDocument = (text: string): JSONContent => ({
  type: "doc",
  content: text.split("\n").map((line) => ({
    type: "paragraph",
    ...(line ? { content: [{ type: "text", text: line }] } : {}),
  })),
});
