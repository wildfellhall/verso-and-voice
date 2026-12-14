import { DecoCover, DecoRule } from "./Deco";
import { LetteredWord } from "./Wordmark";
import { useEffect, useRef, useState } from "react";
import { Arrow } from "./art";
import { Source } from "./ui";
import {
  emptyStudy,
  passageParts,
  reading,
  readings,
  sourcePhrase,
} from "./landing-study";
import type { LandingStudyDraft } from "./types";

export default function Landing({
  start,
  returning,
  draft,
  onDraftChange,
}: {
  start: () => void;
  returning: boolean;
  draft?: LandingStudyDraft;
  onDraftChange: (draft: LandingStudyDraft) => void;
}) {
  const work = draft ?? emptyStudy();
  const [selection, setSelection] = useState("");
  const [phrase, setPhrase] = useState("");
  const [message, setMessage] = useState("");
  const [passageOpen, setPassageOpen] = useState(true);
  const passage = useRef<HTMLQuoteElement>(null);
  const responsePanel = useRef<HTMLDivElement>(null);
  const change = (patch: Partial<LandingStudyDraft>) =>
    onDraftChange({ ...work, ...patch });
  const move = (step: 0 | 1 | 2) => {
    change({ step });
    setPassageOpen(step === 0 || window.innerWidth > 900);
    setMessage("");
    requestAnimationFrame(() =>
      responsePanel.current?.focus({ preventScroll: true }),
    );
  };
  useEffect(() => {
    const capture = () => {
      const selected = window.getSelection();
      setSelection(
        selected &&
          passage.current?.contains(selected.anchorNode) &&
          passage.current.contains(selected.focusNode)
          ? selected.toString().replace(/\s+/g, " ").trim()
          : "",
      );
    };
    document.addEventListener("selectionchange", capture);
    return () => document.removeEventListener("selectionchange", capture);
  }, []);
  const keep = (candidate: string) => {
    const exact = sourcePhrase(candidate);
    if (!exact) {
      setMessage(
        "Choose 3–240 characters from this passage. You can select the words or type them below.",
      );
      return;
    }
    if (work.evidence.includes(exact)) {
      setMessage("That phrase is already in your evidence.");
      return;
    }
    if (work.evidence.length >= 5) {
      setMessage(
        "Keep up to five phrases. Remove one to make room for another.",
      );
      return;
    }
    change({ evidence: [...work.evidence, exact] });
    setPhrase("");
    setMessage("Phrase saved as evidence.");
    window.getSelection()?.removeAllRanges();
  };
  const evidenceList = work.evidence.length > 0 && (
    <ul className="evidence-list" aria-label="Your evidence">
      {work.evidence.map((quote, i) => (
        <li key={quote}>
          <q>{quote}</q>
          <button
            onClick={() =>
              change({ evidence: work.evidence.filter((_, n) => n !== i) })
            }
            aria-label={`Remove evidence: ${quote}`}
          >
            Remove
          </button>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="literary-landing">
      <section className="brand-opening" aria-labelledby="opening-title">
        <div className="brand-sheet">
          <DecoCover />
          <p className="opening-label">Reading & writing · K–12</p>
          <h1 id="opening-title" className="brand-title">
            <span className="sr-only">Verso &amp; Voice</span>
            <span className="brand-verso" aria-hidden="true">
              <LetteredWord word="Verso" />
            </span>
            <span className="brand-voice" aria-hidden="true">
              <span className="brand-conjunction">
                <LetteredWord word="&" />
              </span>
              <LetteredWord word="Voice" />
            </span>
          </h1>
          <div className="opening-bottom">
            <p>
              A personal learning path through literature and original writing,
              from first sentences to sustained essays.
            </p>
            <div className="opening-actions">
              <button className="button" onClick={start}>
                {returning ? "Return to dashboard" : "Open your dashboard"}
                <Arrow />
              </button>
            </div>
          </div>
        </div>
      </section>
      <section className="close-reading" aria-labelledby="study-title">
        <div className="study-heading">
          <DecoRule />
          <div>
            <p className="study-label">Try a close reading · Cultivator</p>
            <h2 id="study-title">What does Emily actually know?</h2>
          </div>
        </div>
        <nav className="study-steps" aria-label="Demonstration steps">
          {(["Gather evidence", "Interpret", "Reconsider"] as const).map(
            (label, i) => (
              <button
                key={label}
                aria-current={work.step === i ? "step" : undefined}
                onClick={() => move(i as 0 | 1 | 2)}
              >
                <span aria-hidden="true">0{i + 1}</span>
                {label}
              </button>
            ),
          )}
        </nav>
        <div className="study-workspace">
          <details
            className="study-passage"
            open={passageOpen}
            onToggle={(e) => setPassageOpen(e.currentTarget.open)}
          >
            <summary>
              <span>
                <span className="passage-author">{reading.author} · 1794</span>
                <span className="passage-title">{reading.title}</span>
              </span>
              <span className="passage-toggle">
                {passageOpen ? "Close" : "Read"}{" "}
                <span aria-hidden="true">{passageOpen ? "−" : "+"}</span>
              </span>
            </summary>
            <p className="passage-context">{reading.context}</p>
            <blockquote
              ref={passage}
              tabIndex={0}
              aria-label="Passage from The Mysteries of Udolpho"
            >
              {passageParts(work.evidence).map((part, i) =>
                part.marked ? <mark key={i}>{part.text}</mark> : part.text,
              )}
            </blockquote>
            <div className="passage-bottom">
              <Source href={reading.source}>
                {reading.location} · Project Gutenberg
              </Source>
              <details className="passage-glossary">
                <summary>Two word notes</summary>
                <p>
                  <strong>Banditti:</strong> robbers, often acting in a group.{" "}
                  <strong>Sublime:</strong> here, grandeur that can inspire awe
                  and fear.
                </p>
              </details>
            </div>
          </details>
          <div
            className="study-response"
            key={work.step}
            ref={responsePanel}
            tabIndex={-1}
            role="region"
            aria-label={
              [
                "Gather evidence",
                "Your interpretation",
                "Reconsider your interpretation",
              ][work.step]
            }
          >
            {work.step === 0 && (
              <>
                <h3>Notice the distance between sight and expectation.</h3>
                <p>
                  Which details describe the castle, and which suggest an
                  interpretation of it? Select words in the passage to keep as
                  evidence.
                </p>
                <button
                  className="selection-button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => keep(selection)}
                  disabled={!selection}
                >
                  Keep selected words
                  <Arrow />
                </button>
                <form
                  className="phrase-form"
                  onSubmit={(e) => {
                    e.preventDefault();
                    keep(phrase);
                  }}
                >
                  <label htmlFor="evidence-phrase">
                    Or type a phrase from the passage
                  </label>
                  <div>
                    <input
                      id="evidence-phrase"
                      value={phrase}
                      onChange={(e) => setPhrase(e.target.value)}
                      maxLength={240}
                    />
                    <button type="submit">Keep phrase</button>
                  </div>
                </form>
                <p className="study-feedback" role="status">
                  {message ||
                    (work.evidence.length
                      ? `${work.evidence.length} ${work.evidence.length === 1 ? "phrase" : "phrases"} saved. What might they help you argue?`
                      : "Your choice of evidence is the beginning of an argument.")}
                </p>
                {evidenceList}
                <button className="study-next" onClick={() => move(1)}>
                  Develop an interpretation
                  <Arrow />
                </button>
              </>
            )}
            {work.step === 1 && (
              <>
                <label className="study-question" htmlFor="interpretation">
                  How does Radcliffe make the castle threatening before Emily
                  knows what is inside?
                </label>
                <p>
                  Connect at least two details. Explain how the language shapes
                  our judgment, and distinguish what the passage shows from what
                  it leaves uncertain.
                </p>
                {evidenceList}
                <textarea
                  id="interpretation"
                  value={work.interpretation}
                  onChange={(e) => change({ interpretation: e.target.value })}
                  rows={6}
                  placeholder="Develop your reading of the passage…"
                />
                <button className="study-next" onClick={() => move(2)}>
                  Test your interpretation
                  <Arrow />
                </button>
              </>
            )}
            {work.step === 2 && (
              <>
                <h3>Let another reading complicate yours.</h3>
                <p className="comparison-label">
                  Two original examples, each open to challenge.
                </p>
                <div className="reading-comparisons">
                  {readings.map((model) => (
                    <article key={model.title}>
                      <h4>{model.title}</h4>
                      <p>{model.text}</p>
                    </article>
                  ))}
                </div>
                <p>
                  Does “seemed” distance us from Emily’s fear, or draw us into
                  it? Account for a detail your first reading leaves
                  unexplained.
                </p>
                {work.interpretation && (
                  <details className="earlier-interpretation">
                    <summary>Your first interpretation</summary>
                    <p>{work.interpretation}</p>
                  </details>
                )}
                <label htmlFor="revision">
                  Revise or defend your interpretation
                </label>
                <textarea
                  id="revision"
                  value={work.revision}
                  onChange={(e) => change({ revision: e.target.value })}
                  rows={4}
                  placeholder="Refine your claim, or explain why it still holds…"
                />
              </>
            )}
            {(work.interpretation ||
              work.revision ||
              work.evidence.length > 0) && (
              <p className="study-save">
                Saved on this device. Your writing carries into your notebook
                after check-in.
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
