import assert from "node:assert/strict";
import { NAV_GROUPS, ROUTES } from "../src/app/navigation.js";

assert.ok(NAV_GROUPS.length >= 10, "Expected grouped product navigation");
assert.equal(ROUTES.length, NAV_GROUPS.reduce((sum, group) => sum + group.items.length, 0));
const paths = ROUTES.map((route) => route.path);
assert.equal(new Set(paths).size, paths.length, "Route paths must be unique");
for (const route of ROUTES) {
  assert.ok(route.path.startsWith("/"), "Every route must be an absolute local path");
  assert.ok(route.label && route.groupLabel, "Every route must have a label and group");
}
for (const required of ["/dashboard", "/projects", "/discovery/trend-radar", "/scripts/editor", "/video/timeline", "/audio/transcription", "/exports/publication-packs", "/publishing/calendar"]) {
  assert.ok(paths.includes(required), "Missing required route: " + required);
}
console.log("PASS: " + NAV_GROUPS.length + " navigation groups registered.");
console.log("PASS: " + ROUTES.length + " unique routes registered.");
console.log("PASS: required core workflow routes are present.");
