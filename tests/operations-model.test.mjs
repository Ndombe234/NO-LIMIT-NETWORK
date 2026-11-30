import test from "node:test";
import assert from "node:assert/strict";
import { OPERATIONS_STORAGE_KEY, finishOperation, readOperations, startOperation } from "../src/app/operations-model.js";

function memoryStorage(initial = null) {
  const values = new Map();
  if (initial !== null) values.set(OPERATIONS_STORAGE_KEY, initial);
  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value)
  };
}

test("records a local operation and updates its final status", () => {
  const storage = memoryStorage();
  const original = globalThis.localStorage;
  globalThis.localStorage = storage;
  try {
    const started = startOperation({ title: "Importer photo.jpg", category: "media" }, 100, "op-1");
    assert.equal(started.status, "running");
    const finished = finishOperation("op-1", "succeeded", "Fichier ajouté", 125);
    assert.equal(finished.status, "succeeded");
    assert.equal(finished.updatedAt, 125);
    assert.equal(readOperations()[0].id, "op-1");
  } finally {
    if (original === undefined) delete globalThis.localStorage;
    else globalThis.localStorage = original;
  }
});

test("rejects invalid operation titles and final statuses", () => {
  const storage = memoryStorage();
  const original = globalThis.localStorage;
  globalThis.localStorage = storage;
  try {
    assert.throws(() => startOperation({ title: " " }), /obligatoire/);
    assert.throws(() => finishOperation("missing", "running"), /État final/);
  } finally {
    if (original === undefined) delete globalThis.localStorage;
    else globalThis.localStorage = original;
  }
});

test("ignores corrupt records and unknown statuses", () => {
  const storage = memoryStorage("not-json");
  assert.deepEqual(readOperations(storage), []);
  storage.setItem(OPERATIONS_STORAGE_KEY, JSON.stringify([
    { id: "valid", title: "Lecture média", status: "succeeded", createdAt: 2 },
    { id: "invalid", title: "Fake", status: "connected", createdAt: 3 }
  ]));
  assert.deepEqual(readOperations(storage).map((item) => item.id), ["valid"]);
});

test("retains only the most recent operation history", () => {
  const storage = memoryStorage(JSON.stringify(Array.from({ length: 40 }, (_, index) => ({
    id: String(index), title: "Opération " + index, status: "succeeded", createdAt: index
  }))));
  assert.equal(readOperations(storage).length, 30);
  assert.equal(readOperations(storage)[0].id, "39");
});


test("tracks successful writes only when the browser localStorage is the target", async () => {
  const { persistTrackedValue } = await import("../src/app/operations-model.js");
  const browserStorage = memoryStorage();
  const original = globalThis.localStorage;
  globalThis.localStorage = browserStorage;
  try {
    assert.equal(persistTrackedValue(browserStorage, "nlmn.test-data", { saved: true }, { title: "Enregistrer le test", category: "test" }), true);
    assert.deepEqual(JSON.parse(browserStorage.getItem("nlmn.test-data")), { saved: true });
    assert.equal(readOperations()[0].status, "succeeded");
    assert.equal(readOperations()[0].title, "Enregistrer le test");

    const isolatedStorage = memoryStorage();
    assert.equal(persistTrackedValue(isolatedStorage, "isolated", { saved: true }, { title: "Ne pas tracer", category: "test" }), true);
    assert.equal(readOperations().length, 1);
  } finally {
    if (original === undefined) delete globalThis.localStorage;
    else globalThis.localStorage = original;
  }
});
