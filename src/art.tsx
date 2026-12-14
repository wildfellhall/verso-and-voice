export function Arrow({ back = false }: { back?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      style={back ? { transform: "rotate(180deg)" } : undefined}
    >
      <path
        d="M4 12h15m-6-6 6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
export function Mark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 40" fill="none">
      <path
        d="M20 9C14 5 8 5 3 7v25c6-2 11-1 17 3 6-4 11-5 17-3V7c-5-2-11-2-17 2Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M20 9v26M8 12c3-.4 6 .3 8 1.5M8 18c3-.4 6 .3 8 1.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
export function CourseGlyph({
  course,
  className = "",
}: {
  course: string;
  className?: string;
}) {
  return (
    <span
      className={`course-glyph glyph-${course.toLowerCase()} ${className}`}
      aria-hidden="true"
    >
      {course === "Primer" ? (
        <>
          <span className="letter-card upper">A</span>
          <span className="letter-card lower">a</span>
        </>
      ) : course === "Reader" ? (
        <>
          <span className="spine spine-one">I</span>
          <span className="spine spine-two">II</span>
          <span className="spine spine-three">III</span>
        </>
      ) : course === "Vocabulary" ? (
        <>
          <span>
            re<span className="root-dot">·</span>
          </span>
          <span className="root-word">imagine</span>
        </>
      ) : (
        <span className="creative-amp">&</span>
      )}
    </span>
  );
}
export function TinyIcon({ name }: { name: string }) {
  const paths: Record<string, React.ReactNode> = {
    home: (
      <>
        <path d="m3 10 9-7 9 7v10H3V10Z" />
        <path d="M9 20v-7h6v7" />
      </>
    ),
    book: (
      <>
        <path d="M12 6c-3-3-6-3-10-2v15c4-1 7-1 10 2 3-3 6-3 10-2V4c-4-1-7-1-10 2Z" />
        <path d="M12 6v15" />
      </>
    ),
    pen: (
      <>
        <path d="m4 16 12-12 4 4L8 20l-5 1 1-5Zm10-10 4 4" />
      </>
    ),
    leaf: (
      <>
        <path d="M6 3h12v18l-6-4-6 4V3Z" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    settings: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2" />
      </>
    ),
    sound: (
      <>
        <path d="M4 9h4l5-5v16l-5-5H4V9Zm12-2c4 3 4 7 0 10m2-13c6 4 6 12 0 16" />
      </>
    ),
  };
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name] ?? paths.book}
    </svg>
  );
}
