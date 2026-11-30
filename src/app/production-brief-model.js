import { persistTrackedValue } from "./operations-model.js";
export const PRODUCTION_BRIEF_KEY = "nlmn.production-briefs.v1";
export const BRIEF_STATUSES = ["draft", "ready", "in-production", "completed"];
const makeId = () => globalThis.crypto?.randomUUID?.() || "brief-" + Date.now() + "-" + Math.random().toString(36).slice(2,8);
export function readProductionBriefs(storage=globalThis.localStorage){try{const value=JSON.parse(storage?.getItem(PRODUCTION_BRIEF_KEY)||"[]");return Array.isArray(value)?value.filter(x=>x&&typeof x.id==="string"&&typeof x.title==="string"):[];}catch{return [];}}
export function persistProductionBriefs(items,storage=globalThis.localStorage) {
  return persistTrackedValue(storage, PRODUCTION_BRIEF_KEY, items, { title: "Enregistrer les briefs de production", category: "production-briefs" });
}
function normalize(input){const title=String(input.title||"").trim();if(!title)throw new Error("Le titre du brief est obligatoire.");if(title.length>120)throw new Error("Le titre ne peut pas dépasser 120 caractères.");return {title,objective:String(input.objective||"").slice(0,2000),audience:String(input.audience||"").slice(0,1000),message:String(input.message||"").slice(0,2000),platform:String(input.platform||"YouTube").slice(0,60),format:String(input.format||"Vidéo").slice(0,80),deliverables:String(input.deliverables||"").slice(0,3000),resources:String(input.resources||"").slice(0,3000),schedule:String(input.schedule||"").slice(0,2000),risks:String(input.risks||"").slice(0,2000),status:BRIEF_STATUSES.includes(input.status)?input.status:"draft"};}
export function createProductionBrief(items,input,now=Date.now(),id=makeId()){return [{id,...normalize(input),createdAt:now,updatedAt:now},...items];}
export function updateProductionBrief(items,id,input,now=Date.now()){if(!items.some(x=>x.id===id))throw new Error("Ce brief n'existe plus.");const data=normalize(input);return items.map(x=>x.id===id?{...x,...data,updatedAt:now}:x);}
export function deleteProductionBrief(items,id){return items.filter(x=>x.id!==id);}
