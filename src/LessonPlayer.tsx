import { useLayoutEffect, useId, useRef, type ReactNode } from "react";
import { Arrow } from "./art";
import { Button } from "./ui";
import { DecoTopBorder } from "./Deco";

export default function LessonPlayer({
  context,
  title,
  stepKey,
  position,
  total,
  children,
  tools,
  reference,
  onBack,
  onContinue,
  disabled = false,
  hint,
  nextLabel = "Continue",
  toolsLabel = "Lesson tools",
}: {
  context: string;
  title: string;
  stepKey: string;
  position: number;
  total: number;
  children: ReactNode;
  tools?: ReactNode;
  reference?: ReactNode;
  onBack?: () => void;
  onContinue: () => void;
  disabled?: boolean;
  hint?: string;
  nextLabel?: string;
  toolsLabel?: string;
}) {
  const heading = useRef<HTMLHeadingElement>(null);
  const headingId = useId(),
    hintId = useId();
  useLayoutEffect(() => {
    window.speechSynthesis?.cancel();
    heading.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "instant" });
    document.title = `${title} · Step ${position} of ${total} · Verso & Voice`;
    // Only a step change moves focus; saved keystrokes leave it in the field.
  }, [stepKey]);
  return (
    <div className={`lesson-player ${reference ? "with-reading" : ""}`}>
      <div className="player-context">
        <p>{context}</p>
        {tools && (
          <details className="player-tools" key={stepKey}>
            <summary>{toolsLabel}</summary>
            <div>{tools}</div>
          </details>
        )}
      </div>
      <section className="lesson-slide" aria-labelledby={headingId}>
        <DecoTopBorder />
        <div className="slide-progress">
          <span>
            Step {position} of {total}
          </span>
          <div
            role="progressbar"
            aria-label="Lesson steps"
            aria-valuemin={0}
            aria-valuemax={total}
            aria-valuenow={position}
          >
            <span style={{ width: `${(position / total) * 100}%` }} />
          </div>
        </div>
        <div className="slide-content" key={stepKey}>
          <h1 ref={heading} id={headingId} tabIndex={-1}>
            {title}
          </h1>
          {reference ? (
            <div className="reading-writing-workspace">
              <details className="workspace-reading" open>
                <summary>Reading & annotations</summary>
                <div
                  className="workspace-source-content"
                  role="region"
                  aria-label="Reading passage and annotation tools"
                  tabIndex={0}
                >
                  {reference}
                </div>
              </details>
              <div className="workspace-response">{children}</div>
            </div>
          ) : (
            children
          )}
        </div>
        <div className="slide-controls">
          <button
            type="button"
            className="slide-back"
            onClick={onBack}
            disabled={!onBack}
          >
            <Arrow back />
            Back
          </button>
          <p id={hintId} className="slide-hint">
            {disabled
              ? (hint ?? "Complete this step to continue.")
              : "Your work saves automatically."}
          </p>
          <span>
            <Button
              disabled={disabled}
              onClick={onContinue}
              describedBy={disabled ? hintId : undefined}
            >
              {nextLabel}
              <Arrow />
            </Button>
          </span>
        </div>
      </section>
    </div>
  );
}
