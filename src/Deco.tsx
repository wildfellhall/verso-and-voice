/** Original geometric ornaments inspired by bookbinding, not reproduced artwork. */
export function NavigationBookplate() {
  return (
    <svg
      className="navigation-bookplate"
      viewBox="0 0 180 64"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        className="navigation-bookplate-paper"
        d="M4 16H12V8H28V2H152V8H168V16H176V48H168V56H152V62H28V56H12V48H4Z"
      />
      <path
        className="navigation-bookplate-head"
        d="M4 21V12H24V5H156V12H176V21"
        fill="none"
        vectorEffect="non-scaling-stroke"
      />
      <path
        className="navigation-bookplate-foot"
        d="M4 43V52H24V59H156V52H176V43"
        fill="none"
        vectorEffect="non-scaling-stroke"
      />
      <path
        className="navigation-bookplate-marker"
        d="M86 59L90 55L94 59L90 63Z"
      />
    </svg>
  );
}
export function DecoTopBorder() {
  return (
    <div className="deco-top-border" aria-hidden="true">
      <svg viewBox="0 0 96 24" focusable="false">
        <path
          className="deco-border-crown"
          d="M0 14H24V10H34V6H42V2H54V6H62V10H72V14H96"
          fill="none"
        />
        <path
          className="deco-border-echo"
          d="M28 21H38V17H44V13H52V17H58V21H68"
          fill="none"
        />
      </svg>
    </div>
  );
}
export function BookplateMark() {
  return (
    <svg
      className="bookplate-mark"
      viewBox="0 0 48 48"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M5 38V12h10V7h9v31M43 38V12H33V7h-9"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M10 33V17h9v21M38 33V17h-9v21"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
      />
      <path
        d="M5 42h38M16 46h16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      />
    </svg>
  );
}
export function DecoCover() {
  return (
    <svg
      className="deco-cover-art"
      viewBox="0 0 1440 650"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <g className="deco-color-fields">
        <path
          className="deco-fill-lilac"
          d="M732 54H1272V112H1440V536H574V304H634V180H732Z"
        />
        <path className="deco-fill-ice" d="M958 54H1272V112H1440V316H958Z" />
        <path className="deco-fill-periwinkle" d="M574 376H1034V536H574Z" />
        <path className="deco-fill-ice" d="M36 142H304V192H342V282H36Z" />
        <path className="deco-fill-cobalt" d="M0 408H158V436H194V554H0Z" />
        <path className="deco-fill-violet" d="M158 436H194V554H158Z" />
      </g>
      <g className="deco-fine-rules" fill="none">
        <path className="deco-rule-plum" d="M758 42H1290V96H1440" />
        <path className="deco-rule-violet" d="M1100 78H1248V136H1420V506" />
        <path className="deco-rule-cobalt" d="M1120 98H1228V156H1400V486" />
        <path className="deco-rule-paper" d="M958 182V316H1440" />
        <path className="deco-rule-ice" d="M0 432H130V460H166V554" />
        <path className="deco-rule-lilac" d="M0 444H118V472H152V554" />
      </g>
    </svg>
  );
}
export function DecoRule({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`deco-rule ${className}`}
      viewBox="0 0 160 24"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M0 20H48V14H64V8H80V14H96V20H160"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M20 24H56V20H72V14H88V20H104V24H140"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}
