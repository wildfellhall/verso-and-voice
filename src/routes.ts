import type { View } from "./types.ts";

export type Route = { view: View; id?: string; query?: string };
const workspaces: View[] = [
  "onboarding",
  "diagnostic",
  "results",
  "courses",
  "stage",
  "workshop",
  "primer",
  "lesson",
  "vocabulary",
  "library",
  "catalog",
  "reading",
  "projects",
  "project",
  "notebook",
  "settings",
];

export function routeHref(view: View, id?: string, query = "") {
  const path =
    view === "home" || view === "dashboard" ? view : `dashboard/${view}`;
  return `#${path}${id ? `/${id}` : ""}${query ? `?${query}` : ""}`;
}

// Earlier bookmarks continue to open the same workspace and filters.
export function parseRoute(hash: string, returning = false): Route {
  const [path, ...search] = hash.replace(/^#/, "").split("?");
  const parts = path.split("/");
  if (parts[0] === "dashboard" && parts.length > 1) parts.shift();
  const [view, id] = parts;
  return {
    view:
      view === "home" ||
      view === "dashboard" ||
      workspaces.includes(view as View)
        ? (view as View)
        : returning
          ? "dashboard"
          : "home",
    id,
    query: search.join("?"),
  };
}
