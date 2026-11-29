import test from "node:test";import assert from "node:assert/strict";
import {createStoryboard,addScene,updateScene,deleteScene,deleteStoryboard,storyboardDuration,readStoryboards,persistStoryboards,STORYBOARD_STORAGE_KEY,createStoryboardFromScript} from "../src/app/storyboard-model.js";
const scene={title:"Ouverture",shotType:"Plan général",visual:"Ville au lever du soleil",narration:"Bienvenue.",duration:8,notes:"Lumière douce"};
test("creates a storyboard and validates its title",()=>{const p=createStoryboard([],{title:"Épisode 1",platform:"YouTube"},10,"p1");assert.equal(p[0].id,"p1");assert.throws(()=>createStoryboard([],{title:" "}),/titre/);});
test("adds, edits, orders by array position and removes scenes",()=>{let p=createStoryboard([],{title:"Épisode"},10,"p1");p=addScene(p,"p1",scene,20,"s1");assert.equal(p[0].scenes.length,1);assert.equal(storyboardDuration(p[0]),8);p=updateScene(p,"p1","s1",{...scene,title:"Ouverture modifiée",duration:12},30);assert.equal(p[0].scenes[0].title,"Ouverture modifiée");assert.equal(storyboardDuration(p[0]),12);assert.throws(()=>addScene(p,"p1",{...scene,duration:0}),/durée/);assert.throws(()=>updateScene(p,"missing","s1",scene),/n'existe plus/);p=deleteScene(p,"p1","s1",40);assert.equal(p[0].scenes.length,0);});
test("deletes a project and persists local data",()=>{const p=createStoryboard([],{title:"Épisode"},10,"p1");assert.deepEqual(deleteStoryboard(p,"p1"),[]);const values=new Map();const storage={getItem:k=>values.get(k)||null,setItem:(k,v)=>values.set(k,v)};assert.equal(persistStoryboards(p,storage),true);assert.equal(readStoryboards(storage)[0].id,"p1");assert.ok(values.has(STORYBOARD_STORAGE_KEY));});

test("converts a saved script into editable scenes without changing its narration",()=>{
 const script={title:"Clip lancement",format:"YouTube long",hook:"Une accroche forte.",body:"Première séquence.\\n\\nDeuxième séquence.",ending:"Abonne-toi."};
 const result=createStoryboardFromScript([] ,script,100,"from-script");
 assert.equal(result[0].title,"Clip lancement — Storyboard");
 assert.equal(result[0].scenes.length,4);
 assert.deepEqual(result[0].scenes.map(s=>s.narration),["Une accroche forte.","Première séquence.","Deuxième séquence.","Abonne-toi."]);
 assert.equal(result[0].scenes[0].visual,"");
 assert.throws(()=>createStoryboardFromScript([], {...script,hook:"",body:"",ending:""}),/aucune accroche/);
 assert.equal(script.body,"Première séquence.\\n\\nDeuxième séquence.");
});
