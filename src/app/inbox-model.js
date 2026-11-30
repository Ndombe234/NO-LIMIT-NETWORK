import { persistTrackedValue } from "./operations-model.js";
export const INBOX_STORAGE_KEY = "nlmn.inbox.v1";
export const TASK_STATUSES = [{ value: "todo", label: "À faire" }, { value: "doing", label: "En cours" }, { value: "done", label: "Terminée" }];
export const TASK_PRIORITIES = [{ value: "low", label: "Basse" }, { value: "normal", label: "Normale" }, { value: "high", label: "Haute" }];
const makeId = () => globalThis.crypto?.randomUUID?.() || `task-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

export function readTasks(storage = globalThis.localStorage) {
  try {
    const parsed = JSON.parse(storage?.getItem(INBOX_STORAGE_KEY) || "[]");
    return Array.isArray(parsed) ? parsed.filter((task) => task && typeof task.id === "string" && typeof task.title === "string" && typeof task.updatedAt === "number") : [];
  } catch { return []; }
}
export function persistTasks(tasks, storage = globalThis.localStorage) {
  return persistTrackedValue(storage, INBOX_STORAGE_KEY, tasks, { title: "Enregistrer les tâches", category: "inbox" });
}
export function createTask(tasks, input, now = Date.now(), id = makeId()) {
  const title = String(input.title || "").trim();
  if (!title) throw new Error("Le titre de la tâche est obligatoire.");
  if (title.length > 120) throw new Error("Le titre ne peut pas dépasser 120 caractères.");
  return [{ id, title, description: String(input.description || "").trim().slice(0, 600), status: TASK_STATUSES.some(x => x.value === input.status) ? input.status : "todo", priority: TASK_PRIORITIES.some(x => x.value === input.priority) ? input.priority : "normal", dueDate: /^\d{4}-\d{2}-\d{2}$/.test(input.dueDate || "") ? input.dueDate : "", createdAt: now, updatedAt: now }, ...tasks];
}
export function updateTask(tasks, id, input, now = Date.now()) {
  const title = String(input.title || "").trim();
  if (!title) throw new Error("Le titre de la tâche est obligatoire.");
  if (title.length > 120) throw new Error("Le titre ne peut pas dépasser 120 caractères.");
  return tasks.map(task => task.id !== id ? task : { ...task, title, description: String(input.description || "").trim().slice(0, 600), status: TASK_STATUSES.some(x => x.value === input.status) ? input.status : task.status, priority: TASK_PRIORITIES.some(x => x.value === input.priority) ? input.priority : task.priority, dueDate: /^\d{4}-\d{2}-\d{2}$/.test(input.dueDate || "") ? input.dueDate : "", updatedAt: now });
}
export function deleteTask(tasks, id) { return tasks.filter(task => task.id !== id); }
export function filterTasks(tasks, filter = "open", query = "") {
  const q = String(query).trim().toLocaleLowerCase();
  return tasks.filter(task => (filter === "open" ? task.status !== "done" : filter === "done" ? task.status === "done" : true) && (!q || `${task.title} ${task.description}`.toLocaleLowerCase().includes(q)))
    .sort((a,b) => (a.status === "done") - (b.status === "done") || (a.dueDate || "9999").localeCompare(b.dueDate || "9999") || b.updatedAt - a.updatedAt);
}