import test from "node:test";
import assert from "node:assert/strict";
import { createCalendarItem, updateCalendarItem, deleteCalendarItem, filterCalendarItems, persistCalendarItems, readCalendarItems } from "../src/app/calendar-model.js";

const input = { title: "Lancement de la chaîne", date: "2026-12-05", time: "18:30", platform: "YouTube", status: "scheduled", notes: "Vidéo principale" };

test("creates a valid publication item", () => {
  const items = createCalendarItem([], input, "post-1");
  assert.equal(items[0].id, "post-1");
  assert.equal(items[0].platform, "YouTube");
  assert.equal(items[0].status, "scheduled");
});

test("rejects missing title and invalid date", () => {
  assert.throws(() => createCalendarItem([], { ...input, title: " " }), /titre/);
  assert.throws(() => createCalendarItem([], { ...input, date: "not-a-date" }), /date/);\n  assert.throws(() => createCalendarItem([], { ...input, date: "2026-02-31" }), /date/);
});

test("updates an existing item without changing its id", () => {
  const first = createCalendarItem([], input, "post-2");
  const updated = updateCalendarItem(first, "post-2", { ...input, title: "Nouvelle vidéo", status: "published" });
  assert.equal(updated[0].id, "post-2");
  assert.equal(updated[0].title, "Nouvelle vidéo");
  assert.equal(updated[0].status, "published");
});

test("deletes an item and filters by platform, status, dates and search", () => {
  const items = [
    ...createCalendarItem([], input, "a"),
    ...createCalendarItem([], { ...input, title: "Reel coulisses", date: "2026-12-08", platform: "Instagram", status: "idea" }, "b")
  ];
  assert.deepEqual(filterCalendarItems(items, { platform: "Instagram" }).map((x) => x.id), ["b"]);
  assert.deepEqual(filterCalendarItems(items, { status: "scheduled", from: "2026-12-01", query: "chaîne" }).map((x) => x.id), ["a"]);
  assert.equal(deleteCalendarItem(items, "a").length, 1);
});

test("persists and safely reads calendar items", () => {
  const data = new Map();
  const storage = { getItem: (key) => data.get(key) || null, setItem: (key, value) => data.set(key, value) };
  const items = createCalendarItem([], input, "post-3");
  assert.equal(persistCalendarItems(items, storage), true);
  assert.equal(readCalendarItems(storage)[0].title, input.title);
});
