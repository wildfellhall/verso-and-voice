import { BookplateMark, NavigationBookplate } from "./Deco";
import { InlineWordmark } from "./Wordmark";
import type { View } from "./types";

export default function Navigation({ view }: { view: View }) {
  return (
    <header className="header unified-header hub-header">
      <a className="logo" href="#home" aria-label="Verso & Voice home">
        <BookplateMark />
        <span className="brand-full">
          <InlineWordmark />
        </span>
        <span className="brand-compact" aria-hidden="true">
          V&V
        </span>
      </a>
      <nav
        className="primary-navigation hub-navigation"
        aria-label="Main navigation"
      >
        <a
          className="nav-bookplate"
          href="#home"
          aria-current={view === "home" ? "page" : undefined}
        >
          <NavigationBookplate />
          <span>Home</span>
        </a>
        <a
          className="nav-bookplate"
          href="#dashboard"
          aria-current={
            view === "dashboard"
              ? "page"
              : view !== "home"
                ? "location"
                : undefined
          }
        >
          <NavigationBookplate />
          <span>Dashboard</span>
        </a>
      </nav>
    </header>
  );
}
