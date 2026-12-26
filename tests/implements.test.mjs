import test from 'node:test';
import assert from 'node:assert/strict';
import {grades,families,implementsByKey,toolId,infoTool,bestTool,requiredPick,pickDrops,salvageTool} from '../src/implements.mjs';
import {oreStrike} from '../src/mining.mjs';
test('56 variantes y progresión',()=>{
 assert.equal(Object.keys(implementsByKey).length,56);
 for(const f in families)grades.forEach((g,t)=>{
 const m=infoTool(toolId(f,t));assert.equal(m.f,f);assert.equal(m.t,t);
 if(t)assert.ok(m.life>grades[t-1][2]&&m.power>grades[t-1][3]);
 });
});
test('reemplazo y nivel mínimo',()=>{
 const a=grades.map((g,t)=>({k:toolId('pickaxe',t),life:1}));
 for(const t of requiredPick){
 assert.equal(bestTool(a.slice(0,t),['pickaxe'],t),undefined);
 assert.equal(bestTool(a.slice(0,t+1),['pickaxe'],t),a[t]);
 }
 a[7].life=0;assert.equal(bestTool(a,['pickaxe'],0,a[6]),a[5]);
});
test('recuperación y habilidades',()=>{
 assert.deepEqual(salvageTool(infoTool('pickaxeLv5'),{steelBar:4,stick:2}),{steelBar:2,stick:1});
 assert.deepEqual(pickDrops(5,7,2,()=>.11),{goldOre:2,goldBar:1});
 assert.deepEqual(pickDrops(2,7,2,()=>0),{minCoal:2});
 assert.equal(pickDrops(3,4,2,()=>.09).iron,3);
 for(const special of [true,false])assert.equal(oreStrike({ore:3,tier:0},true,()=>.5,9,special).bonus,Number(special));
});
