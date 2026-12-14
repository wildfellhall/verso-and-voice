import type { Book } from "./types";

export default function BookCover({
  book,
  small = false,
}: {
  book: Book;
  small?: boolean;
}) {
  return (
    <div
      className={`book-cover ${book.color} ${book.title.length > 38 ? "long-title" : ""} ${small ? "small" : ""}`}
    >
      <span className="cover-author">{book.author}</span>
      <h3>{book.title}</h3>
      <span className="cover-initial" aria-hidden="true">
        {book.title.replace(/^The /, "").charAt(0)}
      </span>
      <span className="cover-year">{book.year}</span>
    </div>
  );
}
