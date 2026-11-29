import test from "node:test";
import assert from "node:assert/strict";
import {
  PROJECT_STORAGE_KEY, readProjects, persistProjects, createProject,
  updateProject, setProjectArchived, filterProjects
} from "../src/app/projects-model.js";

function memoryStorage(initial = null) {
  let value = initial;
  return {
    getItem(key) { assert.equal(key, PROJECT_STORAGE_KEY); return value; },
    setItem(key, next) { assert.equal(key, PROJECT_STORAGE_KEY); value = next; },
    value() { return value; }
  };
}

test("empty and malformed storage safely return an empty project list", () => {
  assert.deepEqual(readProjects(memoryStorage()), []);
  assert.deepEqual(readProjects(memoryStorage("{broken")), []);
  assert.deepEqual(readProjects(memoryStorage("{}")), []);
});

test("create trims names, applies defaults, and records timestamps", () => {
  const result = createProject([], { name: "  Projet test  ", type: "Vidéo", status: "idea" }, 100, "p1");
  assert.equal(result.length, 1);
  assert.deepEqual(result[0], {
    id: "p1", name: "Projet test", type: "Vidéo", status: "idea",
    description: "", archived: false, createdAt: 100, updatedAt: 100
  });
});

test("create rejects an empty name", () => {
  assert.throws(() => createProject([], { name: "  " }), /obligatoire/);
});

test("update changes editable fields without changing creation time", () => {
  const original = createProject([], { name: "Original", type: "Musique", status: "idea" }, 100, "p1")[0];
  const [updated] = updateProject([original], "p1", { name: "Nouvelle version", type: "Podcast", status: "ready", description: "Note" }, 200);
  assert.equal(updated.name, "Nouvelle version");
  assert.equal(updated.type, "Podcast");
  assert.equal(updated.status, "ready");
  assert.equal(updated.createdAt, 100);
  assert.equal(updated.updatedAt, 200);
});

test("archive is reversible and archived projects remain stored", () => {
  const original = createProject([], { name: "À archiver" }, 100, "p1");
  const archived = setProjectArchived(original, "p1", true, 200);
  assert.equal(archived[0].archived, true);
  assert.equal(filterProjects(archived, "active").length, 0);
  assert.equal(filterProjects(archived, "archived").length, 1);
  assert.equal(setProjectArchived(archived, "p1", false, 300)[0].archived, false);
});

test("filters search across name, type and description and sort newest first", () => {
  const first = createProject([], { name: "Clip Douala", type: "Vidéo", description: "Afro house" }, 100, "p1")[0];
  const second = createProject([first], { name: "Podcast", type: "Podcast", description: "Douala culture" }, 200, "p2");
  assert.equal(filterProjects(second, "all", "douala").length, 2);
  assert.equal(filterProjects(second, "all")[0].id, "p2");
  assert.equal(filterProjects(second, "all", "afro")[0].id, "p1");
});

test("projects persist and reload from local storage", () => {
  const storage = memoryStorage();
  const projects = createProject([], { name: "Persisté" }, 100, "p1");
  assert.equal(persistProjects(projects, storage), true);
  assert.deepEqual(readProjects(storage), projects);
});
