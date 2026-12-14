import test from "node:test";
import assert from "node:assert/strict";
import { parseRoute, routeHref } from "../src/routes.ts";

test("older book, catalog, and learning links preserve their workspace and query when nested under the dashboard", () => {
  for (const [old, expected] of [
    [
      "#library/garden?read=1&project=review&q=Mary",
      "#dashboard/library/garden?read=1&project=review&q=Mary",
    ],
    ["#catalog?search=Verne&page=2", "#dashboard/catalog?search=Verne&page=2"],
    ["#stage/reader-retell", "#dashboard/stage/reader-retell"],
    ["#diagnostic", "#dashboard/diagnostic"],
  ]) {
    const route = parseRoute(old);
    assert.equal(routeHref(route.view, route.id, route.query), expected);
    assert.deepEqual(parseRoute(expected), route);
  }
});

test("home and dashboard remain the entry points without a duplicated dashboard prefix", () => {
  for (const hash of ["#home", "#dashboard", "#dashboard/settings"]) {
    const route = parseRoute(hash);
    assert.equal(routeHref(route.view, route.id, route.query), hash);
  }
  assert.equal(parseRoute("", false).view, "home");
  assert.equal(parseRoute("", true).view, "dashboard");
});
