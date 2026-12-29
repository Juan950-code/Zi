import test from 'node:test';
import assert from 'node:assert/strict';
import {veinInSight,scanTint,repairCredit,scanOres,startScan} from '../src/technical.mjs';
import {infoTool,bestTool,requiredPick} from '../src/implements.mjs';
import {planDefs} from '../src/plans.mjs';
import {partOf} from '../src/kit.mjs';

test('Las herramientas de plano respetan las recetas y no saltan el nivel de acero',()=>{
 for(const [k,i,f] of [['sonarPick',3,'pickaxe'],['heavyHammer',4,'hammer']]){
  const m=infoTool(k);
  assert.equal(m.f,f);
  assert.equal(m.name,planDefs[i].name);
  assert.deepEqual(m.cost,planDefs[i].cost);
  assert.equal(m.t,5);
  assert.equal(partOf(k),4);
 }
 const pick={k:'sonarPick',life:5};
 assert.equal(bestTool([pick],['pickaxe'],requiredPick[6]),pick);
 assert.equal(bestTool([pick],['pickaxe'],requiredPick[7]),undefined);
});
test('Resonancia mineral respeta el radio, las vetas agotadas y los pasajes ocultos',()=>{
 const edge={type:'vein',x:288,y:10,active:true};
 const hidden={...edge,x:5};
 const resources=[edge,hidden,{...edge,x:289},{...edge,type:'rock'},{...edge,active:false}];
 assert.deepEqual(scanOres(resources,0,10,r=>r!==hidden),[edge]);
 assert.deepEqual(scanOres(resources,0,10,()=>false),[]);
});
test('El sondeo guarda el enfriamiento y solo consume usos al activarse',()=>{
 const z={},pick={k:'sonarPick',life:4};
 assert.equal(startScan(z,1,{k:'pickaxe',life:10}),false);
 assert.ok(startScan(z,1,pick));
 const copy=structuredClone(z);
 assert.equal(startScan(copy,15.99,pick),false);
 assert.equal(pick.life,2);
 assert.ok(startScan(copy,16,pick));
 assert.equal(pick.life,0);
 assert.equal(startScan(copy,31,pick),false);
 assert.equal(startScan(copy,31,{...pick,life:1.9}),false);
 assert.equal(copy.sonarUntil,31);
});
import {advanceWork,smithState,reserveService,refundOrder} from '../src/smith.mjs';
test('Maestro del taller acumula por material y no premia cancelaciones',()=>{
 const z={},s={k:'anvil'},w=smithState(s),item={k:'pickaxe',life:1,n:1};
 assert.deepEqual(repairCredit(z,{wood:4,stone:1}),{});
 const add=()=>{reserveService(s,item,{wood:1},item,4,'Reparación');w.orders.at(-1).rebate=true};
 add();refundOrder(w,0);assert.equal(z.repairBank.wood,4);
 add();let back;advanceWork(s,5,c=>{back=repairCredit(z,c)});
 assert.deepEqual(back,{wood:1});assert.deepEqual(z.repairBank,{wood:0,stone:1})
});

test('Sondeo con guantes, rarezas y paredes',()=>{
 const z={equipment:{9:{k:'digGloves',life:1}}},pick={k:'sonarPick',life:1.7};
 assert.ok(startScan(z,2,pick));assert.equal(pick.life,0);assert.equal(z.sonarUntil,15);
 assert.equal(new Set(Array.from({length:8},(_,i)=>scanTint(i))).size,5);
 assert.ok(veinInSight([[1,1,1]],5,10,70,10));
 assert.ok(!veinInSight([[1,0,1]],70,10,5,10));
 assert.ok(!veinInSight([[1,0],[0,1]],16,16,48,48));
});
