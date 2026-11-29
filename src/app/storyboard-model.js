export const STORYBOARD_STORAGE_KEY = "nlmn.storyboards.v1";
export const SHOT_TYPES = ["Plan général", "Plan moyen", "Gros plan", "Détail", "Capture d’écran", "B-roll", "Animation"];
const makeId = () => globalThis.crypto?.randomUUID?.() || "scene-" + Date.now() + "-" + Math.random().toString(36).slice(2,8);
export function readStoryboards(storage = globalThis.localStorage) {
  try { const value=JSON.parse(storage?.getItem(STORYBOARD_STORAGE_KEY)||"[]"); return Array.isArray(value) ? value.filter(p=>p&&typeof p.id==="string"&&typeof p.title==="string"&&Array.isArray(p.scenes)) : []; }
  catch { return []; }
}
export function persistStoryboards(items, storage = globalThis.localStorage) {
  if (!storage) return false; try { storage.setItem(STORYBOARD_STORAGE_KEY,JSON.stringify(items)); return true; } catch { return false; }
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
