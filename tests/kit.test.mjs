import test from 'node:test';
import assert from 'node:assert/strict';
import {sizes,changePack,worn,dress,loadKit,gearStats} from '../src/kit.mjs';
const state=()=>({slots:Array(15).fill(null),combat:{weapon:'sword'}});
test('Mejoras, bloqueo y conservación de la última casilla',()=>{
 const z=state();loadKit(z);
 assert.equal(changePack(z,1),false);
 for(const [i,n] of sizes.entries()){
  z.packLevel=i;assert.ok(changePack(z,i));assert.equal(z.slots.length,n)
 }
 for(let i=0;i<15;i++)z.slots[i]={k:'axe',life:i+1,n:1};
 z.slots[39]={k:'sword',life:35,n:1};dress(z,4,z.slots[39]);
 const before=structuredClone(z);assert.equal(changePack(z,0),false);assert.deepEqual(z,before);
 z.slots[5]=null;assert.ok(changePack(z,0));assert.equal(z.slots[5],worn(z,4));assert.equal(z.slots[5].life,35)
});
test('Migración y selección de una pieza concreta sin duplicados',()=>{
 const z=state();z.slots.splice(0,4,...['sword','shield','armor','sword'].map(k=>({k,n:1,life:45})));
 loadKit(z);assert.equal(worn(z,4),z.slots[0]);assert.equal(worn(z,5),z.slots[1]);
 assert.ok(!dress(z,1,z.slots[3]));assert.ok(dress(z,4,z.slots[3]));assert.ok(!z.slots[0].worn);
 dress(z,1,null);loadKit(z);assert.ok(!worn(z,1));z.slots[0].life=0;assert.ok(!dress(z,4,z.slots[0]))
});
test('Bonificaciones con nueve ranuras',()=>{
 assert.deepEqual(gearStats(['helm','armor','pants','boots','bow','shield','cape','ring','charm']),{def:48,speed:1.1,crit:5,fire:25})
});
