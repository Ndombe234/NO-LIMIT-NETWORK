import test from "node:test";
import assert from "node:assert/strict";
import { createScript, updateScript, deleteScript, searchScripts, countWords, SCRIPT_STORAGE_KEY, readScripts, persistScripts } from "../src/app/scripts-model.js";

const input = { title: "Premier épisode", format: "YouTube long", status: "draft", objective: "Informer", audience: "Débutants", hook: "Tu veux comprendre ?", body: "Voici le contenu.", ending: "Abonne-toi.", notes: "Vérifier les sources." };

test("creates a validated script", () => {
 const items = createScript([], input, 100, "s1");
 assert.equal(items[0].id, "s1"); assert.equal(items[0].title, input.title); assert.equal(items[0].createdAt, 100);
 assert.throws(() => createScript([], {...input,title:"  "}), /titre/);
 assert.throws(() => createScript([], {...input,title:"x".repeat(121)}), /120/);
});
test("updates and deletes scripts without changing other records", () => {
 const items = createScript([], input, 100, "s1");
 const updated = updateScript(items, "s1", {...input,title:"Épisode modifié"}, 200);
 assert.equal(updated[0].title, "Épisode modifié"); assert.equal(updated[0].createdAt, 100); assert.equal(updated[0].updatedAt, 200);
 assert.deepEqual(deleteScript(updated,"s1"), []);
 assert.throws(() => updateScript([], "missing", input), /n'existe plus/);
});
test("searches by title, content and status", () => {
 const items = createScript([], input, 100, "s1");
 assert.equal(searchScripts(items,"débutants").length,1);
 assert.equal(searchScripts(items,"absent").length,0);
 assert.equal(searchScripts(items,"","approved").length,0);
});
test("counts words and persists valid records", () => {
 assert.equal(countWords("Un deux\n trois"),3);
 const values = new Map();
 const storage = {getItem:k=>values.get(k)||null,setItem:(k,v)=>values.set(k,v)};
 const items = createScript([],input,100,"s1");
 assert.equal(persistScripts(items,storage),true);
 assert.equal(readScripts(storage)[0].id,"s1");
 assert.equal(values.has(SCRIPT_STORAGE_KEY),true);
});
