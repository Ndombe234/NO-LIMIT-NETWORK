import test from "node:test";
import assert from "node:assert/strict";
import {
  TOPICS_KEY, createTopic, updateTopic, deleteTopic, filterTopics,
  persistTopics, readTopics, exportTopics
} from "../src/app/topic-explorer-model.js";

function memoryStorage() {
  const values = new Map();
  return {
    getItem: key => values.has(key) ? values.get(key) : null,
    setItem: (key, value) => values.set(key, value)
  };
}
const sample = {
  title: "Formats éducatifs courts",
  description: "Explorer les formats de vulgarisation.",
  audience: "Débutants",
  objective: "Préparer une série",
  keywords: "éducation, vidéo",
  questions: "Quels formats retiennent l'attention ?",
  findings: "À documenter",
  sourceTitle: "Étude de référence",
  sourceUrl: "https://example.org/report",
  status: "researching"
};

test("creates a normalized topic and rejects an empty title or unsafe URL", () => {
  const created = createTopic([], sample, 100, "topic-1");
  assert.equal(created[0].id, "topic-1");
  assert.equal(created[0].title, sample.title);
  assert.throws(() => createTopic([], { ...sample, title: " " }), /obligatoire/);
  assert.throws(() => createTopic([], { ...sample, sourceUrl: "javascript:alert(1)" }), /http et https/);
});

test("updates and deletes topics without changing unrelated records", () => {
  const first = createTopic([], sample, 100, "topic-1");
  const second = createTopic(first, { ...sample, title: "Autre sujet" }, 101, "topic-2");
  const updated = updateTopic(second, "topic-1", { ...sample, status: "validated" }, 200);
  assert.equal(updated.find(item => item.id === "topic-1").status, "validated");
  assert.equal(updated.find(item => item.id === "topic-2").title, "Autre sujet");
  assert.equal(deleteTopic(updated, "topic-1").length, 1);
  assert.throws(() => updateTopic(updated, "missing", sample), /n'existe plus/);
});

test("filters topics and persists a local exportable research notebook", () => {
  const storage = memoryStorage();
  const items = createTopic([], sample, 100, "topic-1");
  assert.equal(filterTopics(items, "vulgarisation").length, 1);
  assert.equal(filterTopics(items, "", "validated").length, 0);
  assert.equal(persistTopics(items, storage), true);
  assert.equal(readTopics(storage)[0].id, "topic-1");
  assert.match(exportTopics(items), /TOPIC EXPLORER/);
  assert.equal(storage.getItem(TOPICS_KEY) !== null, true);
});
