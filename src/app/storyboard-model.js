import { persistTrackedValue } from "./operations-model.js";
export const STORYBOARD_STORAGE_KEY = "nlmn.storyboards.v1";
export const SHOT_TYPES = ["Plan général", "Plan moyen", "Gros plan", "Détail", "Capture d’écran", "B-roll", "Animation"];
const makeId = () => globalThis.crypto?.randomUUID?.() || "scene-" + Date.now() + "-" + Math.random().toString(36).slice(2,8);
export function readStoryboards(storage = globalThis.localStorage) {
  try { const value=JSON.parse(storage?.getItem(STORYBOARD_STORAGE_KEY)||"[]"); return Array.isArray(value) ? value.filter(p=>p&&typeof p.id==="string"&&typeof p.title==="string"&&Array.isArray(p.scenes)) : []; }
  catch { return []; }
}
export function persistStoryboards(items, storage = globalThis.localStorage) {
  return persistTrackedValue(storage, STORYBOARD_STORAGE_KEY, items, { title: "Enregistrer les storyboards", category: "storyboards" });
}
export function createStoryboard(items,input,now=Date.now(),id=makeId()) {
  const title=String(input.title||"").trim(); if(!title) throw new Error("Le titre du projet est obligatoire.");
  return [{id,title:title.slice(0,120),platform:String(input.platform||"").slice(0,40),notes:String(input.notes||"").slice(0,2000),scenes:[],createdAt:now,updatedAt:now},...items];
}
export function addScene(items,projectId,input,now=Date.now(),id=makeId()) {
  const project=items.find(p=>p.id===projectId); if(!project) throw new Error("Ce storyboard n'existe plus.");
  const title=String(input.title||"").trim(); if(!title) throw new Error("Le nom du plan est obligatoire.");
  const duration=Number(input.duration); if(!Number.isFinite(duration)||duration<1||duration>3600) throw new Error("La durée doit être comprise entre 1 et 3600 secondes.");
  const scene={id,title:title.slice(0,120),shotType:SHOT_TYPES.includes(input.shotType)?input.shotType:SHOT_TYPES[0],visual:String(input.visual||"").slice(0,2000),narration:String(input.narration||"").slice(0,3000),duration,notes:String(input.notes||"").slice(0,1000)};
  return items.map(p=>p.id!==projectId?p:{...p,scenes:[...p.scenes,scene],updatedAt:now});
}
export function updateScene(items,projectId,sceneId,input,now=Date.now()) {
  const project=items.find(p=>p.id===projectId); if(!project||!project.scenes.some(s=>s.id===sceneId)) throw new Error("Ce plan n'existe plus.");
  const title=String(input.title||"").trim(); if(!title) throw new Error("Le nom du plan est obligatoire.");
  const duration=Number(input.duration); if(!Number.isFinite(duration)||duration<1||duration>3600) throw new Error("La durée doit être comprise entre 1 et 3600 secondes.");
  return items.map(p=>p.id!==projectId?p:{...p,scenes:p.scenes.map(s=>s.id!==sceneId?s:{...s,title:title.slice(0,120),shotType:SHOT_TYPES.includes(input.shotType)?input.shotType:s.shotType,visual:String(input.visual||"").slice(0,2000),narration:String(input.narration||"").slice(0,3000),duration,notes:String(input.notes||"").slice(0,1000)}),updatedAt:now});
}
export function deleteScene(items,projectId,sceneId,now=Date.now()) {
  return items.map(p=>p.id!==projectId?p:{...p,scenes:p.scenes.filter(s=>s.id!==sceneId),updatedAt:now});
}
export function deleteStoryboard(items,projectId) { return items.filter(p=>p.id!==projectId); }
export function storyboardDuration(project) { return (project?.scenes||[]).reduce((sum,s)=>sum+(Number(s.duration)||0),0); }


// Deterministic conversion of a saved Script Studio document into editable scenes.
// This creates structure only; it does not generate visuals, narration, or AI content.
export function createStoryboardFromScript(items, script, now = Date.now(), id = makeId()) {
  if (!script || typeof script.title !== "string" || !script.title.trim()) {
    throw new Error("Un script enregistré valide est requis.");
  }
  const sections = [];
  const addSection = (label, value) => {
    const text = String(value || "").trim();
    if (!text) return;
    const paragraphs = text.split(/\n\s*\n/).map(part => part.trim()).filter(Boolean);
    paragraphs.forEach((paragraph, index) => {
      for (let offset = 0; offset < paragraph.length; offset += 3000) {
        const narration = paragraph.slice(offset, offset + 3000).trim();
        if (narration) sections.push({ title: (paragraphs.length > 1 ? label + " " + (index + 1) : label).slice(0, 120), narration });
      }
    });
  };
  addSection("Accroche", script.hook);
  addSection("Séquence", script.body);
  addSection("Conclusion", script.ending);
  if (!sections.length) throw new Error("Ce script ne contient aucune accroche, aucun corps ni conclusion à convertir.");
  const platform = /TikTok|Short|Reel/i.test(script.format || "") ? "TikTok" : /Podcast/i.test(script.format || "") ? "Autre" : "YouTube";
  let result = createStoryboard(items, {
    title: script.title.slice(0, 112) + " — Storyboard",
    platform,
    notes: "Créé depuis le script enregistré « " + script.title + " ». Conversion structurée, sans génération automatique de visuels."
  }, now, id);
  sections.forEach((section, index) => {
    result = addScene(result, id, {
      title: section.title,
      shotType: index === 0 ? "Plan général" : "Plan moyen",
      visual: "",
      narration: section.narration,
      duration: 8,
      notes: "Visuel à définir."
    }, now, id + "-scene-" + (index + 1));
  });
  return result;
}
