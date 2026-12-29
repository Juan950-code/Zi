import test from 'node:test';
import assert from 'node:assert/strict';
import {planDefs,migrateExpedition,serviceSeconds,normalizePlans,findPlan} from '../src/plans.mjs';
import {smithState,reserveService,advanceWork,refundOrder} from '../src/smith.mjs';
import {portalAt,cavePlan} from '../src/caves.mjs';
import {chamberPlan} from '../src/roomPlan.mjs';
import {addPassages} from '../src/passages.mjs';
test('Pedidos previos de superficie y mina conservan el coste y el tiempo',()=>{
 const work={orders:[{k:'sonarPick',n:2,left:3},{k:'reinforcedChest',n:1,left:10}]};
 const mine={orders:[{k:'expeditionPack',n:1,left:25}]};
 const z={sites:[{work}],caves:{A:{rooms:{forge:{sites:[{work:mine}]}}}}};
 migrateExpedition(z);assert.equal(work.orders[0].left,3);
 assert.deepEqual(refundOrder(work,0),{steelBar:6,wood:4,emberGem:2});
 assert.equal(refundOrder(work,0).rivets,8);assert.equal(refundOrder(mine,0).emberCore,2);
 assert.equal(planDefs[8].cost.emberCore,1);assert.equal(planDefs[5].cost.rivets,6);
 work.orders.push({k:'sonarPick',n:1,cost:planDefs[3].cost});migrateExpedition(z);
 assert.deepEqual(refundOrder(work,0),{steelBar:3,wood:2,copperBar:2});
});
test('El bono de reparación sobrevive a la recarga y devuelve materiales una vez',()=>{
 for(const [hammer,gloves,speed] of [[false,true,1],[true,false,1.15],[true,true,1.2]]){
 const site={k:'anvil'},w=smithState(site),time=serviceSeconds(4,hammer,gloves);
 assert.equal(time,4/speed);
 reserveService(site,{k:'axe',life:1},{wood:5},{k:'axe',life:60},time,'Reparación');
 w.orders[0].rebate=hammer;
 const restored=structuredClone(site);let times=0;
 assert.equal(advanceWork(restored,time-.1).length,0);
 for(let i=0;i<2;i++)advanceWork(restored,1,()=>times++);
 assert.equal(times,+hammer);
 }
});
test('Nueve planos alcanzables en la distribución de portales del mundo',()=>{
 const p=normalizePlans();
 for(let i=1;i<=5;i++){
 const d=portalAt(2*i,0,()=>false),m=cavePlan(d.seed,d.level,0);
 findPlan(p,0,d.id+'cache');
 for(const r of chamberPlan(d,0))if(['forge','library'].includes(r.type))findPlan(p,1,d.id+r.type);
 for(const [j,gate] of addPassages(m,d.level,0,d.seed).entries())if(j&&gate.cells.length)findPlan(p,2,d.id+j);
 }
 assert.ok(p.counts.every(n=>n>0),JSON.stringify(p.counts))
});
