import { wordmark } from "./wordmark-data";

/** The enclosing heading/link supplies the readable name once. */
export function LetteredWord({ word }: { word: keyof typeof wordmark }) {
  const art = wordmark[word];
  return (
    <svg
      className="lettered-word"
      viewBox={`-54 0 ${art.width + 54} ${art.height}`}
      aria-hidden="true"
      focusable="false"
    >
      <path d={art.path} />
    </svg>
  );
}

export function InlineWordmark() {
  return (
    <span className="inline-wordmark" aria-hidden="true">
      <LetteredWord word="Verso" />
      <LetteredWord word="&" />
      <LetteredWord word="Voice" />
    </span>
  );
}
