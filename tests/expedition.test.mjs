import test from 'node:test';
import assert from 'node:assert/strict';
import {parts,partOf,worn,dress,gearStats,expeditionSpeed,wearTool,extraGear} from '../src/kit.mjs';
import {partialFuel,lamps,burnLamp,lampTime} from '../src/lighting.mjs';
import {planDefs} from '../src/plans.mjs';

test('Farol de mina · aviso al 15 %, autonomía y receta',()=>{
 const def=lamps.mineLamp;
 assert.deepEqual(def.cost,planDefs[0].cost);
 assert.deepEqual(def.recharge,{coal:1,wax:1});
 assert.ok(def.r>lamps.ironLamp.r&&def.r<lamps.emberLamp.r);
 const o={k:'mineLamp',life:def.life};
 assert.equal(lampTime(o),'50:00');
 assert.equal(partialFuel({life:2990}),3000);assert.equal(partialFuel({life:10}),1210);
 assert.equal(burnLamp(o,2549),'');
 assert.equal(burnLamp(o,1),'low');
 assert.equal(lampTime(o),'7:30');
 assert.equal(burnLamp(o,1),'');
 assert.equal(burnLamp(o,449),'out');
 assert.equal(o.life,0);
});

test('Paso ligero · las botas de viaje y del explorador se sustituyen',()=>{
 const z={slots:[{k:'boots',life:20},{k:'explorerBoots',life:80}]};
 assert.deepEqual(extraGear.explorerBoots[2],planDefs[1].cost);
 dress(z,3,z.slots[0]);
 assert.equal(expeditionSpeed(z,true),1);
 dress(z,3,z.slots[1]);
 assert.ok(!z.slots[1].worn);
 assert.equal(expeditionSpeed(z,false,true),1.05);
 assert.equal(expeditionSpeed(z,true),1.15);
 assert.equal(expeditionSpeed(z,true,true),1.15);
 assert.equal(gearStats([,,, 'explorerBoots'],true).speed,1.15);
 worn(z,3).life=0;
 assert.equal(expeditionSpeed(z,true),1);
});

test('Agarre firme · guarda fracciones y preserva manos y amuleto',()=>{
 const z={combat:{},slots:['digGloves','mineLamp','pickaxe','charm'].map(k=>({k,life:100,n:1}))};
 assert.equal(parts[9],'Guantes');
 assert.deepEqual(extraGear.digGloves[2],planDefs[2].cost);
 for(const o of z.slots)assert.ok(dress(z,partOf(o.k),o));
 const copy=JSON.parse(JSON.stringify(z));
 assert.deepEqual([9,5,4,8].map(i=>worn(copy,i).k),['digGloves','mineLamp','pickaxe','charm']);
 const pick=worn(copy,4);
 for(let i=0;i<200;i++)wearTool(copy,pick,.5);
 assert.equal(pick.life,15);
 assert.equal(wearTool(copy,{k:'sword',life:50}),49);
 assert.equal(wearTool(copy,worn(copy,8)),99);
 dress(copy,9,null);
 assert.equal(wearTool(copy,pick),14);
 assert.equal(wearTool(copy,pick,17),0);
});

import {registerExpedition,expeditionKeys} from '../src/plans.mjs';
import {stationJobs,smithState,heatLevels,advanceWork} from '../src/smith.mjs';
test('Los pergaminos exigen estación y conservan 25, 20 y 25 segundos de trabajo efectivo',()=>{
 const product={mineLamp:[],digGloves:[],explorerBoots:[]};
 registerExpedition(product,stationJobs,heatLevels[1][1]);
 assert.deepEqual(product,{});
 for(const [i,k] of expeditionKeys.entries()){
  const site={k:planDefs[i].station},w=smithState(site);
  w.orders.push({k,n:1,left:stationJobs[k][4]});
  if(i===0||i===7){advanceWork(site,30);assert.equal(w.stock[k],undefined);w.heat=90}
  advanceWork(site,[25,20,25,40,35,45,45,60,75][i]-.1);
  assert.equal(w.stock[k],undefined);
  advanceWork(site,.1);
  assert.equal(w.stock[k],1)
 }
});
