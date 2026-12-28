import test from 'node:test';
import assert from 'node:assert/strict';
import {relicState,equipRelic} from '../src/relics.mjs';
import {relicSight,relicLight,relicTime,relicStack,relicYield,crownLoot} from '../src/relicEffects.mjs';
import {vaultCreate} from '../src/treasures.mjs';
test('Bonificaciones solo al equipar y sin aumentar la pila de herramientas',()=>{
 const z={},s=relicState(z);s.found.fill(true);
 assert.equal(relicSight(z),1);assert.equal(relicLight(z),1);
 s.slots=[0,1,2];assert.equal(relicSight(z),1.15);assert.equal(relicTime(z),.9);
 assert.equal(relicStack(z,64),70);assert.equal(relicStack(z,1),1);
 equipRelic(s,1,5);assert.equal(relicLight(z),.85);assert.equal(relicStack(z,64),64)
});
test('Se conserva el crédito fraccionario entre extracciones y guardados',()=>{
 const z={},s=relicState(z);s.found.fill(true);s.slots=[3,5,6];
 assert.equal(relicYield(z,5),5);assert.equal(relicYield(JSON.parse(JSON.stringify(z)),5),6);
 assert.equal(relicYield(z,4,true,true),5);assert.equal(relicYield(z,10,true),11)
});
test('La corona puede mejorar una vez cada premio y no modifica cofres abiertos',()=>{
 const z={},s=relicState(z);s.found.fill(true);s.slots=[4,null,null];
 let n=0;
 for(let seed=1;seed<=100;seed++){
 const v=vaultCreate({seed,level:0},0),old=structuredClone(v);
 crownLoot(z,v,seed,0);const now=structuredClone(v);
 crownLoot(z,v,seed,0);assert.deepEqual(v,now);
 if(v.items.some((o,i)=>o.r>old.items[i].r))n++;
 old.opened=true;const prev=structuredClone(old);crownLoot(z,old,seed,0);assert.deepEqual(old,prev)
 }
 assert.ok(n>0&&n<100)
})
