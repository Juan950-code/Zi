import test from 'node:test';
import assert from 'node:assert/strict';
import {available,mayIgnite,igniteOutfit} from '../src/wardrobe.mjs';
import {bakeHero} from '../src/animations.mjs';
const state=()=>({seen:{},combat:{kills:{},fallen:{}},slots:[null,{k:'flameHeart',n:1}]});
test('Explorador inicial y Guardabosques retroactivo tras confeccionar armadura',()=>{
 const s=state();
 assert.deepEqual([0,1,2].map(i=>available(s,i)),[true,false,false]);
 s.seen.makearmor=1;assert.ok(available(s,1));
});
test('Se exige victoria y se consume un solo corazón, incluso al recargar',()=>{
 const s=state();
 assert.equal(igniteOutfit(s),false);
 s.combat.fallen.warden=-1;
 assert.ok(igniteOutfit(s));assert.equal(s.slots[1],null);
 const loaded=JSON.parse(JSON.stringify(s));
 assert.equal(loaded.look,2);assert.ok(available(loaded,2));
 loaded.slots.push({k:'flameHeart',n:2});
 assert.equal(igniteOutfit(loaded),false);assert.equal(loaded.slots[2].n,2);
});
test('Sin corazón no se activa el atuendo, aunque se haya ganado',()=>{
 const s=state();s.combat.kills.warden=1;s.slots=[];
 assert.equal(mayIgnite(s),false);
});
test('Los tres atuendos dibujan el equipo dentro de la pose sin transformaciones inválidas',()=>{
 for(const look of [0,1,2])for(const item of ['bow','sword','shield','spear','axe','saxe','pickaxe','spick','hammer','shovel','sickle','knife','rod','rod2','net','torch']){
  let depth=0;
  const context=new Proxy({save(){depth++},restore(){depth--}},{get:(t,k)=>t[k]||((...args)=>{if(!args.every(Number.isFinite))throw Error(item)})});
  bakeHero(null,look,item,true,{context,add(){},refresh(){}});
  assert.equal(depth,0);
 }
});
