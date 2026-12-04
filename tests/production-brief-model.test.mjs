import test from "node:test";
import assert from "node:assert/strict";
import {createProductionBrief,updateProductionBrief,deleteProductionBrief,readProductionBriefs,persistProductionBriefs,PRODUCTION_BRIEF_KEY} from "../src/app/production-brief-model.js";
function memory(){const data=new Map();return{getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v)};}
test("creates and validates a production brief",()=>{const items=createProductionBrief([],{title:"Clip lancement",objective:"Présenter le projet"},100,"b1");assert.equal(items[0].id,"b1");assert.equal(items[0].objective,"Présenter le projet");assert.throws(()=>createProductionBrief([],{title:" "}),/titre/);});
test("updates and deletes only the selected brief",()=>{const base=createProductionBrief([],{title:"A"},1,"a");const withB=createProductionBrief(base,{title:"B"},2,"b");const updated=updateProductionBrief(withB,"a",{title:"A modifié"},3);assert.equal(updated.find(x=>x.id==="a").title,"A modifié");assert.equal(deleteProductionBrief(updated,"b").length,1);});
test("persists and reads local briefs safely",()=>{const storage=memory();const items=createProductionBrief([],{title:"Test"},10,"x");assert.equal(persistProductionBriefs(items,storage),true);assert.equal(storage.getItem(PRODUCTION_BRIEF_KEY)!=="",true);assert.equal(readProductionBriefs(storage)[0].title,"Test");});
