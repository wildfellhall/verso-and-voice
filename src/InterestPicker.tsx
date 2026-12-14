import { interestGroups, specificInterests } from "./interests";
export default function InterestPicker({
  chosen,
  onChange,
}: {
  chosen: string[];
  onChange: (next: string[]) => void;
}) {
  const toggle = (topic: string) =>
    onChange(
      chosen.includes(topic)
        ? chosen.filter((t) => t !== topic)
        : [...chosen, topic],
    );
  return (
    <div className="interest-picker">
      <p>
        Choose topics you enjoy. Open a category to find more; your choices
        shape book recommendations.
      </p>
      <div className="chosen-topics" aria-live="polite">
        <span>{chosen.length} selected</span>
        {chosen.map((t) => (
          <button
            type="button"
            key={t}
            onClick={() => toggle(t)}
            aria-label={`Remove ${t}`}
          >
            {t}
            <span aria-hidden="true"> ×</span>
          </button>
        ))}
      </div>
      <div className="interest-categories">
        {interestGroups.map((group, i) => (
          <details
            key={group.name}
            open={i === 0 || group.topics.some((t) => chosen.includes(t))}
          >
            <summary>
              {group.name}
              <span>
                {group.topics.filter((t) => chosen.includes(t)).length || ""}
              </span>
            </summary>
            <div className="interest-grid">
              {group.topics.map((topic) => (
                <button
                  type="button"
                  key={topic}
                  className={`interest ${chosen.includes(topic) ? "selected" : ""}`}
                  aria-pressed={chosen.includes(topic)}
                  onClick={() => toggle(topic)}
                >
                  {topic}
                </button>
              ))}
            </div>
          </details>
        ))}
      </div>
      {chosen.some((t) => !specificInterests.includes(t)) && (
        <p className="quiet-inline">
          Your earlier broad interests are kept. Choose specific topics to
          refine them, or remove a broad interest above.
        </p>
      )}
    </div>
  );
}
